import { z } from 'zod';
/** Convert a Zod object schema to JSON Schema for MCP tool definitions. */
export function toJsonSchema(schema) {
    if (schema._def.typeName === 'ZodObject') {
        const shape = schema.shape;
        const properties = {};
        const required = [];
        for (const [key, value] of Object.entries(shape)) {
            properties[key] = zodFieldToJsonSchema(value);
            if (!value.isOptional()) {
                required.push(key);
            }
        }
        return {
            type: 'object',
            properties,
            ...(required.length ? { required } : {}),
            additionalProperties: false,
        };
    }
    return zodFieldToJsonSchema(schema);
}
function zodFieldToJsonSchema(field) {
    if (field instanceof z.ZodOptional) {
        const inner = zodFieldToJsonSchema(field.unwrap());
        if (field.description && !inner.description) {
            inner.description = field.description;
        }
        return inner;
    }
    const description = field.description;
    if (field instanceof z.ZodString) {
        const out = { type: 'string' };
        if (description)
            out.description = description;
        return out;
    }
    if (field instanceof z.ZodNumber) {
        const out = { type: 'number' };
        if (description)
            out.description = description;
        return out;
    }
    if (field instanceof z.ZodBoolean) {
        const out = { type: 'boolean' };
        if (description)
            out.description = description;
        return out;
    }
    if (field instanceof z.ZodArray) {
        const out = {
            type: 'array',
            items: zodFieldToJsonSchema(field.element),
        };
        if (description)
            out.description = description;
        return out;
    }
    if (field instanceof z.ZodObject) {
        return toJsonSchema(field);
    }
    if (field instanceof z.ZodEnum) {
        const out = {
            type: 'string',
            enum: field.options,
        };
        if (description)
            out.description = description;
        return out;
    }
    const out = { type: 'string' };
    if (description)
        out.description = description;
    return out;
}

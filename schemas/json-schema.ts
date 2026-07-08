import { z } from 'zod';

/** Convert a Zod object schema to JSON Schema for MCP tool definitions. */
export function toJsonSchema(schema: z.ZodTypeAny): Record<string, unknown> {
  if (schema._def.typeName === 'ZodObject') {
    const shape = (schema as z.ZodObject<z.ZodRawShape>).shape;
    const properties: Record<string, unknown> = {};
    const required: string[] = [];

    for (const [key, value] of Object.entries(shape)) {
      properties[key] = zodFieldToJsonSchema(value as z.ZodTypeAny);
      if (!(value as z.ZodTypeAny).isOptional()) {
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

function zodFieldToJsonSchema(field: z.ZodTypeAny): Record<string, unknown> {
  if (field instanceof z.ZodOptional) {
    const inner = zodFieldToJsonSchema(field.unwrap());
    if (field.description && !inner.description) {
      inner.description = field.description;
    }
    return inner;
  }

  const description = field.description;

  if (field instanceof z.ZodString) {
    const out: Record<string, unknown> = { type: 'string' };
    if (description) out.description = description;
    return out;
  }

  if (field instanceof z.ZodNumber) {
    const out: Record<string, unknown> = { type: 'number' };
    if (description) out.description = description;
    return out;
  }

  if (field instanceof z.ZodBoolean) {
    const out: Record<string, unknown> = { type: 'boolean' };
    if (description) out.description = description;
    return out;
  }

  if (field instanceof z.ZodArray) {
    const out: Record<string, unknown> = {
      type: 'array',
      items: zodFieldToJsonSchema(field.element),
    };
    if (description) out.description = description;
    return out;
  }

  if (field instanceof z.ZodObject) {
    return toJsonSchema(field);
  }

  if (field instanceof z.ZodEnum) {
    const out: Record<string, unknown> = {
      type: 'string',
      enum: field.options,
    };
    if (description) out.description = description;
    return out;
  }

  const out: Record<string, unknown> = { type: 'string' };
  if (description) out.description = description;
  return out;
}

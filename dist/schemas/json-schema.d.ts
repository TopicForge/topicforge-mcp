import { z } from 'zod';
/** Convert a Zod object schema to JSON Schema for MCP tool definitions. */
export declare function toJsonSchema(schema: z.ZodTypeAny): Record<string, unknown>;

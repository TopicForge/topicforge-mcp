import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ZodRawShapeCompat } from '@modelcontextprotocol/sdk/server/zod-compat.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import axios from 'axios';
import {
  MCP_TOOL_DEFINITIONS,
  faqSchemaInputSchema,
  exportMarkdownInputSchema,
  getArticleInputSchema,
  getBatchStatusInputSchema,
  getGenerationSettingsInputSchema,
  metaDescriptionInputSchema,
  runBatchInputSchema,
  topicClusterInputSchema,
  updateGenerationSettingsInputSchema,
} from '../schemas/index.js';
import type { AxiosInstance } from 'axios';

const TOOL_INPUT_SHAPES: Record<string, ZodRawShapeCompat> = {
  topic_cluster: topicClusterInputSchema.shape as unknown as ZodRawShapeCompat,
  faq_schema: faqSchemaInputSchema.shape as unknown as ZodRawShapeCompat,
  meta_description: metaDescriptionInputSchema.shape as unknown as ZodRawShapeCompat,
  run_batch: runBatchInputSchema.shape as unknown as ZodRawShapeCompat,
  get_batch_status: getBatchStatusInputSchema.shape as unknown as ZodRawShapeCompat,
  get_article: getArticleInputSchema.shape as unknown as ZodRawShapeCompat,
  export_markdown: exportMarkdownInputSchema.shape as unknown as ZodRawShapeCompat,
  get_generation_settings: getGenerationSettingsInputSchema.shape as unknown as ZodRawShapeCompat,
  update_generation_settings:
    updateGenerationSettingsInputSchema.shape as unknown as ZodRawShapeCompat,
};

function apiBase(): string {
  return (
    process.env.CONTENT_API_BASE_URI?.trim() ||
    process.env.TOPICFORGE_API_BASE_URL?.trim() ||
    'https://api.topicforge.net'
  ).replace(/\/$/, '');
}

function apiClient() {
  const key = process.env.TOPICFORGE_API_KEY?.trim();
  if (!key) {
    throw new Error('TOPICFORGE_API_KEY is required');
  }
  return axios.create({
    baseURL: apiBase(),
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'x-topicforge-client': 'topicforge-mcp',
    },
  });
}

function toolText(data: unknown) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }],
  };
}

async function runTool(client: AxiosInstance, name: string, input: unknown) {
  switch (name) {
    case 'topic_cluster': {
      const parsed = topicClusterInputSchema.parse(input);
      const { data } = await client.post('/v1/mcp/tools/topic-cluster', parsed);
      return toolText(data);
    }
    case 'faq_schema': {
      const parsed = faqSchemaInputSchema.parse(input);
      const { data } = await client.post('/v1/mcp/tools/faq-schema', parsed);
      return toolText(data);
    }
    case 'meta_description': {
      const parsed = metaDescriptionInputSchema.parse(input);
      const { data } = await client.post('/v1/mcp/tools/meta-description', parsed);
      return toolText(data);
    }
    case 'run_batch': {
      const parsed = runBatchInputSchema.parse(input);
      const { data } = await client.post('/v1/jobs', {
        name: parsed.name,
        topics: parsed.topics,
        config: {
          autoApprove: parsed.autoApprove,
          autoPublish: parsed.autoPublish,
          concurrency: parsed.concurrency,
          translateLocales: parsed.translateLocales,
        },
      });
      return toolText(data);
    }
    case 'get_batch_status': {
      const { jobId } = getBatchStatusInputSchema.parse(input);
      const { data } = await client.get(`/v1/jobs/${jobId}`);
      return toolText(data);
    }
    case 'get_article': {
      const { articleId } = getArticleInputSchema.parse(input);
      const { data } = await client.get(`/v1/growth/articles/${articleId}`);
      return toolText(data);
    }
    case 'export_markdown': {
      const { articleId } = exportMarkdownInputSchema.parse(input);
      const { data } = await client.get(`/v1/export/articles/${articleId}`);
      const markdown =
        typeof data === 'object' && data !== null && 'bodyMarkdown' in data
          ? String((data as { bodyMarkdown?: string }).bodyMarkdown ?? '')
          : typeof data === 'string'
            ? data
            : '';
      return toolText({
        articleId,
        markdown,
        slug: typeof data === 'object' && data !== null && 'slug' in data ? data.slug : undefined,
        title: typeof data === 'object' && data !== null && 'title' in data ? data.title : undefined,
      });
    }
    case 'get_generation_settings': {
      getGenerationSettingsInputSchema.parse(input ?? {});
      const { data } = await client.get('/v1/mcp/settings');
      return toolText(data);
    }
    case 'update_generation_settings': {
      const parsed = updateGenerationSettingsInputSchema.parse(input);
      const { data } = await client.patch('/v1/mcp/settings', parsed);
      return toolText(data);
    }
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

async function main() {
  const client = apiClient();

  const server = new McpServer({
    name: 'topicforge',
    version: '1.0.0',
  });

  for (const def of MCP_TOOL_DEFINITIONS) {
    if (def.name === 'request_free_sample' || def.name === 'launch_batch') {
      continue;
    }

    const inputShape = TOOL_INPUT_SHAPES[def.name];
    if (!inputShape) {
      continue;
    }

    const registerTool = server.tool.bind(server) as (
      name: string,
      description: string,
      shape: ZodRawShapeCompat,
      handler: (input: Record<string, unknown>) => ReturnType<typeof runTool>,
    ) => void;

    registerTool(
      def.name,
      def.description,
      inputShape as ZodRawShapeCompat,
      (input) => runTool(client, def.name, input),
    );
  }

  server.resource(
    'topicforge-api',
    'topicforge://api',
    { description: 'TopicForge REST API base URL', mimeType: 'text/plain' },
    async () => ({
      contents: [
        {
          uri: 'topicforge://api',
          mimeType: 'text/plain',
          text: apiBase(),
        },
      ],
    }),
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

void main().catch((error) => {
  console.error(error);
  process.exit(1);
});

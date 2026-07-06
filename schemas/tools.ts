import { z } from 'zod';
import { toJsonSchema } from './json-schema';

export const TOPIC_CLUSTER_COUNT_DEFAULT = 20;
export const TOPIC_CLUSTER_COUNT_MIN = 3;
export const TOPIC_CLUSTER_COUNT_MAX = 100;

export const topicClusterInputSchema = z.object({
  seedTopic: z.string().min(1).max(300).describe('Seed topic to expand into a cluster'),
  industry: z.string().max(120).optional().describe('Optional industry or vertical'),
  topicCount: z
    .number()
    .int()
    .min(TOPIC_CLUSTER_COUNT_MIN)
    .max(TOPIC_CLUSTER_COUNT_MAX)
    .optional()
    .describe(`Number of article topics to generate (default ${TOPIC_CLUSTER_COUNT_DEFAULT})`),
  email: z.string().email().optional().describe('Optional email for follow-up'),
});

export const topicClusterOutputSchema = z.object({
  seedTopic: z.string(),
  clusterName: z.string(),
  topics: z.array(
    z.object({
      title: z.string(),
      slugSuggestion: z.string(),
      icp: z.string(),
      searchIntent: z.string(),
      topicGuidance: z.string(),
    }),
  ),
});

export const faqSchemaInputSchema = z.object({
  topicTitle: z.string().min(1).max(300).describe('Topic or question for FAQ generation'),
  context: z.string().max(2000).optional().describe('Optional background context'),
  email: z.string().email().optional(),
});

export const faqSchemaOutputSchema = z.object({
  topicTitle: z.string(),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })),
  faqJsonLd: z.record(z.unknown()),
  faqJsonLdString: z.string(),
});

export const metaDescriptionInputSchema = z.object({
  title: z.string().min(1).max(300).describe('Page or article title'),
  bodySnippet: z.string().max(2000).optional().describe('Optional body snippet for context'),
  email: z.string().email().optional(),
});

export const metaDescriptionOutputSchema = z.object({
  title: z.string(),
  metaDescription: z.string(),
});

export const batchTopicInputSchema = z.object({
  title: z.string().min(1).describe('Article topic title'),
  slug: z.string().optional(),
  icp: z.string().optional(),
  productAngle: z.string().optional(),
  topicGuidance: z.string().optional(),
});

export const runBatchInputSchema = z.object({
  name: z.string().min(1).max(200).describe('Batch job name'),
  topics: z.array(batchTopicInputSchema).min(1).max(100).describe('Topics to generate'),
  autoApprove: z.boolean().optional().describe('Auto-approve after generation (default true)'),
  autoPublish: z.boolean().optional().describe('Auto-publish after approve (default false)'),
  concurrency: z.number().int().min(1).max(10).optional(),
  translateLocales: z
    .array(z.enum(['es', 'fr', 'de']))
    .optional()
    .describe('Locales to translate into after generation'),
});

export const getBatchStatusInputSchema = z.object({
  jobId: z.string().describe('Batch job ID returned from run_batch'),
});

export const getArticleInputSchema = z.object({
  articleId: z.string().describe('Article ID'),
});

export const exportMarkdownInputSchema = z.object({
  articleId: z.string().describe('Article ID to export'),
});

export const requestFreeSampleInputSchema = z.object({
  email: z.string().email().describe('Contact email'),
  topicTitle: z.string().min(1).max(300).describe('Topic for the sample article'),
  websiteUrl: z.string().url().describe('Your website URL'),
  companyName: z.string().max(200).optional(),
  notes: z.string().max(2000).optional(),
});

export const launchBatchInputSchema = runBatchInputSchema;

export interface McpToolDefinition {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  readOnlyHint?: boolean;
}

export const MCP_TOOL_DEFINITIONS: McpToolDefinition[] = [
  {
    name: 'topic_cluster',
    title: 'Generate topic cluster',
    description:
      'Expand one seed topic into a configurable set of programmatic SEO article ideas with ICP, search intent, and guidance.',
    inputSchema: toJsonSchema(topicClusterInputSchema),
    readOnlyHint: true,
  },
  {
    name: 'faq_schema',
    title: 'Generate FAQ schema',
    description: 'Turn a topic into FAQ questions and FAQPage JSON-LD for answer hub SEO.',
    inputSchema: toJsonSchema(faqSchemaInputSchema),
    readOnlyHint: true,
  },
  {
    name: 'meta_description',
    title: 'Generate meta description',
    description: 'Generate a 150–160 character meta description from a title and optional snippet.',
    inputSchema: toJsonSchema(metaDescriptionInputSchema),
    readOnlyHint: true,
  },
  {
    name: 'run_batch',
    title: 'Run batch job',
    description:
      'Launch a batch job to generate publish-ready articles for multiple topics. Debits workspace credits.',
    inputSchema: toJsonSchema(runBatchInputSchema),
  },
  {
    name: 'get_batch_status',
    title: 'Get batch job status',
    description: 'Poll a batch job for per-item status and completed article previews.',
    inputSchema: toJsonSchema(getBatchStatusInputSchema),
    readOnlyHint: true,
  },
  {
    name: 'get_article',
    title: 'Get article',
    description: 'Fetch a generated article by ID including markdown body and metadata.',
    inputSchema: toJsonSchema(getArticleInputSchema),
    readOnlyHint: true,
  },
  {
    name: 'export_markdown',
    title: 'Export article markdown',
    description: 'Export a generated article as markdown for CMS import.',
    inputSchema: toJsonSchema(exportMarkdownInputSchema),
    readOnlyHint: true,
  },
  {
    name: 'request_free_sample',
    title: 'Request free sample article',
    description:
      'Request a free personalized sample article (one per email, subject to availability).',
    inputSchema: toJsonSchema(requestFreeSampleInputSchema),
  },
  {
    name: 'launch_batch',
    title: 'Launch batch from dashboard',
    description:
      'Launch a batch job from the TopicForge customer dashboard (requires signed-in session).',
    inputSchema: toJsonSchema(launchBatchInputSchema),
  },
];

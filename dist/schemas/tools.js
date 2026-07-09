import { z } from 'zod';
import { toJsonSchema } from './json-schema.js';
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
    topics: z.array(z.object({
        title: z.string(),
        slugSuggestion: z.string(),
        icp: z.string(),
        searchIntent: z.string(),
        topicGuidance: z.string(),
    })),
});
export const faqSchemaInputSchema = z.object({
    topicTitle: z.string().min(1).max(300).describe('Topic or question for FAQ generation'),
    context: z.string().max(2000).optional().describe('Optional background context'),
    email: z.string().email().optional().describe('Optional email for follow-up'),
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
    email: z.string().email().optional().describe('Optional email for follow-up'),
});
export const metaDescriptionOutputSchema = z.object({
    title: z.string(),
    metaDescription: z.string(),
});
export const batchTopicInputSchema = z.object({
    title: z.string().min(1).describe('Article topic title'),
    slug: z.string().optional().describe('Optional URL slug override'),
    icp: z.string().optional().describe('Optional ideal customer profile for this topic'),
    productAngle: z.string().optional().describe('Optional product or offer angle to weave in'),
    topicGuidance: z.string().optional().describe('Optional writer guidance or constraints'),
});
export const runBatchInputSchema = z.object({
    name: z.string().min(1).max(200).describe('Batch job name'),
    topics: z.array(batchTopicInputSchema).min(1).max(100).describe('Topics to generate'),
    autoApprove: z.boolean().optional().describe('Auto-approve after generation (default true)'),
    autoPublish: z.boolean().optional().describe('Auto-publish after approve (default false)'),
    concurrency: z
        .number()
        .int()
        .min(1)
        .max(10)
        .optional()
        .describe('Parallel article workers (default 3, max 10)'),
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
export const getGenerationSettingsInputSchema = z.object({});
export const workspaceGenerationSettingsSchema = z.object({
    voiceProfile: z.string().nullable(),
    defaultAuthorGuidance: z.string().nullable(),
    productFacts: z.string().nullable(),
    bannedPhrases: z.array(z.string()).nullable(),
    updatedAt: z.string().optional(),
});
export const effectiveGenerationSettingsSchema = z.object({
    voiceProfile: z.string(),
    defaultAuthorGuidance: z.string(),
    productFacts: z.string(),
    bannedPhrases: z.array(z.string()),
});
export const getGenerationSettingsOutputSchema = z.object({
    overrides: workspaceGenerationSettingsSchema,
    effective: effectiveGenerationSettingsSchema,
});
export const updateGenerationSettingsInputSchema = z.object({
    voiceProfile: z
        .string()
        .optional()
        .describe('Brand voice profile. Pass empty string to clear workspace override.'),
    defaultAuthorGuidance: z
        .string()
        .optional()
        .describe('Default author guidance for all articles. Empty string clears override.'),
    productFacts: z
        .string()
        .optional()
        .describe('Product facts woven into articles. Empty string clears override.'),
    bannedPhrases: z
        .array(z.string())
        .optional()
        .describe('Additional banned phrases for this workspace. Empty array clears override.'),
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
export const getBatchStatusOutputSchema = z.object({
    jobId: z.string(),
    status: z.string(),
    progress: z.object({
        total: z.number(),
        completed: z.number(),
        failed: z.number(),
    }),
});
export const getArticleOutputSchema = z.object({
    articleId: z.string(),
    title: z.string(),
    markdown: z.string(),
});
export const exportMarkdownOutputSchema = z.object({
    articleId: z.string(),
    markdown: z.string(),
    filename: z.string(),
});
export const runBatchOutputSchema = z.object({
    jobId: z.string(),
    status: z.string(),
    name: z.string(),
});
export const MCP_TOOL_DEFINITIONS = [
    {
        name: 'topic_cluster',
        title: 'Generate topic cluster',
        description: 'Expand one seed topic into a configurable set of programmatic SEO article ideas with ICP, search intent, and guidance.',
        inputSchema: toJsonSchema(topicClusterInputSchema),
        outputSchema: toJsonSchema(topicClusterOutputSchema),
        annotations: { readOnlyHint: true, openWorldHint: true },
    },
    {
        name: 'faq_schema',
        title: 'Generate FAQ schema',
        description: 'Turn a topic into FAQ questions and FAQPage JSON-LD for answer hub SEO.',
        inputSchema: toJsonSchema(faqSchemaInputSchema),
        outputSchema: toJsonSchema(faqSchemaOutputSchema),
        annotations: { readOnlyHint: true, openWorldHint: true },
    },
    {
        name: 'meta_description',
        title: 'Generate meta description',
        description: 'Generate a 150–160 character meta description from a title and optional snippet.',
        inputSchema: toJsonSchema(metaDescriptionInputSchema),
        outputSchema: toJsonSchema(metaDescriptionOutputSchema),
        annotations: { readOnlyHint: true, openWorldHint: true },
    },
    {
        name: 'run_batch',
        title: 'Run batch job',
        description: 'Launch a batch job to generate publish-ready articles for multiple topics. Debits workspace credits.',
        inputSchema: toJsonSchema(runBatchInputSchema),
        outputSchema: toJsonSchema(runBatchOutputSchema),
        annotations: { destructiveHint: true, openWorldHint: true },
    },
    {
        name: 'get_batch_status',
        title: 'Get batch job status',
        description: 'Poll a batch job for per-item status and completed article previews.',
        inputSchema: toJsonSchema(getBatchStatusInputSchema),
        outputSchema: toJsonSchema(getBatchStatusOutputSchema),
        annotations: { readOnlyHint: true, openWorldHint: true },
    },
    {
        name: 'get_article',
        title: 'Get article',
        description: 'Fetch a generated article by ID including markdown body and metadata.',
        inputSchema: toJsonSchema(getArticleInputSchema),
        outputSchema: toJsonSchema(getArticleOutputSchema),
        annotations: { readOnlyHint: true, openWorldHint: true },
    },
    {
        name: 'export_markdown',
        title: 'Export article markdown',
        description: 'Export a generated article as markdown for CMS import.',
        inputSchema: toJsonSchema(exportMarkdownInputSchema),
        outputSchema: toJsonSchema(exportMarkdownOutputSchema),
        annotations: { readOnlyHint: true, openWorldHint: true },
    },
    {
        name: 'get_generation_settings',
        title: 'Get generation settings',
        description: 'Read workspace generation settings (voice profile, product facts, banned phrases) including effective values used for batch jobs.',
        inputSchema: toJsonSchema(getGenerationSettingsInputSchema),
        outputSchema: toJsonSchema(getGenerationSettingsOutputSchema),
        annotations: { readOnlyHint: true, openWorldHint: true },
    },
    {
        name: 'update_generation_settings',
        title: 'Update generation settings',
        description: 'Update workspace generation settings used by run_batch. Pass empty string to clear a text override; empty bannedPhrases array clears phrase overrides.',
        inputSchema: toJsonSchema(updateGenerationSettingsInputSchema),
        outputSchema: toJsonSchema(getGenerationSettingsOutputSchema),
        annotations: { openWorldHint: true },
    },
    {
        name: 'request_free_sample',
        title: 'Request free sample article',
        description: 'Request a free personalized sample article (one per email, subject to availability).',
        inputSchema: toJsonSchema(requestFreeSampleInputSchema),
    },
    {
        name: 'launch_batch',
        title: 'Launch batch from dashboard',
        description: 'Launch a batch job from the TopicForge customer dashboard (requires signed-in session).',
        inputSchema: toJsonSchema(launchBatchInputSchema),
    },
];

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import axios from 'axios';
import { MCP_TOOL_DEFINITIONS, faqSchemaInputSchema, exportMarkdownInputSchema, getArticleInputSchema, getBatchStatusInputSchema, getGenerationSettingsInputSchema, metaDescriptionInputSchema, runBatchInputSchema, topicClusterInputSchema, updateGenerationSettingsInputSchema, } from '../schemas/index.js';
const TOOL_INPUT_SHAPES = {
    topic_cluster: topicClusterInputSchema.shape,
    faq_schema: faqSchemaInputSchema.shape,
    meta_description: metaDescriptionInputSchema.shape,
    run_batch: runBatchInputSchema.shape,
    get_batch_status: getBatchStatusInputSchema.shape,
    get_article: getArticleInputSchema.shape,
    export_markdown: exportMarkdownInputSchema.shape,
    get_generation_settings: getGenerationSettingsInputSchema.shape,
    update_generation_settings: updateGenerationSettingsInputSchema.shape,
};
function apiBase() {
    return (process.env.CONTENT_API_BASE_URI?.trim() ||
        process.env.TOPICFORGE_API_BASE_URL?.trim() ||
        'https://api.topicforge.net').replace(/\/$/, '');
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
function toolText(data) {
    return {
        content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    };
}
async function runTool(client, name, input) {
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
            const markdown = typeof data === 'object' && data !== null && 'bodyMarkdown' in data
                ? String(data.bodyMarkdown ?? '')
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
        const registerTool = server.tool.bind(server);
        registerTool(def.name, def.description, inputShape, (input) => runTool(client, def.name, input));
    }
    server.resource('topicforge-api', 'topicforge://api', { description: 'TopicForge REST API base URL', mimeType: 'text/plain' }, async () => ({
        contents: [
            {
                uri: 'topicforge://api',
                mimeType: 'text/plain',
                text: apiBase(),
            },
        ],
    }));
    const transport = new StdioServerTransport();
    await server.connect(transport);
}
void main().catch((error) => {
    console.error(error);
    process.exit(1);
});

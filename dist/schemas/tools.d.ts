import { z } from 'zod';
export declare const TOPIC_CLUSTER_COUNT_DEFAULT = 20;
export declare const TOPIC_CLUSTER_COUNT_MIN = 3;
export declare const TOPIC_CLUSTER_COUNT_MAX = 100;
export declare const topicClusterInputSchema: z.ZodObject<{
    seedTopic: z.ZodString;
    industry: z.ZodOptional<z.ZodString>;
    topicCount: z.ZodOptional<z.ZodNumber>;
    email: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    seedTopic: string;
    industry?: string | undefined;
    topicCount?: number | undefined;
    email?: string | undefined;
}, {
    seedTopic: string;
    industry?: string | undefined;
    topicCount?: number | undefined;
    email?: string | undefined;
}>;
export declare const topicClusterOutputSchema: z.ZodObject<{
    seedTopic: z.ZodString;
    clusterName: z.ZodString;
    topics: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        slugSuggestion: z.ZodString;
        icp: z.ZodString;
        searchIntent: z.ZodString;
        topicGuidance: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        title: string;
        slugSuggestion: string;
        icp: string;
        searchIntent: string;
        topicGuidance: string;
    }, {
        title: string;
        slugSuggestion: string;
        icp: string;
        searchIntent: string;
        topicGuidance: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    seedTopic: string;
    clusterName: string;
    topics: {
        title: string;
        slugSuggestion: string;
        icp: string;
        searchIntent: string;
        topicGuidance: string;
    }[];
}, {
    seedTopic: string;
    clusterName: string;
    topics: {
        title: string;
        slugSuggestion: string;
        icp: string;
        searchIntent: string;
        topicGuidance: string;
    }[];
}>;
export declare const faqSchemaInputSchema: z.ZodObject<{
    topicTitle: z.ZodString;
    context: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    topicTitle: string;
    email?: string | undefined;
    context?: string | undefined;
}, {
    topicTitle: string;
    email?: string | undefined;
    context?: string | undefined;
}>;
export declare const faqSchemaOutputSchema: z.ZodObject<{
    topicTitle: z.ZodString;
    faqs: z.ZodArray<z.ZodObject<{
        q: z.ZodString;
        a: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        q: string;
        a: string;
    }, {
        q: string;
        a: string;
    }>, "many">;
    faqJsonLd: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    faqJsonLdString: z.ZodString;
}, "strip", z.ZodTypeAny, {
    topicTitle: string;
    faqs: {
        q: string;
        a: string;
    }[];
    faqJsonLd: Record<string, unknown>;
    faqJsonLdString: string;
}, {
    topicTitle: string;
    faqs: {
        q: string;
        a: string;
    }[];
    faqJsonLd: Record<string, unknown>;
    faqJsonLdString: string;
}>;
export declare const metaDescriptionInputSchema: z.ZodObject<{
    title: z.ZodString;
    bodySnippet: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    title: string;
    email?: string | undefined;
    bodySnippet?: string | undefined;
}, {
    title: string;
    email?: string | undefined;
    bodySnippet?: string | undefined;
}>;
export declare const metaDescriptionOutputSchema: z.ZodObject<{
    title: z.ZodString;
    metaDescription: z.ZodString;
}, "strip", z.ZodTypeAny, {
    title: string;
    metaDescription: string;
}, {
    title: string;
    metaDescription: string;
}>;
export declare const batchTopicInputSchema: z.ZodObject<{
    title: z.ZodString;
    slug: z.ZodOptional<z.ZodString>;
    icp: z.ZodOptional<z.ZodString>;
    productAngle: z.ZodOptional<z.ZodString>;
    topicGuidance: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    title: string;
    icp?: string | undefined;
    topicGuidance?: string | undefined;
    slug?: string | undefined;
    productAngle?: string | undefined;
}, {
    title: string;
    icp?: string | undefined;
    topicGuidance?: string | undefined;
    slug?: string | undefined;
    productAngle?: string | undefined;
}>;
export declare const runBatchInputSchema: z.ZodObject<{
    name: z.ZodString;
    topics: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        slug: z.ZodOptional<z.ZodString>;
        icp: z.ZodOptional<z.ZodString>;
        productAngle: z.ZodOptional<z.ZodString>;
        topicGuidance: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }, {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }>, "many">;
    autoApprove: z.ZodOptional<z.ZodBoolean>;
    autoPublish: z.ZodOptional<z.ZodBoolean>;
    concurrency: z.ZodOptional<z.ZodNumber>;
    translateLocales: z.ZodOptional<z.ZodArray<z.ZodEnum<["es", "fr", "de"]>, "many">>;
}, "strip", z.ZodTypeAny, {
    topics: {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }[];
    name: string;
    autoApprove?: boolean | undefined;
    autoPublish?: boolean | undefined;
    concurrency?: number | undefined;
    translateLocales?: ("es" | "fr" | "de")[] | undefined;
}, {
    topics: {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }[];
    name: string;
    autoApprove?: boolean | undefined;
    autoPublish?: boolean | undefined;
    concurrency?: number | undefined;
    translateLocales?: ("es" | "fr" | "de")[] | undefined;
}>;
export declare const getBatchStatusInputSchema: z.ZodObject<{
    jobId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    jobId: string;
}, {
    jobId: string;
}>;
export declare const getArticleInputSchema: z.ZodObject<{
    articleId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    articleId: string;
}, {
    articleId: string;
}>;
export declare const getGenerationSettingsInputSchema: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
export declare const workspaceGenerationSettingsSchema: z.ZodObject<{
    voiceProfile: z.ZodNullable<z.ZodString>;
    defaultAuthorGuidance: z.ZodNullable<z.ZodString>;
    productFacts: z.ZodNullable<z.ZodString>;
    bannedPhrases: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    updatedAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    voiceProfile: string | null;
    defaultAuthorGuidance: string | null;
    productFacts: string | null;
    bannedPhrases: string[] | null;
    updatedAt?: string | undefined;
}, {
    voiceProfile: string | null;
    defaultAuthorGuidance: string | null;
    productFacts: string | null;
    bannedPhrases: string[] | null;
    updatedAt?: string | undefined;
}>;
export declare const effectiveGenerationSettingsSchema: z.ZodObject<{
    voiceProfile: z.ZodString;
    defaultAuthorGuidance: z.ZodString;
    productFacts: z.ZodString;
    bannedPhrases: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    voiceProfile: string;
    defaultAuthorGuidance: string;
    productFacts: string;
    bannedPhrases: string[];
}, {
    voiceProfile: string;
    defaultAuthorGuidance: string;
    productFacts: string;
    bannedPhrases: string[];
}>;
export declare const getGenerationSettingsOutputSchema: z.ZodObject<{
    overrides: z.ZodObject<{
        voiceProfile: z.ZodNullable<z.ZodString>;
        defaultAuthorGuidance: z.ZodNullable<z.ZodString>;
        productFacts: z.ZodNullable<z.ZodString>;
        bannedPhrases: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        voiceProfile: string | null;
        defaultAuthorGuidance: string | null;
        productFacts: string | null;
        bannedPhrases: string[] | null;
        updatedAt?: string | undefined;
    }, {
        voiceProfile: string | null;
        defaultAuthorGuidance: string | null;
        productFacts: string | null;
        bannedPhrases: string[] | null;
        updatedAt?: string | undefined;
    }>;
    effective: z.ZodObject<{
        voiceProfile: z.ZodString;
        defaultAuthorGuidance: z.ZodString;
        productFacts: z.ZodString;
        bannedPhrases: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        voiceProfile: string;
        defaultAuthorGuidance: string;
        productFacts: string;
        bannedPhrases: string[];
    }, {
        voiceProfile: string;
        defaultAuthorGuidance: string;
        productFacts: string;
        bannedPhrases: string[];
    }>;
}, "strip", z.ZodTypeAny, {
    overrides: {
        voiceProfile: string | null;
        defaultAuthorGuidance: string | null;
        productFacts: string | null;
        bannedPhrases: string[] | null;
        updatedAt?: string | undefined;
    };
    effective: {
        voiceProfile: string;
        defaultAuthorGuidance: string;
        productFacts: string;
        bannedPhrases: string[];
    };
}, {
    overrides: {
        voiceProfile: string | null;
        defaultAuthorGuidance: string | null;
        productFacts: string | null;
        bannedPhrases: string[] | null;
        updatedAt?: string | undefined;
    };
    effective: {
        voiceProfile: string;
        defaultAuthorGuidance: string;
        productFacts: string;
        bannedPhrases: string[];
    };
}>;
export declare const updateGenerationSettingsInputSchema: z.ZodObject<{
    voiceProfile: z.ZodOptional<z.ZodString>;
    defaultAuthorGuidance: z.ZodOptional<z.ZodString>;
    productFacts: z.ZodOptional<z.ZodString>;
    bannedPhrases: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    voiceProfile?: string | undefined;
    defaultAuthorGuidance?: string | undefined;
    productFacts?: string | undefined;
    bannedPhrases?: string[] | undefined;
}, {
    voiceProfile?: string | undefined;
    defaultAuthorGuidance?: string | undefined;
    productFacts?: string | undefined;
    bannedPhrases?: string[] | undefined;
}>;
export declare const exportMarkdownInputSchema: z.ZodObject<{
    articleId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    articleId: string;
}, {
    articleId: string;
}>;
export declare const requestFreeSampleInputSchema: z.ZodObject<{
    email: z.ZodString;
    topicTitle: z.ZodString;
    websiteUrl: z.ZodString;
    companyName: z.ZodOptional<z.ZodString>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    topicTitle: string;
    websiteUrl: string;
    companyName?: string | undefined;
    notes?: string | undefined;
}, {
    email: string;
    topicTitle: string;
    websiteUrl: string;
    companyName?: string | undefined;
    notes?: string | undefined;
}>;
export declare const launchBatchInputSchema: z.ZodObject<{
    name: z.ZodString;
    topics: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        slug: z.ZodOptional<z.ZodString>;
        icp: z.ZodOptional<z.ZodString>;
        productAngle: z.ZodOptional<z.ZodString>;
        topicGuidance: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }, {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }>, "many">;
    autoApprove: z.ZodOptional<z.ZodBoolean>;
    autoPublish: z.ZodOptional<z.ZodBoolean>;
    concurrency: z.ZodOptional<z.ZodNumber>;
    translateLocales: z.ZodOptional<z.ZodArray<z.ZodEnum<["es", "fr", "de"]>, "many">>;
}, "strip", z.ZodTypeAny, {
    topics: {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }[];
    name: string;
    autoApprove?: boolean | undefined;
    autoPublish?: boolean | undefined;
    concurrency?: number | undefined;
    translateLocales?: ("es" | "fr" | "de")[] | undefined;
}, {
    topics: {
        title: string;
        icp?: string | undefined;
        topicGuidance?: string | undefined;
        slug?: string | undefined;
        productAngle?: string | undefined;
    }[];
    name: string;
    autoApprove?: boolean | undefined;
    autoPublish?: boolean | undefined;
    concurrency?: number | undefined;
    translateLocales?: ("es" | "fr" | "de")[] | undefined;
}>;
export interface McpToolDefinition {
    name: string;
    title: string;
    description: string;
    inputSchema: Record<string, unknown>;
    outputSchema?: Record<string, unknown>;
    annotations?: {
        readOnlyHint?: boolean;
        destructiveHint?: boolean;
        openWorldHint?: boolean;
    };
    /** @deprecated use annotations.readOnlyHint */
    readOnlyHint?: boolean;
}
export declare const getBatchStatusOutputSchema: z.ZodObject<{
    jobId: z.ZodString;
    status: z.ZodString;
    progress: z.ZodObject<{
        total: z.ZodNumber;
        completed: z.ZodNumber;
        failed: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        total: number;
        completed: number;
        failed: number;
    }, {
        total: number;
        completed: number;
        failed: number;
    }>;
}, "strip", z.ZodTypeAny, {
    status: string;
    jobId: string;
    progress: {
        total: number;
        completed: number;
        failed: number;
    };
}, {
    status: string;
    jobId: string;
    progress: {
        total: number;
        completed: number;
        failed: number;
    };
}>;
export declare const getArticleOutputSchema: z.ZodObject<{
    articleId: z.ZodString;
    title: z.ZodString;
    markdown: z.ZodString;
}, "strip", z.ZodTypeAny, {
    title: string;
    articleId: string;
    markdown: string;
}, {
    title: string;
    articleId: string;
    markdown: string;
}>;
export declare const exportMarkdownOutputSchema: z.ZodObject<{
    articleId: z.ZodString;
    markdown: z.ZodString;
    filename: z.ZodString;
}, "strip", z.ZodTypeAny, {
    articleId: string;
    markdown: string;
    filename: string;
}, {
    articleId: string;
    markdown: string;
    filename: string;
}>;
export declare const runBatchOutputSchema: z.ZodObject<{
    jobId: z.ZodString;
    status: z.ZodString;
    name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: string;
    name: string;
    jobId: string;
}, {
    status: string;
    name: string;
    jobId: string;
}>;
export declare const MCP_TOOL_DEFINITIONS: McpToolDefinition[];

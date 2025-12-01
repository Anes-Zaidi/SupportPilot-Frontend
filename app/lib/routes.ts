const routes = {
    home: "/",
    login: "/signup",
    signup: "/signup",
    DashboardId(business_id: string): string {
        return `/dashboard/${business_id}/copilots`;
    },

    // Knowledge Base
    KnowledgeBase(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/knowledge-base`;
    },
    KnowledgeBaseFiles(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/knowledge-base/files`;
    },
    KnowledgeBaseText(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/knowledge-base/text`;
    },
    KnowledgeBaseWebsite(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/knowledge-base/website`;
    },
    KnowledgeBaseFAQ(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/knowledge-base/faq`;
    },
    KnowledgeBaseNotion(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/knowledge-base/notion`;
    },
    KnowledgeBaseDiscrepancies(
        business_id: string,
        copilot_id: string,
    ): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/knowledge-base/discrepancies`;
    },

    // Ecommerce Integrations
    Integrations(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/integrations`;
    },
    IntegrationsEcommerce(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/integrations/ecommerce`;
    },
    IntegrationsEcommerceShopify(
        business_id: string,
        copilot_id: string,
    ): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/integrations/ecommerce/shopify`;
    },
    IntegrationsEcommerceWooCommerce(
        business_id: string,
        copilot_id: string,
    ): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/integrations/ecommerce/woocommerce`;
    },
    IntegrationsEcommerceYouCan(
        business_id: string,
        copilot_id: string,
    ): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/integrations/ecommerce/youcan`;
    },

    // Deploy
    Deploy(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/deploy`;
    },

    // Copilot Settings
    CopilotSettings(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/agent-settings`;
    },

    // Platforms
    Platforms(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/platforms`;
    },

    // Agent Settings
    AgentSettings(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/agent-settings`;
    },

    // API Keys
    ApiKeys(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/api-keys`;
    },

    // Domains
    Domains(business_id: string, copilot_id: string): string {
        return `/dashboard/${business_id}/copilots/${copilot_id}/domains`;
    },

    PaymentAPI: "/api/payment",
};

export default routes;

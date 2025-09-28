const routes = {
  home: '/',
  login: '/signup',
  signup: '/signup',
  myBusinesses: '/my-businesses',
  DashboardId(id:string): string {return `/my-businesses/dashboard/${id}`},

  // Knowledge Base
  KnowledgeBase(id:string): string {return `/my-businesses/dashboard/${id}/knowledge-base`},
  KnowledgeBaseFiles(id:string): string {return `/my-businesses/dashboard/${id}/knowledge-base/files`},
  KnowledgeBaseText(id:string): string {return `/my-businesses/dashboard/${id}/knowledge-base/text`},
  KnowledgeBaseWebsite(id:string): string {return `/my-businesses/dashboard/${id}/knowledge-base/website`},
  KnowledgeBaseFAQ(id:string): string {return `/my-businesses/dashboard/${id}/knowledge-base/faq`},
  KnowledgeBaseNotion(id:string): string {return `/my-businesses/dashboard/${id}/knowledge-base/notion`},
  KnowledgeBaseDiscrepancies(id:string): string {return `/my-businesses/dashboard/${id}/knowledge-base/discrepancies`},

  // Ecommerce Integrations
  Integrations(id:string): string {return `/my-businesses/dashboard/${id}/integrations`},
  IntegrationsEcommerce(id:string): string {return `/my-businesses/dashboard/${id}/integrations/ecommerce`},
  IntegrationsEcommerceShopify(id:string): string {return `/my-businesses/dashboard/${id}/integrations/ecommerce/shopify`},
  IntegrationsEcommerceWooCommerce(id:string): string {return `/my-businesses/dashboard/${id}/integrations/ecommerce/woocommerce`},
  IntegrationsEcommerceYouCan(id:string): string {return `/my-businesses/dashboard/${id}/integrations/ecommerce/youcan`},

  // Social Integrations
  IntegrationsSocial(id:string): string {return `/my-businesses/dashboard/${id}/integrations/social`},
  IntegrationsSocialFacebook(id:string): string {return `/my-businesses/dashboard/${id}/integrations/social/facebook`},
  IntegrationsSocialInstagram(id:string): string {return `/my-businesses/dashboard/${id}/integrations/social/instagram`},
  IntegrationsSocialWhatsapp(id:string): string {return `/my-businesses/dashboard/${id}/integrations/social/whatsapp`},

  // Actions
  ActionsWebhooks(id:string): string {return `/my-businesses/dashboard/${id}/actions/webhooks`},
  ActionsApi(id:string): string {return `/my-businesses/dashboard/${id}/actions/api`},

  // Deploy
  Deploy(id:string): string {return `/my-businesses/dashboard/${id}/deploy`},

  // Platforms
  Platforms(id:string): string {return `/my-businesses/dashboard/${id}/platforms`},

  // Agent Settings
  AgentSettings(id:string): string {return `/my-businesses/dashboard/${id}/agent-settings`},

  // API Keys
  ApiKeys(id:string): string {return `/my-businesses/dashboard/${id}/api-keys`},

  // Domains
  Domains(id:string): string {return `/my-businesses/dashboard/${id}/domains`},
}

export default routes;
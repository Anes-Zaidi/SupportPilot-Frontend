export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  status: 'available' | 'coming_soon' | 'connected' | 'error';
  category: 'ecommerce' | 'social' | 'other';
  path: string;
  features: string[];
  setupTime: string;
}

export interface CategoryGridProps {
  category: string;
  integrations: Integration[];
  connectedIntegrations: Set<string>;
  businessId: string;
  onConnect: (integration: Integration) => void;
  onManage: (integration: Integration) => void;
  loadingStates: Set<string>;
}

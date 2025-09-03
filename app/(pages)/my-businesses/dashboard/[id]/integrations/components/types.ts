export interface Integration {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    status: 'connected' | 'available' | 'coming_soon' | 'beta';
    category: 'ecommerce' | 'social' | 'other';
    path: string;
    features: string[];
    setupTime: string;
  }
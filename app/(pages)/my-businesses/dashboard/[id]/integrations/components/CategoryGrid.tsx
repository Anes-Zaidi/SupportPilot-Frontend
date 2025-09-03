import IntegrationCard from './IntegrationCard';
import { Integration } from './types';

interface CategoryGridProps {
  category: 'ecommerce' | 'social' | 'other';
  integrations: Integration[];
  connectedIntegrations: Set<string>;
  businessId: string;
}

const CategoryGrid = ({ category, integrations, connectedIntegrations, businessId }: CategoryGridProps) => {
  const categoryIntegrations = integrations.filter((int: Integration) => int.category === category);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categoryIntegrations.map((integration: Integration) => (
        <IntegrationCard 
          key={integration.id} 
          integration={integration} 
          connectedIntegrations={connectedIntegrations}
          id={businessId}
        />
      ))}
    </div>
  );
};

export default CategoryGrid;
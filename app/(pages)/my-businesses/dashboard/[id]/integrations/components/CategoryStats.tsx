import { Integration } from "./types";

interface CategoryStatsProps {
    category: 'ecommerce' | 'social' | 'other';
    integrations: Integration[];
    connectedIntegrations: Set<string>;
  }


export default function CategoryStats({ category, integrations, connectedIntegrations }: CategoryStatsProps) {
    const categoryIntegrations = integrations.filter(int => int.category === category);
    const connected = categoryIntegrations.filter(int => connectedIntegrations.has(int.id)).length;
    const available = categoryIntegrations.filter(int => int.status === 'available').length;
    
    return { total: categoryIntegrations.length, connected, available };
  };
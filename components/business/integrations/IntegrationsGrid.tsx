"use client";

import { useRouter, useParams } from "next/navigation";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import IntegrationCard from "./IntegrationCard";

interface Integration {
  key: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  isConnected: boolean;
  isLoading: boolean;
  connectedPages?: Array<{ id: string; name: string }>;
}

interface IntegrationsGridProps {
  integrations: Integration[];
  onToggleIntegration: (key: string) => void;
}

export default function IntegrationsGrid({
  integrations,
  onToggleIntegration
}: IntegrationsGridProps) {
  const router = useRouter();
  const params = useParams();
  
  const handleViewSetupGuide = () => {
    router.push(`/my-businesses/dashboard/${params?.id}/integrations/setup-guide`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Connect Your Platforms
        </h2>
        <p className="text-gray-600">
          Integrate your social media and messaging platforms to reach customers 
          where they are. Manage all conversations from one place.
        </p>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <IntegrationCard
            key={integration.key}
            name={integration.name}
            description={integration.description}
            icon={integration.icon}
            isConnected={integration.isConnected}
            isLoading={integration.isLoading}
            onToggle={() => onToggleIntegration(integration.key)}
            connectedPages={integration.connectedPages}
            color={integration.color}
          />
        ))}
      </div>

      {/* Help Section */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Need Help Getting Started?
        </h3>
        <p className="text-blue-800 mb-4">
          Follow our step-by-step guides to connect your platforms and start 
          engaging with customers across all channels.
        </p>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={handleViewSetupGuide}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Setup Guide
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-white text-blue-600 text-sm font-medium rounded-lg border border-blue-300 hover:bg-blue-50 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}

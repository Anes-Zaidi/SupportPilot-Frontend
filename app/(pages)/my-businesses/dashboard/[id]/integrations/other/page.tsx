"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowRight, CheckCircle, Code, Webhook } from "lucide-react";
import { BusinessLayout } from "@/components/business";

const otherIntegrations = [
  {
    id: 'api',
    name: 'Custom API',
    description: 'Connect your custom APIs and services',
    icon: <Code className="w-6 h-6" />,
    color: '#6366F1',
    status: 'available',
    features: ['REST API support', 'Custom endpoints', 'Authentication'],
    setupTime: '20 minutes'
  },
  {
    id: 'webhook',
    name: 'Webhooks',
    description: 'Set up webhooks for real-time event notifications',
    icon: <Webhook className="w-6 h-6" />,
    color: '#8B5CF6',
    status: 'available',
    features: ['Real-time events', 'Custom triggers', 'Payload customization'],
    setupTime: '10 minutes'
  }
];

export default function OtherIntegrationsPage() {
  const { id } = useParams() as { id: string };

  return (
    <BusinessLayout
      title="Other Integrations"
      subtitle="Custom APIs, webhooks, and specialized tools"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "Other" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <Zap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Other Integrations</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Connect custom APIs, webhooks, and specialized tools to extend your AI capabilities
          </p>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherIntegrations.map((integration) => (
            <Card key={integration.id} className="transition-all duration-200 hover:shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${integration.color}15`, color: integration.color }}
                    >
                      {integration.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{integration.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{integration.description}</p>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Available
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Key Features</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {integration.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-xs text-gray-500">Setup time: {integration.setupTime}</span>
                    <Button 
                      size="sm"
                      onClick={() => window.location.href = `/my-businesses/dashboard/${id}/integrations/other/${integration.id}`}
                    >
                      Setup
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </BusinessLayout>
  );
}


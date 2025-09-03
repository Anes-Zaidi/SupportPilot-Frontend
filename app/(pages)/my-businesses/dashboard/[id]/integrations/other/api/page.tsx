"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Clock } from "lucide-react";
import { BusinessLayout } from "@/components/business";

export default function CustomAPIIntegrationPage() {
  const { id } = useParams() as { id: string };

  return (
    <BusinessLayout
      title="Custom API Integration"
      subtitle="Connect your custom APIs and services"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "Other", href: `/my-businesses/dashboard/${id}/integrations/other` },
        { label: "Custom API" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
                  <Code className="h-6 w-6 text-white" />
                </div>
                Custom API Integration
              </CardTitle>
              <Badge variant="outline" className="border-indigo-300 text-indigo-700">
                <Clock className="w-3 h-3 mr-1" />
                Coming Soon
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <Code className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                Custom API Integration Coming Soon
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                We're building powerful tools to connect your custom APIs and services 
                with our AI platform.
              </p>
              
              <div className="bg-white rounded-lg p-6 border border-indigo-200 max-w-md mx-auto">
                <h4 className="font-semibold mb-3 text-gray-800">Planned Features:</h4>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li>• REST API endpoint configuration</li>
                  <li>• Custom authentication methods</li>
                  <li>• Request/response mapping</li>
                  <li>• Rate limiting and retry logic</li>
                  <li>• Real-time monitoring and logs</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </BusinessLayout>
  );
}


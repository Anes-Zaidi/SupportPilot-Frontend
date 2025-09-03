"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Store, Clock } from "lucide-react";
import { BusinessLayout } from "@/components/business";

export default function YouCanIntegrationPage() {
  const { id } = useParams() as { id: string };

  return (
    <BusinessLayout
      title="YouCan Integration"
      subtitle="Connect your YouCan store for MENA market integration"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "E-commerce", href: `/my-businesses/dashboard/${id}/integrations/ecommerce` },
        { label: "YouCan" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-lg">
                  <Store className="h-6 w-6 text-white" />
                </div>
                YouCan Integration
              </CardTitle>
              <Badge variant="outline" className="border-orange-300 text-orange-700">
                <Clock className="w-3 h-3 mr-1" />
                Beta
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                <Store className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                YouCan Integration Coming Soon
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                We're working on bringing YouCan integration to provide seamless 
                e-commerce support for the MENA market.
              </p>
              
              <div className="bg-white rounded-lg p-6 border border-orange-200 max-w-md mx-auto">
                <h4 className="font-semibold mb-3 text-gray-800">Planned Features:</h4>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li>• Arabic language support</li>
                  <li>• Local payment method integration</li>
                  <li>• MENA-specific shipping options</li>
                  <li>• Multi-currency support</li>
                  <li>• Real-time product synchronization</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </BusinessLayout>
  );
}

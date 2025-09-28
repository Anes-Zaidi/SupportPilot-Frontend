"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Store, 
  ShoppingCart
} from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";
import CategoryGrid from "../../integrations/components/CategoryGrid";
import { Integration } from "../../integrations/components/types";
import routes from "@/app/lib/routes";


const getIntegrations = (id: string): Integration[] => [
  // E-commerce
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'Connect your Shopify store for real-time product data and order management',
    icon: <Store className="w-6 h-6" />,
    color: '#7AB55C',
    status: 'available',
    category: 'ecommerce',
    path: routes.IntegrationsEcommerceShopify(id),
    features: ['Real-time product sync', 'Order management', 'Inventory tracking'],
    setupTime: '5 minutes'
  },
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    description: 'Connect your WordPress WooCommerce store',
    icon: <ShoppingCart className="w-6 h-6" />,
    color: '#7F54B3',
    status: 'coming_soon',
    category: 'ecommerce',
    path: routes.IntegrationsEcommerceWooCommerce(id),
    features: ['Product catalog sync', 'Order management', 'WordPress integration'],
    setupTime: '10 minutes'
  },
  {
    id: 'youcan',
    name: 'YouCan',
    description: 'Connect your YouCan store for MENA market integration',
    icon: <Store className="w-6 h-6" />,
    color: '#FF6B35',
    status: 'coming_soon',
    category: 'ecommerce',
    path: routes.IntegrationsEcommerceYouCan(id),
    features: ['MENA market focus', 'Arabic support', 'Local payment methods'],
    setupTime: '8 minutes'
  },
  // Social
  {
    id: 'facebook',
    name: 'Facebook',
    description: 'Connect Facebook pages for Messenger customer support',
    icon: <FaFacebook className="w-6 h-6" />,
    color: '#1877F3',
    status: 'available',
    category: 'social',
    path: routes.IntegrationsSocialFacebook(id),
    features: ['Messenger integration', 'Page management', 'Auto-responses'],
    setupTime: '3 minutes'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Manage Instagram DMs and comments automatically',
    icon: <FaInstagram className="w-6 h-6" />,
    color: '#E1306C',
    status: 'available',
    category: 'social',
    path: routes.IntegrationsSocialInstagram(id),
    features: ['DM automation', 'Comment management', 'Story interactions'],
    setupTime: '4 minutes'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    description: 'Provide customer support through WhatsApp Business API',
    icon: <FaWhatsapp className="w-6 h-6" />,
    color: '#25D366',
    status: 'available',
    category: 'social',
    path: routes.IntegrationsSocialWhatsapp(id),
    features: ['Business API', 'Template messages', 'Multi-agent support'],
    setupTime: '15 minutes'
  },
];

export default function IntegrationsPage() {
  const { id } = useParams() as { id: string };
  const [activeTab, setActiveTab] = useState('ecommerce');
  const [connectedIntegrations, setConnectedIntegrations] = useState<Set<string>>(new Set());

  const integrations = getIntegrations(id);

  useEffect(() => {
    // TODO: Fetch actual connection status from API
    // For now, we'll simulate some connected integrations
    setConnectedIntegrations(new Set(['facebook']));
  }, [id]);
  return (
    <BusinessLayout
      title="Integrations"
      subtitle="Connect your platforms to enable AI-powered customer service"
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        

        {/* Integration Categories */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-1 bg-slate-800 border-slate-700">
            <TabsTrigger value="ecommerce" className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400">
              <Store className="w-4 h-4" />
              E-commerce
            </TabsTrigger>
            {/* <TabsTrigger value="other" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Custom Website
            </TabsTrigger> */}
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
          </TabsContent>

          <TabsContent value="ecommerce" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2 text-white">E-commerce Integrations</h2>
              <p className="text-slate-400">Connect your online stores to enable AI-powered customer service</p>
            </div>
            <CategoryGrid 
              category="ecommerce" 
              integrations={integrations} 
              connectedIntegrations={connectedIntegrations}
              businessId={id}
            />
          </TabsContent>

          <TabsContent value="social" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2 text-white">Social Media Integrations</h2>
              <p className="text-slate-400">Engage with customers across social platforms</p>
            </div>
            <CategoryGrid 
              category="social" 
              integrations={integrations} 
              connectedIntegrations={connectedIntegrations}
              businessId={id}
            />
          </TabsContent>

          <TabsContent value="other" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2 text-white">Other Integrations</h2>
              <p className="text-slate-400">Custom APIs, webhooks, and specialized tools</p>
            </div>
            <CategoryGrid 
              category="other" 
              integrations={integrations} 
              connectedIntegrations={connectedIntegrations}
              businessId={id}
            />
          </TabsContent>
        </Tabs>
      </div>
    </BusinessLayout>
  );
}
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Store, 
  ShoppingCart, 
  MessageCircle, 
  Camera, 
  Facebook,
  Zap,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Settings,
  Plug,
  Webhook,
  Code
} from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";
import StatsOverview from "./components/StatsOverview";
import CategoryGrid from "./components/CategoryGrid";
import { Integration } from "./components/types";


const integrations: Integration[] = [
  // E-commerce
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'Connect your Shopify store for real-time product data and order management',
    icon: <Store className="w-6 h-6" />,
    color: '#7AB55C',
    status: 'available',
    category: 'ecommerce',
    path: '/ecommerce/shopify',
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
    path: '/ecommerce/woocommerce',
    features: ['Product catalog sync', 'Order management', 'WordPress integration'],
    setupTime: '10 minutes'
  },
  {
    id: 'youcan',
    name: 'YouCan',
    description: 'Connect your YouCan store for MENA market integration',
    icon: <Store className="w-6 h-6" />,
    color: '#FF6B35',
    status: 'beta',
    category: 'ecommerce',
    path: '/ecommerce/youcan',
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
    path: '/social/facebook',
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
    path: '/social/instagram',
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
    path: '/social/whatsapp',
    features: ['Business API', 'Template messages', 'Multi-agent support'],
    setupTime: '15 minutes'
  },
  // Other
  {
    id: 'api',
    name: 'Custom API',
    description: 'Connect your custom APIs and services',
    icon: <Code className="w-6 h-6" />,
    color: '#6366F1',
    status: 'available',
    category: 'other',
    path: '/other/api',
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
    category: 'other',
    path: '/other/webhook',
    features: ['Real-time events', 'Custom triggers', 'Payload customization'],
    setupTime: '10 minutes'
  }
];

export default function IntegrationsPage() {
  const { id } = useParams() as { id: string };
  const [activeTab, setActiveTab] = useState('overview');
  const [connectedIntegrations, setConnectedIntegrations] = useState<Set<string>>(new Set());

  useEffect(() => {
    // TODO: Fetch actual connection status from API
    // For now, we'll simulate some connected integrations
    setConnectedIntegrations(new Set(['facebook']));
  }, [id]);
  return (
    <BusinessLayout
      title="Integrations"
      subtitle="Connect your platforms to enable AI-powered customer service"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        

        {/* Integration Categories */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="ecommerce" className="flex items-center gap-2">
              <Store className="w-4 h-4" />
              E-commerce
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Social
            </TabsTrigger>
            <TabsTrigger value="other" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Other
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <StatsOverview />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">       
              {/* Quick Setup */}
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Zap className="w-5 h-5" />
                    Quick Setup
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-blue-600">Get started with the most popular integrations</p>
                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start border-blue-300 text-blue-700 hover:bg-blue-50"
                      onClick={() => window.location.href = `/my-businesses/dashboard/${id}/integrations/ecommerce/shopify`}
                    >
                      <Store className="w-4 h-4 mr-2" />
                      Connect Shopify Store
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start border-blue-300 text-blue-700 hover:bg-blue-50"
                      onClick={() => window.location.href = `/my-businesses/dashboard/${id}/integrations/social/facebook`}
                    >
                      <FaFacebook className="w-4 h-4 mr-2" />
                      Connect Facebook Page
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Setup Guide */}
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700">
                    <BookOpen className="w-5 h-5" />
                    Need Help?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-green-600">Get guidance on setting up your integrations</p>
                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
                      onClick={() => window.location.href = `/my-businesses/dashboard/${id}/integrations/setup/guide`}
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Setup Guide
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
                      onClick={() => window.location.href = `/my-businesses/dashboard/${id}/integrations/setup/troubleshoot`}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Troubleshooting
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Facebook integration connected</p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  <div className="text-center py-4 text-gray-500 text-sm">
                    More integrations will show activity here
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ecommerce" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">E-commerce Integrations</h2>
              <p className="text-gray-600">Connect your online stores to enable AI-powered customer service</p>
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
              <h2 className="text-2xl font-bold mb-2">Social Media Integrations</h2>
              <p className="text-gray-600">Engage with customers across social platforms</p>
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
              <h2 className="text-2xl font-bold mb-2">Other Integrations</h2>
              <p className="text-gray-600">Custom APIs, webhooks, and specialized tools</p>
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
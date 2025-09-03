"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Store, 
  ShoppingCart, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  ArrowRight,
  Plug,
  ArrowLeft
} from 'lucide-react';
import { BusinessLayout } from "@/components/business";
import ShopifyIntegration from '../components/ShopifyIntegration';
import WooCommerceIntegration from '../e-commerce/components/WooCommerceIntegration';
import IntegrationDocs from '../e-commerce/components/IntegrationDocs';

interface EcommerceIntegrationsPageProps {
  businessId: string;
}

const integrationPlatforms = [
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'Connect your Shopify store for real-time product data and order management',
    icon: Store,
    status: 'available',
    features: [
      'Real-time product sync',
      'Automated order creation',
      'Inventory management',
      'Customer data access',
      'Multi-store support'
    ],
    pricing: '$99/month per store',
    difficulty: 'Easy',
    setupTime: '5 minutes'
  },
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    description: 'Connect your WordPress WooCommerce store for seamless e-commerce integration',
    icon: ShoppingCart,
    status: 'coming_soon',
    features: [
      'WordPress integration',
      'Product catalog sync',
      'Order management',
      'Customer support',
      'Plugin compatibility'
    ],
    pricing: '$79/month per store',
    difficulty: 'Medium',
    setupTime: '10 minutes'
  },
  {
    id: 'youcan',
    name: 'YouCan',
    description: 'Connect your YouCan store for MENA market e-commerce support',
    icon: Store,
    status: 'beta',
    features: [
      'MENA market focus',
      'Arabic language support',
      'Local payment gateways',
      'Regional shipping',
      'Multi-currency support'
    ],
    pricing: '$89/month per store',
    difficulty: 'Easy',
    setupTime: '8 minutes'
  }
];

export default function EcommerceIntegrationsPage({ businessId }: EcommerceIntegrationsPageProps) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const tab = searchParams?.get('tab');
    if (tab && ['shopify', 'woocommerce', 'youcan'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-100 text-green-800 border-green-300"><CheckCircle className="w-3 h-3 mr-1" />Available</Badge>;
      case 'coming_soon':
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" />Coming Soon</Badge>;
      case 'beta':
        return <Badge variant="outline" className="border-orange-300 text-orange-700"><AlertCircle className="w-3 h-3 mr-1" />Beta</Badge>;
      default:
        return null;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const PlatformCard = ({ platform }: { platform: typeof integrationPlatforms[0] }) => {
    const Icon = platform.icon;
    const isDisabled = platform.status === 'coming_soon';

    return (
      <Card className="transition-all duration-200 hover:shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Icon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg">{platform.name}</CardTitle>
                <p className="text-sm text-gray-600 mt-1">{platform.description}</p>
              </div>
            </div>
            {getStatusBadge(platform.status)}
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Key Features</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                {platform.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-3">
              <div className="flex items-center gap-4">
                <span>Setup: {platform.setupTime}</span>
                <Badge className={getDifficultyColor(platform.difficulty)}>
                  {platform.difficulty}
                </Badge>
              </div>
              <span className="font-medium">{platform.pricing}</span>
            </div>
            
            <Button 
              size="sm"
              disabled={isDisabled}
              onClick={() => setActiveTab(platform.id)}
              className="w-full"
            >
              {isDisabled ? 'Coming Soon' : 'Configure'}
              <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <BusinessLayout
      title="E-commerce Integrations"
      subtitle="Connect your online stores to enable AI-powered customer service"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${businessId}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${businessId}/integrations` },
        { label: "E-commerce" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Back to Integrations */}
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => window.location.href = `/my-businesses/dashboard/${businessId}/integrations`}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Integrations
        </Button>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Plug className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="shopify" className="flex items-center gap-2">
              <Store className="w-4 h-4" />
              Shopify
            </TabsTrigger>
            <TabsTrigger value="woocommerce" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              WooCommerce
            </TabsTrigger>
            <TabsTrigger value="youcan" className="flex items-center gap-2">
              <Store className="w-4 h-4" />
              YouCan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <Store className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">E-commerce Integrations</h1>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Connect your online stores to provide seamless AI-powered customer service across all your sales channels
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrationPlatforms.map((platform) => (
                <PlatformCard key={platform.id} platform={platform} />
              ))}
            </div>

            <div className="mt-12">
              <IntegrationDocs />
            </div>
          </TabsContent>

          <TabsContent value="shopify" className="space-y-6">
            <ShopifyIntegration businessId={businessId} />
          </TabsContent>

          <TabsContent value="woocommerce" className="space-y-6">
            <WooCommerceIntegration businessId={businessId} />
          </TabsContent>

          <TabsContent value="youcan" className="space-y-6">
            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-lg">
                    <Store className="h-6 w-6 text-white" />
                  </div>
                  YouCan Integration
                  <Badge variant="outline" className="border-orange-300 text-orange-700 ml-auto">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Beta
                  </Badge>
                </CardTitle>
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
          </TabsContent>
        </Tabs>
      </div>
    </BusinessLayout>
  );
}

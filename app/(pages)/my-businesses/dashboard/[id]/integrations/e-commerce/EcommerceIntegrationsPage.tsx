"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Store, 
  ShoppingCart, 
  Zap, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  ArrowRight,
  BookOpen,
  Settings,
  Plug,
  ArrowLeft
} from 'lucide-react';
import { BusinessLayout, LoadingSpinner } from "@/components/business";
import ShopifyIntegration from '../components/ShopifyIntegration';
import WooCommerceIntegration from './components/WooCommerceIntegration';
import IntegrationDocs from './components/IntegrationDocs';
import { useEcommerceIntegration } from '@/app/hooks/useEcommerceIntegration';
import { useTranslation } from 'react-i18next';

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
    description: 'Connect your WordPress WooCommerce store (Coming Soon)',
    icon: ShoppingCart,
    status: 'coming_soon',
    features: [
      'Product catalog sync',
      'Order management',
      'Customer support',
      'Inventory tracking',
      'WordPress integration'
    ],
    pricing: '$99/month per store',
    difficulty: 'Medium',
    setupTime: '10 minutes'
  }
];

export default function EcommerceIntegrationsPage({ businessId }: EcommerceIntegrationsPageProps) {
  const { t } = useTranslation('integrations');
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const integrationStatus = useEcommerceIntegration(businessId);

  useEffect(() => {
    // Set initial tab from URL params
    const tab = searchParams?.get('tab');
    if (tab && ['shopify', 'woocommerce', 'docs'].includes(tab)) {
      setActiveTab(tab);
    }
    
    // Simulate loading time
    setTimeout(() => setIsLoading(false), 1000);
  }, [searchParams]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Available</Badge>;
      case 'coming_soon':
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" />Coming Soon</Badge>;
      case 'beta':
        return <Badge variant="outline"><AlertCircle className="w-3 h-3 mr-1" />Beta</Badge>;
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <BusinessLayout
        title={t('ecommerce.title')}
        subtitle={t('ecommerce.subtitle')}
        breadcrumbs={[
          { label: "My Business", href: "/my-businesses" },
          { label: "Dashboard", href: `/my-businesses/dashboard/${businessId}` },
          { label: "Integrations", href: `/my-businesses/dashboard/${businessId}/integrations` },
          { label: "E-commerce" }
        ]}
        className="p-4 sm:p-6 lg:p-8"
      >
        <div className="max-w-4xl mx-auto">
          <Card className="text-center py-12">
            <LoadingSpinner size="lg" text={t('common.loading')} />
          </Card>
        </div>
      </BusinessLayout>
    );
  }

  return (
    <BusinessLayout
      title={t('ecommerce.title')}
      subtitle={t('ecommerce.subtitle')}
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${businessId}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${businessId}/integrations` },
        { label: "E-commerce" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Back Button */}
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            onClick={() => window.location.href = `/my-businesses/dashboard/${businessId}/integrations`}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToIntegrations')}
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('ecommerce.title')}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('ecommerce.subtitle')}
          </p>
        </div>

        {/* Integration Status Alert */}
        {integrationStatus.hasEcommerceIntegration ? (
          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              {t('ecommerce.connectedAlert', { platform: integrationStatus.currentPlatform })}
            </AlertDescription>
          </Alert>
        ) : (
          <Alert>
            <Zap className="h-4 w-4" />
            <AlertDescription>
              {t('ecommerce.getStartedAlert')}
            </AlertDescription>
          </Alert>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">{t('common.overview')}</TabsTrigger>
            <TabsTrigger value="shopify">{t('ecommerce.platforms.shopify.name')}</TabsTrigger>
            <TabsTrigger value="woocommerce">{t('ecommerce.platforms.woocommerce.name')}</TabsTrigger>
            <TabsTrigger value="docs">{t('common.documentation')}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {integrationPlatforms.map((platform) => {
                const IconComponent = platform.icon;
                const isCurrentPlatform = integrationStatus.currentPlatform === platform.id;
                const isBlocked = integrationStatus.hasEcommerceIntegration && !isCurrentPlatform;
                
                return (
                  <Card key={platform.id} className={`relative ${
                    platform.status !== 'available' || isBlocked ? 'opacity-75' : ''
                  }`}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <IconComponent className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{platform.name}</CardTitle>
                            <div className="flex items-center gap-2">
                              {getStatusBadge(platform.status)}
                              {isCurrentPlatform && (
                                <Badge className="bg-green-100 text-green-800">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Connected
                                </Badge>
                              )}
                              {isBlocked && (
                                <Badge variant="destructive">
                                  <AlertCircle className="w-3 h-3 mr-1" />
                                  Blocked
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">{platform.description}</p>
                      
                      {/* Features */}
                      <div>
                        <h4 className="font-medium mb-2">Features:</h4>
                        <ul className="space-y-1">
                          {platform.features.slice(0, 3).map((feature, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                          {platform.features.length > 3 && (
                            <li className="text-sm text-gray-500">
                              +{platform.features.length - 3} more features
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* Metadata */}
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Pricing:</span>
                          <p className="font-medium">{platform.pricing}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Difficulty:</span>
                          <p className="font-medium">{platform.difficulty}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Setup Time:</span>
                          <p className="font-medium">{platform.setupTime}</p>
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="pt-2">
                        {platform.status === 'available' ? (
                          isBlocked ? (
                            <Button variant="outline" disabled className="w-full">
                              <AlertCircle className="w-4 h-4 mr-2" />
                              Another Platform Connected
                            </Button>
                          ) : (
                            <Button 
                              onClick={() => setActiveTab(platform.id)}
                              className="w-full"
                              variant={isCurrentPlatform ? "default" : "outline"}
                            >
                              <Settings className="w-4 h-4 mr-2" />
                              {isCurrentPlatform ? 'Manage' : 'Configure'} {platform.name}
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          )
                        ) : (
                          <Button variant="outline" disabled className="w-full">
                            <Clock className="w-4 h-4 mr-2" />
                            Coming Soon
                          </Button>
                        )}
                      </div>
                    </CardContent>
                    
                    {/* Coming Soon Overlay */}
                    {platform.status === 'coming_soon' && (
                      <div className="absolute inset-0 bg-gray-50/80 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <Clock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="font-medium text-gray-600">Coming Soon</p>
                          <p className="text-sm text-gray-500">We're working on this integration</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Blocked Platform Overlay */}
                    {isBlocked && (
                      <div className="absolute inset-0 bg-red-50/80 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
                          <p className="font-medium text-red-600">Platform Blocked</p>
                          <p className="text-sm text-red-500">
                            Disconnect {integrationStatus.currentPlatform} first
                          </p>
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>

            {/* Benefits Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plug className="w-5 h-5" />
                  Why Connect Your Store?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Zap className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-medium mb-2">Real-Time Data</h3>
                    <p className="text-sm text-gray-600">
                      Your AI assistant has instant access to current inventory, pricing, and product information.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-medium mb-2">Automated Orders</h3>
                    <p className="text-sm text-gray-600">
                      Customers can place orders directly through chat conversations, reducing manual work.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Store className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-medium mb-2">Better Experience</h3>
                    <p className="text-sm text-gray-600">
                      Provide accurate product recommendations and instant order status updates.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shopify Tab */}
          <TabsContent value="shopify">
            <ShopifyIntegration businessId={businessId} />
          </TabsContent>

          {/* WooCommerce Tab */}
          <TabsContent value="woocommerce">
            <WooCommerceIntegration businessId={businessId} />
          </TabsContent>

          {/* Documentation Tab */}
          <TabsContent value="docs">
            <IntegrationDocs />
          </TabsContent>
        </Tabs>
      </div>
    </BusinessLayout>
  );
}

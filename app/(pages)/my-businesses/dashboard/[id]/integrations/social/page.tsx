"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { MessageCircle, ArrowRight, CheckCircle, AlertCircle, Info } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";
import { useTranslation } from "react-i18next";

const socialPlatforms = [
  {
    id: 'facebook',
    name: 'Facebook',
    description: 'Connect Facebook pages for Messenger customer support',
    icon: <FaFacebook className="w-6 h-6" />,
    color: '#1877F3',
    status: 'available',
    features: ['Messenger integration', 'Page management', 'Auto-responses'],
    setupTime: '3 minutes',
    requirements: ['Facebook Business Page', 'Admin access to page']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Manage Instagram DMs and comments automatically',
    icon: <FaInstagram className="w-6 h-6" />,
    color: '#E1306C',
    status: 'available',
    features: ['DM automation', 'Comment management', 'Story interactions'],
    setupTime: '4 minutes',
    requirements: ['Instagram Business Account', 'Connected to Facebook Page']
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    description: 'Provide customer support through WhatsApp Business API',
    icon: <FaWhatsapp className="w-6 h-6" />,
    color: '#25D366',
    status: 'available',
    features: ['Business API', 'Template messages', 'Multi-agent support'],
    setupTime: '15 minutes',
    requirements: ['WhatsApp Business Account', 'Phone number verification']
  }
];

export default function SocialIntegrationsPage() {
  const { id } = useParams() as { id: string };
  const { t } = useTranslation('integrations');

  return (
    <BusinessLayout
      title="Social Media Integrations"
      subtitle="Connect your social media platforms for customer engagement"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "Social Media" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
            <MessageCircle className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Social Media Integrations</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Connect your social media platforms to provide seamless customer support across all channels
          </p>
        </div>

        {/* Important Information */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Important:</strong> You can only connect one page per platform per business. 
            For Instagram, you need to connect through Facebook first since Instagram accounts are linked to Facebook Pages.
          </AlertDescription>
        </Alert>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialPlatforms.map((platform) => (
            <Card key={platform.id} className="transition-all duration-200 hover:shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: `${platform.color}15`, color: platform.color }}
                    >
                      {platform.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{platform.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{platform.description}</p>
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
                      {platform.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Requirements</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {platform.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <AlertCircle className="w-3 h-3 text-orange-500" />
                          {requirement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Setup time: {platform.setupTime}</span>
                    <Button 
                      size="sm" 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        if (platform.id === 'facebook') {
                          window.location.href = `${process.env.NEXT_PUBLIC_AI_API_URL}/auth/facebook/login?business_id=${id}&type=facebook`;
                        } else if (platform.id === 'instagram') {
                          
                          window.location.href = `${process.env.NEXT_PUBLIC_AI_API_URL}/auth/facebook/login?business_id=${id}&type=instagram`;
                        }
                      }}
                    >
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Setup Instructions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              How to Connect Your Social Media
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Facebook</h4>
                <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
                  <li>Click "Get Started" on Facebook integration</li>
                  <li>Login with your Facebook account</li>
                  <li>Grant permissions for pages</li>
                  <li>Select which pages to connect</li>
                </ol>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Instagram</h4>
                <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
                  <li>Click "Get Started" on Instagram integration</li>
                  <li>Login with your Facebook account (Instagram uses Facebook OAuth)</li>
                  <li>Grant permissions for pages and Instagram</li>
                  <li>Select Facebook pages with Instagram accounts</li>
                  <li>Choose which Instagram accounts to connect</li>
                </ol>
              </div>
            </div>
            
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Note:</strong> Instagram accounts must be connected to Facebook Pages. 
                If you don't see Instagram options, make sure your Instagram account is converted to a Business account 
                and connected to your Facebook Page.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </BusinessLayout>
  );
}

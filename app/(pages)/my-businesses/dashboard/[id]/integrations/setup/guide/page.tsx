"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  CheckCircle, 
  ArrowRight, 
  Store, 
  MessageCircle,
  Zap,
  Clock
} from "lucide-react";
import { FaFacebook, FaShopify } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";

const setupSteps = [
  {
    id: 'choose-platform',
    title: 'Choose Your Platform',
    description: 'Select the platforms you want to integrate',
    icon: <Zap className="w-5 h-5" />,
    color: 'blue',
    estimatedTime: '1 minute'
  },
  {
    id: 'get-credentials',
    title: 'Get API Credentials',
    description: 'Obtain necessary API keys and access tokens',
    icon: <BookOpen className="w-5 h-5" />,
    color: 'green',
    estimatedTime: '5-10 minutes'
  },
  {
    id: 'connect-platform',
    title: 'Connect Platform',
    description: 'Enter credentials and test the connection',
    icon: <CheckCircle className="w-5 h-5" />,
    color: 'purple',
    estimatedTime: '2-3 minutes'
  },
  {
    id: 'configure-settings',
    title: 'Configure Settings',
    description: 'Customize your integration preferences',
    icon: <Store className="w-5 h-5" />,
    color: 'orange',
    estimatedTime: '3-5 minutes'
  }
];

const platformGuides = [
  {
    name: 'Shopify',
    icon: <Store className="w-6 h-6" />,
    color: '#7AB55C',
    difficulty: 'Easy',
    time: '5 minutes',
    path: '/ecommerce/shopify',
    steps: [
      'Go to your Shopify admin panel',
      'Navigate to Apps → Develop apps',
      'Create a new private app',
      'Generate Admin API access token',
      'Copy your store URL and token'
    ]
  },
  {
    name: 'Facebook',
    icon: <FaFacebook className="w-6 h-6" />,
    color: '#1877F3',
    difficulty: 'Easy',
    time: '3 minutes',
    path: '/social/facebook',
    steps: [
      'Click "Connect with Facebook"',
      'Log in to your Facebook account',
      'Select the page to connect',
      'Grant necessary permissions',
      'Complete the connection'
    ]
  }
];

export default function SetupGuidePage() {
  const { id } = useParams();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <BusinessLayout
      title="Integration Setup Guide"
      subtitle="Step-by-step instructions to connect your platforms"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "Setup Guide" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* General Setup Process */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              General Setup Process
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {setupSteps.map((step, index) => (
                <div key={step.id} className="relative">
                  <Card className={`bg-gradient-to-br from-${step.color}-50 to-${step.color}-100 border-${step.color}-200`}>
                    <CardContent className="p-4 text-center">
                      <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 rounded-full flex items-center justify-center text-white`}>
                        {step.icon}
                      </div>
                      <h3 className="font-semibold text-sm mb-2">{step.title}</h3>
                      <p className="text-xs text-gray-600 mb-2">{step.description}</p>
                      <Badge variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {step.estimatedTime}
                      </Badge>
                    </CardContent>
                  </Card>
                  {index < setupSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Platform-Specific Guides */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Platform-Specific Guides</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {platformGuides.map((platform) => (
              <Card key={platform.name} className="transition-all duration-200 hover:shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="p-3 rounded-lg"
                        style={{ backgroundColor: `${platform.color}15`, color: platform.color }}
                      >
                        {platform.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{platform.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getDifficultyColor(platform.difficulty)}>
                            {platform.difficulty}
                          </Badge>
                          <Badge variant="outline">
                            <Clock className="w-3 h-3 mr-1" />
                            {platform.time}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Setup Steps</h4>
                      <ol className="text-xs text-gray-600 space-y-1">
                        {platform.steps.map((step, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="bg-gray-200 text-gray-700 rounded-full w-4 h-4 flex items-center justify-center text-xs font-medium mt-0.5">
                              {index + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                    
                    <Button 
                      size="sm"
                      className="w-full"
                      onClick={() => window.location.href = `/my-businesses/dashboard/${id}/integrations${platform.path}`}
                    >
                      Start Setup
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
}

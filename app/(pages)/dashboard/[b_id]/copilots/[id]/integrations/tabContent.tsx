"use client";

import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, AlertCircle, Info, Globe, Code, Copy, MessageCircle, ServerCog, Rocket, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useState, useEffect } from "react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import routes from "@/app/lib/routes";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { getBetaAccessStatus, requestBetaAccess } from "./actions";
import { logger } from "@/app/core";
import SuccessModal from "@/components/SuccessModal";

interface WebWidgetSectionProps {
  webWidget: {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    status: string;
    features: string[];
    requirements: string[];
  };
  b_id: string;
  id: string;
  widgetCode: string;
  showWidgetCode: boolean;
  setShowWidgetCode: (show: boolean) => void;
  copied: boolean;
  copyToClipboard: () => void;
}

export function WebWidgetSection({
  webWidget,
  b_id,
  id,
  widgetCode,
  showWidgetCode,
  setShowWidgetCode,
  copied,
  copyToClipboard,
}: WebWidgetSectionProps) {
  return (
        <TabsContent value="webwidget" className="space-y-6 mt-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2 text-white">Web Widget</h2>
            <p className="text-slate-400">Embed a chat widget directly on your website</p>
          </div>
          <Card className="max-w-4xl mx-auto bg-slate-800 border-slate-700">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${webWidget.color}15`, color: webWidget.color }}
                  >
                    {webWidget.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-white">{webWidget.name}</CardTitle>
                    <p className="text-slate-400 mt-1">{webWidget.description}</p>
                  </div>
                </div>
                <Badge className="bg-green-600 text-white border-green-500">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Available
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-white mb-2">Key Features</h4>
                  <ul className="text-sm text-slate-400 space-y-1">
                    {webWidget.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-white mb-2">Requirements</h4>
                  <ul className="text-sm text-slate-400 space-y-1">
                    {webWidget.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <AlertCircle className="w-3 h-3 text-orange-500" />
                        {requirement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Domain Setup Notice */}
              <Alert className="bg-red-900/20 border-red-600">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                <AlertDescription className="text-blue-200">
              <strong className="text-red-600/90">Important:</strong> Before using the chat widget, you must set up your domain in the <a href={routes.Domains(b_id, id)} className="underline"><strong>Domain section.</strong></a> The chat widget needs to know which domain it's being used on to function properly. Make sure to add your website's domain (e.g., "example.com") before embedding the widget code.
                </AlertDescription>
              </Alert>
              <div className="border-t border-slate-700 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-medium text-white">Integration Code</h4>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setShowWidgetCode(!showWidgetCode)}
                      className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
                    >
                      <Code className="w-4 h-4 mr-2" />
                      {showWidgetCode ? 'Hide Code' : 'Show Code'}
                    </Button>
                    {showWidgetCode && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={copyToClipboard}
                        className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        {copied ? 'Copied!' : 'Copy'}
                      </Button>
                    )}
                  </div>
                </div>
                
                {showWidgetCode && (
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto border border-slate-700">
                    <pre>{widgetCode}</pre>
                  </div>
                )}
                
                <div className="mt-4 p-4 bg-slate-700 rounded-lg border border-slate-600">
                  <h5 className="text-sm font-medium text-white mb-2">How to install:</h5>
                  <ol className="text-sm text-slate-300 space-y-1 list-decimal list-inside">
                    <li>Set up your domain in the <a href={routes.Domains(b_id, id)} className="text-blue-400 hover:text-blue-300 underline">Domain section</a> (e.g., "example.com")</li>
                    <li>Copy the integration code above</li>
                    <li>Replace <code className="bg-slate-800 px-1 rounded">YOUR_API_TOKEN_HERE</code> with your actual API token</li>
                    <li>Paste the code before the closing <code className="bg-slate-800 px-1 rounded">&lt;/head&gt;</code> tag on your website</li>
                    <li>The chat widget will appear automatically on your site</li>
                    <li>Customize colors, messages, and behavior by modifying the configuration object</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
  );
}

interface SocialMediaSectionProps {
  socialPlatforms: Array<{
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    status: string;
    features: string[];
    requirements: string[];
    setupTime: string;
  }>;
  id: string;
}

export function SocialMediaSection({ socialPlatforms, id }: SocialMediaSectionProps) {
  const [betaAccessGranted, setBetaAccessGranted] = useState<boolean | null>(null);
  const [requestedBetaAccess, setRequestedBetaAccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRequesting, setIsRequesting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const fetchBetaAccess = async () => {
      try {
        const user = await getCurrentSupabaseUser();
        if (user) {
          const result = await getBetaAccessStatus(user.id);
          if (result.success && result.data) {
            setBetaAccessGranted(result.data.betaAccessGranted);
            setRequestedBetaAccess(result.data.requestedBetaAccess);
          }
        }
      } catch (error) {
        logger.error('Error fetching beta access status:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBetaAccess();
  }, []);

  const handleRequestBetaAccess = async () => {
    const user = await getCurrentSupabaseUser();
    if (!user) return;

    setIsRequesting(true);
    try {
      const result = await requestBetaAccess(user.id);
      if (result.success) {
        setRequestedBetaAccess(true);
        setShowSuccessModal(true);
      } else {
        logger.error('Failed to request beta access:', result.error);
      }
    } catch (error) {
      logger.error('Error requesting beta access:', error);
    } finally {
      setIsRequesting(false);
    }
  };

  return (
    <TabsContent value="social" className="space-y-6 mt-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2 text-white">Social Media Platforms</h2>
        <p className="text-slate-400">Connect your social media accounts for customer support</p>
      </div>

      {/* Beta Access Notice */}
      {!isLoading && betaAccessGranted === false && (
        <Alert className="bg-yellow-900/20 border-yellow-600">
          <Lock className="w-4 h-4 text-yellow-500" />
          <AlertDescription className="text-yellow-200">
            <div className="space-y-3">
              <div>
                <strong className="text-yellow-400">Beta Access Required:</strong> Social media integrations (Facebook, Instagram, WhatsApp) are currently in beta. You need beta access to use these features.
              </div>
              {!requestedBetaAccess ? (
                <Button
                  onClick={handleRequestBetaAccess}
                  disabled={isRequesting}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  size="sm"
                >
                  <Rocket className="w-4 h-4 mr-2" />
                  {isRequesting ? 'Requesting...' : 'Request Beta Access'}
                </Button>
              ) : (
                <div className="text-sm text-yellow-300">
                  ✓ Your beta access request has been submitted. We'll review your request and notify you once access is granted.
                </div>
              )}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Loading state for integrations */}
      {isLoading && (
        <div className="text-center py-8">
          <div className="text-slate-400">Loading integrations...</div>
        </div>
      )}

      {/* Integration Cards */}
      {!isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialPlatforms.map((platform) => (
            <Card key={platform.id} className="transition-all duration-200 hover:shadow-lg bg-slate-800 border-slate-700">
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
                      <CardTitle className="text-lg text-white">{platform.name}</CardTitle>
                      <p className="text-sm text-slate-400 mt-1">{platform.description}</p>
                    </div>
                  </div>
                  <Badge className={platform.status === 'available' || platform.status === 'available for testers only' ? "bg-green-600 text-white border-green-500" : "bg-blue-600 text-white border-blue-500"}>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {platform.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-white mb-2">Key Features</h4>
                    <ul className="text-xs text-slate-400 space-y-1">
                      {platform.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-white mb-2">Requirements</h4>
                    <ul className="text-xs text-slate-400 space-y-1">
                      {platform.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <AlertCircle className="w-3 h-3 text-orange-500" />
                          {requirement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Setup time: {platform.setupTime}</span>
                    <Button 
                      size="sm" 
                      disabled={platform.status === 'coming soon' || (betaAccessGranted === false)}
                      className="bg-blue-600 hover:bg-blue-700 text-white disabled:bg-slate-600 disabled:text-slate-400 disabled:cursor-not-allowed"
                      onClick={() => {
                        if (platform.id === 'facebook') {
                          window.location.href = `${process.env.NEXT_PUBLIC_AI_API_URL}api/v1/auth/facebook/login?business_id=${id}&type=facebook`;
                        } else if (platform.id === 'instagram') {
                          window.location.href = `${process.env.NEXT_PUBLIC_AI_API_URL}api/v1/auth/facebook/login?business_id=${id}&type=instagram`;
                        } else if (platform.id === 'whatsapp') {
                          window.location.href = `${process.env.NEXT_PUBLIC_AI_API_URL}api/v1/auth/facebook/login?business_id=${id}&type=whatsapp`;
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
      )}

      <SuccessModal 
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        type="beta-access"
      />

      {/* Setup Instructions for Social Media */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Info className="w-5 h-5 text-blue-400" />
            Setup Instructions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                <FaFacebook className="w-4 h-4 text-blue-400" />
                Facebook
              </h4>
              <ol className="text-sm text-slate-400 space-y-2 list-decimal list-inside">
                <li>Click "Get Started" on Facebook integration</li>
                <li>Login with your Facebook account</li>
                <li>Grant permissions for pages</li>
                <li>Select which pages to connect</li>
              </ol>
            </div>
          </div>
        </CardContent>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                <FaInstagram className="w-4 h-4 text-red-400" />
                Instagram
              </h4>
              <ol className="text-sm text-slate-400 space-y-2 list-decimal list-inside">
                <li>Click "Get Started" on Instagram integration</li>
                <li>Login with your Instagram account</li>
                <li>Grant permissions for accounts</li>
                <li>Select which accounts to connect</li>
              </ol>
            </div>
          </div>
        </CardContent>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                <FaWhatsapp className="w-4 h-4 text-green-400" />
                WhatsApp
              </h4>
              <ol className="text-sm text-slate-400 space-y-2 list-decimal list-inside">
                <li>Click "Get Started" on WhatsApp integration</li>
                <li>Login with your Facebook page that is connected to your WhatsApp business account</li>
                <li>Grant permissions for accounts</li>
                <li>Select which accounts to connect</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </TabsContent>
  );
}

interface ApiSectionProps {
  b_id: string;
  id: string;
  apiBaseUrl: string;
}

export function ApiSection({ b_id, id, apiBaseUrl }: ApiSectionProps) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedExample, setCopiedExample] = useState(false);

  const apiEndpoint = `${apiBaseUrl}api/v1/generate-message/`;
  
  const curlExample = `curl -X POST "${apiEndpoint}" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: YOUR_API_TOKEN_HERE" \\
  -d '{
    "message": "What products do you have?",
    "copilot_id": "${id}",
    "sender_id" : "2828737278287"
  }'`;

  const javascriptExample = `// Using fetch API
const response = await fetch("${apiEndpoint}", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "YOUR_API_TOKEN_HERE"
  },
  body: JSON.stringify({
    message: "What products do you have?",
    copilot_id: "${id}",
    sender_id : "2828737278287"
  })
});

const data = await response.json();

if (data.success) {
  console.log("Reply:", data.data.reply);
} else {
  console.error("Error:", data.error);
}`;

  const pythonExample = `import requests

url = "${apiEndpoint}"
headers = {
    "Content-Type": "application/json",
    "x-api-key": "YOUR_API_TOKEN_HERE"
}
payload = {
    "message": "What products do you have?",
    "copilot_id": "${id}"
    "sender_id" : "2828737278287"
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()

if data.get("success"):
    print("Reply:", data["data"]["reply"])
else:
    print("Error:", data.get("error"))`;

  const copyToClipboard = async (text: string, setCopiedState: (value: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(true);
      setTimeout(() => setCopiedState(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <TabsContent value="api" className="space-y-6 mt-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2 text-white">API Integration</h2>
        <p className="text-slate-400">Integrate with our messaging API to send and receive messages programmatically</p>
      </div>

      <Card className="max-w-4xl mx-auto bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#8B5CF615', color: '#8B5CF6' }}
              >
                <ServerCog className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-xl text-white">Messaging API</CardTitle>
                <p className="text-slate-400 mt-1">Send messages and receive AI-powered responses via REST API</p>
              </div>
            </div>
            <Badge className="bg-green-600 text-white border-green-500">
              <CheckCircle className="w-3 h-3 mr-1" />
              Available
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-white mb-2">Key Features</h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  RESTful API endpoint
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  Easy Integration with any website or mobile app
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  Real-time AI responses
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-white mb-2">Requirements</h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li className="flex items-center gap-2">
                  <AlertCircle className="w-3 h-3 text-orange-500" />
                  Valid API token (private key)
                </li>
                <li className="flex items-center gap-2">
                  <AlertCircle className="w-3 h-3 text-orange-500" />
                  Active Copilot 
                </li>
              </ul>
            </div>
          </div>

          {/* API Endpoint Info */}
          <Alert className="bg-blue-900/20 border-blue-600">
            <Info className="w-4 h-4 text-blue-400" />
            <AlertDescription className="text-blue-200">
              <strong className="text-blue-400">API Endpoint:</strong> <code className="bg-slate-900 px-2 py-1 rounded text-sm">{apiEndpoint}</code>
            </AlertDescription>
          </Alert>

          {/* Request Format */}
          <div className="border-t border-slate-700 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium text-white">Request Format</h4>
            </div>
            
            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-medium text-slate-300 mb-2">Headers:</h5>
                <div className="bg-slate-900 text-slate-100 p-3 rounded-lg font-mono text-xs overflow-x-auto border border-slate-700">
                  <pre>{`Content-Type: application/json
x-api-key: YOUR_API_TOKEN_HERE`}</pre>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-medium text-slate-300 mb-2">Request Body:</h5>
                <div className="bg-slate-900 text-slate-100 p-3 rounded-lg font-mono text-xs overflow-x-auto border border-slate-700">
                  <pre>{JSON.stringify({
                    message: "What products do you have?",
                    copilot_id: "ID of your copilot",
                    sender_id : "ID of the sender",
                    sender_name : "Name of the sender (Optional)",
                    sender_profile_picture : "Profile Picture of the sender (Optional)"
                  }, null, 2)}</pre>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-medium text-slate-300 mb-2">Success Response (200):</h5>
                <div className="bg-slate-900 text-slate-100 p-3 rounded-lg font-mono text-xs overflow-x-auto border border-slate-700">
                  <pre>{JSON.stringify({
                    success: true,
                    data: {
                      reply: "We have a wide variety of products..."
                    }
                  }, null, 2)}</pre>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-medium text-slate-300 mb-2">Error Response (400/401/500):</h5>
                <div className="bg-slate-900 text-slate-100 p-3 rounded-lg font-mono text-xs overflow-x-auto border border-slate-700">
                  <pre>{JSON.stringify({
                    success: false,
                    error: "Error message"
                  }, null, 2)}</pre>
                </div>
              </div>
            </div>
          </div>

          {/* Code Examples */}
          <div className="border-t border-slate-700 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium text-white">Code Examples</h4>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowCode(!showCode)}
                  className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
                >
                  <Code className="w-4 h-4 mr-2" />
                  {showCode ? 'Hide Examples' : 'Show Examples'}
                </Button>
              </div>
            </div>
            
            {showCode && (
              <div className="space-y-4">
                {/* cURL Example */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-xs font-medium text-slate-300">cURL</h5>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => copyToClipboard(curlExample, setCopied)}
                      className="h-6 px-2 text-xs text-slate-400 hover:text-white"
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-xs overflow-x-auto border border-slate-700">
                    <pre>{curlExample}</pre>
                  </div>
                </div>

                {/* JavaScript Example */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-xs font-medium text-slate-300">JavaScript/TypeScript</h5>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => copyToClipboard(javascriptExample, setCopiedExample)}
                      className="h-6 px-2 text-xs text-slate-400 hover:text-white"
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      {copiedExample ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-xs overflow-x-auto border border-slate-700">
                    <pre>{javascriptExample}</pre>
                  </div>
                </div>

                {/* Python Example */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-xs font-medium text-slate-300">Python</h5>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => copyToClipboard(pythonExample, setCopiedExample)}
                      className="h-6 px-2 text-xs text-slate-400 hover:text-white"
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      {copiedExample ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-xs overflow-x-auto border border-slate-700">
                    <pre>{pythonExample}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Important Notes */}
          <div className="mt-4 p-4 bg-slate-700 rounded-lg border border-slate-600">
            <h5 className="text-sm font-medium text-white mb-2">Important Notes:</h5>
            <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
              <li>You must use a <strong>private</strong> API key (not an anonymous key) for this endpoint</li>
              <li>The API key must be sent in the <code className="bg-slate-800 px-1 rounded">x-api-key</code> header</li>
              <li>The <code className="bg-slate-800 px-1 rounded">copilot_id</code> is the ID of the copilot you want to use</li>
              <li>All requests must include <code className="bg-slate-800 px-1 rounded">Content-Type: application/json</code> header</li>
              <li>Rate limiting may apply - check response headers for rate limit information</li>
              <li>Create API keys in your workspace settings or contact support for assistance</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </TabsContent>
  );
}

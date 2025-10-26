"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Unplug, ArrowRight, CheckCircle, AlertCircle, Info, Globe, Code, Copy, MessageCircle } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";
import { useTranslation } from "react-i18next";
import routes from "@/app/lib/routes";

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
    id: 'whatsapp',
    name: 'WhatsApp Business',
    description: 'Provide customer support through WhatsApp Business API',
    icon: <FaWhatsapp className="w-6 h-6" />,
    color: '#25D366',
    status: 'coming soon',
    features: ['Business API', 'Template messages', 'Multi-agent support'],
    setupTime: '15 minutes',
    requirements: ['WhatsApp Business Account', 'Phone number verification']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Manage Instagram DMs and comments automatically',
    icon: <FaInstagram className="w-6 h-6" />,
    color: '#E1306C',
    status: 'coming soon',
    features: ['DM automation', 'Comment management', 'Story interactions'],
    setupTime: '4 minutes',
    requirements: ['Instagram Business Account', 'Connected to Facebook Page']
  }
];

const webWidget = {
  id: 'webwidget',
  name: 'Web Widget',
  description: 'Embed a chat widget directly on your website',
  icon: <Globe className="w-6 h-6" />,
  color: '#3B82F6',
  status: 'available',
  features: ['Customizable design', 'Real-time chat', 'Mobile responsive', 'Analytics tracking'],
  setupTime: '2 minutes',
  requirements: ['Website access', 'HTML editing capability']
};

export default function IntegrationsPage() {
  const { id } = useParams() as { id: string };
  const { b_id } = useParams() as { b_id: string };
  const [showWidgetCode, setShowWidgetCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const widgetCode = `<!-- EcomCopilot Chat Widget -->
<script>
  // Configure the chat widget
  window.ecomCopilotConfig = {
    primaryColor: '#3b82f6',
    welcomeText: 'Hello! How can I help you?',
    suggestedQuestions: [
      'What products do you have?',
      'How can I place an order?',
      'What are your shipping options?'
    ],
    apiToken: 'YOUR_API_TOKEN_HERE', // Replace with your actual API token
    showPopups: true,
    popupMessages: [
      'Need help? We\'re here to assist you!',
      'Have a question? Click to chat with us!',
      'Looking for something specific? Ask us!'
    ],
    popupDelay: 10000, // 10 seconds
    popupInterval: 45000, // 45 seconds
    position: 'right', // 'left' or 'right'
    initiallyOpen: false
  };
</script>

<!-- Load the EcomCopilot widget script -->
<script 
  src="https://ecom-copilot-chat-web-widget.vercel.app/ecomcopilot/dist/ecomcopilot.min.js"
  async
></script>`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(widgetCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <BusinessLayout
      title="Integrations"
      subtitle="Connect your platforms and embed chat widgets for customer engagement"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations" }
      ]}
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
    >
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Tabs */}
        <Tabs defaultValue="webwidget" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto bg-slate-800 border-slate-700">
            <TabsTrigger value="webwidget" className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400">
              <Globe className="w-4 h-4" />
              Web Widget
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400">
              <MessageCircle className="w-4 h-4" />
              Social Media
            </TabsTrigger>
          </TabsList>

          {/* Web Widget Tab */}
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
                    <strong className="text-red-600/90">Important:</strong> Before using the chat widget, you must set up your domain in the <a href={routes.Domains(b_id, id)}><strong> <u>Domain section.</u></strong></a> The chat widget needs to know which domain it's being used on to function properly. Make sure to add your website's domain (e.g., "example.com") before embedding the widget code.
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

          {/* Social Media Tab */}
          <TabsContent value="social" className="space-y-6 mt-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2 text-white">Social Media Platforms</h2>
              <p className="text-slate-400">Connect your social media accounts for customer support</p>
            </div>

            {/* <Alert className="bg-slate-800 border-slate-700">
              <Info className="h-4 w-4 text-blue-400" />
              <AlertDescription className="text-slate-300">
                <strong className="text-white">Important:</strong> You can only connect one page per platform per business. 
                For Instagram, you need to connect through Facebook first since Instagram accounts are linked to Facebook Pages.
              </AlertDescription>
            </Alert> */}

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
                      <Badge className={platform.status === 'available for testers only' ? "bg-green-600 text-white border-green-500" : "bg-blue-600 text-white border-blue-500"}>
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
                          disabled={platform.status === 'coming soon'}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                          onClick={() => {
                            if (platform.id === 'facebook') {
                              window.location.href = `${process.env.NEXT_PUBLIC_AI_API_URL}api/v1/auth/facebook/login?business_id=${id}&type=facebook`;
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
                  {/* <div>
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <FaInstagram className="w-4 h-4 text-pink-400" />
                      Instagram
                    </h4>
                    <ol className="text-sm text-slate-400 space-y-2 list-decimal list-inside">
                      <li>Click "Get Started" on Instagram integration</li>
                      <li>Login with your Facebook account (Instagram uses Facebook OAuth)</li>
                      <li>Grant permissions for pages and Instagram</li>
                      <li>Select Facebook pages with Instagram accounts</li>
                      <li>Choose which Instagram accounts to connect</li>
                    </ol>
                  </div> */}
                </div>
                
                {/* <Alert className="bg-slate-700 border-slate-600">
                  <AlertCircle className="h-4 w-4 text-orange-400" />
                  <AlertDescription className="text-slate-300">
                    <strong className="text-white">Important Notes:</strong>
                    <ul className="mt-2 space-y-1 list-disc list-inside">
                      <li>Instagram accounts must be connected to Facebook Pages</li>
                      <li>You can only connect one page per platform per business</li>
                      <li>Make sure your Instagram account is converted to a Business account</li>
                    </ul>
                  </AlertDescription>
                </Alert> */}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </BusinessLayout>
  );
}

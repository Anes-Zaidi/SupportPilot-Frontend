"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Globe, MessageCircle, ServerCog } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";
import { WebWidgetSection, SocialMediaSection, ApiSection } from "./tabContent";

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
    status: 'available',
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
    status: 'available',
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
        { label: "Dashboard", href: `/dashboard/${id}/copilots` },
        { label: "Integrations" }
      ]}
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
    >
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Tabs */}
        <Tabs defaultValue="webwidget" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto bg-slate-800 border-slate-700">
            <TabsTrigger value="webwidget" className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400">
              <Globe className="w-4 h-4" />
              Web Widget
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400">
              <MessageCircle className="w-4 h-4" />
              Social Media
            </TabsTrigger>
            <TabsTrigger value="api" className="flex items-center gap-2 data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400">
              <ServerCog className="w-4 h-4"/>
              API
            </TabsTrigger>
          </TabsList>

          {/* Web Widget Tab */}
          <WebWidgetSection
            webWidget={webWidget}
            b_id={b_id}
            id={id}
            widgetCode={widgetCode}
            showWidgetCode={showWidgetCode}
            setShowWidgetCode={setShowWidgetCode}
            copied={copied}
            copyToClipboard={copyToClipboard}
          />

          {/* Social Media Tab */}
          <SocialMediaSection
            socialPlatforms={socialPlatforms}
            id={id}
          />

          {/* API Tab */}
          <ApiSection
            b_id={b_id}
            id={id}
            apiBaseUrl={process.env.NEXT_PUBLIC_AI_API_URL || ''}
          />
        </Tabs>
      </div>
    </BusinessLayout>
  );
}

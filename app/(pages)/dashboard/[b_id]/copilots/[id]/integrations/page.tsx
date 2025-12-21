"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Globe, MessageCircle, ServerCog, Copy, Check, Terminal } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";
import { WebWidgetSection, SocialMediaSection, ApiSection } from "./tabContent";
import { config } from "@/app/core";

// --- DATA CONFIGURATION ---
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

  const widgetCode = `<script>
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
      'Need help? We\\'re here to assist you!',
      'Have a question? Click to chat with us!',
      'Looking for something specific? Ask us!'
    ],
    popupDelay: 10000, // 10 seconds
    popupInterval: 45000, // 45 seconds
    position: 'right', // 'left' or 'right'
    initiallyOpen: false
  };
</script>

<script 
  src="https://ecomcopilot.net/ecomcopilot/dist/ecomcopilot.min.js"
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
        { label: "Dashboard", href: `/dashboard/${b_id}/copilots` }, // Fixed param to b_id for consistency
        { label: "Integrations" }
      ]}
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen font-sans text-slate-400"
    >
      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

        {/* Tabs */}
        <Tabs defaultValue="webwidget" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto bg-slate-900 border border-slate-800 p-1 rounded-xl">
            <TabsTrigger 
              value="webwidget" 
              className="flex items-center gap-2 data-[state=active]:bg-slate-800 data-[state=active]:text-white text-slate-400 rounded-lg transition-all"
            >
              <Globe className="w-4 h-4" />
              Web Widget
            </TabsTrigger>
            <TabsTrigger 
              value="social" 
              className="flex items-center gap-2 data-[state=active]:bg-slate-800 data-[state=active]:text-white text-slate-400 rounded-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Social Media
            </TabsTrigger>
            <TabsTrigger 
              value="api" 
              className="flex items-center gap-2 data-[state=active]:bg-slate-800 data-[state=active]:text-white text-slate-400 rounded-lg transition-all"
            >
              <ServerCog className="w-4 h-4"/>
              API
            </TabsTrigger>
          </TabsList>

          <div className="mt-8">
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
              apiBaseUrl={config.BACKEND_URL}
            />
          </div>
        </Tabs>
      </div>
    </BusinessLayout>
  );
}
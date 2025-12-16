"use client";

import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, AlertCircle, Info, MessageCircle , Globe, Code, Code2 , Check , Copy , AlertTriangle, CheckCircle2, ServerCog, Rocket, Lock, Terminal, FileJson, Layers } from "lucide-react";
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

      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 mb-4 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
          <Globe size={28} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Web SDK Deployment</h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          Inject our autonomous chat interface directly into your frontend.
        </p>
      </div>


      <Card className="max-w-4xl mx-auto bg-slate-900 border-slate-800 shadow-xl">
        <CardHeader className="border-b border-slate-800 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Globe size={24} />
              </div>
              <div>
                <CardTitle className="text-lg text-white font-medium">{webWidget.name}</CardTitle>
                <p className="text-slate-400 text-sm mt-0.5">{webWidget.description}</p>
              </div>
            </div>
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-3 py-1 font-mono">
              ACTIVE v1.0
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="pt-6 space-y-8">
          
          {/* Features & Requirements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Capabilities</h4>
              <ul className="space-y-2">
                {webWidget.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Prerequisites</h4>
              <ul className="space-y-2">
                {webWidget.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-slate-300">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Configuration Warning */}
          <Alert className="bg-amber-950/20 border-amber-900/50 text-amber-200">
            <Info className="w-4 h-4 text-amber-500" />
            <AlertDescription className="text-xs ml-2">
              <strong className="text-amber-400 block mb-1">Configuration Required</strong>
              The widget will only render on authorized domains. Configure your allow-list in the{" "}
              <a href={routes.Domains(b_id, id)} className="text-amber-400 underline hover:text-amber-300">
                Domains Settings
              </a>{" "}
              before deployment.
            </AlertDescription>
          </Alert>

          {/* Installation Code Block */}
          <div className="border-t border-slate-800 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-white">Installation Snippet</h4>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowWidgetCode(!showWidgetCode)}
                  className="bg-slate-950 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
                >
                  <Code2 className="w-4 h-4 mr-2" />
                  {showWidgetCode ? 'Collapse' : 'Expand'}
                </Button>
                {showWidgetCode && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={copyToClipboard}
                    className="bg-slate-950 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
                  >
                    {copied ? <Check className="w-4 h-4 mr-2 text-emerald-500" /> : <Copy className="w-4 h-4 mr-2" />}
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                )}
              </div>
            </div>
            
            {showWidgetCode && (
              <div className="relative group">
                <div className="bg-slate-950 rounded-lg border border-slate-800 p-4 font-mono text-xs overflow-x-auto text-blue-300">
                  <pre>{widgetCode}</pre>
                </div>
                
                {/* Installation Steps */}
                <div className="mt-6 p-5 bg-slate-900/50 rounded-lg border border-slate-800">
                  <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Deployment Steps</h5>
                  <ol className="space-y-3 text-sm text-slate-400 list-decimal list-inside">
                    <li>Add your domain to the allow-list.</li>
                    <li>Copy the snippet above.</li>
                    <li>Replace <code className="bg-slate-800 px-1.5 py-0.5 rounded text-white text-xs">YOUR_API_TOKEN</code> with your public key.</li>
                    <li>Paste immediately before the closing <code className="bg-slate-800 px-1.5 py-0.5 rounded text-white text-xs">&lt;/head&gt;</code> tag.</li>
                  </ol>
                </div>
              </div>
            )}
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
    <TabsContent value="social" className="space-y-8 mt-8">

      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 mb-4 rounded-xl bg-green-500/10 text-green-400 border border-green-500/20">
           <MessageCircle size={28} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Social Connectors</h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          Bridge your AI agent to external communication channels.
        </p>
      </div>

      {/* Beta Access Gate */}
      {!isLoading && betaAccessGranted === false && (
        <Alert className="bg-amber-950/30 border-amber-500/30 text-amber-200 mb-8">
          <Lock className="w-4 h-4 text-amber-500" />
          <AlertDescription className="ml-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
              <div>
                <strong className="text-amber-400 block mb-1">Restricted Access</strong>
                Social integrations are currently in closed beta. Request access to unlock these channels.
              </div>
              {!requestedBetaAccess ? (
                <Button
                  onClick={handleRequestBetaAccess}
                  disabled={isRequesting}
                  size="sm"
                  className="bg-amber-600 hover:bg-amber-500 text-white border border-amber-400/20 whitespace-nowrap"
                >
                  {isRequesting ? 'Processing...' : 'Request Access'}
                </Button>
              ) : (
                <span className="text-xs bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full border border-amber-500/20 whitespace-nowrap">
                  Request Pending
                </span>
              )}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {isLoading ? (
        <div className="flex justify-center py-12">
           <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialPlatforms.map((platform) => (
            <Card key={platform.id} className="group bg-slate-900 border-slate-800 hover:border-indigo-500/50 transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div 
                      className="p-3 rounded-xl transition-all group-hover:scale-110"
                      style={{ backgroundColor: `${platform.color}15`, color: platform.color }}
                    >
                      {platform.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg text-white font-medium">{platform.name}</CardTitle>
                      <p className="text-slate-500 text-xs mt-1 font-mono">EST. SETUP: {platform.setupTime}</p>
                    </div>
                  </div>
                  <Badge 
                    className={`${
                      platform.status.includes('available') 
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                        : "bg-slate-800 text-slate-400 border-slate-700"
                    } font-mono text-[10px] uppercase`}
                  >
                    {platform.status === 'available' ? 'Ready' : 'Beta'}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{platform.description}</p>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Features</h4>
                    <ul className="space-y-1">
                      {platform.features.slice(0, 2).map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3 h-3 text-indigo-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Button 
                  className="w-full bg-slate-950 text-white border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 transition-all group-hover:shadow-lg group-hover:shadow-indigo-500/10"
                  disabled={platform.status === 'coming soon' || betaAccessGranted === false}
                  onClick={() => {
                    const baseUrl = process.env.NEXT_PUBLIC_AI_API_URL;
                    const authUrl = `${baseUrl}api/v1/auth/facebook/login?business_id=${id}&type=${platform.id}`;
                    window.location.href = authUrl;
                  }}
                >
                  Connect {platform.name}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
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
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [copiedJs, setCopiedJs] = useState(false);
  const [copiedPy, setCopiedPy] = useState(false);

  const apiEndpoint = `${apiBaseUrl}api/v1/generate-message/`;
  
  // --- Code Snippets (Restored Full Detail) ---
  const curlExample = `curl -X POST "${apiEndpoint}" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: YOUR_API_TOKEN_HERE" \\
  -d '{
    "message": "What products do you have?",
    "copilot_id": "${id}",
    "sender_id": "user_12345",
    "sender_name": "John Doe",
    "sender_profile_picture": "https://example.com/avatar.jpg"
  }'`;

  const javascriptExample = `// Using Fetch API
const response = await fetch("${apiEndpoint}", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "YOUR_API_TOKEN_HERE"
  },
  body: JSON.stringify({
    message: "What products do you have?",
    copilot_id: "${id}",
    sender_id: "user_12345",
    sender_name: "John Doe", // Optional
    sender_profile_picture: "https://example.com/avatar.jpg" // Optional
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
    "copilot_id": "${id}",
    "sender_id": "user_12345",
    "sender_name": "John Doe", # Optional
    "sender_profile_picture": "https://example.com/avatar.jpg" # Optional
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()

if data.get("success"):
    print("Reply:", data["data"]["reply"])
else:
    print("Error:", data.get("error"))`;

  const successResponse = JSON.stringify({
    success: true,
    data: {
      reply: "We offer a wide range of premium products...",
      conversation_id: "conv_998877",
      usage: { prompt_tokens: 45, completion_tokens: 120 }
    }
  }, null, 2);

  const errorResponse = JSON.stringify({
    success: false,
    error: "Invalid API Key provided",
    code: "auth_failed"
  }, null, 2);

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
    <TabsContent value="api" className="space-y-8 mt-8">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 mb-4 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
           <ServerCog size={28} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Messaging API</h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          Full programmatic access to your Copilot's reasoning engine. Integrate chat capabilities into mobile apps, custom web portals, or backend workflows.
        </p>
      </div>

      <Card className="max-w-5xl mx-auto bg-slate-900 border-slate-800 shadow-xl">
        <CardHeader className="border-b border-slate-800 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Terminal className="text-slate-500" size={20} />
              <CardTitle className="text-lg text-white font-mono">REST Interface</CardTitle>
            </div>
            <div className="flex gap-2">
               <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 px-2 font-mono">POST</Badge>
               <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-2 font-mono">JSON</Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-6 space-y-8">
          
          {/* Endpoint */}
          <div className="space-y-2">
             <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Target Endpoint</h4>
             <div className="flex items-center gap-4 p-4 bg-slate-950 rounded-lg border border-slate-800 font-mono text-sm shadow-inner">
                <span className="text-purple-400 font-bold">POST</span>
                <span className="text-slate-300 break-all">{apiEndpoint}</span>
             </div>
          </div>

          {/* Request Specification */}
          <div className="grid md:grid-cols-2 gap-8">
             
             {/* Headers */}
             <div className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                   <Layers size={14} /> Request Headers
                </h4>
                <div className="bg-slate-950 rounded-lg border border-slate-800 p-4 font-mono text-xs space-y-2">
                   <div className="flex justify-between">
                      <span className="text-blue-400">Content-Type</span>
                      <span className="text-slate-400">application/json</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-amber-400">x-api-key</span>
                      <span className="text-slate-400">YOUR_PRIVATE_KEY</span>
                   </div>
                </div>
             </div>

             {/* Body Params */}
             <div className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                   <FileJson size={14} /> Body Parameters
                </h4>
                <div className="bg-slate-950 rounded-lg border border-slate-800 p-4 font-mono text-xs space-y-3">
                   <div className="grid grid-cols-3 gap-2">
                      <span className="text-indigo-400">message</span>
                      <span className="text-slate-500 text-[10px] uppercase">String • Required</span>
                      <span className="text-slate-400">User's query</span>
                   </div>
                   <div className="grid grid-cols-3 gap-2">
                      <span className="text-indigo-400">copilot_id</span>
                      <span className="text-slate-500 text-[10px] uppercase">UUID • Required</span>
                      <span className="text-slate-400">Target agent ID</span>
                   </div>
                   <div className="grid grid-cols-3 gap-2">
                      <span className="text-indigo-400">sender_id</span>
                      <span className="text-slate-500 text-[10px] uppercase">String • Required</span>
                      <span className="text-slate-400">Unique user ID</span>
                   </div>
                   <div className="grid grid-cols-3 gap-2 opacity-75">
                      <span className="text-slate-400">sender_name</span>
                      <span className="text-slate-600 text-[10px] uppercase">String • Optional</span>
                      <span className="text-slate-500">For personalization</span>
                   </div>
                   <div className="grid grid-cols-3 gap-2 opacity-75">
                      <span className="text-slate-400 truncate" title="sender_profile_picture">sender_profile...</span>
                      <span className="text-slate-600 text-[10px] uppercase">Url • Optional</span>
                      <span className="text-slate-500">Avatar image</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Response Schemas */}
          <div className="space-y-3">
             <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <ServerCog size={14} /> Response Schema
             </h4>
             <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-950 rounded-lg border border-slate-800 p-4">
                   <div className="text-xs text-emerald-500 mb-2 font-bold">200 OK</div>
                   <pre className="text-[10px] font-mono text-slate-300 overflow-x-auto">
                      {successResponse}
                   </pre>
                </div>
                <div className="bg-slate-950 rounded-lg border border-slate-800 p-4">
                   <div className="text-xs text-red-400 mb-2 font-bold">400/401/500 Error</div>
                   <pre className="text-[10px] font-mono text-slate-300 overflow-x-auto">
                      {errorResponse}
                   </pre>
                </div>
             </div>
          </div>

          {/* Integration Examples (Collapsible) */}
          <div className="border-t border-slate-800 pt-6">
             <div className="flex items-center justify-between mb-6">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                   <Code2 size={16} className="text-indigo-500"/> Integration Code
                </h4>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowCode(!showCode)}
                  className="bg-slate-950 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
                >
                  {showCode ? 'Hide Snippets' : 'View Snippets'}
                </Button>
             </div>

             {showCode && (
                <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-300">
                   
                   {/* cURL */}
                   <div className="relative group">
                      <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-t border-x border-slate-800 rounded-t-lg">
                         <span className="text-xs font-mono text-slate-400">cURL / Bash</span>
                         <Button 
                           size="icon" 
                           variant="ghost" 
                           className="h-6 w-6 text-slate-400 hover:text-white"
                           onClick={() => copyToClipboard(curlExample, setCopiedCurl)}
                         >
                            {copiedCurl ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                         </Button>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded-b-lg p-4 overflow-x-auto">
                         <pre className="text-xs font-mono text-blue-300 whitespace-pre">{curlExample}</pre>
                      </div>
                   </div>

                   {/* JavaScript */}
                   <div className="relative group">
                      <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-t border-x border-slate-800 rounded-t-lg">
                         <span className="text-xs font-mono text-slate-400">JavaScript / Node.js</span>
                         <Button 
                           size="icon" 
                           variant="ghost" 
                           className="h-6 w-6 text-slate-400 hover:text-white"
                           onClick={() => copyToClipboard(javascriptExample, setCopiedJs)}
                         >
                            {copiedJs ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                         </Button>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded-b-lg p-4 overflow-x-auto">
                         <pre className="text-xs font-mono text-yellow-200 whitespace-pre">{javascriptExample}</pre>
                      </div>
                   </div>

                   {/* Python */}
                   <div className="relative group">
                      <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-t border-x border-slate-800 rounded-t-lg">
                         <span className="text-xs font-mono text-slate-400">Python 3</span>
                         <Button 
                           size="icon" 
                           variant="ghost" 
                           className="h-6 w-6 text-slate-400 hover:text-white"
                           onClick={() => copyToClipboard(pythonExample, setCopiedPy)}
                         >
                            {copiedPy ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                         </Button>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded-b-lg p-4 overflow-x-auto">
                         <pre className="text-xs font-mono text-emerald-300 whitespace-pre">{pythonExample}</pre>
                      </div>
                   </div>

                </div>
             )}
          </div>

          {/* Technical Notes Footer */}
          <Alert className="bg-indigo-950/20 border-indigo-500/20 text-indigo-200">
             <Info className="h-4 w-4 text-indigo-400" />
             <AlertDescription>
                <div className="text-xs space-y-1">
                   <p><strong className="text-indigo-400">Rate Limiting:</strong> Rate limiting may apply depending on the plan. Enterprise tiers have custom limits.</p>
                   <p><strong className="text-indigo-400">Context:</strong> Providing a consistent <code className="bg-indigo-900/50 px-1 rounded">sender_id</code> ensures the Copilot remembers previous interactions with that user.</p>
                   <p><strong className="text-indigo-400">Security:</strong> Never expose your private <code className="bg-indigo-900/50 px-1 rounded">x-api-key</code> in client-side code (browsers/mobile apps). Proxy requests through your backend.</p>
                </div>
             </AlertDescription>
          </Alert>

        </CardContent>
      </Card>
    </TabsContent>
  );
}
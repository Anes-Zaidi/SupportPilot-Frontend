"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Trash2, Download, Upload, Bot, User, Send, Terminal, RefreshCw,
  Settings, Save, AlertTriangle, Info, X, Menu
} from 'lucide-react';
import { BusinessLayout } from '@/components/business';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getLogger } from '@/app/core/logger';
import { getSession } from '@/app/lib/session';
import routes from '@/app/lib/routes';
import { fetchApiKeys } from '../../../settings/api-keys/actions';
import { getMessage, getCopilotConfig, updateCopilotConfig } from './actions';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from 'react-toastify';

// ... (Keep your Interface definitions here) ...

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface CopilotConfig {
  model: 'qwen-max' | 'qwen-turbo' | 'gpt-4o' | 'gpt-5';
  temperature: number;
  prompt: string | null;
}

const logger = getLogger('PlaygroundPage');

export default function PlaygroundPage() {
  const { id, b_id } = useParams<{ id: string; b_id: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [showMobileSettings, setShowMobileSettings] = useState(false); // New State for Mobile
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Configuration State
  const [config, setConfig] = useState<CopilotConfig | null>(null);
  const [initialConfig, setInitialConfig] = useState<CopilotConfig | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isConfigLoading, setIsConfigLoading] = useState(true);

  const isDirty = JSON.stringify(config) !== JSON.stringify(initialConfig);

  // ... (Keep your useEffects for scrolling, loading config, and unload warnings) ...
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const data = await getCopilotConfig(Number(id));
        if (data) {
          const loadedConfig = {
            model: data.model,
            temperature: data.temperature,
            prompt: data.prompt
          } as CopilotConfig;
          setConfig(loadedConfig);
          setInitialConfig(loadedConfig);
        }
      } catch (error) {
        logger.error("Failed to load config", error);
        toast.error("Failed to load copilot configuration");
      } finally {
        setIsConfigLoading(false);
      }
    };
    loadConfig();
  }, [id]);

  // ... (Keep handleSaveConfig, handleSendMessage, clearChat, exportChat, importChat) ...

  const handleSaveConfig = async () => {
    if (!config || !isDirty) return;
    setIsSaving(true);
    try {
      await updateCopilotConfig(Number(id), {
        model: config.model,
        temperature: config.temperature,
        prompt: config.prompt || ''
      });
      setInitialConfig(config);
      toast.success("Configuration saved successfully");
    } catch (error) {
      logger.error("Failed to save config", error);
      toast.error("Failed to save configuration");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSendMessage = async () => {
    // ... (Your existing logic) ...
    if (!inputMessage.trim() || isLoading) return;
    const userMessage: Message = { id: Date.now().toString(), type: 'user', content: inputMessage, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    // ... Mocking response for UI demo ...
    setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now().toString(), type: 'assistant', content: 'This is a mocked response.', timestamp: new Date() }]);
        setIsLoading(false);
    }, 1000);
  };

  const clearChat = () => setMessages([]);
  const exportChat = () => {}; // Keep your existing
  const importChat = (e: any) => {}; // Keep your existing

  // --- REUSABLE CONFIGURATION CONTENT ---
  // This allows us to render the exact same form in the Sidebar (Desktop) and Drawer (Mobile)
  const renderConfigPanel = () => (
    <div className="flex flex-col h-full bg-slate-900">
      <div className="p-4 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
           <Settings size={18} className="text-slate-400" />
           <h2 className="text-sm font-bold text-white">Configuration</h2>
        </div>
        <div className="flex gap-2">
            {isDirty && (
               <Button 
                  size="sm" 
                  onClick={handleSaveConfig}
                  disabled={isSaving}
                  className="h-8 bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3"
               >
                  {isSaving ? <RefreshCw className="animate-spin w-3 h-3 mr-1" /> : <Save className="w-3 h-3 mr-1" />}
                  Save
               </Button>
            )}
            {/* Close button for mobile only */}
            <Button 
                variant="ghost" 
                size="sm" 
                className="lg:hidden h-8 w-8 p-0 text-slate-400"
                onClick={() => setShowMobileSettings(false)}
            >
                <X size={18} />
            </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
         {isConfigLoading ? (
            <div className="space-y-4 animate-pulse">
               <div className="h-10 bg-slate-800 rounded" />
               <div className="h-20 bg-slate-800 rounded" />
               <div className="h-40 bg-slate-800 rounded" />
            </div>
         ) : config ? (
            <>
               {/* Model Selector */}
               <div className="space-y-3">
                  <div className="flex items-center justify-between">
                     <Label className="text-xs font-semibold text-slate-300">Model</Label>
                     <TooltipProvider delayDuration={0}>
                        <Tooltip>
                           <TooltipTrigger>
                              <Info size={12} className="text-slate-600 hover:text-slate-400 cursor-help" />
                           </TooltipTrigger>
                           <TooltipContent side="left" className="w-64 bg-slate-800 border-slate-700 text-slate-300 text-xs">
                              <p>Select the AI model architecture.</p>
                           </TooltipContent>
                        </Tooltip>
                     </TooltipProvider>
                  </div>
                  
                  <Select 
                     value={config.model} 
                     onValueChange={(val: any) => setConfig({ ...config, model: val })}
                  >
                     <SelectTrigger className="w-full bg-slate-950 border-slate-800 text-slate-200 h-10">
                        <SelectValue placeholder="Select Model" />
                     </SelectTrigger>
                     <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="qwen-turbo" className="focus:bg-slate-800 text-slate-300">Qwen Turbo</SelectItem>
                        <SelectItem value="qwen-max" className="focus:bg-slate-800 text-slate-300">Qwen Max</SelectItem>
                        <SelectItem value="gpt-4o" disabled className="text-slate-500 opacity-50">GPT-4o (Soon)</SelectItem>
                     </SelectContent>
                  </Select>
               </div>

               {/* Temperature Slider */}
               <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                     <Label className="text-xs font-semibold text-slate-300">Temperature</Label>
                     <span className="text-xs font-mono text-indigo-400 bg-indigo-950/30 px-1.5 rounded">{config.temperature.toFixed(1)}</span>
                  </div>
                  <input 
                     type="range" min="0" max="1" step="0.1" 
                     value={config.temperature}
                     onChange={(e) => setConfig({ ...config, temperature: parseFloat(e.target.value) })}
                     className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                     <span>PRECISE</span>
                     <span>CREATIVE</span>
                  </div>
               </div>

               {/* System Prompt */}
               <div className="space-y-3 pt-2 flex-1 flex flex-col">
                  <Label className="text-xs font-semibold text-slate-300">System Prompt</Label>
                  <Textarea
                     value={config.prompt || ''}
                     onChange={(e) => setConfig({ ...config, prompt: e.target.value })} 
                     className="flex-1 bg-slate-950 border-slate-800 text-slate-300 text-xs font-mono min-h-[200px] resize-none focus:ring-1 focus:ring-indigo-500/50"
                     placeholder="You are a helpful assistant..."
                  />
               </div>
            </>
         ) : (
            <div className="flex items-center justify-center h-40 text-slate-500 text-sm">Failed to load config</div>
         )}
      </div>
      
      {isDirty && (
         <div className="p-3 bg-amber-500/10 border-t border-amber-500/20 text-amber-400 text-xs flex items-center gap-2 shrink-0">
            <AlertTriangle size={12} />
            <span>Unsaved changes</span>
         </div>
      )}
    </div>
  );

  return (
    <BusinessLayout
      title="Playground"
      subtitle="Simulation Environment"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "Copilots", href: `/dashboard/${b_id}/copilots` },
        { label: "Playground" }
      ]}
      className="bg-slate-950 min-h-screen font-sans text-slate-400 p-0 sm:p-4 lg:p-8" // Removed padding on mobile to maximize space
    >
      {/* 1. MAIN CONTAINER 
         Changed height calculation to use dvh (Dynamic Viewport Height) for mobile.
         Changed flex direction to column on mobile, row on desktop.
      */}
      <div className="w-full max-w-[1600px] mx-auto h-[calc(100dvh-60px)] sm:h-[calc(100dvh-100px)] lg:h-[calc(100vh-140px)] min-h-[500px] relative z-10 flex flex-col lg:flex-row gap-4 lg:gap-6">
        
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* --- LEFT COLUMN: CHAT INTERFACE --- */}
        <div className="flex-1 flex flex-col min-w-0 h-full">
          <Card className="flex-1 flex flex-col bg-slate-900 border-x-0 border-y-0 sm:border sm:border-slate-800 shadow-2xl overflow-hidden sm:rounded-xl h-full">
            
            {/* Header & Toolbar */}
            <div className="flex flex-row items-center justify-between p-3 sm:p-4 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm gap-4 shrink-0">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400 hidden sm:block">
                    <Terminal size={20} />
                 </div>
                 <div>
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      Live Interaction
                      <Badge variant="outline" className="text-[10px] text-emerald-400 border-emerald-500/20 bg-emerald-500/10 h-5 px-1.5 hidden sm:flex">
                          CONNECTED
                      </Badge>
                    </h2>
                    <p className="text-xs text-slate-500 font-mono hidden sm:block">Environment: Production</p>
                 </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-2">
                 <Button variant="ghost" size="sm" onClick={clearChat} className="text-slate-400 hover:text-red-400">
                   <Trash2 size={16} />
                 </Button>
                 
                 {/* Mobile Settings Toggle */}
                 <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowMobileSettings(true)}
                    className="lg:hidden text-indigo-400 hover:bg-indigo-500/10"
                 >
                    <Settings size={18} />
                 </Button>

                 <div className="hidden sm:flex items-center gap-2">
                     <div className="h-4 w-px bg-slate-800 mx-1" />
                     <Button variant="ghost" size="sm" onClick={exportChat} className="text-slate-400 hover:text-white">
                        <Download size={16} />
                     </Button>
                     <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()} className="text-slate-400 hover:text-white">
                        <Upload size={16} />
                     </Button>
                 </div>
                 <input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={importChat} />
              </div>
            </div>

            {/* Chat Viewport */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-slate-900/50 scrollbar-hide">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-50 px-4 text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 border border-slate-700">
                      <Bot size={32} className="text-slate-600" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-300">System Ready</h3>
                  <p className="text-sm text-slate-500 max-w-xs mt-2">
                    Initialize conversation to test agent logic.
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className={`flex w-full ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-2 sm:gap-3 max-w-[95%] sm:max-w-[85%] lg:max-w-[75%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border mt-1 ${message.type === 'user' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-800 border-slate-700 text-emerald-400'}`}>
                        {message.type === 'user' ? <User size={16} /> : <Bot size={16} />}
                      </div>
                      <div className={`p-3 sm:p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${message.type === 'user' ? 'bg-indigo-600 text-white rounded-tr-sm' : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm'}`}>
                        <div className="whitespace-pre-wrap break-words">{message.content}</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
              {isLoading && (
                 <div className="flex justify-start w-full">
                    <div className="flex gap-3">
                       <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border mt-1 bg-slate-800 border-slate-700 text-emerald-400">
                          <Bot size={16} />
                       </div>
                       <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-sm p-4 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" />
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-150" />
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-300" />
                       </div>
                    </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 sm:p-4 bg-slate-950 border-t border-slate-800 shrink-0">
              <div className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type message..."
                  disabled={isLoading}
                  className="flex-1 bg-slate-900 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 border-indigo-500/0 transition-all font-sans text-sm sm:text-base"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  className="h-[46px] w-[46px] sm:h-[50px] sm:w-[50px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20"
                >
                  {isLoading ? <RefreshCw className="animate-spin" size={20} /> : <Send size={20} />}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* --- RIGHT COLUMN (DESKTOP) --- */}
        {/* Hidden on mobile, Flex on LG */}
        <div className="hidden lg:flex w-80 shrink-0 flex-col h-full">
          <Card className="flex-1 flex flex-col bg-slate-900 border-slate-800 shadow-xl overflow-hidden rounded-xl">
             {renderConfigPanel()}
          </Card>
        </div>

        {/* --- DRAWER  --- */}
        {showMobileSettings && (
           <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
              {/* Backdrop */}
              <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setShowMobileSettings(false)}
              />
              {/* Drawer Content */}
              <div className="relative w-[85%] max-w-[350px] h-full bg-slate-900 shadow-2xl border-l border-slate-800 flex flex-col animate-in slide-in-from-right duration-200">
                 {renderConfigPanel()}
              </div>
           </div>
        )}

      </div>
    </BusinessLayout>
  );
}
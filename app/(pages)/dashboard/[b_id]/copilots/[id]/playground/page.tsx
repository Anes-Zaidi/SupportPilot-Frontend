"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Play, 
  Trash2, 
  Download, 
  Upload, 
  Bot, 
  User, 
  Send, 
  Terminal, 
  RefreshCw,
  MessageSquare,
  Cpu,
  Settings,
  Save,
  AlertTriangle,
  Info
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from 'react-toastify';
import Link from 'next/link';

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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Configuration State
  const [config, setConfig] = useState<CopilotConfig | null>(null);
  const [initialConfig, setInitialConfig] = useState<CopilotConfig | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isConfigLoading, setIsConfigLoading] = useState(true);

  // Derived State
  const isDirty = JSON.stringify(config) !== JSON.stringify(initialConfig);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Fetch Configuration on Load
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

  // Warn on unsaved changes before unload
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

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
    if (!inputMessage.trim() || isLoading) return;

    if (isDirty) {
      const confirmSend = window.confirm("You have unsaved changes to your copilot configuration. Sending a message might use the OLD settings. Do you want to continue?");
      if (!confirmSend) return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    const session = await getSession();
    if (!session?.user?.id) {
      setIsLoading(false);
      // Ideally handle error state visually
      return;
    }

    let tempToken = token;
    
    // Lazy load token if not present
    if (!token) {
      try {
        const api_keys = await fetchApiKeys(b_id, session.user.id);
        
        if (!api_keys || api_keys.length === 0) {
          throw new Error('No API keys found.');
        }

        const activeKey = api_keys.find(k => k.type === 'private' && k.status === 'active');
        
        if (activeKey) {
            setToken(activeKey.key);
            tempToken = activeKey.key;
        } else {
             throw new Error('No active private key found.');
        }

      } catch (error) {
        logger.error('Auth Error:', error);
        const errorMessage = {
          id: (Date.now() + 1).toString(),
          type: 'assistant' as const,
          content: "System Error: Missing or invalid API credentials. Please configure your API keys in settings.",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
        setIsLoading(false);
        return;
      }
    }

    try {
      const response = await getMessage(tempToken || '', userMessage.content, id, session.user.id);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response || 'No response received from agent.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error('Playground API error:', error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: "Connection failed: Unable to reach the inference engine.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => setMessages([]);

  const exportChat = () => {
    const chatData = { timestamp: new Date().toISOString(), messages };
    const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `session_log_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importChat = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const chatData = JSON.parse(e.target?.result as string);
        if (chatData.messages) setMessages(chatData.messages);
      } catch (error) {
        console.error('Import failed', error);
      }
    };
    reader.readAsText(file);
  };

  return (
    <BusinessLayout
      title="Playground"
      subtitle="Simulation Environment"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "Copilots", href: `/dashboard/${b_id}/copilots` },
        { label: "Playground" }
      ]}
      className="bg-slate-950 min-h-screen font-sans text-slate-400 p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-[1600px] mx-auto h-[calc(100vh-140px)] min-h-[600px] relative z-10 flex gap-6">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* --- LEFT COLUMN: CHAT INTERFACE --- */}
        <div className="flex-1 flex flex-col min-w-0">
          <Card className="flex-1 flex flex-col bg-slate-900 border-slate-800 shadow-2xl overflow-hidden rounded-xl">
            
            {/* Header & Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                 <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400">
                    <Terminal size={20} />
                 </div>
                 <div>
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      Live Interaction
                      <Badge variant="outline" className="text-[10px] text-emerald-400 border-emerald-500/20 bg-emerald-500/10 h-5 px-1.5">
                         CONNECTED
                      </Badge>
                    </h2>
                    <p className="text-xs text-slate-500 font-mono">Environment: Production</p>
                 </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                 <Button 
                   variant="ghost" 
                   size="sm" 
                   onClick={clearChat}
                   className="text-slate-400 hover:text-red-400 hover:bg-red-950/20"
                   title="Clear Console"
                 >
                   <Trash2 size={16} />
                 </Button>
                 <div className="h-4 w-px bg-slate-800 mx-1" />
                 <Button 
                   variant="ghost" 
                   size="sm" 
                   onClick={exportChat}
                   className="text-slate-400 hover:text-white"
                   title="Export Log"
                 >
                   <Download size={16} />
                 </Button>
                 <Button 
                   variant="ghost" 
                   size="sm" 
                   onClick={() => fileInputRef.current?.click()}
                   className="text-slate-400 hover:text-white"
                   title="Import Log"
                 >
                   <Upload size={16} />
                 </Button>
                 <input 
                   type="file" 
                   ref={fileInputRef} 
                   className="hidden" 
                   accept=".json" 
                   onChange={importChat} 
                 />
              </div>
            </div>

            {/* Chat Viewport */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-900/50 scrollbar-hide">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-50">
                  <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 border border-slate-700">
                     <Cpu size={40} className="text-slate-600" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-300">System Ready</h3>
                  <p className="text-sm text-slate-500 max-w-xs text-center mt-2">
                    Initialize conversation to test agent logic, retrieval, and tone.
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`flex w-full ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`
                      flex gap-3 max-w-[85%] lg:max-w-[75%]
                      ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}
                    `}>
                      <div className={`
                        shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border mt-1
                        ${message.type === 'user' 
                          ? 'bg-indigo-600 border-indigo-500 text-white' 
                          : 'bg-slate-800 border-slate-700 text-emerald-400'}
                      `}>
                        {message.type === 'user' ? <User size={16} /> : <Bot size={16} />}
                      </div>
                      <div className={`
                        p-4 rounded-2xl text-sm leading-relaxed shadow-sm
                        ${message.type === 'user'
                          ? 'bg-indigo-600 text-white rounded-tr-sm'
                          : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm'}
                      `}>
                        <div className="whitespace-pre-wrap">{message.content}</div>
                        <div className={`text-[10px] mt-2 font-mono opacity-50 ${message.type === 'user' ? 'text-indigo-200' : 'text-slate-500'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex justify-start w-full">
                   <div className="flex gap-3 max-w-[75%]">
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
            <div className="p-4 bg-slate-950 border-t border-slate-800">
              <div className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message here..."
                  disabled={isLoading}
                  className="flex-1 bg-slate-900 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50 transition-all font-sans"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  className="h-[50px] w-[50px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20 disabled:bg-slate-800 disabled:text-slate-600"
                >
                  {isLoading ? <RefreshCw className="animate-spin" size={20} /> : <Send size={20} />}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* --- RIGHT COLUMN: CONFIGURATION PANEL --- */}
        <div className="w-80 shrink-0 flex flex-col">
          <Card className="flex-1 flex flex-col bg-slate-900 border-slate-800 shadow-xl overflow-hidden rounded-xl">
             <div className="p-4 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <Settings size={18} className="text-slate-400" />
                   <h2 className="text-sm font-bold text-white">Configuration</h2>
                </div>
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
                                   <p>Select the AI model architecture. Larger models are smarter but slower/costlier.</p>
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
                             <SelectItem value="qwen-turbo" className="focus:bg-slate-800 text-slate-300">
                                <span className="flex items-center justify-between w-full gap-2">
                                  Qwen Turbo
                                  <Badge variant="secondary" className="text-[9px] bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-1 py-0 h-4">FAST</Badge>
                                </span>
                             </SelectItem>
                             <SelectItem value="qwen-max" className="focus:bg-slate-800 text-slate-300">
                                <span className="flex items-center justify-between w-full gap-2">
                                  Qwen Max
                                  <Badge variant="secondary" className="text-[9px] bg-indigo-500/10 text-indigo-400 border-indigo-500/20 px-1 py-0 h-4">SMART</Badge>
                                </span>
                             </SelectItem>
                             <SelectItem value="gpt-4o" disabled className="text-slate-500 cursor-not-allowed opacity-50">
                                <span className="flex items-center justify-between w-full gap-2">
                                  GPT-4o
                                  <Badge variant="outline" className="text-[9px] bg-transparent text-amber-500 border-amber-500/30 px-1 py-0 h-4">SOON</Badge>
                                </span>
                             </SelectItem>
                             <SelectItem value="gpt-5" disabled className="text-slate-500 cursor-not-allowed opacity-50">
                                <span className="flex items-center justify-between w-full gap-2">
                                  GPT-5
                                  <Badge variant="outline" className="text-[9px] bg-transparent text-purple-500 border-purple-500/30 px-1 py-0 h-4">FUTURE</Badge>
                                </span>
                             </SelectItem>
                          </SelectContent>
                       </Select>
                    </div>

                    {/* Temperature Slider */}
                    <div className="space-y-3 pt-2">
                       <div className="flex items-center justify-between">
                          <Label className="text-xs font-semibold text-slate-300">Temperature</Label>
                          <span className="text-xs font-mono text-indigo-400 bg-indigo-950/30 px-1.5 rounded">{config.temperature.toFixed(1)}</span>
                       </div>
                       
                       <div className="relative pt-1">
                          <input 
                             type="range" 
                             min="0" 
                             max="1" 
                             step="0.1" 
                             value={config.temperature}
                             onChange={(e) => setConfig({ ...config, temperature: parseFloat(e.target.value) })}
                             className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                          />
                          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                             <span>PRECISE</span>
                             <span>BALANCED</span>
                             <span>CREATIVE</span>
                          </div>
                       </div>
                       
                       <div className="text-[10px] text-slate-500 leading-relaxed bg-slate-950/50 p-2 rounded border border-slate-800/50">
                          {config.temperature < 0.4 
                             ? "Deterministic & factual. Best for Q&A and exact information."
                             : config.temperature > 0.7 
                                ? "Creative & unpredictable. Best for brainstorming and casual chat."
                                : "Balanced mix of accuracy and creativity."}
                       </div>
                    </div>

                    {/* System Prompt */}
                    <div className="space-y-3 pt-2 flex-1 flex flex-col">
                       <div className="flex items-center justify-between">
                          <Label className="text-xs font-semibold text-slate-300">System Prompt</Label>
                       </div>
                       <Textarea
                          value={config.prompt || ''}
                          onChange={(e) => setConfig({ ...config, prompt: e.target.value })} 
                          className="flex-1 bg-slate-950 border-slate-800 text-slate-300 text-xs font-mono min-h-[200px] resize-none focus:ring-1 focus:ring-indigo-500/50"
                          placeholder="You are a helpful assistant..."
                       />
                       <p className="text-[10px] text-slate-500">
                          Define the core personality and rules for your copilot.
                       </p>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-40 text-slate-500 text-sm">
                     Failed to load config
                  </div>
                )}
             </div>
             
             {/* Sticky Footer for Dirty State Warning if needed, or just keep header button */}
             {isDirty && (
                <div className="p-3 bg-amber-500/10 border-t border-amber-500/20 text-amber-400 text-xs flex items-center gap-2">
                   <AlertTriangle size={12} />
                   <span>Unsaved changes</span>
                </div>
             )}
          </Card>
        </div>

      </div>
    </BusinessLayout>
  );
}
"use client";

import { useState, useEffect } from "react";
import { 
  Zap, 
  Trash2, 
  Edit3, 
  Globe, 
  ShieldCheck, 
  Terminal,
  Activity,
  Info,
  HelpCircle,
  CheckCircle2,
  Mail,
  MessageSquare,
  Lock,
  ChevronRight,
  Save,
  Code,
  FileJson,
  TestTube2,
  XCircle,
  Eye,
  EyeOff,
  Loader2,
  Plus
} from "lucide-react";
import config from "@/app/core/config";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";
import { ActionType , WebhookConfig , CopilotActionRow , ActionInput } from "./local_types";
import { encryptValue , decryptValue } from "./actions";

// --- ACTION CARD COMPONENT ---

interface ActionCardProps {
  action: CopilotActionRow;
  mockPayload?: string;
  onDelete: (id: number) => void;
  onEdit: (action: CopilotActionRow) => void;
  onTest: () => void;
}

export function ActionCard({ action, mockPayload, onDelete, onEdit, onTest }: ActionCardProps) {
  const isWebhook = action.action_type === "Webhook";
  const config = action.configuration as WebhookConfig; 
  const [showPayload, setShowPayload] = useState(false);

  const methodColors: Record<string, string> = {
    GET: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    POST: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    PUT: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    DELETE: "text-red-400 bg-red-400/10 border-red-400/20",
  };

  return (
    <Card className="bg-slate-900 border-slate-800 hover:border-indigo-500/30 transition-all group overflow-hidden relative flex flex-col h-full">
       <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 z-10 bg-gradient-to-l from-slate-900 via-slate-900/80 to-transparent pl-8">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-auto px-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-950/30 gap-1.5" 
            onClick={() => onTest()}
          >
             <Terminal size={14} />
             <span className="text-xs">Test</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-auto px-2 text-slate-400 hover:text-white hover:bg-white-950/30 gap-1.5"
            onClick={() => onEdit(action)}
          >
             <Edit3 size={14} />
             <span className="text-xs">Edit</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-auto px-2 text-slate-400 hover:text-red-400 hover:bg-red-950/30 gap-1.5" 
            onClick={() => onDelete(action.id)}
          >
             <Trash2 size={14} />
             <span className="text-xs">Delete</span>
          </Button>
       </div>

       <CardHeader className="pb-3">
          <div className="flex items-center justify-between mb-2">
             <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono text-[10px] px-2 border-slate-700 bg-slate-800 text-slate-300">
                   {action.action_type.toUpperCase()}
                </Badge>
                {isWebhook && (
                   <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${methodColors[config.method || 'GET']}`}>
                      {config.method || 'GET'}
                   </span>
                )}
             </div>
             <div className="flex items-center gap-2 text-[10px] font-mono">
                {action.state === "Active" ? (
                  <>
                    <Activity size={12} className="text-emerald-500" />
                    <span className="text-emerald-400">ACTIVE</span>
                  </>
                ) : action.state === "Error" ? (
                  <>
                    <XCircle size={12} className="text-red-500" />
                    <span className="text-red-400">ERROR</span>
                  </>
                ) : (
                  <>
                    <Activity size={12} className="text-slate-500" />
                    <span className="text-slate-500">INACTIVE</span>
                  </>
                )}
             </div>
          </div>
          <CardTitle className="text-base text-white truncate pr-16">{action.name}</CardTitle>
          <p className="text-sm text-slate-400 line-clamp-2 min-h-[40px]">{action.description}</p>
       </CardHeader>
       
       <CardContent className="flex-1 flex flex-col justify-end">
          <div className="space-y-3">
             {isWebhook && (
                <div className="flex items-center gap-2 bg-slate-950 p-2 rounded border border-slate-800 group-hover:border-indigo-500/20 transition-colors">
                   <Globe size={14} className="text-slate-500 shrink-0" />
                   <code className="text-xs text-indigo-300 truncate font-mono select-all">{config.url}</code>
                </div>
             )}
             
             {/* Payload Toggle */}
             {mockPayload && (
                <div className="pt-2">
                   <div 
                      className="flex items-center gap-2 text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1.5 cursor-pointer hover:text-slate-300 transition-colors w-fit"
                      onClick={() => setShowPayload(!showPayload)}
                   >
                      <FileJson size={12} />
                      {showPayload ? "Hide Example Payload" : "Show Example Payload"}
                   </div>
                   {showPayload && (
                      <div className="bg-slate-950/50 p-3 rounded border border-slate-800/50 relative">
                         <pre className="text-[10px] text-slate-400 font-mono overflow-x-auto custom-scrollbar">
                            {mockPayload}
                         </pre>
                      </div>
                   )}
                </div>
             )}

             <div className="flex items-center gap-4 text-xs text-slate-500 border-t border-slate-800/50 pt-3 mt-1">
                <div className="flex items-center gap-1.5">
                   <Terminal size={12} />
                   <span>{action.inputs?.length || 0} Inputs</span>
                </div>
                {isWebhook && (
                   <div className="flex items-center gap-1.5">
                      <ShieldCheck size={12} />
                      <span>{config.headers && Object.keys(config.headers).length > 0 ? "Auth Configured" : "Public"}</span>
                   </div>
                )}
             </div>
          </div>
       </CardContent>
    </Card>
  );
}

// --- CREATE / EDIT MODAL COMPONENT ---

interface CreateActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (action: Partial<CopilotActionRow>) => void | Promise<void>;
  initialData?: CopilotActionRow | null;
  // Function to generate the preview string
  payloadGenerator?: (name: string, inputs: ActionInput[]) => string;
}

export function CreateActionModal({ isOpen, onClose, onSave, initialData, payloadGenerator }: CreateActionModalProps) {
  const [step, setStep] = useState(1);
  const [actionType, setActionType] = useState<ActionType | null>(null);
  
  // State for Webhook Config
  const [webhookConfig, setWebhookConfig] = useState<WebhookConfig>({ method: "POST", url: "", headers: {} });
  const [headerDraft, setHeaderDraft] = useState({ key: "", value: "" });
  // State for Inputs
  const [inputs, setInputs] = useState<ActionInput[]>([]);
  const [inputDraft, setInputDraft] = useState<ActionInput>({ name: "", type: "string", description: "", required: true });
  // Core Meta
  const [meta, setMeta] = useState({ name: "", description: "" });

  const isEditMode = !!initialData;

  // This logic ensures fields are populated correctly when editing
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // Edit Mode : populate all states
        setStep(1); 
        setActionType(initialData.action_type);
        setMeta({ 
          name: initialData.name || "", 
          description: initialData.description || "" 
        });
        setInputs(initialData.inputs || []);
        
        if (initialData.action_type === "Webhook") {
          // Explicitly fallback to default values to prevent "undefined" inputs
          const existingConfig = initialData.configuration as WebhookConfig;
          setWebhookConfig({ 
            method: existingConfig?.method || "POST", 
            url: existingConfig?.url || "", 
            headers: existingConfig?.headers || {} 
          });
        } else {
          setWebhookConfig({ method: "POST", url: "", headers: {} });
        }
      } else {
        // Create Mode : clear form
        resetForm();
      }
    }
  }, [isOpen, initialData]);

  const addInput = () => {
    if(!inputDraft.name) return;
    setInputs([...inputs, inputDraft]);
    setInputDraft({ name: "", type: "string", description: "", required: true });
  };

  const removeInput = (idx: number) => setInputs(inputs.filter((_, i) => i !== idx));

  const [decryptingKey, setDecryptingKey] = useState<string | null>(null);
  const [visibleHeaders, setVisibleHeaders] = useState<Record<string, string>>({});

  const addHeader = async () => {
    if (!headerDraft.key || !headerDraft.value) return;
    
    // Store RAW value temporarily (encrypt on save)
    setWebhookConfig({
      ...webhookConfig,
      headers: { ...webhookConfig.headers, [headerDraft.key]: headerDraft.value }
    });
    setHeaderDraft({ key: "", value: "" });
  };

  const removeHeader = (key: string) => {
    const newHeaders = { ...webhookConfig.headers };
    delete newHeaders[key];
    setWebhookConfig({ ...webhookConfig, headers: newHeaders });
    // Also remove from visible headers
    if (visibleHeaders[key]) {
      const newVisible = { ...visibleHeaders };
      delete newVisible[key];
      setVisibleHeaders(newVisible);
    }
  };

  const isEncrypted = (key: string, value: string) => {
    // If we have initial data and the value matches, it's encrypted
    // Otherwise it's a new/edited value which is raw
    if (!initialData || !initialData.configuration) return false;
    const initialConfig = initialData.configuration as WebhookConfig;
    return initialConfig.headers?.[key] === value;
  };

  const toggleHeaderVisibility = async (key: string, value: string) => {
    if (visibleHeaders[key]) {
      // Hide it
      const newVisible = { ...visibleHeaders };
      delete newVisible[key];
      setVisibleHeaders(newVisible);
    } else {
      // Check if it's an encrypted value or a raw new value
      if (isEncrypted(key, value)) {
         // Decrypt and show
         setDecryptingKey(key);
         const decrypted = await decryptValue(value);
         setDecryptingKey(null);
         
         if (decrypted) {
           setVisibleHeaders({ ...visibleHeaders, [key]: decrypted });
         }
      } else {
         // It's raw, just show it
         setVisibleHeaders({ ...visibleHeaders, [key]: value });
      }
    }
  };

  const handleSave = async () => {
    if (!actionType) return;

    // Process headers: Encrypt any that are new/raw
    let finalHeaders: Record<string, string> = { ...webhookConfig.headers };
    
    if (actionType === "Webhook" && finalHeaders) {
       for (const [key, value] of Object.entries(finalHeaders)) {
          if (!isEncrypted(key, value)) {
             // It's a raw value, encrypt it
             finalHeaders[key] = await encryptValue(value);
          }
       }
    }

    const id = initialData?.id || Date.now();
    const created_at = initialData?.created_at || new Date().toISOString();

    const payload: Partial<CopilotActionRow> = {
       id, 
       name: meta.name,
       description: meta.description,
       action_type: actionType,
       configuration: actionType === "Webhook" ? { ...webhookConfig, headers: finalHeaders } : {}, 
       inputs: inputs,
       created_at,
    };
    await onSave(payload);
    resetForm();
  };

  const resetForm = () => {
     setStep(1);
     setActionType(null);
     setMeta({ name: "", description: "" });
     setWebhookConfig({ method: "POST", url: "", headers: {} });
     setInputs([]);
  }

  const steps = [
      { id: 1, title: "Type" },
      { id: 2, title: "Identity" },
      { id: 3, title: "Config" },
      { id: 4, title: "Inputs" }
  ];

  const handleNext = () => {
      if (step === 1 && !actionType) return;
      if (step === 2 && (!meta.name || !meta.description)) return;
      if (step === 3 && actionType !== "Webhook") {
          setStep(4); 
          return;
      }
      setStep(step + 1);
  }

   return (
      <Dialog open={isOpen} onOpenChange={onClose}>
         <DialogContent className="bg-slate-900 border-slate-800 text-slate-300 max-w-4xl overflow-hidden flex flex-col h-[95vh]">
         <DialogHeader>
            <div className="flex items-center justify-between mb-2">
               <DialogTitle className="text-white">
                  {isEditMode ? "Edit Capability" : "New Capability"}
               </DialogTitle>
               {/* Stepper */}
               <div className="flex items-center gap-1">
                     {steps.map((s) => (
                        <div key={s.id} className="flex items-center">
                           <div className={`
                                 h-2 w-8 rounded-full transition-all duration-300 
                                 ${step >= s.id ? 'bg-indigo-500' : 'bg-slate-800'}
                                 ${step === s.id ? 'ring-2 ring-indigo-500/30' : ''}
                           `} />
                           {s.id < 4 && <div className="w-1" />}
                        </div>
                     ))}
               </div>
            </div>
            <DialogDescription className="text-xs">
               Step {step} of 4: {steps[step-1].title}
            </DialogDescription>
         </DialogHeader>

         {/* --- FORM BODY --- */}
         <div className="flex-1 overflow-y-auto py-2 custom-scrollbar pr-2 min-h-[350px]">
               
               {/* STEP 1: TYPE SELECTOR */}
               {step === 1 && (
               <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
                  <div className="text-center mb-6">
                        <h3 className="text-lg font-bold text-white">Choose Action Type</h3>
                        <p className="text-sm text-slate-400">What kind of task should the Copilot perform?</p>
                  </div>

                  <div className="grid gap-4 max-w-2xl mx-auto">
                     {/* Webhook Option */}
                     <div 
                        onClick={() => setActionType("Webhook")}
                        className={`
                           group relative p-4 rounded-xl border-2 transition-all cursor-pointer flex gap-4 items-start
                           ${actionType === "Webhook" 
                              ? "border-indigo-500 bg-indigo-950/20" 
                              : "border-slate-800 bg-slate-900 hover:border-slate-700 hover:bg-slate-800"}
                        `}
                     >
                        <div className={`p-3 rounded-lg ${actionType === "Webhook" ? "bg-indigo-500 text-white" : "bg-slate-800 text-slate-400 group-hover:text-white"}`}>
                           <Globe size={24} />
                        </div>
                        <div>
                           <h4 className={`font-bold ${actionType === "Webhook" ? "text-indigo-400" : "text-white"}`}>HTTP Webhook</h4>
                           <p className="text-sm text-slate-400 mt-1">Connect to any REST API. Fetch data, update records, or trigger external workflows.</p>
                        </div>
                        {actionType === "Webhook" && <div className="absolute top-4 right-4 text-indigo-500"><CheckCircle2 size={20} /></div>}
                     </div>

                     {/* Email Option */}
                     <div className="relative p-4 rounded-xl border border-slate-800 bg-slate-900/50 opacity-70 flex gap-4 items-start grayscale cursor-not-allowed">
                        <div className="p-3 rounded-lg bg-slate-800 text-slate-500">
                           <Mail size={24} />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-300 flex items-center gap-2">Send Email <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">SOON</span></h4>
                           <p className="text-sm text-slate-500 mt-1">Send transactional emails (e.g. order confirmations, password resets) directly from the chat.</p>
                        </div>
                        <Lock size={16} className="absolute top-4 right-4 text-slate-600" />
                     </div>

                     {/* SMS Option */}
                     <div className="relative p-4 rounded-xl border border-slate-800 bg-slate-900/50 opacity-70 flex gap-4 items-start grayscale cursor-not-allowed">
                        <div className="p-3 rounded-lg bg-slate-800 text-slate-500">
                           <MessageSquare size={24} />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-300 flex items-center gap-2">Send SMS <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">SOON</span></h4>
                           <p className="text-sm text-slate-500 mt-1">Send text alerts or verification codes via connected Twilio/Vonage accounts.</p>
                        </div>
                        <Lock size={16} className="absolute top-4 right-4 text-slate-600" />
                     </div>
                  </div>
               </div>
               )}

               {/* STEP 2: IDENTITY (NAME & DESC) */}
               {step === 2 && (
               <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 max-w-2xl mx-auto">
                  <div className="space-y-4">
                     <div className="grid gap-2">
                        <Label className="text-white text-xs uppercase font-bold tracking-wider">Action Name</Label>
                        <Input 
                           placeholder="e.g. Check Inventory" 
                           className="bg-slate-950 border-slate-800 text-white focus:border-indigo-500 h-11" 
                           value={meta.name}
                           onChange={e => setMeta({...meta, name: e.target.value})}
                        />
                     </div>
                     <div className="grid gap-2">
                        <div className="flex justify-between items-center">
                           <Label className="text-white text-xs uppercase font-bold tracking-wider">AI Instructions</Label>
                           <TooltipProvider>
                              <Tooltip>
                                    <TooltipTrigger><HelpCircle size={14} className="text-slate-500" /></TooltipTrigger>
                                    <TooltipContent className="bg-slate-800 border-slate-700 text-slate-300">The most important field. The AI reads this to decide when to run this action.</TooltipContent>
                              </Tooltip>
                           </TooltipProvider>
                        </div>
                        <Textarea 
                           placeholder="e.g. Use this tool when a user asks about product availability. Required inputs: SKU." 
                           className="bg-slate-950 border-slate-800 text-white focus:border-indigo-500 min-h-[120px]"
                           value={meta.description}
                           onChange={e => setMeta({...meta, description: e.target.value})}
                        />
                        <Alert className="bg-indigo-900/20 border-indigo-500/20 text-indigo-200 py-3">
                           <Info className="h-4 w-4 text-indigo-400" />
                           <AlertDescription className="text-xs ml-2">
                              <strong>Tip:</strong> Be specific about "When" to use this action. e.g. "Only run this if the user provides an Order ID."
                           </AlertDescription>
                        </Alert>
                     </div>
                  </div>
               </div>
               )}

               {/* STEP 3: TECHNICAL CONFIG */}
               {step === 3 && (
               <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 max-w-2xl mx-auto">
                  {actionType === "Webhook" ? (
                     <>
                        <div className="grid grid-cols-4 gap-4">
                           <div className="col-span-1">
                              <Label className="text-white text-xs uppercase font-bold tracking-wider">Method</Label>
                              <Select 
                                 value={webhookConfig.method} 
                                 onValueChange={(v) => setWebhookConfig({...webhookConfig, method: v as any})}
                              >
                                    <SelectTrigger className="bg-slate-950 border-slate-800 text-white mt-2 h-10">
                                       <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                                       {["GET", "POST", "PUT", "DELETE"].map(m => (
                                          <SelectItem key={m} value={m}>{m}</SelectItem>
                                       ))}
                                    </SelectContent>
                              </Select>
                           </div>
                           <div className="col-span-3">
                              <Label className="text-white text-xs uppercase font-bold tracking-wider">Endpoint URL</Label>
                              <div className="relative mt-2">
                                 <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                                 <Input 
                                    placeholder="https://api.example.com/v1/resource" 
                                    className="bg-slate-950 border-slate-800 text-white font-mono text-sm pl-9 h-10 focus:border-indigo-500"
                                    value={webhookConfig.url}
                                    onChange={e => setWebhookConfig({...webhookConfig, url: e.target.value})}
                                 />
                              </div>
                           </div>
                        </div>
                        
                        <div className="pt-2 space-y-3">
                           <Label className="text-white text-xs uppercase font-bold tracking-wider">Authentication Headers</Label>
                           
                           {/* --- SECURITY NOTICE --- */}
                           <div className="bg-slate-950/50 border border-indigo-500/30 rounded-lg p-4 mb-2">
                              <div className="flex items-start gap-3">
                                 <ShieldCheck className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                                 <div className="space-y-1">
                                       <h4 className="text-xs font-bold text-indigo-300">Zero-Knowledge Security</h4>
                                       <p className="text-[11px] text-slate-400 leading-relaxed">
                                          Your headers and tokens are <span className="text-slate-300 font-medium">encrypted at rest</span> using AES-256. 
                                          They are strictly private and <strong>never accessible</strong> by our team or any third parties. 
                                          Only you can decrypt them to view.
                                       </p>
                                 </div>
                              </div>
                           </div>

                           <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                              {/* Header List */}
                              {Object.entries(webhookConfig.headers || {}).length > 0 && (
                                 <div className="space-y-2 mb-3">
                                    {Object.entries(webhookConfig.headers || {}).map(([key, value]) => (
                                    <div key={key} className="flex items-center gap-2 bg-slate-900 border border-slate-700 p-2 rounded text-xs group">
                                       <span className="text-indigo-400 font-mono">{key}:</span>
                                       <span className="text-slate-400 font-mono truncate flex-1">
                                          {visibleHeaders[key] ? visibleHeaders[key] : "••••••••••••••••"}
                                       </span>
                                       
                                       <Button 
                                          variant="ghost" 
                                          size="icon" 
                                          className="h-5 w-5 text-slate-500 hover:text-indigo-400"
                                          onClick={() => toggleHeaderVisibility(key, value as string)}
                                          disabled={decryptingKey === key}
                                       >
                                             {decryptingKey === key ? (
                                             <Loader2 size={12} className="animate-spin" />
                                             ) : visibleHeaders[key] ? (
                                             <EyeOff size={12} />
                                             ) : (
                                             <Eye size={12} />
                                             )}
                                       </Button>

                                       <Button 
                                          variant="ghost" 
                                          size="icon" 
                                          className="h-5 w-5 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                          onClick={() => removeHeader(key)}
                                       >
                                             <Trash2 size={12} />
                                       </Button>
                                    </div>
                                    ))}
                                 </div>
                              )}

                              <div className="flex gap-2 items-center">
                                 <Input 
                                    placeholder="Key (e.g. Authorization)" 
                                    className="bg-slate-900 border-slate-700 text-xs h-8" 
                                    value={headerDraft.key}
                                    onChange={e => setHeaderDraft({...headerDraft, key: e.target.value})}
                                 />
                                 <span className="text-slate-500">:</span>
                                 <Input 
                                    placeholder="Value (e.g. Bearer token)" 
                                    className="bg-slate-900 border-slate-700 text-xs h-8" 
                                    type="password" 
                                    value={headerDraft.value}
                                    onChange={e => setHeaderDraft({...headerDraft, value: e.target.value})}
                                 />
                              </div>
                              <Button 
                                 variant="ghost" 
                                 size="sm" 
                                 className="w-full text-xs text-indigo-400 h-6 border border-dashed border-indigo-500/20 hover:bg-indigo-500/10"
                                 onClick={addHeader}
                              >
                                 + Add Header
                              </Button>
                           </div>
                        </div>
                     </>
                  ) : (
                     <div className="flex flex-col items-center justify-center py-12 text-center opacity-50">
                        <p>This capability requires no additional configuration.</p>
                     </div>
                  )}
               </div>
               )}

               {/* STEP 4: PARAMETERS & PREVIEW */}
               {step === 4 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-300 grid grid-cols-1 gap-6 pb-6">
                     
                     {/* Left Column: Input Builder */}
                     <div className="space-y-4 flex flex-col ">
                        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                           <p className="text-xs text-blue-200 flex gap-2">
                              <Info size={14} className="shrink-0 mt-0.5" />
                              Define variables the AI needs to extract from the user's message.
                           </p>
                        </div>

                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col">
                           {/* Input Creator */}
                           <div className="space-y-4 mb-6 sticky top-0 bg-slate-950 z-10 pb-4 border-b border-slate-800">
                              <div className="grid grid-cols-2 gap-4">
                                 <div className="space-y-1.5">
                                    <Label className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Variable Name</Label>
                                    <Input 
                                       placeholder="e.g. order_id" 
                                       className="bg-slate-900 border-slate-700 h-9 text-xs font-mono"
                                       value={inputDraft.name}
                                       onChange={e => setInputDraft({...inputDraft, name: e.target.value})}
                                    />
                                 </div>
                                 <div className="space-y-1.5">
                                    <Label className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Type</Label>
                                    <Select 
                                       value={inputDraft.type} 
                                       onValueChange={(v: any) => setInputDraft({...inputDraft, type: v})}
                                    >
                                       <SelectTrigger className="h-9 text-xs bg-slate-900 border-slate-700"><SelectValue /></SelectTrigger>
                                       <SelectContent className="bg-slate-900 border-slate-800 text-white">
                                          <SelectItem value="string">String</SelectItem>
                                          <SelectItem value="number">Number</SelectItem>
                                          <SelectItem value="boolean">Boolean</SelectItem>
                                       </SelectContent>
                                    </Select>
                                 </div>
                              </div>

                              <div className="space-y-1.5">
                                 <Label className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Description</Label>
                                 <Input 
                                    placeholder="Tell the AI what this parameter represents..." 
                                    className="bg-slate-900 border-slate-700 h-9 text-xs"
                                    value={inputDraft.description}
                                    onChange={e => setInputDraft({...inputDraft, description: e.target.value})}
                                 />
                              </div>

                              <div className="flex items-center justify-between bg-slate-900/50 p-2 rounded border border-slate-800">
                                 <div className="flex flex-col">
                                    <span className="text-xs font-semibold text-white">Required Parameter</span>
                                    <span className="text-[10px] text-slate-500">Should the AI always extract this?</span>
                                 </div>
                                 <Switch 
                                    checked={inputDraft.required}
                                    onCheckedChange={(checked) => setInputDraft({...inputDraft, required: checked})}
                                 />
                              </div>

                              <Button size="sm" onClick={addInput} className="w-full bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold">
                                 <Plus className="w-3.5 h-3.5 mr-1.5" /> Append Parameter
                              </Button>
                           </div>
                           
                           {/* List */}
                           <div className="space-y-2 mt-4">
                              {inputs.length === 0 && (
                                 <div className="text-center py-10 border border-dashed border-slate-800 rounded-lg h-full flex flex-col items-center justify-center opacity-50">
                                    <Terminal size={24} className="mb-2 text-slate-600" />
                                    <p className="text-xs text-slate-500">No parameters defined yet.</p>
                                 </div>
                              )}
                              {inputs.map((input, idx) => (
                                 <div key={idx} className="flex flex-col gap-2 bg-slate-900 p-3 rounded border border-slate-800 group relative">
                                    <div className="flex justify-between items-start">
                                       <div className="flex items-center gap-2">
                                          <div className="p-1.5 bg-slate-800 rounded text-indigo-400 font-mono text-[10px] uppercase border border-slate-700 leading-none">{input.type.substring(0,3)}</div>
                                          <span className="font-mono text-sm text-white font-bold">{input.name}</span>
                                          <Badge variant="outline" className={`text-[9px] px-1.5 h-4 border-none ${input.required ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
                                             {input.required ? 'REQUIRED' : 'OPTIONAL'}
                                          </Badge>
                                       </div>
                                       <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-500 hover:text-red-400 lg:opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeInput(idx)}>
                                          <Trash2 size={12} />
                                       </Button>
                                    </div>
                                    {input.description && (
                                       <p className="text-[11px] text-slate-400 italic line-clamp-1 border-l-2 border-slate-700 pl-2 ml-1">
                                          {input.description}
                                       </p>
                                    )}
                                 </div>
                              ))}
                           </div>
                        </div>
                     </div>

                     {/* Right Column: Live JSON Preview */}
                     <div className="flex flex-col bg-slate-950 rounded-xl border border-slate-800 ">
                        <div className="p-3 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                           <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                              <Code size={14} className="text-indigo-400" />
                              LIVE PAYLOAD PREVIEW
                           </span>
                           <span className="text-[10px] text-slate-500 font-mono">Copilot &rarr; API</span>
                        </div>
                        <div className="p-4 bg-slate-950 relative min-h-[200px]">
                           {payloadGenerator ? (
                              <pre className="text-xs text-slate-400 font-mono h-full overflow-auto custom-scrollbar">
                                 {payloadGenerator(meta.name, inputs)}
                              </pre>
                           ) : (
                              <div className="flex items-center justify-center h-full text-slate-600 text-xs">
                                 Preview unavailable
                              </div>
                           )}
                           
                           {/* Overlay if no inputs */}
                           {inputs.length === 0 && (
                              <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center text-center p-4">
                                 <p className="text-sm text-slate-500">Add input variables to see how the payload will structure.</p>
                              </div>
                           )}
                        </div>
                        <div className="p-2 border-t border-slate-800 bg-slate-900/30 text-[10px] text-slate-500 text-center">
                           This is exactly what your API will receive.
                        </div>
                     </div>

                  </div>
               )}
         </div>

         {/* --- FOOTER NAVIGATION --- */}
         <DialogFooter className="flex justify-between sm:justify-between w-full pt-4 border-t border-slate-800 mt-2">
               {step > 1 ? (
               <Button variant="ghost" onClick={() => setStep(step - 1)} className="text-slate-400 hover:text-white">
                     Back
               </Button>
               ) : (
               <div /> // Spacer
               )}
               
               {step < 4 ? (
               <Button 
                  onClick={handleNext} 
                  className="bg-indigo-600 hover:bg-indigo-500 text-white group disabled:opacity-50"
                  disabled={
                     (step === 1 && !actionType) || 
                     (step === 2 && (!meta.name || !meta.description))
                  }
               >
                     Next Step <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
               </Button>
               ) : (
               <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                     {isEditMode ? "Save Changes" : "Deploy Action"} 
                     {isEditMode ? <Save className="w-4 h-4 ml-2" /> : <Zap className="w-4 h-4 ml-2 fill-current" />}
               </Button>
               )}
         </DialogFooter>
         </DialogContent>
      </Dialog>
   );
}

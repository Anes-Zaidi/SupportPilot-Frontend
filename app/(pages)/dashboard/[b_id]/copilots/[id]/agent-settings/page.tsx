"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { 
  User, 
  HelpCircle, 
  AlertTriangle, 
  Save, 
  CheckCircle2, 
  Code2, 
  MessageSquare,
  Info,
  Globe,
  Settings
} from "lucide-react";
import { FaInfoCircle } from "react-icons/fa";
import { BusinessLayout } from "@/components/business";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import { updateCopilotConfigToDB, getCopilotConfig } from "./actions";
import { LIMITS } from "@/app/lib/validation/agentConfig.validation";
import { AccordionSection, SaveConfigurationSection } from "@/components/agent-config";
import CharacterCounter from "@/components/agent-config/CharacterCounter";
import routes from "@/app/lib/routes";
import { AgentConfig } from "@/app/lib/types/businessConfig.types";
import InputSectionHeader from "../../components/InputSectionHeader";
import RichTextEditor from "@/components/agent-config/RichTextEditor";
import { ValidationError } from "@/components/agent-config/BusinessDetails";
import {LoadingState} from "@/components/ui/loading-state";


export default function AgentConfigPage() {
  const { t } = useTranslation('agent_config');
  const { b_id, id } = useParams() as { b_id: string, id: string };
  
  // State
  const [isMobile, setIsMobile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const initialConfigRef = useRef<any>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Form Fields
  const [copilotName, setCopilotName] = useState("");
  const [languagePreference, setLanguagePreference] = useState("auto");
  const [useEmojis, setUseEmojis] = useState(true);
  const [useMarkdown, setUseMarkdown] = useState(false);
  const [prompt, setPrompt] = useState<string>("");
  const [openSections, setOpenSections] = useState<string[]>(['personality']);

  // Responsive Check
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch Config
  useEffect(() => {
    const fetchCopilotConfig = async () => {
      if (!b_id || !id) return;
      setIsLoading(true);
      try {
        const result = await getCopilotConfig(id);
        if (result.success && result.content) {
          const config = result.content;
          setPrompt(config.prompt || "");
          setCopilotName(config.name || "");
          setLanguagePreference(config.language_preference || "auto");
          setUseEmojis(config.use_emojis ?? true);
          setUseMarkdown(config.use_markdown ?? false);
          
          initialConfigRef.current = {
            prompt: config.prompt || "",
            name: config.name || "",
            language_preference: config.language_preference || "auto",
            use_emojis: config.use_emojis ?? true,
            use_markdown: config.use_markdown ?? false,
          };
          setTimeout(() => setHasUnsavedChanges(false), 100);
        }
      } catch (error) {
        console.error('Error fetching agent configuration:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCopilotConfig();
  }, [id, b_id]);

  // Check Changes
  const checkForUnsavedChanges = useCallback(() => {
    if (!initialConfigRef.current) return false;
    const currentConfig = {
      prompt,
      name: copilotName,
      language_preference: languagePreference,
      use_emojis: useEmojis,
      use_markdown: useMarkdown,
    };
    return JSON.stringify(currentConfig) !== JSON.stringify(initialConfigRef.current);
  }, [prompt, copilotName, languagePreference, useEmojis, useMarkdown]);

  // Navigation Guard
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (checkForUnsavedChanges()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    const handleLinkClick = (e: Event) => {
      if (!checkForUnsavedChanges()) return;
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && link.href && !link.href.startsWith('javascript:')) {
        const url = new URL(link.href);
        if (url.pathname !== window.location.pathname) {
          e.preventDefault();
          e.stopPropagation();
          setHasUnsavedChanges(true);
          setPendingNavigation(link.href);
          setShowUnsavedWarning(true);
        }
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('click', handleLinkClick, true);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('click', handleLinkClick, true);
    };
  }, [checkForUnsavedChanges]);

  // Save Logic
  const handleSaveSettings = useCallback(async () => {
    setIsSaving(true);
    setSaveMessage(null);
    
    try {
      const config: AgentConfig = {
        prompt,
        copilotName,
        languagePreference,
        useEmojis,
        useMarkdown,
      };
      
      const response = await updateCopilotConfigToDB(id, config);
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        initialConfigRef.current = {
          prompt,
          name: copilotName,
          language_preference: languagePreference,
          use_emojis: useEmojis,
          use_markdown: useMarkdown,
        };
        setHasUnsavedChanges(false);
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        setSaveMessage({ type: 'error', text: response.message || t("failedToSaveSettings") });
      }
    } catch (error) {
      setSaveMessage({ type: 'error', text: t("errorOccurredWhileSaving") });
    } finally {
      setIsSaving(false);
    }
  }, [prompt, copilotName, languagePreference, useEmojis, useMarkdown, id, t]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]);
  };

  return (
    <BusinessLayout
      title="Copilot Settings"
      subtitle="Behavior Configuration"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "Configuration" }
      ]}
      headerAction={
        hasUnsavedChanges && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full animate-pulse">
            <AlertTriangle size={14} className="text-amber-500" />
            <span className="text-xs font-medium text-amber-400">Unsaved Changes</span>
          </div>
        )
      }
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen font-sans text-slate-400"
    >
      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none h-screen" />

        {/* Header Card */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 backdrop-blur-sm shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400">
              <Settings size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Agent Configuration</h2>
              <p className="text-sm text-slate-400">Define the personality, language model parameters, and output format of your AI.</p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <LoadingState message="LOADING_COPILOT_CONFIG..."/>
        ) : (
          <>
            {isMobile ? (
              <div className="space-y-6">
                <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
                  <CardHeader className="border-b border-slate-800 pb-4 bg-slate-950/30">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                        <User size={16} className="text-indigo-500" />
                        Identity & Behavior
                      </CardTitle>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-6 space-y-8">
                    {/* 1. Basic Settings Grid */}
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Display Name</label>
                        <input
                          type="text"
                          value={copilotName}
                          onChange={(e) => setCopilotName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-700"
                          placeholder="e.g. Support Bot"
                          maxLength={50}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Primary Language</label>
                        <div className="relative">
                           <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                           <select
                            value={languagePreference}
                            onChange={(e) => setLanguagePreference(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none"
                          >
                            <option value="auto">Auto-Detect (Adaptive)</option>
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* 2. Formatting Toggles */}
                    <div className="grid grid-cols-1 gap-6 p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                       {/* Emoji Toggle */}
                       <div className="flex items-center justify-between">
                          <div>
                             <span className="text-white font-medium text-sm flex items-center gap-2">
                               <MessageSquare size={14} className="text-yellow-500" /> Emoji Usage
                             </span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={useEmojis} onChange={(e) => setUseEmojis(e.target.checked)} className="sr-only peer" />
                            <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white"></div>
                          </label>
                       </div>

                       {/* Markdown Toggle */}
                       <div className="flex items-center justify-between">
                          <div>
                             <span className="text-white font-medium text-sm flex items-center gap-2">
                               <Code2 size={14} className="text-blue-500" /> Markdown Support
                             </span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={useMarkdown} onChange={(e) => setUseMarkdown(e.target.checked)} className="sr-only peer" />
                            <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white"></div>
                          </label>
                       </div>
                    </div>

                    {/* 3. System Prompt */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                         <label className="text-xs font-mono text-slate-500 uppercase">System Prompt Instructions</label>
                         <CharacterCounter current={prompt.length} max={LIMITS.BUSINESS_IDENTITY} className="text-[10px]" />
                      </div>
                      
                      <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
                         <RichTextEditor
                          value={prompt}
                          onChange={(value) => {
                            if (value.length <= LIMITS.BUSINESS_IDENTITY) setPrompt(value);
                          }}
                          placeholder="Define your agent's persona..."
                          rows={6}
                          t={t}
                          maxLength={LIMITS.BUSINESS_IDENTITY}
                          hasError={!!validationErrors.business_identity}
                        />
                      </div>
                      <ValidationError error={validationErrors.business_identity} />
                    </div>
                  </CardContent>
                </Card>
                
                <SaveConfigurationSection
                  onSave={handleSaveSettings}
                  isSaving={isSaving}
                  saveMessage={saveMessage}
                  t={t}
                  isMobile={true}
                />
              </div>
            ) : (
              <div className="space-y-6">
                <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
                  <CardHeader className="border-b border-slate-800 pb-4 bg-slate-950/30">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                        <User size={16} className="text-indigo-500" />
                        Identity & Behavior
                      </CardTitle>
                      {/* <HelpCircle className="text-slate-500 hover:text-white cursor-pointer" size={16} /> */}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-6 space-y-8">
                    
                    {/* 1. Basic Settings Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Display Name</label>
                        <input
                          type="text"
                          value={copilotName}
                          onChange={(e) => setCopilotName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-700"
                          placeholder="e.g. Support Bot"
                          maxLength={50}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">Primary Language</label>
                        <div className="relative">
                           <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                           <select
                            value={languagePreference}
                            onChange={(e) => setLanguagePreference(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2.5 text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none"
                          >
                            <option value="auto">Auto-Detect (Adaptive)</option>
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                            {/* Add other languages */}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* 2. Formatting Toggles */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                       
                       {/* Emoji Toggle */}
                       <div className="flex items-center justify-between">
                          <div>
                             <span className="text-white font-medium text-sm flex items-center gap-2">
                               <MessageSquare size={14} className="text-yellow-500" /> Emoji Usage
                             </span>
                             <p className="text-xs text-slate-500 mt-0.5">Allow AI to use emoticons in replies.</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={useEmojis} onChange={(e) => setUseEmojis(e.target.checked)} className="sr-only peer" />
                            <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white"></div>
                          </label>
                       </div>

                       {/* Markdown Toggle */}
                       <div className="flex items-center justify-between">
                          <div>
                             <span className="text-white font-medium text-sm flex items-center gap-2">
                               <Code2 size={14} className="text-blue-500" /> Markdown Support
                             </span>
                             <p className="text-xs text-slate-500 mt-0.5">Enable rich text formatting (bold, lists).</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={useMarkdown} onChange={(e) => setUseMarkdown(e.target.checked)} className="sr-only peer" />
                            <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white"></div>
                          </label>
                       </div>
                    </div>

                    {/* 3. System Prompt */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                         <label className="text-xs font-mono text-slate-500 uppercase">System Prompt Instructions</label>
                         <CharacterCounter current={prompt.length} max={LIMITS.BUSINESS_IDENTITY} className="text-[10px]" />
                      </div>
                      
                      <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
                         <RichTextEditor
                          value={prompt}
                          onChange={(value) => {
                            if (value.length <= LIMITS.BUSINESS_IDENTITY) setPrompt(value);
                          }}
                          placeholder="Define your agent's persona, tone of voice, and operational constraints..."
                          rows={6}
                          t={t}
                          maxLength={LIMITS.BUSINESS_IDENTITY}
                          hasError={!!validationErrors.business_identity}
                        />
                      </div>
                      <ValidationError error={validationErrors.business_identity} />
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                         <Info size={12} /> This instruction set overrides default behaviors. be specific about tone and limitations.
                      </p>
                    </div>

                  </CardContent>
                </Card>

                {/* Sticky Save Bar */}
                <div className="sticky bottom-6 z-20">
                   <SaveConfigurationSection
                    onSave={handleSaveSettings}
                    isSaving={isSaving}
                    saveMessage={saveMessage}
                    t={t}
                    isMobile={false}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>


        {/* Unsaved Changes Warning Modal */}
        {showUnsavedWarning && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-yellow-900/30 rounded-full">
                  <FaInfoCircle className="text-yellow-400 text-xl" />
                </div>
                <h3 className="text-lg font-bold text-white">Unsaved Changes</h3>
              </div>
              <p className="text-slate-300 mb-6">
                You have unsaved changes that will be lost if you leave this page. 
                Would you like to save your changes first?
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => {
                    setShowUnsavedWarning(false);
                    setPendingNavigation(null);
                  }}
                  className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
                >
                  Stay on Page
                </button>
                <button
                  onClick={() => {
                    setShowUnsavedWarning(false);
                    setHasUnsavedChanges(false);
                    if (pendingNavigation) {
                      window.location.href = pendingNavigation;
                    }
                    setPendingNavigation(null);
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Leave Without Saving
                </button>
                <button
                  onClick={async () => {
                    setShowUnsavedWarning(false);
                    await handleSaveSettings();
                    if (pendingNavigation) {
                      setTimeout(() => {
                        window.location.href = pendingNavigation;
                      }, 1000);
                    }
                    setPendingNavigation(null);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save & Leave
                </button>
              </div>
            </div>
            </div>
          )}

    </BusinessLayout>
  );
} 
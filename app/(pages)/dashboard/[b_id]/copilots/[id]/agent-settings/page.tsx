"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { FaQuestionCircle, FaInfoCircle, FaUser } from "react-icons/fa";
import { BusinessLayout, Card } from "@/components/business";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import { saveCopilotConfig, getCopilotConfig } from "./actions";
import { 
  LIMITS
} from "@/app/lib/validation/agentConfig.validation";
import { 
  AccordionSection,  
  SaveConfigurationSection,
} from "@/components/agent-config";
import CharacterCounter from "@/components/agent-config/CharacterCounter";
import routes from "@/app/lib/routes";
import { AgentConfig } from "@/app/lib/types/businessConfig.types";
import InputSectionHeader from "../../components/InputSectionHeader";
import RichTextEditor from "@/components/agent-config/RichTextEditor";
import { SectionHeader } from "@/components/agent-config/BusinessDetails";
import { ValidationError } from "@/components/agent-config/BusinessDetails";
import { User } from "lucide-react";

export default function AgentConfigPage() {
  const { t } = useTranslation('agent_config');
  const { b_id, id } = useParams() as { b_id: string, id: string };
  
  // Responsive state
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  
  // Save state
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  // Loading state
  const [isLoading, setIsLoading] = useState(true);
  
  // Unsaved changes tracking
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const initialConfigRef = useRef<any>(null);
  
  // Validation errors
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Copilot Configuration state
  const [copilotName, setCopilotName] = useState("");
  const [languagePreference, setLanguagePreference] = useState("auto");
  const [useEmojis, setUseEmojis] = useState(true);
  const [useMarkdown, setUseMarkdown] = useState(false);
  const [prompt, setPrompt] = useState<string>("")


  // Mobile accordion state
  const [openSections, setOpenSections] = useState<string[]>(['personality']);

  // Responsive effect
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  // Fetch copilot configuration effect
  useEffect(() => {
    const fetchCopilotConfig = async () => {
      if (!b_id || !id) return;
      
      setIsLoading(true);
      try {
        const result = await getCopilotConfig(id as string);
     
        const config : AgentConfig = {
          copilotName: result.content.name,
          languagePreference: result.content.language_preference,
          useEmojis: result.content.use_emojis,
          useMarkdown: result.content.use_markdown ?? false,
          prompt: result.content.prompt,
          isActive: result.content.is_active,
        }

        if (result.success && result.content) {
          // Update all state first
          
          // Set state values
          setPrompt(config.prompt || "");
          setCopilotName(config.copilotName || "");
          setLanguagePreference(config.languagePreference || "auto");
          setUseEmojis(config.useEmojis ?? true);
          setUseMarkdown(config.useMarkdown ?? false);
          
          // Store initial config for comparison - use the same values we just set
          initialConfigRef.current = {
            prompt: config.prompt || "",
            name: config.copilotName || "",
            language_preference: config.languagePreference || "auto",
            use_emojis: config.useEmojis ?? true,
            use_markdown: config.useMarkdown ?? false,
          };
          
          // Reset unsaved changes after loading with a small delay to ensure all state updates complete
          setTimeout(() => {
            setHasUnsavedChanges(false);
            if (process.env.NODE_ENV === 'development') {
              console.log('Initial config set:', initialConfigRef.current);
            }
          }, 100);
        } else {
          window.alert("An Unexpected Error Occurred While Fetching The Agent Configuration, Please Try Again.");
        }
      } catch (error) {
        console.error('Error fetching agent configuration:', error);
        // Set up default initial config on error
        initialConfigRef.current = {
          prompt: "",
          name: "",
          language_preference: "auto",
          use_emojis: true,
          use_markdown: false,
        };
        setLanguagePreference("auto");
        setUseMarkdown(false);
        setHasUnsavedChanges(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCopilotConfig();
  }, [id]);


  
  // Function to check if there are actual changes 
  const checkForUnsavedChanges = useCallback(() => {
    if (!initialConfigRef.current) return false;
    
    const currentConfig = {
      prompt: prompt,
      name: copilotName,
      language_preference: languagePreference,
      use_emojis: useEmojis,
      use_markdown: useMarkdown,
    };

    return JSON.stringify(currentConfig) !== JSON.stringify(initialConfigRef.current);
  }, [prompt, copilotName, languagePreference, useEmojis, useMarkdown]);

  // Navigation interception - only triggers when user tries to leave
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const hasChanges = checkForUnsavedChanges();
      if (hasChanges) {
        e.preventDefault();
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        return 'You have unsaved changes. Are you sure you want to leave?';
      }
    };

    // Handle popstate (back/forward navigation)
    const handlePopState = (e: PopStateEvent) => {
      const hasChanges = checkForUnsavedChanges();
      if (hasChanges) {
        e.preventDefault();
        setHasUnsavedChanges(true); // Only set to true when actually trying to navigate
        setShowUnsavedWarning(true);
        // Push current state back to prevent navigation
        window.history.pushState(null, '', window.location.href);
      }
    };

    // Intercept link clicks for internal navigation
    const handleLinkClick = (e: Event) => {
      const hasChanges = checkForUnsavedChanges();
      if (!hasChanges) return;

      const target = e.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && link.href && !link.href.startsWith('javascript:')) {
        // Check if it's internal navigation
        const url = new URL(link.href);
        const currentUrl = new URL(window.location.href);
        
        if (url.pathname !== currentUrl.pathname || url.search !== currentUrl.search) {
          e.preventDefault();
          e.stopPropagation();
          setHasUnsavedChanges(true); // Only set to true when actually trying to navigate
          setPendingNavigation(link.href);
          setShowUnsavedWarning(true);
        }
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleLinkClick, true);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleLinkClick, true);
    };
  }, [checkForUnsavedChanges]);



  // Validation functions using imported validators
  const validateAllFields = () => {
    let allErrors: Record<string, string> = {};

    
    // // Validate rules
    // rules.forEach((rule, index) => {
    //   const ruleErrors = validateRule(rule, index);
    //   allErrors = { ...allErrors, ...ruleErrors };
    // });
    
    // setValidationErrors(allErrors);
    return Object.keys(allErrors).length === 0;
  };

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleSaveSettings = useCallback(async () => {
    setIsSaving(true);
    setSaveMessage(null);
    
    // Validate all fields before saving
    if (!validateAllFields()) {
      setIsSaving(false);
      setSaveMessage({ type: 'error', text: 'Please fix the validation errors before saving.' });
      return;
    }
    
    try {
      const config : AgentConfig = {
        prompt : prompt,
        copilotName: copilotName,
        languagePreference: languagePreference,
        useEmojis: useEmojis,
        useMarkdown: useMarkdown,
      };
      
      const response = await saveCopilotConfig(id as string, config);
      
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        // Update initial config to current state after successful save
        initialConfigRef.current = {
          prompt,
          name: copilotName,
          language_preference: languagePreference,
          use_emojis: useEmojis,
          use_markdown: useMarkdown,
        };
        setHasUnsavedChanges(false);
        // Clear success message after 3 seconds
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        setSaveMessage({ type: 'error', text: response.message || t("failedToSaveSettings") });
      }
    } catch (error) {
      setSaveMessage({ type: 'error', text: t("errorOccurredWhileSaving") });
    } finally {
      setIsSaving(false);
    }
  }, [prompt , copilotName, languagePreference, useEmojis, useMarkdown, id, t]);


  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+S or Cmd+S to save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const hasChanges = checkForUnsavedChanges();
        if (hasChanges) {
          handleSaveSettings();
        }
      }
      // Escape to close warning modal
      if (e.key === 'Escape' && showUnsavedWarning) {
        setShowUnsavedWarning(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [checkForUnsavedChanges, showUnsavedWarning, handleSaveSettings]);

  return (
    <BusinessLayout
      title="Copilot Settings"
      subtitle="Customize your copilot"
      breadcrumbs={[
        {label: "Dashboard", href: routes.DashboardId(b_id)},
        {label: "Copilot configuration"}
      ]}
      headerAction={
        hasUnsavedChanges ? (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-900/30 text-yellow-400">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1 animate-pulse"></div>
            Unsaved Changes
          </span>
        ) : undefined
      }
      className="p-3 sm:p-4 lg:p-6"
    >
      <div className="max-w-5xl mx-auto space-y-3 sm:space-y-6 lg:space-y-8">
          
          {/* Page Title Section */}
          <Card className="bg-gradient-to-r from-slate-800 to-slate-700 border-slate-600">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Configure Your Copilot</h2>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Customize your copilot to match your business.
                </p>
              </div>
            </div>
          </Card>

          {/* Loading Indicator */}
          {isLoading && (
            <Card className="text-center py-12 bg-slate-800 border-slate-700">
              <div className="flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-4 border-slate-600 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-slate-300 font-medium">Loading your AI assistant configuration...</p>
              </div>
            </Card>
          )}
          
          {!isLoading && (
            <div>
              {(isMobile || isTablet) ? (
                // Mobile/Tablet Accordion Layout
              <div className="space-y-4">

                {/* Copilot Settings & Prompt Section */}
                <AccordionSection
                  title="Copilot Settings & Prompt"
                  isOpen={openSections.includes('personality')}
                  onToggle={() => toggleSection('personality')}
                  icon={<User/>}
                  className="bg-slate-800 text-white"
                  >
                  <div className="py-2 space-y-6">
                    {/* Basic Settings */}
                    <div className="space-y-4">
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-800 mb-2">Copilot Name</label>
                        <input
                          type="text"
                          value={copilotName}
                          onChange={(e) => setCopilotName(e.target.value)}
                          className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                          placeholder="Enter your AI assistant's name"
                          maxLength={50}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Language Preference</label>
                        <select
                          value={languagePreference}
                          onChange={(e) => setLanguagePreference(e.target.value)}
                          className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        >
                          <option value="auto">Auto-detect (Reply with User Language)</option>
                          <option value="en">English</option>
                          <option value="es">Spanish</option>
                          <option value="fr">French</option>
                          <option value="de">German</option>
                          <option value="it">Italian</option>
                          <option value="pt">Portuguese</option>
                          <option value="zh">Chinese</option>
                          <option value="ja">Japanese</option>
                          <option value="ko">Korean</option>
                          <option value="ar">Arabic</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-slate-300">Use Emojis</label>
                          <p className="text-xs text-slate-400">Allow the AI to use emojis in responses</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={useEmojis}
                            onChange={(e) => setUseEmojis(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-start justify-between pt-4 border-t border-slate-700">
                        <div className="flex-1">
                          <label className="text-sm font-medium text-slate-300 block mb-1">Markdown Formatting</label>
                          <p className="text-xs text-slate-400 mb-3">Enable markdown formatting for structured responses</p>
                          <div className="mt-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                            <p className="text-xs font-medium text-slate-300 mb-2">Example {useMarkdown ? 'with' : 'without'} markdown:</p>
                            <div className="text-xs text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-800">
                              {useMarkdown ? (
                                <>
                                  <div className="mb-1">• <strong>Bold text</strong> for emphasis</div>
                                  <div className="mb-1">- Numbered lists for steps</div>
                                  <div>• `Code` formatting available</div>
                                </>
                              ) : (
                                <>
                                  <div className="mb-1">Plain text response</div>
                                  <div className="mb-1">No formatting applied</div>
                                  <div>Simple and clean</div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer ml-4 mt-1">
                          <input
                            type="checkbox"
                            checked={useMarkdown}
                            onChange={(e) => setUseMarkdown(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <SectionHeader
                        title={"Copilot prompt"}
                        icon={<FaInfoCircle className="text-blue-600 w-4 h-4" />}
                        subtitle={"Enter a prompt for your copilot"}
                      />
                        <RichTextEditor
                          value={prompt}
                          onChange={(value) => {
                            if (value.length <= LIMITS.BUSINESS_IDENTITY) {
                              setPrompt(value);
                            }
                          }}
                          placeholder={("Enter your prompt")}
                          rows={4}
                          t={t}
                          maxLength={LIMITS.BUSINESS_IDENTITY}
                          hasError={!!validationErrors.business_identity}
                        />
                        <CharacterCounter current={prompt.length} max={LIMITS.BUSINESS_IDENTITY} className="mt-1" />
                        <ValidationError error={validationErrors.business_identity} />
                        <p className="text-xs sm:text-sm text-gray-300 mt-1">
                          {t("businessIdentityHelp")}
                        </p>
                    </div>     

                  </div>
                </AccordionSection>


              {/* Save Settings Section for Mobile */}
              <SaveConfigurationSection
                onSave={handleSaveSettings}
                isSaving={isSaving}
                saveMessage={saveMessage}
                t={t}
                isMobile={true}
              />
              </div>
              ) : (
            // Desktop Layout
            <div className="space-y-5">


              {/* Copilot Settings & Prompt Section */}
              <Card padding="lg" className="bg-slate-800 border-slate-700">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <InputSectionHeader title="Copilot Settings & Prompt" description="Configure your AI agent's personality and basic settings" icon={<FaUser className="text-blue-400" />} color="blue " />
                  <button className="text-blue-400 hover:text-blue-300 transition-colors p-2 hover:bg-slate-700 rounded-lg" title={t("personalityHelp")}>
                    <FaQuestionCircle className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-8">
                  {/* Basic Settings */}
                  <div className="">
                    <h3 className="text-lg font-semibold text-white border-b border-slate-600 pb-2 mb-4">Basic Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Copilot Name</label>
                        <input
                          type="text"
                          value={copilotName}
                          onChange={(e) => setCopilotName(e.target.value)}
                          className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                          placeholder="Enter your AI assistant's name"
                          maxLength={50}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Language Preference</label>
                        <select
                          value={languagePreference}
                          onChange={(e) => setLanguagePreference(e.target.value)}
                          className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        >
                          <option value="auto">Auto-detect (Reply with User Language)</option>
                          <option value="en">English</option>
                          <option value="es">Spanish</option>
                          <option value="fr">French</option>
                          <option value="de">German</option>
                          <option value="it">Italian</option>
                          <option value="pt">Portuguese</option>
                          <option value="zh">Chinese</option>
                          <option value="ja">Japanese</option>
                          <option value="ko">Korean</option>
                          <option value="ar">Arabic</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-slate-300">Use Emojis</label>
                          <p className="text-xs text-slate-400">Allow the AI to use emojis in responses</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={useEmojis}
                            onChange={(e) => setUseEmojis(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-start justify-between pt-4 border-t border-slate-700">
                        <div className="flex-1">
                          <label className="text-sm font-medium text-slate-300 block mb-1">Markdown Formatting</label>
                          <p className="text-xs text-slate-400 mb-3">Enable markdown formatting for structured responses (automatically enabled for WebWidget)</p>
                          <div className="mt-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                            <p className="text-xs font-medium text-slate-300 mb-2">Example {useMarkdown ? 'with' : 'without'} markdown:</p>
                            <div className="text-xs text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-800">
                              {useMarkdown ? (
                                <>
                                  <div className="mb-1">• <strong>Bold text</strong> for emphasis</div>
                                  <div className="mb-1">• Numbered lists for steps</div>
                                  <div>• `Code` formatting available</div>
                                </>
                              ) : (
                                <>
                                  <div className="mb-1">Plain text response</div>
                                  <div className="mb-1">No formatting applied</div>
                                  <div>Simple and clean</div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer ml-4 mt-1">
                          <input
                            type="checkbox"
                            checked={useMarkdown}
                            onChange={(e) => setUseMarkdown(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                    <div className="space-y-2">
                      <SectionHeader
                        title={"Copilot prompt"}
                        icon={<FaInfoCircle className="text-blue-600 w-4 h-4" />}
                        subtitle={"Enter a prompt for your copilot"}
                      />
                        <RichTextEditor
                          value={prompt}
                          onChange={(value) => {
                            if (value.length <= LIMITS.BUSINESS_IDENTITY) {
                              setPrompt(value);
                            }
                          }}
                          placeholder={("Enter your prompt")}
                          rows={4}
                          t={t}
                          maxLength={LIMITS.BUSINESS_IDENTITY}
                          hasError={!!validationErrors.business_identity}
                        />
                        <CharacterCounter current={prompt.length} max={LIMITS.BUSINESS_IDENTITY} className="mt-1" />
                        <ValidationError error={validationErrors.business_identity} />
                        <p className="text-xs sm:text-sm text-gray-300 mt-1">
                          {t("businessIdentityHelp")}
                        </p>
                    </div>                       
                </div>
              </Card>


              {/* Save Settings Section */}
              <SaveConfigurationSection
                onSave={handleSaveSettings}
                isSaving={isSaving}
                saveMessage={saveMessage}
                t={t}
                isMobile={false}
              />
            </div>
          )}
        </div>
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
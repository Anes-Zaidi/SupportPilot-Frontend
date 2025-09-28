"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { FaQuestionCircle, FaPlus, FaTrash, FaInfoCircle, FaUser, FaShieldAlt, FaFileAlt, FaBuilding, FaExclamationTriangle } from "react-icons/fa";
import { BusinessLayout, Card } from "@/components/business";
import { useTranslation } from "react-i18next";
import { useParams, useRouter } from "next/navigation";
import { saveCopilotConfig, getCopilotConfig } from "@/app/lib/api";
import { 
  LIMITS, 
  validateRule 
} from "@/app/lib/validation/agentConfig.validation";
import { 
  AccordionSection,  
  PersonalitySection, 
  SaveConfigurationSection,
} from "@/components/agent-config";
import CharacterCounter from "@/components/agent-config/CharacterCounter";
import {
  defaultRules,
  personalityOptions,
  PersonalityTrait,
}
from "@/app/lib/deafualt_values";
import {  User } from "@/app/lib/types/types";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import routes from "@/app/lib/routes";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { AgentConfig } from "@/app/lib/types/businessConfig.types";



export default function AgentConfigPage() {
  const { t } = useTranslation('agent_config');
  const { id } = useParams() as { id: string };

  const [user, setUser] = useState<User | null>(null);
  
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
  

  // Agent Personality state
  const [personalities, setPersonalities] = useState<PersonalityTrait[]>([...personalityOptions]);
  const [personalityPopup, setPersonalityPopup] = useState(false);
  const [selectedPersonalities, setSelectedPersonalities] = useState<string[]>([]);

  // Rules state
  const [rules, setRules] = useState([...defaultRules]);
  const [newRule, setNewRule] = useState("");
  const [rulesPopup, setRulesPopup] = useState(false);
  const [selectedRules, setSelectedRules] = useState<number[]>([]);

  // Copilot Configuration state
  const [copilotName, setCopilotName] = useState("");
  const [greetingStyle, setGreetingStyle] = useState("");
  const [closingStyle, setClosingStyle] = useState("");
  const [culturalContext, setCulturalContext] = useState("");
  const [languagePreference, setLanguagePreference] = useState("auto");
  const [useEmojis, setUseEmojis] = useState(true);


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

  // Auto-detect language function
  const detectUserLanguage = () => {
    // Get language from browser
    const browserLang = navigator.language || navigator.languages?.[0] || 'en';
    // Extract primary language code (e.g., 'en' from 'en-US')
    const primaryLang = browserLang.split('-')[0].toLowerCase();
    
    // Map common language codes
    const languageMap: Record<string, string> = {
      'en': 'en',
      'es': 'es', 
      'fr': 'fr',
      'de': 'de',
      'it': 'it',
      'pt': 'pt',
      'zh': 'zh',
      'ja': 'ja',
      'ko': 'ko',
      'ar': 'ar'
    };
    
    return languageMap[primaryLang] || 'en';
  };


  // User effect
  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await PublicSupabaseClient.auth.getUser();
      setUser(data.user);
    };
    fetchUser().catch((error) => {
      console.error("Error fetching user:", error);
    });
  }, []);

  // Fetch copilot configuration effect
  useEffect(() => {
    const fetchCopilotConfig = async () => {
      if (!id) return;
      
      setIsLoading(true);
      try {
        const result = await getCopilotConfig(id as string);
        if (result.success && result.data) {
          const config = result.data;
          
          // Update all state first
          const updatedPersonalities = config.personality && config.personality.length > 0 ? config.personality : [];
          const updatedRules = config.rules && config.rules.length > 0 ? config.rules : [...defaultRules];
          
          // Set state values
          setSelectedPersonalities(updatedPersonalities);
          setRules(updatedRules);
          setCopilotName(config.copilotName || "");
          setGreetingStyle(config.greetingStyle || "");
          setClosingStyle(config.closingStyle || "");
          setCulturalContext(config.culturalContext || "");
          setLanguagePreference(config.languagePreference || "auto");
          setUseEmojis(config.useEmojis ?? true);
          
          // Store initial config for comparison - use the same values we just set
          initialConfigRef.current = {
            personalities: updatedPersonalities,
            rules: updatedRules,
            copilot_name: config.copilotName || "",
            greeting_style: config.greetingStyle || "",
            closing_style: config.closingStyle || "",
            cultural_context: config.culturalContext || "",
            language_preference: config.languagePreference || "auto",
            use_emojis: config.useEmojis ?? true,
          };
          
          // Reset unsaved changes after loading with a small delay to ensure all state updates complete
          setTimeout(() => {
            setHasUnsavedChanges(false);
            if (process.env.NODE_ENV === 'development') {
              console.log('Initial config set:', initialConfigRef.current);
            }
          }, 100);
        } else {
          // No config data - set up initial config with defaults
          initialConfigRef.current = {
            personalities: [],
            rules: [...defaultRules],
            copilot_name: "",
            greeting_style: "",
            closing_style: "",
            cultural_context: "",
            language_preference: "auto",
            use_emojis: true,
          };
          setLanguagePreference("auto");
          setHasUnsavedChanges(false);
        }
      } catch (error) {
        console.error('Error fetching agent configuration:', error);
        // Set up default initial config on error
        initialConfigRef.current = {
          personalities: [],
          rules: [...defaultRules],
          copilot_name: "",
          greeting_style: "",
          closing_style: "",
          cultural_context: "",
          language_preference: "auto",
          use_emojis: true,
        };
        setLanguagePreference("auto");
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
      personalities: selectedPersonalities,
      rules,
      copilot_name: copilotName,
      greeting_style: greetingStyle,
      closing_style: closingStyle,
      cultural_context: culturalContext,
      language_preference: languagePreference,
      use_emojis: useEmojis,
    };

    return JSON.stringify(currentConfig) !== JSON.stringify(initialConfigRef.current);
  }, [selectedPersonalities, rules, copilotName, greetingStyle, closingStyle, culturalContext, languagePreference, useEmojis]);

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

    
    // Validate rules
    rules.forEach((rule, index) => {
      const ruleErrors = validateRule(rule, index);
      allErrors = { ...allErrors, ...ruleErrors };
    });
    
    setValidationErrors(allErrors);
    return Object.keys(allErrors).length === 0;
  };


  const togglePersonality = (value: string) => {
    setSelectedPersonalities(prev => {
      // If trying to select and already have 3 selected, don't allow
      if (!prev.includes(value) && prev.length >= 3) {
        return prev;
      }
      
      // Toggle the selected personality
      return prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value];
    });
  };

  const addRule = () => {
    if (newRule.trim()) {
      // Check if within limits (validation will be done on save)
      if (rules.length >= LIMITS.MAX_RULES) {
        return; // Don't add if at max limit
      }
      if (newRule.trim().length <= LIMITS.RULE) {
        setRules([...rules, newRule.trim()]);
        setNewRule("");
      }
    }
  };
  
  const removeRule = (idx: number) => setRules(rules.filter((_, i) => i !== idx));
  
  const toggleRuleSelection = (idx: number) => {
    setSelectedRules(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };
  
  const bulkDeleteRules = () => {
    setRules(rules.filter((_, idx) => !selectedRules.includes(idx)));
    setSelectedRules([]);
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
        personality: selectedPersonalities,
        rules,
        copilotName: copilotName,
        closingStyle: closingStyle,
        culturalContext: culturalContext,
        languagePreference: languagePreference,
        useEmojis: useEmojis,
      };
      
      const response = await saveCopilotConfig(id as string, config);
      
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        // Update initial config to current state after successful save
        initialConfigRef.current = {
          personalities: selectedPersonalities,
          rules,
          copilot_name: copilotName,
          greeting_style: greetingStyle,
          closing_style: closingStyle,
          cultural_context: culturalContext,
          language_preference: languagePreference,
          use_emojis: useEmojis,
        };
        setHasUnsavedChanges(false);
        // Clear success message after 3 seconds
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        setSaveMessage({ type: 'error', text: response.error || t("failedToSaveSettings") });
      }
    } catch (error) {
      setSaveMessage({ type: 'error', text: t("errorOccurredWhileSaving") });
    } finally {
      setIsSaving(false);
    }
  }, [selectedPersonalities, rules, copilotName, greetingStyle, closingStyle, culturalContext, languagePreference, useEmojis, id, t]);

  // Helper component for validation errors
  const ValidationError = ({ error }: { error?: string }) => {
    if (!error) return null;
    return (
      <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
        <FaExclamationTriangle className="w-3 h-3" />
        <span>{error}</span>
      </div>
    );
  };

  // Helper component for radio group options
  const RadioOption = ({ 
    option, 
    isSelected, 
    onSelect 
  }: { 
    option: { value: string; label: string; description: string; icon: string };
    isSelected: boolean;
    onSelect: (value: string) => void;
  }) => (
    <div 
      className={`relative flex items-start space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
        isSelected 
          ? 'border-blue-500 bg-blue-900/20 shadow-sm' 
          : 'border-slate-600 hover:border-slate-500 hover:bg-slate-700/50'
      }`}
      onClick={() => onSelect(option.value)}
    >
      <RadioGroupItem 
        value={option.value} 
        id={option.value}
        className="mt-1"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg">{option.icon}</span>
          <Label 
            htmlFor={option.value}
            className="text-sm font-medium text-white cursor-pointer"
          >
            {option.label}
          </Label>
          {isSelected && (
            <Badge variant="secondary" className="text-xs">
              Selected
            </Badge>
          )}
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {option.description}
        </p>
      </div>
    </div>
  );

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
      title="Knowledge Base"
      subtitle="Customize your knowledge base"
      breadcrumbs={[
        { label: "My Business", href: routes.myBusinesses },
        {label: "Dashboard", href: routes.DashboardId(id)},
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

                {/* Agent Personality & Basic Settings Section */}
                <AccordionSection
                  title="Agent Personality & Basic Settings"
                  isOpen={openSections.includes('personality')}
                  onToggle={() => toggleSection('personality')}
                  icon={FaUser}
                  className="bg-slate-700 text-white"
                  >
                  <div className="py-2 space-y-6">
                    {/* Basic Settings */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold bg-slate-700 text-white border-b border-slate-600 pb-2">Basic Settings</h3>
                      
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
                    </div>

                    {/* Personality Section */}
                    <div>
                      <h3 className="text-lg font-semibold bg-slate-700 text-white border-b border-slate-600 pb-2 mb-4">Personality Traits</h3>
                      <PersonalitySection
                        personalities={personalities}
                        selectedPersonalities={selectedPersonalities}
                        onTogglePersonality={togglePersonality}
                        t={t}
                        isMobile={true}
                      />
                    </div>
                  </div>
                </AccordionSection>

                {/* Communication Style Section */}
                <AccordionSection
                  title="Communication Style"
                  isOpen={openSections.includes('communication')}
                  onToggle={() => toggleSection('communication')}
                  icon={FaFileAlt}
                >
                  <div className="py-2 space-y-4 bg-slate-700 text-white">

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Greeting Style</label>
                      <textarea
                        value={greetingStyle}
                        onChange={(e) => setGreetingStyle(e.target.value)}
                        className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        placeholder="How should the AI greet customers? (e.g., Hello! How can I help you today?)"
                        rows={2}
                        maxLength={200}
                      />
                      <CharacterCounter current={greetingStyle.length} max={200} className="mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Closing Style</label>
                      <textarea
                        value={closingStyle}
                        onChange={(e) => setClosingStyle(e.target.value)}
                        className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        placeholder="How should the AI end conversations? (e.g., Thank you! Have a great day!)"
                        rows={2}
                        maxLength={200}
                      />
                      <CharacterCounter current={closingStyle.length} max={200} className="mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Cultural Context</label>
                      <textarea
                        value={culturalContext}
                        onChange={(e) => setCulturalContext(e.target.value)}
                        className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        placeholder="Any cultural considerations or context (e.g., local customs, regional preferences)"
                        rows={3}
                        maxLength={500}
                      />
                      <CharacterCounter current={culturalContext.length} max={500} className="mt-1" />
                    </div>
                  </div>
                </AccordionSection>

                <AccordionSection
                  title={`${t("rulesSection")} (${rules.length}/${LIMITS.MAX_RULES})`}
                  isOpen={openSections.includes('rules')}
                  onToggle={() => toggleSection('rules')}
                  icon={FaInfoCircle}
                >
                  <div className="py-2 space-y-4 bg-slate-700 text-white">
                    {selectedRules.length > 0 && (
                      <div className="flex gap-2 mb-4">
                        <button
                          onClick={bulkDeleteRules}
                          className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors font-medium"
                        >
                          {t("deleteSelected")} ({selectedRules.length})
                        </button>
                      </div>
                    )}
                    <div className="space-y-3 bg-slate-700 text-white">
                      {rules.map((rule, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-slate-700 rounded-lg p-4 border border-slate-600">
                          <span className="flex-1 text-white text-sm">{rule}</span>
                          <button onClick={() => removeRule(idx)} className="text-red-500 hover:text-red-300 p-2 hover:bg-red-900/20 rounded transition-colors">
                            <FaTrash className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                      <div className="flex gap-3">
                        <input
                          className="flex-1 border border-slate-600 rounded-lg px-4 py-3 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 placeholder-slate-400"
                          placeholder={t("addRulePlaceholder")}
                          value={newRule}
                          onChange={e => {
                            const value = e.target.value;
                            if (value.length <= LIMITS.RULE) {
                              setNewRule(value);
                            }
                          }}
                          onKeyDown={e => e.key === 'Enter' && addRule()}
                          maxLength={LIMITS.RULE}
                        />
                        <button 
                          onClick={addRule} 
                          disabled={rules.length >= LIMITS.MAX_RULES}
                          className={`px-6 py-3 rounded-lg transition-colors font-medium ${
                            rules.length >= LIMITS.MAX_RULES 
                              ? 'bg-slate-600 text-slate-400 cursor-not-allowed' 
                              : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          <FaPlus />
                        </button>
                      </div>
                      <CharacterCounter current={newRule.length} max={LIMITS.RULE} className="mt-2" />
                      {rules.length >= LIMITS.MAX_RULES && (
                        <p className="text-sm text-amber-600 mt-2 flex items-center gap-1">
                          <FaExclamationTriangle className="w-4 h-4" />
                          Maximum {LIMITS.MAX_RULES} rules reached
                        </p>
                      )}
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


              {/* Agent Personality & Basic Settings Section */}
              <Card padding="lg" className="bg-slate-800 border-slate-700">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-900/30 rounded-xl">
                    <FaUser className="text-blue-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">Agent Personality & Basic Settings</h2>
                    <p className="text-slate-300 text-sm">Configure your AI agent's personality and basic settings</p>
                  </div>
                  <button onClick={() => setPersonalityPopup(true)} className="text-blue-400 hover:text-blue-300 transition-colors p-2 hover:bg-slate-700 rounded-lg" title={t("personalityHelp")}>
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
                    </div>
                  </div>

                  {/* Personality Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-white border-b border-slate-600 pb-2 mb-4">Personality Traits</h3>
                    <PersonalitySection
                      personalities={personalities}
                      selectedPersonalities={selectedPersonalities}
                      onTogglePersonality={togglePersonality}
                      t={t}
                      isMobile={false}
                    />
                  </div>
                </div>
              </Card>

              {/* Communication Style Section */}
              <Card padding="lg" >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-900/30 rounded-xl">
                    <FaFileAlt className="text-purple-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">Communication Style</h2>
                    <p className="text-slate-300 text-sm">Define how your AI assistant communicates</p>
                  </div>
                </div>
                <div className="space-y-6">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Greeting Style</label>
                      <textarea
                        value={greetingStyle}
                        onChange={(e) => setGreetingStyle(e.target.value)}
                        className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        placeholder="How should the AI greet customers?"
                        rows={2}
                        maxLength={200}
                      />
                      <CharacterCounter current={greetingStyle.length} max={200} className="mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Closing Style</label>
                      <textarea
                        value={closingStyle}
                        onChange={(e) => setClosingStyle(e.target.value)}
                        className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        placeholder="How should the AI end conversations?"
                        rows={2}
                        maxLength={200}
                      />
                      <CharacterCounter current={closingStyle.length} max={200} className="mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Cultural Context</label>
                      <textarea
                        value={culturalContext}
                        onChange={(e) => setCulturalContext(e.target.value)}
                        className="w-full border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-white placeholder-slate-400"
                        placeholder="Any cultural considerations or context"
                        rows={2}
                        maxLength={200}
                      />
                      <CharacterCounter current={culturalContext.length} max={200} className="mt-1" />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Rules & Limitations */}
              <Card padding="lg" className="bg-slate-800 border-slate-700">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-red-900/30 rounded-xl">
                    <FaInfoCircle className="text-red-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">{t("rulesSection")} ({rules.length}/{LIMITS.MAX_RULES})</h2>
                    <p className="text-slate-300 text-sm">Set boundaries and guidelines for your AI agent</p>
                  </div>
                  <button onClick={() => setRulesPopup(true)} className="text-blue-400 hover:text-blue-300 transition-colors p-2 hover:bg-slate-700 rounded-lg" title={t("rulesHelp")}>
                    <FaQuestionCircle className="w-5 h-5" />
                  </button>
                </div>
                {selectedRules.length > 0 && (
                  <div className="flex gap-3 mb-6">
                    <button
                      onClick={bulkDeleteRules}
                      className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      {t("deleteSelected")} ({selectedRules.length})
                    </button>
                  </div>
                )}
                <div className="space-y-3 mb-6">
                  {rules.map((rule, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-slate-700 rounded-lg px-4 py-3 border border-slate-600">
                      <input
                        type="checkbox"
                        checked={selectedRules.includes(idx)}
                        onChange={() => toggleRuleSelection(idx)}
                        className="text-blue-400 rounded"
                      />
                      <span className="flex-1 text-white text-sm">{rule}</span>
                      <button onClick={() => removeRule(idx)} className="text-red-500 hover:text-red-300 p-2 hover:bg-red-900/20 rounded transition-colors" title="Remove">
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                  <div className="flex gap-3">
                    <input
                      className="flex-1 border border-slate-600 rounded-lg px-4 py-3 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 placeholder-slate-400"
                      placeholder={t("addRulePlaceholder")}
                      value={newRule}
                      onChange={e => {
                        const value = e.target.value;
                        if (value.length <= LIMITS.RULE) {
                          setNewRule(value);
                        }
                      }}
                      onKeyDown={e => e.key === 'Enter' && addRule()}
                      maxLength={LIMITS.RULE}
                    />
                    <button 
                      onClick={addRule} 
                      disabled={rules.length >= LIMITS.MAX_RULES}
                      className={`px-6 py-3 rounded-lg transition-colors font-medium ${
                        rules.length >= LIMITS.MAX_RULES 
                          ? 'bg-slate-600 text-slate-400 cursor-not-allowed' 
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      <FaPlus />
                    </button>
                  </div>
                  <CharacterCounter current={newRule.length} max={LIMITS.RULE} className="mt-2" />
                  {rules.length >= LIMITS.MAX_RULES && (
                    <p className="text-sm text-amber-600 mt-2 flex items-center gap-1">
                      <FaExclamationTriangle className="w-4 h-4" />
                      Maximum {LIMITS.MAX_RULES} rules reached
                    </p>
                  )}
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
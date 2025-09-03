"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { FaQuestionCircle, FaPlus, FaTrash, FaInfoCircle, FaUser, FaShieldAlt, FaFileAlt, FaBuilding, FaExclamationTriangle } from "react-icons/fa";
import { BusinessLayout, Card } from "@/components/business";
import { useTranslation } from "react-i18next";
import { useParams, useRouter } from "next/navigation";
import { saveAgentConfig, getAgentConfig } from "@/app/lib/api";
import { 
  LIMITS, 
  validateBusinessDetails, 
  validateFaq, 
  validatePolicy, 
  validateRule 
} from "@/app/lib/validation/agentConfig.validation";
import { useDebounce } from "@/app/lib/hooks/useDebounce";
import { WorkHours } from "@/app/lib/types/businessConfig.types";
import { 
  InfoPopup, 
  AccordionSection, 
  RichTextEditor, 
  PersonalitySection, 
  SaveConfigurationSection,
  BusinessDetails
} from "@/components/agent-config";
import CharacterCounter from "@/components/agent-config/CharacterCounter";
import { policyTemplates,
  defaultFaqs,
  defaultRules,
  personalityOptions,
  productSheetHeader,
  productSheetExample,
  FAQ,
  PersonalityTrait,
  BusinessPolicies
} from "./deafualt_values";
import { User } from "@/app/lib/types/types";
import { PublicSupabaseClient } from "@/app/lib/supabase";



export default function AgentConfigPage() {
  const { t } = useTranslation('agent_config');
  const { id } = useParams();
  const router = useRouter();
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
  
  // FAQ state
  const [faqs, setFaqs] = useState<FAQ[]>([...defaultFaqs]);
  const [newFaq, setNewFaq] = useState<FAQ>({ id: "", question: "", answer: "" });
  const [faqPopup, setFaqPopup] = useState(false);
  const [selectedFaqs, setSelectedFaqs] = useState<string[]>([]);

  // Agent Personality state
  const [personalities, setPersonalities] = useState<PersonalityTrait[]>([...personalityOptions]);
  const [personalityPopup, setPersonalityPopup] = useState(false);
  const [selectedPersonalities, setSelectedPersonalities] = useState<string[]>([]);
  
  // Business Details
  const [businessName, setBusinessName] = useState("");
  const [businessIdentity, setBusinessIdentity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isOnlineOnly, setIsOnlineOnly] = useState(false);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  });
  const [workHours, setWorkHours] = useState<WorkHours[]>([]);
  


  // Business Policies state
  const [businessPolicies, setBusinessPolicies] = useState<BusinessPolicies>({
    privacyPolicy: "",
    shippingPolicy: "",
    returnRefundPolicy: "",
    termsConditions: "",
  });
  const [policiesPopup, setPoliciesPopup] = useState(false);

  // Rules state
  const [rules, setRules] = useState([...defaultRules]);
  const [newRule, setNewRule] = useState("");
  const [rulesPopup, setRulesPopup] = useState(false);
  const [selectedRules, setSelectedRules] = useState<number[]>([]);

  // Product sheet
  const [sheetUrl, setSheetUrl] = useState("");
  const [sheetPopup, setSheetPopup] = useState(false);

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

  // Fetch agent configuration effect
  useEffect(() => {
    const fetchAgentConfig = async () => {
      if (!id) return;
      
      setIsLoading(true);
      try {
        const result = await getAgentConfig(id as string);
        if (result.success && result.data) {
          const config = result.data;
          
          // Update all state first
          const updatedPersonalities = config.personality && config.personality.length > 0 ? config.personality : [];
          const updatedFaqs = config.faqs && config.faqs.length > 0 ? config.faqs : [...defaultFaqs];
          const updatedPolicies = config.businessPolicies ? {
            privacyPolicy: config.businessPolicies.privacyPolicy || "",
            shippingPolicy: config.businessPolicies.shippingPolicy || "",
            returnRefundPolicy: config.businessPolicies.returnRefundPolicy || "",
            termsConditions: config.businessPolicies.termsConditions || "",
          } : {
            privacyPolicy: "",
            shippingPolicy: "",
            returnRefundPolicy: "",
            termsConditions: "",
          };
          const updatedRules = config.rules && config.rules.length > 0 ? config.rules : [...defaultRules];
          
          // Set state values
          setSelectedPersonalities(updatedPersonalities);
          setFaqs(updatedFaqs);
          setBusinessPolicies(updatedPolicies);
          setRules(updatedRules);
          
          // Store initial config for comparison - use the same values we just set
          initialConfigRef.current = {
            personality: updatedPersonalities,
            faqs: updatedFaqs,
            businessPolicies: updatedPolicies,
            businessDetails: {
              name: config.businessDetails?.name || '',
              identity: config.businessDetails?.identity || '',
              phone: config.businessDetails?.phone || '',
              email: config.businessDetails?.email || '',
              isOnlineOnly: config.businessDetails?.isOnlineOnly || false,
              address: config.businessDetails?.address || {
                street: '',
                city: '',
                state: '',
                zipCode: '',
                country: '',
              },
              workHours: config.businessDetails?.workHours || [],
            },
            rules: updatedRules,
            sheetUrl: config.sheetUrl || ''
          };
          
          // Update business details
          setBusinessName(config.businessDetails?.name || '');
          setBusinessIdentity(config.businessDetails?.identity || '');
          setPhone(config.businessDetails?.phone || '');
          setEmail(config.businessDetails?.email || '');
          setIsOnlineOnly(config.businessDetails?.isOnlineOnly || false);
          setAddress(config.businessDetails?.address || {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: '',
          });
          setWorkHours(config.businessDetails?.workHours || []);
          
          // Update sheet URL
          setSheetUrl(config.sheetUrl || '');
          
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
            personality: [],
            faqs: [...defaultFaqs],
            businessPolicies: {
              privacyPolicy: "",
              shippingPolicy: "",
              returnRefundPolicy: "",
              termsConditions: "",
            },
            businessDetails: {
              name: '',
              identity: '',
              phone: '',
              email: '',
              isOnlineOnly: false,
              address: {
                street: '',
                city: '',
                state: '',
                zipCode: '',
                country: '',
              },
              workHours: [],
            },
            rules: [...defaultRules],
            sheetUrl: ''
          };
          setHasUnsavedChanges(false);
        }
      } catch (error) {
        console.error('Error fetching agent configuration:', error);
        // Set up default initial config on error
        initialConfigRef.current = {
          personality: [],
          faqs: [...defaultFaqs],
          businessPolicies: {
            privacyPolicy: "",
            shippingPolicy: "",
            returnRefundPolicy: "",
            termsConditions: "",
          },
          businessDetails: {
            name: '',
            identity: '',
            phone: '',
            email: '',
            isOnlineOnly: false,
            address: {
              street: '',
              city: '',
              state: '',
              zipCode: '',
              country: '',
            },
            workHours: [],
          },
          rules: [...defaultRules],
          sheetUrl: ''
        };
        setHasUnsavedChanges(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAgentConfig();
  }, [id]);

  // Smart navigation detection - only check for changes when user tries to leave
  
  // Function to check if there are actual changes (only called when needed)
  const checkForUnsavedChanges = useCallback(() => {
    if (!initialConfigRef.current) return false;
    
    const currentConfig = {
      personality: selectedPersonalities,
      faqs,
      businessPolicies,
      businessDetails: {
        name: businessName,
        identity: businessIdentity,
        phone,
        email,
        isOnlineOnly,
        address,
        workHours,
      },
      rules,
      sheetUrl
    };

    return JSON.stringify(currentConfig) !== JSON.stringify(initialConfigRef.current);
  }, [selectedPersonalities, faqs, businessPolicies, businessName, businessIdentity, phone, email, isOnlineOnly, address, workHours, rules, sheetUrl]);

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
    
    // Validate business details
    const businessErrors = validateBusinessDetails({
      name: businessName,
      identity: businessIdentity,
      phone: phone || undefined,
      email: email || undefined,
      isOnlineOnly,
      address: isOnlineOnly ? undefined : address,
    });
    allErrors = { ...allErrors, ...businessErrors };
    
    // Validate FAQs
    faqs.forEach((faq) => {
      const faqErrors = validateFaq(faq);
      allErrors = { ...allErrors, ...faqErrors };
    });
    
    // Validate policies
    Object.entries(businessPolicies).forEach(([key, value]) => {
      const policyErrors = validatePolicy(value, key);
      allErrors = { ...allErrors, ...policyErrors };
    });
    
    // Validate rules
    rules.forEach((rule, index) => {
      const ruleErrors = validateRule(rule, index);
      allErrors = { ...allErrors, ...ruleErrors };
    });
    
    setValidationErrors(allErrors);
    return Object.keys(allErrors).length === 0;
  };

  // Real-time validation triggers - REMOVED to prevent unsaved popup
  // Validation now only happens on save attempt

  // Handlers
  const addFaq = () => {
    if (newFaq.question.trim() && newFaq.answer.trim()) {
      // Check if within limits (validation will be done on save)
      if (faqs.length >= LIMITS.MAX_FAQS) {
        return; // Don't add if at max limit
      }
      if (newFaq.question.length <= LIMITS.FAQ_QUESTION && newFaq.answer.length <= LIMITS.FAQ_ANSWER) {
        const faqWithId = { ...newFaq, id: Date.now().toString() };
        setFaqs([...faqs, faqWithId]);
        setNewFaq({ id: "", question: "", answer: "" });
      }
    }
  };
  
  const removeFaq = (id: string) => setFaqs(faqs.filter(faq => faq.id !== id));
  
  const toggleFaqSelection = (id: string) => {
    setSelectedFaqs(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };
  
  const bulkDeleteFaqs = () => {
    setFaqs(faqs.filter(faq => !selectedFaqs.includes(faq.id)));
    setSelectedFaqs([]);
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

  const updateBusinessPolicy = (field: keyof BusinessPolicies, value: string) => {
    // Limit character count
    if (value.length <= LIMITS.BUSINESS_POLICY) {
      setBusinessPolicies(prev => ({ ...prev, [field]: value }));
    }
  };

  const applyTemplate = (field: keyof BusinessPolicies) => {
    setBusinessPolicies(prev => ({ ...prev, [field]: policyTemplates[field] }));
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
      const config = {
        personality: selectedPersonalities,
        faqs,
        businessPolicies,
        businessDetails: {
          name: businessName,
          identity: businessIdentity,
          phone,
          email,
          isOnlineOnly,
          address: isOnlineOnly ? undefined : address,
          workHours,
        },
        rules,
        sheetUrl
      };
      
      const response = await saveAgentConfig(id as string, config);
      
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        // Update initial config to current state after successful save
        initialConfigRef.current = {
          personality: selectedPersonalities,
          faqs,
          businessPolicies,
          businessDetails: {
            name: businessName,
            identity: businessIdentity,
            phone,
            email,
            isOnlineOnly,
            address,
            workHours,
          },
          rules,
          sheetUrl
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
  }, [selectedPersonalities, faqs, businessPolicies, businessName, businessIdentity, phone, email, workHours, rules, sheetUrl, id, t]);

  const debouncedSaveSettings = useDebounce(handleSaveSettings, 1000);

  // Helper component for validation errors
  const ValidationError = ({ error }: { error?: string }) => {
    if (!error) return null;
    return (
      <div className="flex items-center gap-1 mt-1 text-red-600 text-xs">
        <FaExclamationTriangle className="w-3 h-3" />
        <span>{error}</span>
      </div>
    );
  };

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
      title="AI Agent Configuration"
      subtitle="Customize your AI assistant's personality and behavior"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "AI Configuration" }
      ]}
      headerAction={
        hasUnsavedChanges ? (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1 animate-pulse"></div>
            Unsaved Changes
          </span>
        ) : undefined
      }
      className="p-3 sm:p-4 lg:p-6"
    >
      <div className="max-w-5xl mx-auto space-y-3 sm:space-y-6 lg:space-y-8">
          
          {/* Page Title Section */}
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Configure Your AI Assistant</h2>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                  Customize your AI assistant's personality, business details, FAQs, and policies to provide exceptional customer experiences.
                </p>
              </div>
            </div>
          </Card>

          {/* Loading Indicator */}
          {isLoading && (
            <Card className="text-center py-12">
              <div className="flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-gray-600 font-medium">Loading your AI assistant configuration...</p>
              </div>
            </Card>
          )}
          
          {!isLoading && (
            <div>
              {(isMobile || isTablet) ? (
                // Mobile/Tablet Accordion Layout
                <div>
                  <AccordionSection
                title={t("agentPersonality")}
                isOpen={openSections.includes('personality')}
                onToggle={() => toggleSection('personality')}
                icon={FaUser}
              >
                <div className="py-2">
                  <PersonalitySection
                    personalities={personalities}
                    selectedPersonalities={selectedPersonalities}
                    onTogglePersonality={togglePersonality}
                    t={t}
                    isMobile={true}
                  />
                </div>
              </AccordionSection>

              <AccordionSection 
                title={t("businessDetails")}
                isOpen={openSections.includes('businessDetails')}
                onToggle={() => toggleSection('businessDetails')}
                icon={FaBuilding}
              >
                <div className="py-2">
                  <BusinessDetails
                    businessName={businessName}
                    onBusinessNameChange={setBusinessName}
                    businessIdentity={businessIdentity}
                    onBusinessIdentityChange={setBusinessIdentity}
                    phone={phone}
                    onPhoneChange={setPhone}
                    email={email}
                    onEmailChange={setEmail}
                    isOnlineOnly={isOnlineOnly}
                    onIsOnlineOnlyChange={setIsOnlineOnly}
                    address={address}
                    onAddressChange={setAddress}
                    workHours={workHours}
                    onWorkHoursChange={setWorkHours}
                    t={t}
                    isMobile={true}
                    validationErrors={validationErrors}
                  />
                </div>
              </AccordionSection>

              <AccordionSection
                title={`${t("faqSection")} (${faqs.length}/${LIMITS.MAX_FAQS})`}
                isOpen={openSections.includes('faq')}
                onToggle={() => toggleSection('faq')}
                icon={FaQuestionCircle}
              >
                <div className="py-2 space-y-4">
                  {selectedFaqs.length > 0 && (
                    <div className="flex gap-2 mb-4">
                      <button
                        onClick={bulkDeleteFaqs}
                        className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors font-medium"
                      >
                        {t("deleteSelected")} ({selectedFaqs.length})
                      </button>
                    </div>
                  )}
                  <div className="space-y-3">
                    {faqs.map((faq) => (
                      <div key={faq.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-3 mb-3">

                          <span className="flex-1 text-gray-800 text-sm font-semibold">Q: {faq.question}</span>
                          <button onClick={() => removeFaq(faq.id)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors">
                            <FaTrash className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="ml-8 text-gray-700 text-sm">A: {faq.answer}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <div>
                      <input
                        className="w-full border border-blue-300 rounded-lg px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        placeholder={t("addFaqQuestionPlaceholder")}
                        value={newFaq.question}
                        onChange={e => {
                          const value = e.target.value;
                          if (value.length <= LIMITS.FAQ_QUESTION) {
                            setNewFaq(f => ({ ...f, question: value }));
                          }
                        }}
                        onKeyDown={e => e.key === 'Enter' && addFaq()}
                        maxLength={LIMITS.FAQ_QUESTION}
                      />
                      <CharacterCounter current={newFaq.question.length} max={LIMITS.FAQ_QUESTION} className="mt-1" />
                    </div>
                    <div>
                      <input
                        className="w-full border border-blue-300 rounded-lg px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        placeholder={t("addFaqAnswerPlaceholder")}
                        value={newFaq.answer}
                        onChange={e => {
                          const value = e.target.value;
                          if (value.length <= LIMITS.FAQ_ANSWER) {
                            setNewFaq(f => ({ ...f, answer: value }));
                          }
                        }}
                        onKeyDown={e => e.key === 'Enter' && addFaq()}
                        maxLength={LIMITS.FAQ_ANSWER}
                      />
                      <CharacterCounter current={newFaq.answer.length} max={LIMITS.FAQ_ANSWER} className="mt-1" />
                    </div>
                    {faqs.length >= LIMITS.MAX_FAQS && (
                      <p className="text-sm text-amber-600 mb-2 flex items-center gap-1">
                        <FaExclamationTriangle className="w-4 h-4" />
                        Maximum {LIMITS.MAX_FAQS} FAQs reached
                      </p>
                    )}
                    <button 
                      onClick={addFaq} 
                      disabled={faqs.length >= LIMITS.MAX_FAQS}
                      className={`w-full px-6 py-3 rounded-lg transition-colors font-medium flex items-center justify-center gap-2 ${
                        faqs.length >= LIMITS.MAX_FAQS 
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      <FaPlus className="w-4 h-4" />
                      {faqs.length >= LIMITS.MAX_FAQS ? `Maximum ${LIMITS.MAX_FAQS} FAQs` : t("addFaq")}
                    </button>
                  </div>
                </div>
              </AccordionSection>

              <AccordionSection
                title={t("businessPolicies")}
                isOpen={openSections.includes('policies')}
                onToggle={() => toggleSection('policies')}
                icon={FaShieldAlt}
              >
                <div className="py-2 space-y-6">
                  {Object.entries(businessPolicies).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <label className="block text-sm font-semibold text-gray-700 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <button
                          onClick={() => applyTemplate(key as keyof BusinessPolicies)}
                          className="text-xs text-blue-600 hover:text-blue-800 transition-colors bg-blue-50 px-3 py-1 rounded-full hover:bg-blue-100"
                        >
                          Use Template
                        </button>
                      </div>
                      <RichTextEditor
                        value={value}
                        onChange={(newValue) => updateBusinessPolicy(key as keyof BusinessPolicies, newValue)}
                        placeholder={`${t("enterYour")} ${t(key as keyof BusinessPolicies).toLowerCase()}...`}
                        rows={4}
                        t={t}
                        maxLength={LIMITS.BUSINESS_POLICY}
                      />
                      <CharacterCounter current={value.length} max={LIMITS.BUSINESS_POLICY} className="mt-1" />
                    </div>
                  ))}
                </div>
              </AccordionSection>

              <AccordionSection
                title={`${t("rulesSection")} (${rules.length}/${LIMITS.MAX_RULES})`}
                isOpen={openSections.includes('rules')}
                onToggle={() => toggleSection('rules')}
                icon={FaInfoCircle}
              >
                <div className="py-2 space-y-4">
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
                  <div className="space-y-3">
                    {rules.map((rule, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <span className="flex-1 text-gray-800 text-sm">{rule}</span>
                        <button onClick={() => removeRule(idx)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors">
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <div className="flex gap-3">
                      <input
                        className="flex-1 border border-blue-300 rounded-lg px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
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
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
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
                onSave={debouncedSaveSettings}
                isSaving={isSaving}
                saveMessage={saveMessage}
                t={t}
                isMobile={true}
              />
                </div>
              ) : (
            // Desktop Layout
            <>
              {/* Agent Personality Section */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <FaUser className="text-blue-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{t("agentPersonality")}</h2>
                    <p className="text-gray-600 text-sm">Choose how your AI agent communicates with customers</p>
                  </div>
                  <button onClick={() => setPersonalityPopup(true)} className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-50 rounded-lg" title={t("personalityHelp")}>
                    <FaQuestionCircle className="w-5 h-5" />
                  </button>
                </div>
                <PersonalitySection
                  personalities={personalities}
                  selectedPersonalities={selectedPersonalities}
                  onTogglePersonality={togglePersonality}
                  t={t}
                  isMobile={false}
                />
              </Card>

              {/* Business Details Section */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <FaBuilding className="text-green-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{t("businessDetails")}</h2>
                    <p className="text-gray-600 text-sm">Configure your business information and operating hours</p>
                  </div>
                </div>
                <BusinessDetails
                  businessName={businessName}
                  onBusinessNameChange={setBusinessName}
                  businessIdentity={businessIdentity}
                  onBusinessIdentityChange={setBusinessIdentity}
                  phone={phone}
                  onPhoneChange={setPhone}
                  email={email}
                  onEmailChange={setEmail}
                  isOnlineOnly={isOnlineOnly}
                  onIsOnlineOnlyChange={setIsOnlineOnly}
                  address={address}
                  onAddressChange={setAddress}
                  workHours={workHours}
                  onWorkHoursChange={setWorkHours}
                  t={t}
                  isMobile={false}
                  validationErrors={validationErrors}
                />
              </Card>

              {/* FAQ Section */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <FaQuestionCircle className="text-purple-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{t("faqSection")} ({faqs.length}/{LIMITS.MAX_FAQS})</h2>
                    <p className="text-gray-600 text-sm">Add common questions and answers for your customers</p>
                  </div>
                  <button onClick={() => setFaqPopup(true)} className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-50 rounded-lg" title={t("faqGuidance")}>
                    <FaQuestionCircle className="w-5 h-5" />
                  </button>
                </div>
                {selectedFaqs.length > 0 && (
                  <div className="flex gap-3 mb-6">
                    <button
                      onClick={bulkDeleteFaqs}
                      className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      {t("deleteSelected")} ({selectedFaqs.length})
                    </button>
                  </div>
                )}
                <div className="space-y-3 mb-6">
                  {faqs.map((faq) => (
                    <div key={faq.id} className="bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedFaqs.includes(faq.id)}
                          onChange={() => toggleFaqSelection(faq.id)}
                          className="text-blue-600 rounded"
                        />
                        <span className="flex-1 text-gray-800 text-sm font-semibold">Q: {faq.question}</span>
                        <button onClick={() => removeFaq(faq.id)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors" title="Remove">
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="ml-8 text-gray-700 text-sm mt-2">A: {faq.answer}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <div>
                    <input
                      className="border border-blue-300 rounded-lg px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white w-full"
                      placeholder={t("addFaqQuestionPlaceholder")}
                      value={newFaq.question}
                      onChange={e => {
                        const value = e.target.value;
                        if (value.length <= LIMITS.FAQ_QUESTION) {
                          setNewFaq(f => ({ ...f, question: value }));
                        }
                      }}
                      onKeyDown={e => e.key === 'Enter' && addFaq()}
                      maxLength={LIMITS.FAQ_QUESTION}
                    />
                    <CharacterCounter current={newFaq.question.length} max={LIMITS.FAQ_QUESTION} className="mt-1" />
                  </div>
                  <div>
                    <input
                      className="border border-blue-300 rounded-lg px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white w-full"
                      placeholder={t("addFaqAnswerPlaceholder")}
                      value={newFaq.answer}
                      onChange={e => {
                        const value = e.target.value;
                        if (value.length <= LIMITS.FAQ_ANSWER) {
                          setNewFaq(f => ({ ...f, answer: value }));
                        }
                      }}
                      onKeyDown={e => e.key === 'Enter' && addFaq()}
                      maxLength={LIMITS.FAQ_ANSWER}
                    />
                    <CharacterCounter current={newFaq.answer.length} max={LIMITS.FAQ_ANSWER} className="mt-1" />
                  </div>
                </div>
                {faqs.length >= LIMITS.MAX_FAQS && (
                  <p className="text-sm text-amber-600 mt-2 mb-2 flex items-center gap-1">
                    <FaExclamationTriangle className="w-4 h-4" />
                    Maximum {LIMITS.MAX_FAQS} FAQs reached
                  </p>
                )}
                <div className="mt-4">
                  <button 
                    onClick={addFaq} 
                    disabled={faqs.length >= LIMITS.MAX_FAQS}
                    className={`px-6 py-3 rounded-lg transition-colors font-medium ${
                      faqs.length >= LIMITS.MAX_FAQS 
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    <FaPlus className="inline mr-2" />
                    {faqs.length >= LIMITS.MAX_FAQS ? `Maximum ${LIMITS.MAX_FAQS} FAQs` : t("addFaq")}
                  </button>
                </div>
              </Card>

              {/* Business Policies Section */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-orange-100 rounded-xl">
                    <FaShieldAlt className="text-orange-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{t("businessPolicies")}</h2>
                    <p className="text-gray-600 text-sm">Define your business policies and terms</p>
                  </div>
                  <button onClick={() => setPoliciesPopup(true)} className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-50 rounded-lg" title={t("policiesHelp")}>
                    <FaInfoCircle className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {Object.entries(businessPolicies).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <label className="block text-sm font-semibold text-gray-700 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <button
                          onClick={() => applyTemplate(key as keyof BusinessPolicies)}
                          className="text-xs text-blue-600 hover:text-blue-800 transition-colors bg-blue-50 px-3 py-1 rounded-full hover:bg-blue-100"
                        >
                          Use Template
                        </button>
                      </div>
                      <RichTextEditor
                        value={value}
                        onChange={(newValue) => updateBusinessPolicy(key as keyof BusinessPolicies, newValue)}
                        placeholder={`${t("enterYour")} ${t(key as keyof BusinessPolicies).toLowerCase()}...`}
                        rows={4}
                        t={t}
                        maxLength={LIMITS.BUSINESS_POLICY}
                      />
                      <CharacterCounter current={value.length} max={LIMITS.BUSINESS_POLICY} className="mt-1" />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Rules & Limitations */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-red-100 rounded-xl">
                    <FaInfoCircle className="text-red-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{t("rulesSection")} ({rules.length}/{LIMITS.MAX_RULES})</h2>
                    <p className="text-gray-600 text-sm">Set boundaries and guidelines for your AI agent</p>
                  </div>
                  <button onClick={() => setRulesPopup(true)} className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-50 rounded-lg" title={t("rulesHelp")}>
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
                    <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
                      <input
                        type="checkbox"
                        checked={selectedRules.includes(idx)}
                        onChange={() => toggleRuleSelection(idx)}
                        className="text-blue-600 rounded"
                      />
                      <span className="flex-1 text-gray-800 text-sm">{rule}</span>
                      <button onClick={() => removeRule(idx)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors" title="Remove">
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <div className="flex gap-3">
                    <input
                      className="flex-1 border border-blue-300 rounded-lg px-4 py-3 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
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
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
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
                onSave={debouncedSaveSettings}
                isSaving={isSaving}
                saveMessage={saveMessage}
                t={t}
                isMobile={false}
              />
            </>
          )}
        </div>
      )}
      </div>

      {/* Popups */}
      <InfoPopup
          open={personalityPopup}
          onClose={() => setPersonalityPopup(false)}
          title="Agent Personality Guidance"
          content="Choose and weight personality traits that best represent how you want your AI agent to communicate with customers. Use the sliders to adjust the emphasis on each trait. You can reset to default values anytime."
        />
        <InfoPopup
          open={faqPopup}
          onClose={() => setFaqPopup(false)}
          title={t("faqGuidance")}
          content={"Propose clear, concise questions your customers might ask. E.g., order process, returns, delivery times. You can add, edit, or remove FAQs as needed. Use bulk selection to manage multiple FAQs at once."}
        />
        <InfoPopup
          open={policiesPopup}
          onClose={() => setPoliciesPopup(false)}
          title="Business Policies Guidance"
          content="Add your business policies to help the AI provide accurate information about your shipping, returns, privacy, terms, and business hours. Use the rich text editor for formatting and the template buttons for quick setup."
        />
        <InfoPopup
          open={rulesPopup}
          onClose={() => setRulesPopup(false)}
          title={t("rulesGuidance")}
          content={"Set clear boundaries for the AI. E.g., don't answer medical/legal questions, never give personal info, always be polite, etc. Use bulk selection to manage multiple rules at once."}
        />

        {/* Unsaved Changes Warning Modal */}
        {showUnsavedWarning && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-yellow-100 rounded-full">
                  <FaInfoCircle className="text-yellow-600 text-xl" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Unsaved Changes</h3>
              </div>
              <p className="text-gray-600 mb-6">
                You have unsaved changes that will be lost if you leave this page. 
                Would you like to save your changes first?
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => {
                    setShowUnsavedWarning(false);
                    setPendingNavigation(null);
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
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
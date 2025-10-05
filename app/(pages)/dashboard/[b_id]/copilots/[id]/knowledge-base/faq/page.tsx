"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { FaQuestionCircle, FaPlus, FaTrash, FaInfoCircle, FaExclamationTriangle } from "react-icons/fa";
import { BusinessLayout, Card } from "@/components/business";
import { useTranslation } from "react-i18next";
import { useParams, useRouter } from "next/navigation";
import { saveKnowledgebaseText, getKnowledgeBaseConfig } from "@/app/lib/api";
import { 
  LIMITS, 
  validateFaq
} from "@/app/lib/validation/agentConfig.validation";
import { 
  InfoPopup, 
  AccordionSection, 
  SaveConfigurationSection,
} from "@/components/agent-config";
import CharacterCounter from "@/components/agent-config/CharacterCounter";
import { defaultFaqs, FAQ } from "@/app/lib/deafualt_values";
import { User } from "@/app/lib/types/types";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import routes from "@/app/lib/routes";

export default function FAQPage() {
  const { t } = useTranslation('agent_config');
  const { id } = useParams() as { id: string };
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

  // Mobile accordion state
  const [openSections, setOpenSections] = useState<string[]>(['faq']);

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

  // Fetch knowledge base configuration effect
  useEffect(() => {
    const fetchKnowledgeBaseConfig = async () => {
      if (!id) return;
      
      setIsLoading(true);
      try {
        const result = await getKnowledgeBaseConfig(id as string);
        if (result.success && result.data) {
          const config = result.data;
          
          // Update FAQs from config
          const updatedFaqs = config.faqs && config.faqs.length > 0 ? config.faqs : [...defaultFaqs];
          setFaqs(updatedFaqs);

          // Store initial config for comparison
          initialConfigRef.current = {
            faqs: updatedFaqs,
          };
          
          // Reset unsaved changes after loading
          setTimeout(() => {
            setHasUnsavedChanges(false);
            if (process.env.NODE_ENV === 'development') {
              console.log('Initial FAQ config set:', initialConfigRef.current);
            }
          }, 100);
        } else {
          // No config data - set up initial config with defaults
          initialConfigRef.current = {
            faqs: [...defaultFaqs],
          };
          setHasUnsavedChanges(false);
        }
      } catch (error) {
        console.error('Error fetching FAQ configuration:', error);
        // Set up default initial config on error
        initialConfigRef.current = {
          faqs: [...defaultFaqs],
        };
        setHasUnsavedChanges(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchKnowledgeBaseConfig();
  }, [id]);

  // Function to check if there are actual changes (only called when needed)
  const checkForUnsavedChanges = useCallback(() => {
    if (!initialConfigRef.current) return false;
    
    const currentConfig = {
      faqs,
    };

    return JSON.stringify(currentConfig) !== JSON.stringify(initialConfigRef.current);
  }, [faqs]);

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
        setHasUnsavedChanges(true);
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
          setHasUnsavedChanges(true);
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
    
    // Validate FAQs
    faqs.forEach((faq, index) => {
      const faqErrors = validateFaq(faq);
      // Add index to error keys to make them unique
      Object.entries(faqErrors).forEach(([key, error]) => {
        allErrors[`${key}_${index}`] = error;
      });
    });
    
    setValidationErrors(allErrors);
    return Object.keys(allErrors).length === 0;
  };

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
        faqs,
      };
      
      const response = await saveKnowledgebaseText(id as string, config);
      
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        // Update initial config to current state after successful save
        initialConfigRef.current = {
          faqs,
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
  }, [faqs, id, t]);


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
      title="FAQ Management"
      subtitle="Manage frequently asked questions for your Copilot"
      breadcrumbs={[
        { label: "My Business", href: routes.myBusinesses },
        { label: "Dashboard", href: routes.DashboardId(id) },
        { label: "Knowledge Base", href: routes.KnowledgeBase(id) },
        { label: "FAQ" }
      ]}
      headerAction={
        hasUnsavedChanges ? (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1 animate-pulse"></div>
            Unsaved Changes
          </span>
        ) : undefined
      }
      className="p-3 sm:p-4 lg:p-6 bg-slate-950 min-h-screen"
    >
      <div className="max-w-5xl mx-auto space-y-3 sm:space-y-6 lg:space-y-8">
          
          {/* Page Title Section */}
          <Card className="bg-gradient-to-r from-slate-800 to-slate-700 border-slate-600">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Manage Your FAQs</h2>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Create and manage frequently asked questions that your Copilot can use to help customers.
                </p>
              </div>
            </div>
          </Card>

          {/* Loading Indicator */}
          {isLoading && (
            <Card className="text-center py-12 bg-slate-800 border-slate-700">
              <div className="flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-4 border-slate-600 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-slate-400 font-medium">Loading your FAQ configuration...</p>
              </div>
            </Card>
          )}
          
          {!isLoading && (
            <div>
              {(isMobile || isTablet) ? (
                // Mobile/Tablet Accordion Layout
                <div className="space-y-4">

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
                    {faqs.map((faq, index) => (
                      <div key={faq.id} className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                        <div className="flex items-center gap-3 mb-3">
                          <input
                            type="checkbox"
                            checked={selectedFaqs.includes(faq.id)}
                            onChange={() => toggleFaqSelection(faq.id)}
                            className="text-blue-600 rounded"
                          />
                          <span className="flex-1 text-white text-sm font-semibold">Q: {faq.question}</span>
                          <button onClick={() => removeFaq(faq.id)} className="text-red-400 hover:text-red-300 p-2 hover:bg-red-900/20 rounded transition-colors">
                            <FaTrash className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="ml-8 text-slate-300 text-sm">A: {faq.answer}</div>
                        <ValidationError error={validationErrors[`question_${index}`]} />
                        <ValidationError error={validationErrors[`answer_${index}`]} />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <div>
                      <input
                        className="w-full border border-slate-600 rounded-lg px-4 py-3 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-800 placeholder-slate-400"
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
                        className="w-full border border-slate-600 rounded-lg px-4 py-3 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-800 placeholder-slate-400"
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
                      <p className="text-sm text-amber-400 mb-2 flex items-center gap-1">
                        <FaExclamationTriangle className="w-4 h-4" />
                        Maximum {LIMITS.MAX_FAQS} FAQs reached
                      </p>
                    )}
                    <button 
                      onClick={addFaq} 
                      disabled={faqs.length >= LIMITS.MAX_FAQS}
                      className={`w-full px-6 py-3 rounded-lg transition-colors font-medium flex items-center justify-center gap-2 ${
                        faqs.length >= LIMITS.MAX_FAQS 
                          ? 'bg-slate-600 text-slate-400 cursor-not-allowed' 
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      <FaPlus className="w-4 h-4" />
                      {faqs.length >= LIMITS.MAX_FAQS ? `Maximum ${LIMITS.MAX_FAQS} FAQs` : t("addFaq")}
                    </button>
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
            <>

              {/* FAQ Section */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <FaQuestionCircle className="text-purple-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">{t("faqSection")} ({faqs.length}/{LIMITS.MAX_FAQS})</h2>
                    <p className="text-gray-300 text-sm">Add common questions and answers for your customers</p>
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
                  {faqs.map((faq, index) => (
                    <div key={faq.id} className="bg-slate-700 rounded-lg px-4 py-3 border border-slate-600">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedFaqs.includes(faq.id)}
                          onChange={() => toggleFaqSelection(faq.id)}
                          className="text-blue-600 rounded"
                        />
                        <span className="flex-1 text-white text-sm font-semibold">Q: {faq.question}</span>
                        <button onClick={() => removeFaq(faq.id)} className="text-red-400 hover:text-red-300 p-2 hover:bg-red-900/20 rounded transition-colors" title="Remove">
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="ml-8 text-slate-300 text-sm mt-2">A: {faq.answer}</div>
                      <ValidationError error={validationErrors[`question_${index}`]} />
                      <ValidationError error={validationErrors[`answer_${index}`]} />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-700 rounded-lg p-6 border border-slate-600">
                  <div>
                    <input
                      className="border border-slate-600 rounded-lg px-4 py-3 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-800 w-full placeholder-slate-400"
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
                      className="border border-slate-600 rounded-lg px-4 py-3 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-800 w-full placeholder-slate-400"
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
                  <p className="text-sm text-amber-400 mt-2 mb-2 flex items-center gap-1">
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
                        ? 'bg-slate-600 text-slate-400 cursor-not-allowed' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    <FaPlus className="inline mr-2" />
                    {faqs.length >= LIMITS.MAX_FAQS ? `Maximum ${LIMITS.MAX_FAQS} FAQs` : t("addFaq")}
                  </button>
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
            </>
          )}
        </div>
      )}
      </div>

      {/* Popups */}
      <InfoPopup
        open={faqPopup}
        onClose={() => setFaqPopup(false)}
        title={t("faqGuidance")}
        content={"Propose clear, concise questions your customers might ask. E.g., order process, returns, delivery times. You can add, edit, or remove FAQs as needed. Use bulk selection to manage multiple FAQs at once."}
      />

      {/* Unsaved Changes Warning Modal */}
      {showUnsavedWarning && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-900/20 rounded-full">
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
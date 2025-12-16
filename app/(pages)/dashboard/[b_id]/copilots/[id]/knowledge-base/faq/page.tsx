"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { 
  HelpCircle, 
  Plus, 
  Trash2, 
  AlertTriangle, 
  Info, 
  Save, 
  CheckCircle2, 
  XCircle,
  FileQuestion,
  Search
} from "lucide-react";
import { BusinessLayout } from "@/components/business";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import { LIMITS, validateFaq } from "@/app/lib/validation/agentConfig.validation";
import { InfoPopup, AccordionSection, SaveConfigurationSection } from "@/components/agent-config";
import CharacterCounter from "@/components/agent-config/CharacterCounter";
import { FAQType } from "@/app/lib/deafualt_values";
import routes from "@/app/lib/routes";
import { saveFAQsToKnowledgebase , getCopilotFAQS } from "../actions";
import { LoadingState } from "@/components/ui/loading-state";

export default function FAQPage() {
  const { t } = useTranslation('agent_config');
  const { id, b_id } = useParams() as { id: string; b_id: string };
  
  // State Management
  const [isMobile, setIsMobile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const initialConfigRef = useRef<any>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  
  // FAQ Data
  const [faqs, setFaqs] = useState<FAQType[]>([]);
  const [newFaq, setNewFaq] = useState<FAQType>({ id: "", question: "", answer: "" });
  const [faqPopup, setFaqPopup] = useState(false);
  const [selectedFaqs, setSelectedFaqs] = useState<string[]>([]);
  const [openSections, setOpenSections] = useState<string[]>(['faq']);

  // Responsive Check
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch Data
  useEffect(() => {
    const fetchKnowledgeBaseConfig = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const result = await getCopilotFAQS(parseInt(id));
        if (result.success) {
          const config = result.content;
          const updatedFaqs = config && config.length > 0 ? config : [];
          setFaqs(updatedFaqs);
          initialConfigRef.current = { faqs: updatedFaqs };
          setTimeout(() => setHasUnsavedChanges(false), 100);
        } else {
          initialConfigRef.current = { faqs: [] };
          setHasUnsavedChanges(false);
        }
      } catch (error) {
        console.error('Error fetching FAQ configuration:', error);
        initialConfigRef.current = { faqs: [] };
        setHasUnsavedChanges(false);
      } finally {
        setIsLoading(false);
      }
    };
    fetchKnowledgeBaseConfig();
  }, [id]);

  // Change Detection
  const checkForUnsavedChanges = useCallback(() => {
    if (!initialConfigRef.current) return false;
    const currentConfig = { faqs };
    return JSON.stringify(currentConfig) !== JSON.stringify(initialConfigRef.current);
  }, [faqs]);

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

  // CRUD Operations
  const validateAllFields = () => {
    let allErrors: Record<string, string> = {};
    faqs.forEach((faq, index) => {
      const faqErrors = validateFaq(faq);
      Object.entries(faqErrors).forEach(([key, error]) => {
        allErrors[`${key}_${index}`] = error;
      });
    });
    setValidationErrors(allErrors);
    return Object.keys(allErrors).length === 0;
  };

  const addFaq = () => {
    if (newFaq.question.trim() && newFaq.answer.trim()) {
      if (faqs.length >= LIMITS.MAX_FAQS) return;
      if (newFaq.question.length <= LIMITS.FAQ_QUESTION && newFaq.answer.length <= LIMITS.FAQ_ANSWER) {
        const faqWithId = { ...newFaq, id: Date.now().toString() };
        setFaqs([...faqs, faqWithId]);
        setNewFaq({ id: "", question: "", answer: "" });
      }
    }
  };
  
  const removeFaq = (id: string) => setFaqs(faqs.filter(faq => faq.id !== id));
  
  const toggleFaqSelection = (id: string) => {
    setSelectedFaqs(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };
  
  const bulkDeleteFaqs = () => {
    setFaqs(faqs.filter(faq => !selectedFaqs.includes(faq.id)));
    setSelectedFaqs([]);
  };

  const handleSaveSettings = useCallback(async () => {
    setIsSaving(true);
    setSaveMessage(null);
    
    if (!validateAllFields()) {
      setIsSaving(false);
      setSaveMessage({ type: 'error', text: 'Validation failed. Please check inputs.' });
      return;
    }
    
    try {
      const response = await saveFAQsToKnowledgebase(faqs, parseInt(id));
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        initialConfigRef.current = { faqs };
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
  }, [faqs, id, t]);

  const ValidationError = ({ error }: { error?: string }) => {
    if (!error) return null;
    return (
      <div className="flex items-center gap-1 mt-1 text-red-400 text-xs font-mono">
        <AlertTriangle className="w-3 h-3" />
        <span>{error}</span>
      </div>
    );
  };

  return (
    <BusinessLayout
      title="Knowledge Base"
      subtitle="FAQ Management"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "Knowledge Base" },
        { label: "FAQ" }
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
            <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20 text-purple-400">
              <FileQuestion size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Response Patterns</h2>
              <p className="text-sm text-slate-400">Define standard Q&A pairs to train the AI's response logic.</p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <LoadingState message="LOADING_DATA..." />
        ) : (
          <div className="space-y-6">
            
            {/* Control Bar */}
            <div className="flex items-center justify-between">
               <div className="text-sm font-mono text-slate-500">
                  RECORDS: {faqs.length} / {LIMITS.MAX_FAQS}
               </div>
               {selectedFaqs.length > 0 && (
                  <Button 
                    onClick={bulkDeleteFaqs}
                    variant="destructive" 
                    size="sm"
                    className="bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Selected ({selectedFaqs.length})
                  </Button>
               )}
            </div>

            {/* FAQ List */}
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div key={faq.id} className="group bg-slate-900 border border-slate-800 rounded-lg p-4 hover:border-indigo-500/30 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="pt-1">
                       <input
                        type="checkbox"
                        checked={selectedFaqs.includes(faq.id)}
                        onChange={() => toggleFaqSelection(faq.id)}
                        className="rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500/20"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                       <div className="flex items-start justify-between">
                          <span className="font-semibold text-white text-sm">Q: {faq.question}</span>
                          <button onClick={() => removeFaq(faq.id)} className="text-slate-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                             <Trash2 size={16} />
                          </button>
                       </div>
                       <div className="text-sm text-slate-400 pl-4 border-l-2 border-slate-800">
                          A: {faq.answer}
                       </div>
                       <ValidationError error={validationErrors[`question_${index}`]} />
                       <ValidationError error={validationErrors[`answer_${index}`]} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <Card className="bg-slate-900 border-slate-800 shadow-lg">
               <CardHeader className="pb-2 border-b border-slate-800">
                  <CardTitle className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                     <Plus size={16} className="text-indigo-500" /> Add New Record
                  </CardTitle>
               </CardHeader>
               <CardContent className="pt-4 space-y-4">
                  <div className="space-y-4">
                     <div>
                        <input
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-600"
                          placeholder={t("addFaqQuestionPlaceholder")}
                          value={newFaq.question}
                          onChange={e => e.target.value.length <= LIMITS.FAQ_QUESTION && setNewFaq(f => ({ ...f, question: e.target.value }))}
                          onKeyDown={e => e.key === 'Enter' && addFaq()}
                        />
                        <div className="flex justify-end mt-1">
                           <CharacterCounter current={newFaq.question.length} max={LIMITS.FAQ_QUESTION} className="text-[10px]" />
                        </div>
                     </div>
                     <div>
                        <textarea
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-600 min-h-[100px]"
                          placeholder={t("addFaqAnswerPlaceholder")}
                          value={newFaq.answer}
                          onChange={e => e.target.value.length <= LIMITS.FAQ_ANSWER && setNewFaq(f => ({ ...f, answer: e.target.value }))}
                          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), addFaq())}
                        />
                        <div className="flex justify-end mt-1">
                           <CharacterCounter current={newFaq.answer.length} max={LIMITS.FAQ_ANSWER} className="text-[10px]" />
                        </div>
                     </div>
                  </div>

                  <Button 
                    onClick={addFaq}
                    disabled={faqs.length >= LIMITS.MAX_FAQS}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {faqs.length >= LIMITS.MAX_FAQS ? 'Capacity Reached' : 'Append to Knowledge Base'}
                  </Button>
               </CardContent>
            </Card>

            {/* Sticky Save Bar */}
            <div className="sticky bottom-6 z-20">
               <SaveConfigurationSection
                onSave={handleSaveSettings}
                isSaving={isSaving}
                saveMessage={saveMessage}
                t={t}
                isMobile={isMobile}
              />
            </div>

          </div>
        )}
      </div>

      {/* Info Popup */}
      <InfoPopup
        open={faqPopup}
        onClose={() => setFaqPopup(false)}
        title={t("faqGuidance")}
        content={"Structured Q&A pairs help the AI handle specific queries accurately. Keep answers concise for best results in chat interfaces."}
      />

      {/* Unsaved Changes Alert */}
      {showUnsavedWarning && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-xl shadow-2xl max-w-md w-full border border-slate-800 overflow-hidden">
            <div className="bg-amber-500/10 p-6 border-b border-amber-500/10 flex gap-4">
               <div className="p-3 bg-amber-500/20 rounded-full text-amber-500 h-fit">
                  <AlertTriangle size={24} />
               </div>
               <div>
                  <h3 className="text-lg font-bold text-white mb-1">State Modification Detected</h3>
                  <p className="text-sm text-slate-400">Unsaved changes will be lost upon navigation. Confirm action.</p>
               </div>
            </div>
            <div className="p-4 bg-slate-950 flex justify-end gap-3">
               <Button variant="ghost" onClick={() => setShowUnsavedWarning(false)} className="text-slate-400 hover:text-white">Cancel</Button>
               <Button variant="destructive" onClick={() => { setShowUnsavedWarning(false); setHasUnsavedChanges(false); if(pendingNavigation) window.location.href = pendingNavigation; }}>Discard</Button>
               <Button onClick={async () => { setShowUnsavedWarning(false); await handleSaveSettings(); if(pendingNavigation) window.location.href = pendingNavigation; }} className="bg-indigo-600 hover:bg-indigo-500 text-white">Save & Proceed</Button>
            </div>
          </div>
        </div>
      )}

    </BusinessLayout>
  );
}
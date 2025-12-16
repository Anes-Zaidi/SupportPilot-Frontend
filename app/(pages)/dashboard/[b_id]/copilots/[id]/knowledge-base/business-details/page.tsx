"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { Info, Building2, Save, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { BusinessLayout } from "@/components/business";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import { saveBusinessDetailsToKnowledgebase, getCopilotBusinessDetails } from "../actions";
import { LIMITS } from "@/app/lib/validation/agentConfig.validation";
import { WorkHours } from "@/app/lib/types/businessConfig.types";
import { AccordionSection, SaveConfigurationSection, BusinessDetails } from "@/components/agent-config";
import routes from "@/app/lib/routes";
import { BusinessDetailsTypes, BusinessPoliciesTypes, BusinessAddressTypes } from "../localTypes";
import type { Tables } from "@/app/lib/database.types";

// --- TYPES ---
type BusinessDetailsRow = Tables<"business_details"> & { is_online_only?: boolean };

type ConfigSnapshot = {
  businessPolicies: BusinessPoliciesTypes;
  businessDetails: BusinessDetailsTypes;
};

// --- UTILS ---
const createEmptyPolicies = (): BusinessPoliciesTypes => ({
  privacy: "",
  shipping: "",
  return: "",
  termsAndConditions: "",
});

const createEmptyAddress = (): BusinessAddressTypes => ({
  street: "",
  city: "",
  state: "",
  zip: "",
  country: "",
});

const mapPoliciesFromDb = (policies: BusinessDetailsRow["policies"]): BusinessPoliciesTypes => {
  if (!policies || typeof policies !== "object") return createEmptyPolicies();
  const typedPolicies = policies as any;
  return {
    privacy: typedPolicies.privacyPolicy || "",
    shipping: typedPolicies.shippingPolicy || "",
    return: typedPolicies.returnRefundPolicy || "",
    termsAndConditions: typedPolicies.termsConditions || "",
  };
};

const parseAddressFromDb = (addressValue: BusinessDetailsRow["address"]): BusinessAddressTypes => {
  if (!addressValue) return createEmptyAddress();
  try {
    const parsedValue = typeof addressValue === "string" ? JSON.parse(addressValue) : addressValue;
    if (!parsedValue || typeof parsedValue !== "object") return createEmptyAddress();
    const parsed = parsedValue as Partial<BusinessAddressTypes>;
    return {
      street: parsed.street || "",
      city: parsed.city || "",
      state: parsed.state || "",
      zip: parsed.zip || "",
      country: parsed.country || "",
    };
  } catch (error) {
    console.warn("Failed to parse business address from knowledge base", error);
    return createEmptyAddress();
  }
};

const mapWorkHoursFromDb = (workHours: BusinessDetailsRow["work_hours"]): WorkHours[] => {
  return Array.isArray(workHours) ? (workHours as unknown as WorkHours[]) : [];
};

const extractIsOnlineOnly = (config: BusinessDetailsRow): boolean => {
  const value = (config as Record<string, unknown>)?.is_online_only;
  return typeof value === "boolean" ? value : false;
};

// --- MAIN COMPONENT ---
export default function BusinessDetailsPage() {
  const { t } = useTranslation('agent_config');
  const { id, b_id } = useParams() as { id: string; b_id: string };
  
  // State
  const [isMobile, setIsMobile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const initialConfigRef = useRef<ConfigSnapshot | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  
  // Form Fields
  const [businessName, setBusinessName] = useState("");
  const [businessIdentity, setBusinessIdentity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isOnlineOnly, setIsOnlineOnly] = useState(false);
  const [address, setAddress] = useState<BusinessAddressTypes>(() => createEmptyAddress());
  const [workHours, setWorkHours] = useState<WorkHours[]>([]);
  const [businessPolicies, setBusinessPolicies] = useState<BusinessPoliciesTypes>(() => createEmptyPolicies());
  const [openSections, setOpenSections] = useState<string[]>(['businessDetails']);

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
        const result = await getCopilotBusinessDetails(parseInt(id));
        if (result.success && result.content) {
          const config = result.content as BusinessDetailsRow;
          const updatedPolicies = mapPoliciesFromDb(config.policies);
          const parsedAddress = parseAddressFromDb(config.address);
          const workHoursFromDb = mapWorkHoursFromDb(config.work_hours);
          const isOnlineFlag = extractIsOnlineOnly(config);

          const loadedDetails = {
            name: config.name || '',
            identity: config.identity || '',
            phone: config.phone_number || '',
            email: config.email || '',
            isOnlineOnly: isOnlineFlag,
            address: parsedAddress,
            workHours: workHoursFromDb,
          };
          
          setBusinessPolicies(updatedPolicies);
          setBusinessName(loadedDetails.name);
          setBusinessIdentity(loadedDetails.identity);
          setPhone(loadedDetails.phone);
          setEmail(loadedDetails.email);
          setIsOnlineOnly(loadedDetails.isOnlineOnly);
          setAddress(loadedDetails.address);
          setWorkHours(loadedDetails.workHours);

          initialConfigRef.current = {
            businessPolicies: updatedPolicies,
            businessDetails: loadedDetails,
          };
          
          setTimeout(() => setHasUnsavedChanges(false), 100);
        } else {
          // Initialize empty if no data
          const emptyDetails = {
            name: '', identity: '', phone: '', email: '', isOnlineOnly: false,
            address: createEmptyAddress(), workHours: [],
          };
          initialConfigRef.current = { businessPolicies: createEmptyPolicies(), businessDetails: emptyDetails };
          setHasUnsavedChanges(false);
        }
      } catch (error) {
        console.error('Error fetching agent configuration:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchKnowledgeBaseConfig();
  }, [id]);

  // Check Changes Logic
  const checkForUnsavedChanges = useCallback(() => {
    if (!initialConfigRef.current) return false;
    const currentConfig: ConfigSnapshot = {
      businessPolicies,
      businessDetails: {
        name: businessName,
        identity: businessIdentity,
        phone,
        email,
        isOnlineOnly,
        address: isOnlineOnly ? undefined : address,
        workHours,
      } 
    };
    return JSON.stringify(currentConfig) !== JSON.stringify(initialConfigRef.current);
  }, [businessPolicies, businessName, businessIdentity, phone, email, isOnlineOnly, address, workHours]);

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

  // Save Handler
  const handleSaveSettings = useCallback(async () => {
    setIsSaving(true);
    setSaveMessage(null);
    
    try {
      const config = {
        name: businessName,
        identity: businessIdentity,
        phone,
        email,
        isOnlineOnly,
        address: isOnlineOnly ? undefined : address,
        workHours,
        policies: businessPolicies,
      };
      
      const response = await saveBusinessDetailsToKnowledgebase(config, parseInt(id), parseInt(b_id));
      
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        initialConfigRef.current = {
          businessPolicies,
          businessDetails: config as any,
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
  }, [businessPolicies, businessName, businessIdentity, phone, email, workHours, address, isOnlineOnly, id, b_id, t]);

  const updateBusinessPolicy = (field: keyof BusinessPoliciesTypes, value: string) => {
    if (value.length <= LIMITS.BUSINESS_POLICY) {
      setBusinessPolicies(prev => ({ ...prev, [field]: value }));
    }
  };

  const toggleSection = (section: string) => {
    setOpenSections(prev => prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]);
  };

  return (
    <BusinessLayout
      title="Knowledge Base"
      subtitle="Context Management"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "Copilots", href: `/dashboard/${b_id}/copilots` },
        { label: "Knowledge Base" }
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
            <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400">
              <Building2 size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Business Profile Configuration</h2>
              <p className="text-sm text-slate-400">Define the core identity, operational hours, and policies your AI agent will reference.</p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-10 h-10 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4" />
            <p className="text-slate-500 font-mono text-xs">LOADING_CONFIGURATION...</p>
          </div>
        ) : (
          <>
            {/* Main Content Form */}
            {isMobile ? (
              <div className="space-y-4">
                <AccordionSection 
                  title={t("businessDetails")}
                  isOpen={openSections.includes('businessDetails')}
                  onToggle={() => toggleSection('businessDetails')}
                  icon={Building2}
                >
                  <div className="py-4">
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
                      businessPolicies={businessPolicies}
                      onBusinessPolicyChange={updateBusinessPolicy}
                      t={t}
                      isMobile={true}
                      validationErrors={validationErrors}
                    />
                  </div>
                </AccordionSection>
                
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
                    <CardTitle className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                      <Info size={16} className="text-indigo-500" />
                      Core Data Points
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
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
                      businessPolicies={businessPolicies}
                      onBusinessPolicyChange={updateBusinessPolicy}
                      t={t}
                      isMobile={false}
                      validationErrors={validationErrors}
                    />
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

      {/* Unsaved Changes Alert Modal */}
      {showUnsavedWarning && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-xl shadow-2xl max-w-md w-full border border-slate-800 p-0 overflow-hidden">
            <div className="bg-amber-500/10 p-6 border-b border-amber-500/10 flex gap-4">
               <div className="p-3 bg-amber-500/20 rounded-full text-amber-500 h-fit">
                  <AlertTriangle size={24} />
               </div>
               <div>
                  <h3 className="text-lg font-bold text-white mb-1">Unsaved Changes Detected</h3>
                  <p className="text-sm text-slate-400">You have modified your configuration. Navigating away will result in data loss.</p>
               </div>
            </div>
            <div className="p-4 bg-slate-950 flex flex-col sm:flex-row justify-end gap-3">
               <Button 
                 variant="ghost" 
                 onClick={() => {
                   setShowUnsavedWarning(false);
                   setPendingNavigation(null);
                 }}
                 className="text-slate-400 hover:text-white"
               >
                 Cancel Navigation
               </Button>
               <Button 
                 variant="destructive"
                 onClick={() => {
                   setShowUnsavedWarning(false);
                   setHasUnsavedChanges(false);
                   if (pendingNavigation) window.location.href = pendingNavigation;
                 }}
                 className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20"
               >
                 Discard Changes
               </Button>
               <Button 
                 onClick={async () => {
                   setShowUnsavedWarning(false);
                   await handleSaveSettings();
                   if (pendingNavigation) {
                     setTimeout(() => window.location.href = pendingNavigation, 500);
                   }
                 }}
                 className="bg-indigo-600 hover:bg-indigo-500 text-white"
               >
                 Save & Continue
               </Button>
            </div>
          </div>
        </div>
      )}

    </BusinessLayout>
  );
}
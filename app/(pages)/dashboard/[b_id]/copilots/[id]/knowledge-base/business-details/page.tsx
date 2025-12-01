"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { FaInfoCircle, FaBuilding } from "react-icons/fa";
import { BusinessLayout, Card } from "@/components/business";
import { useTranslation } from "react-i18next";
import { useParams} from "next/navigation";
import { saveBusinessDetailsToKnowledgebase, getCopilotBusinessDetails } from "../actions";
import { 
  LIMITS, 
} from "@/app/lib/validation/agentConfig.validation";
import { WorkHours } from "@/app/lib/types/businessConfig.types";
import { 
  AccordionSection, 
  SaveConfigurationSection,
  BusinessDetails
} from "@/components/agent-config";
import routes from "@/app/lib/routes";
import {
  BusinessDetailsTypes, 
  BusinessPoliciesTypes,
  BusinessAddressTypes
} from "../localTypes";
import type { Tables } from "@/app/lib/database.types";

type BusinessDetailsRow = Tables<"business_details"> & { is_online_only?: boolean };

type ConfigSnapshot = {
  businessPolicies: BusinessPoliciesTypes;
  businessDetails: BusinessDetailsTypes;
};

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
  if (!policies || typeof policies !== "object") {
    return createEmptyPolicies();
  }

  const typedPolicies = policies as {
    privacyPolicy?: string | null;
    shippingPolicy?: string | null;
    returnRefundPolicy?: string | null;
    termsConditions?: string | null;
  };

  return {
    privacy: typedPolicies.privacyPolicy || "",
    shipping: typedPolicies.shippingPolicy || "",
    return: typedPolicies.returnRefundPolicy || "",
    termsAndConditions: typedPolicies.termsConditions || "",
  };
};

const parseAddressFromDb = (addressValue: BusinessDetailsRow["address"]): BusinessAddressTypes => {
  if (!addressValue) {
    return createEmptyAddress();
  }

  try {
    const parsedValue = typeof addressValue === "string" ? JSON.parse(addressValue) : addressValue;
    if (!parsedValue || typeof parsedValue !== "object") {
      return createEmptyAddress();
    }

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


export default function BusinessDetailsPage() {
  const { t } = useTranslation('agent_config');
  const { id } = useParams() as { id: string };
  const { b_id } = useParams() as { b_id: string };
  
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
  const initialConfigRef = useRef<ConfigSnapshot | null>(null);
  
  // Validation errors
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  
  // Business Details
  const [businessName, setBusinessName] = useState("");
  const [businessIdentity, setBusinessIdentity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isOnlineOnly, setIsOnlineOnly] = useState(false);
  const [address, setAddress] = useState<BusinessAddressTypes>(() => createEmptyAddress());
  const [workHours, setWorkHours] = useState<WorkHours[]>([]);
  


  // Business Policies state
  const [businessPolicies, setBusinessPolicies] = useState<BusinessPoliciesTypes>(() => createEmptyPolicies());

  // Mobile accordion state
  const [openSections, setOpenSections] = useState<string[]>(['businessDetails']);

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


  // Fetch knowledge base configuration effect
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

          const loadedDetails: BusinessDetailsTypes = {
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
          setAddress(loadedDetails.address || createEmptyAddress());
          setWorkHours(loadedDetails.workHours || []);

          initialConfigRef.current = {
            businessPolicies: updatedPolicies,
            businessDetails: {
              ...loadedDetails,
              address: loadedDetails.address,
            },
          };
          
          
          // Reset unsaved changes after loading with a small delay to ensure all state updates complete
          setTimeout(() => {
            setHasUnsavedChanges(false);
            if (process.env.NODE_ENV === 'development') {
              console.log('Initial config set:', initialConfigRef.current);
            }
          }, 100);
        } else {
          const emptyPolicies = createEmptyPolicies();
          const emptyAddress = createEmptyAddress();
          const emptyDetails: BusinessDetailsTypes = {
            name: '',
            identity: '',
            phone: '',
            email: '',
            isOnlineOnly: false,
            address: emptyAddress,
            workHours: [],
          };

          setBusinessPolicies(emptyPolicies);
          setBusinessName('');
          setBusinessIdentity('');
          setPhone('');
          setEmail('');
          setIsOnlineOnly(false);
          setAddress(emptyAddress);
          setWorkHours([]);

          initialConfigRef.current = {
            businessPolicies: emptyPolicies,
            businessDetails: emptyDetails,
          };
          setHasUnsavedChanges(false);
        }
      } catch (error) {
        console.error('Error fetching agent configuration:', error);
        const emptyPolicies = createEmptyPolicies();
        const emptyAddress = createEmptyAddress();
        const emptyDetails: BusinessDetailsTypes = {
          name: '',
          identity: '',
          phone: '',
          email: '',
          isOnlineOnly: false,
          address: emptyAddress,
          workHours: [],
        };

        setBusinessPolicies(emptyPolicies);
        setBusinessName('');
        setBusinessIdentity('');
        setPhone('');
        setEmail('');
        setIsOnlineOnly(false);
        setAddress(emptyAddress);
        setWorkHours([]);

        initialConfigRef.current = {
          businessPolicies: emptyPolicies,
          businessDetails: emptyDetails,
        };
        setHasUnsavedChanges(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchKnowledgeBaseConfig();
  }, [id]);

  // Smart navigation detection - only check for changes when user tries to leave
  
  // Function to check if there are actual changes (only called when needed)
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





  
  const updateBusinessPolicy = (field: keyof BusinessPoliciesTypes, value: string) => {
    // Limit character count
    if (value.length <= LIMITS.BUSINESS_POLICY) {
      setBusinessPolicies(prev => ({ ...prev, [field]: value }));
    }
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
      
      const response = await saveBusinessDetailsToKnowledgebase(config , parseInt(id) , parseInt(b_id) );
      
      if (response.success) {
        setSaveMessage({ type: 'success', text: t("settingsSavedSuccessfully") });
        // Update initial config to current state after successful save
        initialConfigRef.current = {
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
  }, [businessPolicies, businessName, businessIdentity, phone, email, workHours, address, isOnlineOnly, id, t]);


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
        {label: "Knowledge Base"},
        {label: "Text"}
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
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Configure Your Knowledge Base</h2>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Customize your knowledge base to provide detailed information to your customers.
                </p>
              </div>
            </div>
          </Card>

          {/* Loading Indicator */}
          {isLoading && (
            <Card className="text-center py-12 bg-slate-800 border-slate-700">
              <div className="flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-4 border-slate-600 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-slate-400 font-medium">Loading your AI assistant configuration...</p>
              </div>
            </Card>
          )}
          
          {!isLoading && (
            <div>
              {(isMobile || isTablet) ? (
                // Mobile/Tablet Accordion Layout
                <div className="space-y-4">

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
                    businessPolicies={businessPolicies}
                    onBusinessPolicyChange={updateBusinessPolicy}
                    t={t}
                    isMobile={true}
                    validationErrors={validationErrors}
                  />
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
            <div className="space-y-6">

              {/* Business Details Section */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <FaBuilding className="text-green-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">{t("businessDetails")}</h2>
                    <p className="text-gray-300 text-sm">Configure your business information and operating hours</p>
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
                  businessPolicies={businessPolicies}
                  onBusinessPolicyChange={updateBusinessPolicy}
                  t={t}
                  isMobile={false}
                  validationErrors={validationErrors}
                />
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
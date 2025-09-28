"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { FaInfoCircle, FaUser, FaShieldAlt, FaFileAlt, FaBuilding, FaExclamationTriangle } from "react-icons/fa";
import { BusinessLayout, Card } from "@/components/business";
import { useTranslation } from "react-i18next";
import { useParams, useRouter } from "next/navigation";
import { saveKnowledgebaseText, getKnowledgeBaseConfig } from "@/app/lib/api";
import { 
  LIMITS, 
} from "@/app/lib/validation/agentConfig.validation";
import { WorkHours } from "@/app/lib/types/businessConfig.types";
import { 
  AccordionSection, 
  RichTextEditor, 
  SaveConfigurationSection,
  BusinessDetails
} from "@/components/agent-config";
import CharacterCounter from "@/components/agent-config/CharacterCounter";
import { policyTemplates,
  defaultFaqs,
  personalityOptions,
  FAQ,
  PersonalityTrait,
  BusinessPolicies}
from "@/app/lib/deafualt_values";
import { User } from "@/app/lib/types/types";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import routes from "@/app/lib/routes";



export default function TextKnowledgeBasePage() {
  const { t } = useTranslation('agent_config');
  const { id } = useParams() as { id: string };
  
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
        const result = await getKnowledgeBaseConfig(id as string);
        if (result.success && result.data) {
          const config = result.data;
          
          // Update all state first
  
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
          
          // Set state values
          setBusinessPolicies(updatedPolicies);

          // Store initial config for comparison - use the same values we just set
          initialConfigRef.current = {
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
            }   
          };
          setHasUnsavedChanges(false);
        }
      } catch (error) {
        console.error('Error fetching agent configuration:', error);
        // Set up default initial config on error
        initialConfigRef.current = {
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
          } 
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
    
    const currentConfig = {
      businessPolicies,
      businessDetails: {
        name: businessName,
        identity: businessIdentity,
        phone,
        email,
        isOnlineOnly,
        address,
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





  
  const updateBusinessPolicy = (field: keyof BusinessPolicies, value: string) => {
    // Limit character count
    if (value.length <= LIMITS.BUSINESS_POLICY) {
      setBusinessPolicies(prev => ({ ...prev, [field]: value }));
    }
  };

  const applyTemplate = (field: keyof BusinessPolicies) => {
    setBusinessPolicies(prev => ({ ...prev, [field]: policyTemplates[field] }));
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
      
      const response = await saveKnowledgebaseText(id as string, config);
      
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
            address,
            workHours,
          }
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
  }, [businessPolicies, businessName, businessIdentity, phone, email, workHours, id, t]);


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
                    t={t}
                    isMobile={true}
                    validationErrors={validationErrors}
                  />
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
                    <div key={key} className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                      <div className="flex items-center justify-between mb-3">
                        <label className="block text-sm font-semibold text-white capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <button
                          onClick={() => applyTemplate(key as keyof BusinessPolicies)}
                          className="text-xs text-blue-400 hover:text-blue-300 transition-colors bg-slate-800 px-3 py-1 rounded-full hover:bg-slate-600"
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
                  t={t}
                  isMobile={false}
                  validationErrors={validationErrors}
                />
              </Card>

              {/* Business Policies Section */}
              <Card padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-orange-100 rounded-xl">
                    <FaShieldAlt className="text-orange-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-white">{t("businessPolicies")}</h2>
                    <p className="text-gray-300 text-sm">Define your business policies and terms</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {Object.entries(businessPolicies).map(([key, value]) => (
                    <div key={key} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                      <div className="flex items-center justify-between mb-4">
                        <label className="block text-sm font-semibold text-white capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <button
                          onClick={() => applyTemplate(key as keyof BusinessPolicies)}
                          className="text-xs text-blue-400 hover:text-blue-300 transition-colors bg-slate-800 px-3 py-1 rounded-full hover:bg-slate-600"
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
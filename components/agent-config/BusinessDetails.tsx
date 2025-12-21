import { type ReactNode } from "react";
import { 
  Building2, 
  Phone, 
  Mail, 
  Info, 
  AlertTriangle, 
  MapPin, 
  Globe, 
  ShieldCheck, 
  Navigation, 
  Clock,
  Map as MapIcon,
  Globe2
} from "lucide-react";
import WorkHoursEditor from "./WorkHoursEditor";
import RichTextEditor from "./RichTextEditor";
import CharacterCounter from "./CharacterCounter";
import { LIMITS } from "@/app/lib/validation/agentConfig.validation";
import { BusinessAddressTypes, WorkHoursType, BusinessPoliciesTypes } from "@/app/(pages)/dashboard/[b_id]/copilots/[id]/knowledge-base/localTypes";
import { cn } from "@/app/lib/utils";

interface BusinessDetailsProps {
  businessName: string;
  onBusinessNameChange: (name: string) => void;
  businessIdentity: string;
  onBusinessIdentityChange: (identity: string) => void;
  phone: string;
  onPhoneChange: (phone: string) => void;
  email: string;
  onEmailChange: (email: string) => void;
  isOnlineOnly: boolean;
  onIsOnlineOnlyChange: (isOnlineOnly: boolean) => void;
  address: BusinessAddressTypes;
  onAddressChange: (address: BusinessAddressTypes) => void;
  workHours: WorkHoursType[];
  onWorkHoursChange: (workHours: WorkHoursType[]) => void;
  businessPolicies?: BusinessPoliciesTypes;
  onBusinessPolicyChange?: (field: keyof BusinessPoliciesTypes, value: string) => void;
  t: (key: string) => string;
  isMobile?: boolean;
  validationErrors?: Record<string, string>;
  policyValidationErrors?: Record<string, string>;
  showPoliciesSection?: boolean;
}

// Reusable Styles
const inputStyles = (hasError?: boolean) => cn(
  "w-full bg-slate-950 border rounded-lg px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 transition-all duration-200",
  hasError
    ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20"
    : "border-slate-800 focus:border-indigo-500/50 focus:ring-indigo-500/10 hover:border-slate-700"
);

export const SectionHeader = ({ 
  title, 
  icon, 
  subtitle 
}: { 
  title: string; 
  icon: ReactNode | React.ComponentType<any>; 
  subtitle?: string 
}) => {
  const renderIcon = () => {
    if (!icon) return null;
    if (typeof icon === 'function') {
      const Icon = icon;
      return <Icon className="w-5 h-5 text-indigo-400" />;
    }
    return icon;
  };

  return (
    <div className="flex items-start sm:items-center gap-4 mb-4">
      <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 shadow-sm shrink-0">
        {renderIcon()}
      </div>
      <div>
        <h2 className="text-base font-medium text-white tracking-tight">{title}</h2>
        {subtitle && <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
};

export const ValidationError = ({ error }: { error?: string }) => {
  if (!error) return null;
  return (
    <div className="flex items-center gap-2 mt-2 text-red-400 text-xs animate-in slide-in-from-top-1 fade-in">
      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
      <span>{error}</span>
    </div>
  );
};

export default function BusinessDetails({
  businessName,
  onBusinessNameChange,
  businessIdentity,
  onBusinessIdentityChange,
  phone,
  onPhoneChange,
  email,
  onEmailChange,
  isOnlineOnly,
  onIsOnlineOnlyChange,
  address,
  onAddressChange,
  workHours,
  onWorkHoursChange,
  businessPolicies,
  onBusinessPolicyChange,
  t,
  isMobile = false,
  validationErrors = {},
  policyValidationErrors = {},
  showPoliciesSection = true,
}: BusinessDetailsProps) {

  const getSubtitle = (key: string, fallback?: string) => {
    const translation = t(key);
    return translation === key ? (fallback ?? "") : translation;
  };

  return (
    <div className="flex flex-col space-y-10">
      
      {/* 1. Business Info Group */}
      <div className="space-y-6">
        {/* Business Name */}
        <div className="space-y-2">
          <SectionHeader
            title={t("businessName")}
            icon={<Building2 className="text-indigo-400 w-5 h-5" />}
            subtitle={getSubtitle("businessNameHelp", t("enterBusinessName"))}
          />
          <div className="pl-0 sm:pl-[60px]">
            <input
              type="text"
              value={businessName}
              onChange={(e) => {
                if (e.target.value.length <= LIMITS.BUSINESS_NAME) {
                  onBusinessNameChange(e.target.value);
                }
              }}
              placeholder={t("enterBusinessName")}
              className={inputStyles(!!validationErrors.business_name)}
              required
              maxLength={LIMITS.BUSINESS_NAME}
            />
            <div className="flex justify-between items-center mt-1">
               <ValidationError error={validationErrors.business_name} />
               <CharacterCounter current={businessName.length} max={LIMITS.BUSINESS_NAME} className="ml-auto" />
            </div>
          </div>
        </div>

        {/* Business Identity */}
        <div className="space-y-2">
          <SectionHeader
            title={t("businessIdentity")}
            icon={<Info className="text-indigo-400 w-5 h-5" />}
            subtitle={t("businessIdentityGuidance")}
          />
          <div className="pl-0 sm:pl-[60px]">
            <RichTextEditor
              value={businessIdentity}
              onChange={(value) => {
                if (value.length <= LIMITS.BUSINESS_IDENTITY) {
                  onBusinessIdentityChange(value);
                }
              }}
              placeholder={t("describeYourBusiness")}
              rows={4}
              t={t}
              maxLength={LIMITS.BUSINESS_IDENTITY}
              hasError={!!validationErrors.business_identity}
            />
            <div className="flex justify-between items-start mt-1">
                <ValidationError error={validationErrors.business_identity} />
                <CharacterCounter current={businessIdentity.length} max={LIMITS.BUSINESS_IDENTITY} />
            </div>
            <p className="text-xs text-slate-500 mt-2 italic">
              {t("businessIdentityHelp")}
            </p>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-slate-800/50" />

      {/* 2. Contact Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-2">
          <SectionHeader
            title={t("phoneNumber")}
            icon={<Phone className="text-emerald-400 w-5 h-5" />}
            subtitle={getSubtitle("phoneNumberHelp", t("enterPhoneNumber"))}
          />
          <div className="pl-0 sm:pl-[60px]">
            <input
              type="tel"
              value={phone}
              onChange={(e) => onPhoneChange(e.target.value)}
              placeholder={t("enterPhoneNumber")}
              className={inputStyles(!!validationErrors.business_phone)}
            />
            <ValidationError error={validationErrors.business_phone} />
          </div>
        </div>

        <div className="space-y-2">
          <SectionHeader
            title={t("emailAddress")}
            icon={<Mail className="text-emerald-400 w-5 h-5" />}
            subtitle={getSubtitle("emailAddressHelp", t("enterEmailAddress"))}
          />
          <div className="pl-0 sm:pl-[60px]">
            <input
              type="email"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder={t("enterEmailAddress")}
              className={inputStyles(!!validationErrors.business_email)}
            />
            <ValidationError error={validationErrors.business_email} />
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-slate-800/50" />

      {/* 3. Location & Type */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/30 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center gap-4">
                <div className="p-2 bg-indigo-500/10 rounded-lg">
                    <Globe className="text-indigo-400 w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-sm font-medium text-white">{t("onlineOnlyBusiness")}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{getSubtitle("onlineOnlyBusinessHelp", t("onlineOnlyHelp"))}</p>
                </div>
            </div>
            
            <label className="relative inline-flex items-center cursor-pointer">
                <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={isOnlineOnly}
                    onChange={(e) => onIsOnlineOnlyChange(e.target.checked)}
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
        </div>

        {/* Address Fields */}
        {!isOnlineOnly && (
          <div className="space-y-6 animate-in slide-in-from-top-4 fade-in">
            <SectionHeader
              title={t("businessAddress")}
              icon={<MapPin className="text-orange-400 w-5 h-5" />}
              subtitle={getSubtitle("businessAddressHelp")}
            />
            
            <div className="pl-0 sm:pl-[60px] grid gap-5">
              {/* Street */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t("streetAddress")}</label>
                <div className="relative">
                    <Navigation className="absolute left-3 top-2.5 text-slate-600 w-4 h-4" />
                    <input
                    type="text"
                    value={address.street}
                    onChange={(e) => {
                        if (e.target.value.length <= LIMITS.ADDRESS_STREET) {
                        onAddressChange({ ...address, street: e.target.value });
                        }
                    }}
                    placeholder={t("enterStreetAddress")}
                    className={cn(inputStyles(!!validationErrors.address_street), "pl-9")}
                    maxLength={LIMITS.ADDRESS_STREET}
                    />
                </div>
                <div className="flex justify-between">
                    <ValidationError error={validationErrors.address_street} />
                    <CharacterCounter current={address.street.length} max={LIMITS.ADDRESS_STREET} />
                </div>
              </div>

              {/* City, State, ZIP */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t("city")}</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => {
                      if (e.target.value.length <= LIMITS.ADDRESS_CITY) {
                        onAddressChange({ ...address, city: e.target.value });
                      }
                    }}
                    placeholder={t("enterCity")}
                    className={inputStyles(!!validationErrors.address_city)}
                    maxLength={LIMITS.ADDRESS_CITY}
                  />
                  <ValidationError error={validationErrors.address_city} />
                </div>

                <div className="space-y-1">
                   <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t("state")}</label>
                  <input
                    type="text"
                    value={address.state}
                    onChange={(e) => {
                      if (e.target.value.length <= LIMITS.ADDRESS_STATE) {
                        onAddressChange({ ...address, state: e.target.value });
                      }
                    }}
                    placeholder={t("enterState")}
                    className={inputStyles(!!validationErrors.address_state)}
                    maxLength={LIMITS.ADDRESS_STATE}
                  />
                  <ValidationError error={validationErrors.address_state} />
                </div>

                <div className="space-y-1">
                   <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t("zipCode")}</label>
                  <input
                    type="text"
                    value={address.zip}
                    onChange={(e) => {
                      if (e.target.value.length <= LIMITS.ADDRESS_ZIP) {
                        onAddressChange({ ...address, zip: e.target.value });
                      }
                    }}
                    placeholder={t("enterZipCode")}
                    className={inputStyles(!!validationErrors.address_zipCode)}
                    maxLength={LIMITS.ADDRESS_ZIP}
                  />
                  <ValidationError error={validationErrors.address_zipCode} />
                </div>
              </div>

              {/* Country */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t("country")}</label>
                <div className="relative">
                    <Globe2 className="absolute left-3 top-2.5 text-slate-600 w-4 h-4" />
                    <input
                        type="text"
                        value={address.country}
                        onChange={(e) => {
                        if (e.target.value.length <= LIMITS.ADDRESS_COUNTRY) {
                            onAddressChange({ ...address, country: e.target.value });
                        }
                        }}
                        placeholder={t("enterCountry")}
                        className={cn(inputStyles(!!validationErrors.address_country), "pl-9")}
                        maxLength={LIMITS.ADDRESS_COUNTRY}
                    />
                </div>
                <div className="flex justify-between">
                    <ValidationError error={validationErrors.address_country} />
                    <CharacterCounter current={address.country.length} max={LIMITS.ADDRESS_COUNTRY} />
                </div>
              </div>

              <ValidationError error={validationErrors.address_general} />
            </div>
          </div>
        )}
      </div>

      <div className="w-full h-px bg-slate-800/50" />

      {/* 4. Work Hours */}
      <div className="space-y-4">
        <div className="pl-0 sm:pl-[60px]">
             <WorkHoursEditor
                workHours={workHours}
                onChange={onWorkHoursChange}
                t={t}
            />
        </div>
      </div>

      {/* 5. Policies */}
      {showPoliciesSection && businessPolicies && onBusinessPolicyChange && (
        <>
            <div className="w-full h-px bg-slate-800/50" />
            <div className="space-y-6">
            <SectionHeader
                title={t("businessPolicies")}
                icon={<ShieldCheck className="text-sky-400 w-5 h-5" />}
                subtitle={t("policiesGuidance")}
            />

            <div className="pl-0 sm:pl-[60px] grid grid-cols-1 gap-6">
                {([
                { key: "privacy", label: t("privacyPolicy") },
                { key: "shipping", label: t("shippingPolicy") },
                { key: "return", label: t("returnRefundPolicy") },
                { key: "termsAndConditions", label: t("termsConditions") },
                ] as const).map(({ key, label }) => (
                <div key={key} className="space-y-2 bg-slate-900/20 rounded-xl border border-slate-800/50 p-4 hover:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium text-slate-200">{label}</label>
                        <span className={cn(
                            "text-xs font-mono",
                            (businessPolicies[key]?.length || 0) >= LIMITS.BUSINESS_POLICY ? "text-red-400" : "text-slate-500"
                        )}>
                            {businessPolicies[key]?.length || 0} / {LIMITS.BUSINESS_POLICY}
                        </span>
                    </div>
                    <RichTextEditor
                        value={businessPolicies[key] || ""}
                        onChange={(value) => onBusinessPolicyChange(key, value)}
                        placeholder={`${t("enterYour")} ${label.toLowerCase()}...`}
                        rows={isMobile ? 5 : 4}
                        t={t}
                        maxLength={LIMITS.BUSINESS_POLICY}
                        hasError={!!policyValidationErrors[`policy_${key}`] || !!policyValidationErrors[key]}
                    />
                    <ValidationError error={policyValidationErrors[`policy_${key}`] || policyValidationErrors[key]} />
                </div>
                ))}
            </div>
            </div>
        </>
      )}
    </div>
  );
}
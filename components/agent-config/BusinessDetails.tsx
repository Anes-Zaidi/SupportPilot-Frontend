import { type ReactNode } from "react";
import { FaBuilding, FaPhone, FaEnvelope, FaInfoCircle, FaExclamationTriangle, FaMapMarkerAlt, FaGlobe, FaShieldAlt, FaStreetView, FaClock } from "react-icons/fa";
import WorkHoursEditor from "./WorkHoursEditor";
import RichTextEditor from "./RichTextEditor";
import CharacterCounter from "./CharacterCounter";
import { LIMITS } from "@/app/lib/validation/agentConfig.validation";
import {BusinessAddressTypes, WorkHoursType, BusinessPoliciesTypes} from "@/app/(pages)/dashboard/[b_id]/copilots/[id]/knowledge-base/localTypes"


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


export const SectionHeader = ({ title, icon, subtitle }: { title: string ; icon: ReactNode | React.ComponentType<any> ; subtitle?: string }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
        {/* {icon} */}
      </div>
      <div>
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        {subtitle ? <p className="text-xs text-gray-300">{subtitle}</p> : null}
      </div>
    </div>
  );
}; 

// Helper component for validation errors
export const ValidationError = ({ error }: { error?: string }) => {
  if (!error) return null;
  return (
    <div className="flex items-center gap-1 mt-1 text-red-600 text-xs">
      <FaExclamationTriangle className="w-3 h-3" />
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
    if (translation === key) {
      return fallback ?? "";
    }
    return translation;
  };
  return (
    <div className="flex flex-col space-y-6">
      {/* Business Name */}
      <div className="space-y-2">
        <SectionHeader
          title={t("businessName")}
          icon={<FaBuilding className="text-blue-600 w-4 h-4" />}
          subtitle={getSubtitle("businessNameHelp", t("enterBusinessName"))}
        />
        <input
          type="text"
          value={businessName}
          onChange={(e) => {
            const value = e.target.value;
            if (value.length <= LIMITS.BUSINESS_NAME) {
              onBusinessNameChange(value);
            }
          }}
          placeholder={t("enterBusinessName")}
          className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
            validationErrors.business_name 
              ? 'border-red-300 focus:ring-red-500' 
              : 'border-gray-300 focus:ring-blue-500'
          }`}
          required
          maxLength={LIMITS.BUSINESS_NAME}
        />
        <CharacterCounter current={businessName.length} max={LIMITS.BUSINESS_NAME} className="mt-1" />
        <ValidationError error={validationErrors.business_name} />
      </div>

      {/* Business Identity */}
      <div className="space-y-2">
        <SectionHeader
          title={t("businessIdentity")}
          icon={<FaInfoCircle className="text-blue-600 w-4 h-4" />}
          subtitle={t("businessIdentityGuidance")}
        />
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
        <CharacterCounter current={businessIdentity.length} max={LIMITS.BUSINESS_IDENTITY} className="mt-1" />
        <ValidationError error={validationErrors.business_identity} />
        <p className="text-xs sm:text-sm text-gray-300 mt-1">
          {t("businessIdentityHelp")}
        </p>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <SectionHeader
            title={t("phoneNumber")}
            icon={<FaPhone className="text-blue-600 w-4 h-4" />}
            subtitle={getSubtitle("phoneNumberHelp", t("enterPhoneNumber"))}
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder={t("enterPhoneNumber")}
            className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
              validationErrors.business_phone 
                ? 'border-red-300 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-blue-500'
            }`}
          />
          <ValidationError error={validationErrors.business_phone} />
        </div>
        <div className="space-y-2">
          <SectionHeader
            title={t("emailAddress")}
            icon={<FaEnvelope className="text-blue-600 w-4 h-4" />}
            subtitle={getSubtitle("emailAddressHelp", t("enterEmailAddress"))}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder={t("enterEmailAddress")}
            className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
              validationErrors.business_email 
                ? 'border-red-300 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-blue-500'
            }`}
          />
          <ValidationError error={validationErrors.business_email} />
        </div>
      </div>

      {/* Business Type */}
      <div className="border-t pt-6 space-y-3">
        <SectionHeader
          title={t("onlineOnlyBusiness")}
          icon={<FaGlobe className="text-blue-600 w-4 h-4" />}
          subtitle={getSubtitle("onlineOnlyBusinessHelp", t("onlineOnlyHelp"))}
        />
        <label className="flex items-center gap-3 text-sm font-medium text-white cursor-pointer">
          <input
            type="checkbox"
            checked={isOnlineOnly}
            onChange={(e) => onIsOnlineOnlyChange(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
          />
          <span>{getSubtitle("onlineOnlyBusinessToggle", t("onlineOnlyBusiness"))}</span>
        </label>
        <p className="text-xs sm:text-sm text-gray-300">
          {t("onlineOnlyHelp")}
        </p>
      </div>

      {/* Address - Only show if not online only */}
      {!isOnlineOnly && (
        <div className="border-t pt-6">
          <SectionHeader
            title={t("businessAddress")}
            icon={<FaMapMarkerAlt className="text-blue-600 w-4 h-4" />}
            subtitle={getSubtitle("businessAddressHelp")}
          />
          
          <div className="space-y-6">
            {/* Street Address */}
            <div className="space-y-2">
              <SectionHeader
                title={t("streetAddress")}
                icon={<FaStreetView className="text-blue-600 w-4 h-4" />}
                subtitle={getSubtitle("streetAddressHelp", t("enterStreetAddress"))}
              />
              <input
                type="text"
                value={address.street}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value.length <= LIMITS.ADDRESS_STREET) {
                    onAddressChange({ ...address, street: value });
                  }
                }}
                placeholder={t("enterStreetAddress")}
                className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-300 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                  validationErrors.address_street 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                maxLength={LIMITS.ADDRESS_STREET}
              />
              <CharacterCounter current={address.street.length} max={LIMITS.ADDRESS_STREET} className="mt-1 " />
              <ValidationError error={validationErrors.address_street} />
            </div>

            {/* City, State, ZIP */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <SectionHeader
                    title={t("city")}
                    icon={<FaMapMarkerAlt className="text-blue-600 w-4 h-4" />}
                    subtitle={getSubtitle("cityHelp", t("enterCity"))}
                  />
                <input
                  type="text"
                  value={address.city}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= LIMITS.ADDRESS_CITY) {
                      onAddressChange({ ...address, city: value });
                    }
                  }}
                  placeholder={t("enterCity")}
                  className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-300 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                    validationErrors.address_city 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  maxLength={LIMITS.ADDRESS_CITY}
                />
                <CharacterCounter current={address.city.length} max={LIMITS.ADDRESS_CITY} className="mt-1" />
                <ValidationError error={validationErrors.address_city} />
              </div>

                <div className="space-y-2">
                  <SectionHeader
                    title={t("state")}
                    icon={<FaMapMarkerAlt className="text-blue-600 w-4 h-4" />}
                    subtitle={getSubtitle("stateHelp", t("enterState"))}
                  />
                <input
                  type="text"
                  value={address.state}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= LIMITS.ADDRESS_STATE) {
                      onAddressChange({ ...address, state: value });
                    }
                  }}
                  placeholder={t("enterState")}
                  className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-300 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                    validationErrors.address_state 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  maxLength={LIMITS.ADDRESS_STATE}
                />
                <CharacterCounter current={address.state.length} max={LIMITS.ADDRESS_STATE} className="mt-1" />
                <ValidationError error={validationErrors.address_state} />
              </div>

                <div className="space-y-2">
                  <SectionHeader
                    title={t("zipCode")}
                    icon={<FaMapMarkerAlt className="text-blue-600 w-4 h-4" />}
                    subtitle={getSubtitle("zipCodeHelp", t("enterZipCode"))}
                  />
                <input
                  type="text"
                  value={address.zip}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= LIMITS.ADDRESS_ZIP) {
                      onAddressChange({ ...address, zip: value });
                    }
                  }}
                  placeholder={t("enterZipCode")}
                  className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-300 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                    validationErrors.address_zipCode 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  maxLength={LIMITS.ADDRESS_ZIP}
                />
                <CharacterCounter current={address.zip.length} max={LIMITS.ADDRESS_ZIP} className="mt-1" />
                <ValidationError error={validationErrors.address_zipCode} />
              </div>
            </div>

            {/* Country */}
            <div className="space-y-2">
              <SectionHeader
                title={t("country")}
                icon={<FaMapMarkerAlt className="text-blue-600 w-4 h-4" />}
                subtitle={getSubtitle("countryHelp", t("enterCountry"))}
              />
              <input
                type="text"
                value={address.country}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value.length <= LIMITS.ADDRESS_COUNTRY) {
                    onAddressChange({ ...address, country: value });
                  }
                }}
                placeholder={t("enterCountry")}
                className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-300 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                  validationErrors.address_country 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                maxLength={LIMITS.ADDRESS_COUNTRY}
              />
              <CharacterCounter current={address.country.length} max={LIMITS.ADDRESS_COUNTRY} className="mt-1" />
              <ValidationError error={validationErrors.address_country} />
            </div>

            {/* General address validation error */}
            <ValidationError error={validationErrors.address_general} />
          </div>
        </div>
      )}

      {/* Work Hours */}
      <div className="border-t pt-6 space-y-3">
        <SectionHeader
          title={t("workHours")}
          icon={<FaClock className="text-blue-600 w-4 h-4" />}
          subtitle={getSubtitle("workHoursHelp")}
        />
        <WorkHoursEditor
          workHours={workHours}
          onChange={onWorkHoursChange}
          t={t}
        />
      </div>

      {showPoliciesSection && businessPolicies && onBusinessPolicyChange && (
        <div className="border-t pt-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
              <FaShieldAlt className="text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{t("businessPolicies")}</p>
              <p className="text-xs text-gray-300">
                {t("policiesGuidance")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {([
              { key: "privacy", label: t("privacyPolicy") },
              { key: "shipping", label: t("shippingPolicy") },
              { key: "return", label: t("returnRefundPolicy") },
              { key: "termsAndConditions", label: t("termsConditions") },
            ] as const).map(({ key, label }) => (
              <div key={key} className="space-y-2 rounded-xl border border-slate-700 bg-slate-900/40 p-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white">{label}</label>
                  <span className="text-xs text-gray-400">
                    {businessPolicies[key]?.length || 0}/{LIMITS.BUSINESS_POLICY}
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
                <CharacterCounter
                  current={(businessPolicies[key] || "").length}
                  max={LIMITS.BUSINESS_POLICY}
                  className="mt-1"
                />
                <ValidationError error={policyValidationErrors[`policy_${key}`] || policyValidationErrors[key]} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 
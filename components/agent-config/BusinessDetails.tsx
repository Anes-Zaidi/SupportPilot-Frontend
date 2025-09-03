import { FaBuilding, FaPhone, FaEnvelope, FaInfoCircle, FaExclamationTriangle, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";
import WorkHoursEditor from "./WorkHoursEditor";
import RichTextEditor from "./RichTextEditor";
import CharacterCounter from "./CharacterCounter";
import { LIMITS } from "@/app/lib/validation/agentConfig.validation";

interface WorkHours {
  day: string;
  open: string;
  close: string;
  isOpen: boolean;
}

interface BusinessAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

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
  address: BusinessAddress;
  onAddressChange: (address: BusinessAddress) => void;
  workHours: WorkHours[];
  onWorkHoursChange: (workHours: WorkHours[]) => void;
  t: (key: string) => string;
  isMobile?: boolean;
  validationErrors?: Record<string, string>;
}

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
  t,
  isMobile = false,
  validationErrors = {}
}: BusinessDetailsProps) {
  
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
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Business Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t("businessName")} *
        </label>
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
          className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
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
      <div>
        <div className="flex items-center gap-2 mb-2">
          <label className="block text-sm font-medium text-gray-700">
            {t("businessIdentity")}
          </label>
          <button 
            onClick={() => {}} // TODO: Add help popup
            className="text-blue-600 hover:text-blue-700 transition-colors"
            title={t("businessIdentityGuidance")}
          >
            <FaInfoCircle className="text-sm" />
          </button>
        </div>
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
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          {t("businessIdentityHelp")}
        </p>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <FaPhone className="text-blue-600 w-4 h-4" />
            {t("phoneNumber")}
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder={t("enterPhoneNumber")}
            className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
              validationErrors.business_phone 
                ? 'border-red-300 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-blue-500'
            }`}
          />
          <ValidationError error={validationErrors.business_phone} />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <FaEnvelope className="text-blue-600 w-4 h-4" />
            {t("emailAddress")}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder={t("enterEmailAddress")}
            className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
              validationErrors.business_email 
                ? 'border-red-300 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-blue-500'
            }`}
          />
          <ValidationError error={validationErrors.business_email} />
        </div>
      </div>

      {/* Business Type */}
      <div className="border-t pt-4 sm:pt-6">
        <div className="flex items-center gap-2 mb-4">
          <label className="flex items-center gap-3 text-sm font-medium text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isOnlineOnly}
              onChange={(e) => onIsOnlineOnlyChange(e.target.checked)}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            />
            <FaGlobe className="text-blue-600 w-4 h-4" />
            {t("onlineOnlyBusiness")}
          </label>
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mb-4">
          {t("onlineOnlyHelp")}
        </p>
      </div>

      {/* Address - Only show if not online only */}
      {!isOnlineOnly && (
        <div className="border-t pt-4 sm:pt-6">
          <div className="flex items-center gap-2 mb-4">
            <FaMapMarkerAlt className="text-blue-600 w-4 h-4" />
            <label className="block text-sm font-medium text-gray-700">
              {t("businessAddress")} *
            </label>
          </div>
          
          <div className="space-y-4">
            {/* Street Address */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">
                {t("streetAddress")}
              </label>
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
                className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                  validationErrors.address_street 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                maxLength={LIMITS.ADDRESS_STREET}
              />
              <CharacterCounter current={address.street.length} max={LIMITS.ADDRESS_STREET} className="mt-1" />
              <ValidationError error={validationErrors.address_street} />
            </div>

            {/* City, State, ZIP */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  {t("city")}
                </label>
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
                  className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                    validationErrors.address_city 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  maxLength={LIMITS.ADDRESS_CITY}
                />
                <CharacterCounter current={address.city.length} max={LIMITS.ADDRESS_CITY} className="mt-1" />
                <ValidationError error={validationErrors.address_city} />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  {t("state")}
                </label>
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
                  className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                    validationErrors.address_state 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  maxLength={LIMITS.ADDRESS_STATE}
                />
                <CharacterCounter current={address.state.length} max={LIMITS.ADDRESS_STATE} className="mt-1" />
                <ValidationError error={validationErrors.address_state} />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  {t("zipCode")}
                </label>
                <input
                  type="text"
                  value={address.zipCode}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= LIMITS.ADDRESS_ZIP) {
                      onAddressChange({ ...address, zipCode: value });
                    }
                  }}
                  placeholder={t("enterZipCode")}
                  className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                    validationErrors.address_zipCode 
                      ? 'border-red-300 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  maxLength={LIMITS.ADDRESS_ZIP}
                />
                <CharacterCounter current={address.zipCode.length} max={LIMITS.ADDRESS_ZIP} className="mt-1" />
                <ValidationError error={validationErrors.address_zipCode} />
              </div>
            </div>

            {/* Country */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">
                {t("country")}
              </label>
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
                className={`w-full border rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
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
      <div className="border-t pt-4 sm:pt-6">
        <WorkHoursEditor
          workHours={workHours}
          onChange={onWorkHoursChange}
          t={t}
        />
      </div>
    </div>
  );
} 
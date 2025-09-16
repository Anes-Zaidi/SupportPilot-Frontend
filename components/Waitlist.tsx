"use client";
import { useState } from "react";
import { FaRocket, FaClock, FaUsers, FaGift, FaCheckCircle, FaArrowRight, FaExclamationTriangle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { z } from "zod";
import { BUSINESSES_WAITING, RESPONSE_TIME_DISPLAY, ALWAYS_AVAILABLE } from "../app/core/constants";
import BetaAccess from "./BetaAccess";
import SuccessModal from "./SuccessModal";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const WaitlistFormSchema = z.object({
  email: z.string().email('invalid_email'),
  name: z.string().min(2, 'name_too_short'),
  businessType: z.string().optional(),
  expectedConversations: z.string().optional()
});

type WaitlistForm = z.infer<typeof WaitlistFormSchema>;

export default function Waitlist() {
  const { t } = useTranslation('landing');
  const { t: tErrors } = useTranslation('errors');
  const { registerElement, getAnimationClasses } = useScrollAnimation();
  
  const [formData, setFormData] = useState<WaitlistForm>({
    email: "",
    name: "",
    businessType: "",
    expectedConversations: ""
  });
  const [errors, setErrors] = useState<Partial<WaitlistForm>>({});
  const [serverError, setServerError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validateForm = (): boolean => {
    try {
      WaitlistFormSchema.parse(formData);
      setErrors({});
      setServerError("");
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<WaitlistForm> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof WaitlistForm] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name as keyof WaitlistForm]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    if (serverError) {
      setServerError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setServerError("");
    
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        
        // More robust error handling - check multiple possible locations for error codes
        let errorCode = null;
        
        // Check if error is in result.error
        if (result.error && typeof result.error === 'string') {
          errorCode = result.error;
        }
        // Check if error is in result.message
        else if (result.message && typeof result.message === 'string' && result.message.startsWith('error.')) {
          errorCode = result.message;
        }
        // Check if there's a different error structure
        else if (result.errors && Array.isArray(result.errors)) {
          // Handle array of errors
          errorCode = 'error.validation_failed';
        }
        
        console.log('Extracted error code:', errorCode);
        
        // Handle different types of server errors
        if (errorCode === 'error.email_already_exists') {
          console.log('Setting email_already_exists error');
          setServerError('email_already_exists');
        } else if (errorCode === 'error.internal_server_error') {
          console.log('Setting internal_server_error error');
          setServerError('internal_server_error');
        } else if (errorCode === 'error.validation_failed') {
          console.log('Setting validation_failed error');
          setServerError('validation_failed');
        } else {
          // Fallback: try to extract error from message or use unknown error
          console.log('No matching error code found, using fallback');
          console.log('Available error codes:', Object.keys(result));
          setServerError('unknown_error');
        }
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setShowSuccessModal(true);
      
      // Reset form after modal is closed
      setFormData({
        email: "",
        name: "",
        businessType: "",
        expectedConversations: ""
      });
      setErrors({});
      setServerError("");

    } catch (error) {
      console.error('Waitlist submission error:', error);
      setIsSubmitting(false);
      setServerError('network_error');
    }
  };

  const getErrorMessage = (field: keyof WaitlistForm): string => {
    if (errors[field]) {
      return tErrors(`waitlist.errors.${errors[field]}`);
    }
    return "";
  };

  const getServerErrorMessage = (): string => {
    if (serverError) {
      return tErrors(`waitlist.errors.${serverError}`);
    }
    return "";
  };
  
  const stats = [
    // { number: "2025/10/XX", label: t('waitlist.stats.daysUntilLaunch') },
    { number: "50%", label: t('waitlist.stats.earlyBirdDiscount') },
    { number: `${10}+`, label: t('waitlist.stats.businessesWaiting') }, 
  ];

  return (
    <section className="w-full py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-50" id="waitlist">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className={getAnimationClasses('waitlist-header', 'text-center mb-16')} {...registerElement('waitlist-header')}>
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-cyan-100 text-cyan-800 text-sm font-medium mb-6">
            <FaRocket className="w-4 h-4 mr-2" />
            {t('waitlist.badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('waitlist.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t('waitlist.subtitle')}
          </p>
          
          {/* Stats */}
          <div className={getAnimationClasses('waitlist-stats', 'flex flex-wrap justify-center gap-8 mb-12', { delay: 200 })} {...registerElement('waitlist-stats')}>
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-cyan-600 mb-1">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex md:px-10 items-center justify-center">
          {/* Right Column - Form */}
          <div className={getAnimationClasses('waitlist-form', 'bg-white w-full md:w-[50%] rounded-2xl shadow-xl p-8 border border-gray-100', { delay: 400 })} {...registerElement('waitlist-form')}>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {t('waitlist.form.title')}
            </h3>
                
                {/* Server Error Display */}
                {serverError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <FaExclamationTriangle className="w-5 h-5 text-red-500 mr-2" />
                      <p className="text-red-700 font-medium">
                        {getServerErrorMessage()}
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('waitlist.form.fullName')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{getErrorMessage('name')}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('waitlist.form.emailAddress')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{getErrorMessage('email')}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="businessType" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('waitlist.form.businessType')}
                    </label>
                    <select
                      id="businessType"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors ${
                        errors.businessType ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select your business type </option>
                      <option value="ecommerce">E-commerce Store</option>
                      <option value="saas">SaaS Company</option>
                      <option value="agency">Digital Agency</option>
                      <option value="consulting">Consulting</option>
                      <option value="retail">Retail Store</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.businessType && (
                      <p className="text-red-500 text-sm mt-1">{getErrorMessage('businessType')}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="expectedConversations" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('waitlist.form.expectedConversations')}
                    </label>
                    <select
                      id="expectedConversations"
                      name="expectedConversations"
                      value={formData.expectedConversations}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors ${
                        errors.expectedConversations ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select expected conversations</option>
                      <option value="1-100">1 - 100 conversations/month</option>
                      <option value="100-1000">100 - 1,000 conversations/month</option>
                      <option value="1000-10000">1,000 - 10,000 conversations/month</option>
                      <option value="10000+">10,000+ conversations/month</option>
                    </select>
                    {errors.expectedConversations && (
                      <p className="text-red-500 text-sm mt-1">{getErrorMessage('expectedConversations')}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-cyan-700 hover:to-blue-700 focus:ring-4 focus:ring-cyan-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        {t('waitlist.form.joiningWaitlist')}
                      </>
                    ) : (
                      <>
                        {t('waitlist.form.joinWaitlist')}
                        <FaArrowRight className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-sm text-gray-500 mt-4 text-center">
                  {t('waitlist.form.noSpam')}
                </p>
          </div>
        </div>

        {/* Beta access section */}
          <BetaAccess />
      </div>
      
      {/* Success Modal */}
      <SuccessModal 
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        type="waitlist"
      />
    </section>
  );
}

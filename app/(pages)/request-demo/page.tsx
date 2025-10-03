"use client";
import { useState } from "react";
import { FaCalendarAlt, FaClock, FaUsers, FaVideo, FaCheckCircle, FaArrowRight, FaExclamationTriangle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { z } from "zod";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SuccessModal from "@/components/SuccessModal";
import NoCreditCardBadge from "@/components/NoCreditCardBadge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const DemoRequestFormSchema = z.object({
  email: z.string().email('invalid_email'),
  name: z.string().min(2, 'name_too_short'),
  company: z.string().min(2, 'company_too_short'),
  businessType: z.string().optional(),
  expectedConversations: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional()
});

type DemoRequestForm = z.infer<typeof DemoRequestFormSchema>;

export default function RequestDemoPage() {
  const { t } = useTranslation('landing');
  const { t: tErrors } = useTranslation('errors');
  const { registerElement, getAnimationClasses } = useScrollAnimation();
  
  const [formData, setFormData] = useState<DemoRequestForm>({
    email: "",
    name: "",
    company: "",
    businessType: "",
    expectedConversations: "",
    preferredTime: "",
    message: ""
  });
  const [errors, setErrors] = useState<Partial<DemoRequestForm>>({});
  const [serverError, setServerError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validateForm = (): boolean => {
    try {
      DemoRequestFormSchema.parse(formData);
      setErrors({});
      setServerError("");
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<DemoRequestForm> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof DemoRequestForm] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name as keyof DemoRequestForm]) {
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
      const response = await fetch('/api/request-demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        let errorCode = null;
        
        if (result.error && typeof result.error === 'string') {
          errorCode = result.error;
        } else if (result.message && typeof result.message === 'string' && result.message.startsWith('error.')) {
          errorCode = result.message;
        } else if (result.errors && Array.isArray(result.errors)) {
          errorCode = 'error.validation_failed';
        }
        
        if (errorCode === 'error.email_already_exists') {
          setServerError('email_already_exists');
        } else if (errorCode === 'error.internal_server_error') {
          setServerError('internal_server_error');
        } else if (errorCode === 'error.validation_failed') {
          setServerError('validation_failed');
        } else {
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
        company: "",
        businessType: "",
        expectedConversations: "",
        preferredTime: "",
        message: ""
      });
      setErrors({});
      setServerError("");

    } catch (error) {
      console.error('Demo request submission error:', error);
      setIsSubmitting(false);
      setServerError('network_error');
    }
  };

  const getErrorMessage = (field: keyof DemoRequestForm): string => {
    if (errors[field]) {
      return tErrors(`demo.errors.${errors[field]}`);
    }
    return "";
  };

  const getServerErrorMessage = (): string => {
    if (serverError) {
      return tErrors(`demo.errors.${serverError}`);
    }
    return "";
  };
  
  const benefits = [
    {
      icon: FaVideo,
      title: t('demo.benefits.liveDemo.title', 'Live Platform Demo'),
      description: t('demo.benefits.liveDemo.description', 'See EcomCopilot in action with your specific use case')
    },
    {
      icon: FaUsers,
      title: t('demo.benefits.expertConsultation.title', 'Expert Consultation'),
      description: t('demo.benefits.expertConsultation.description', 'Get personalized recommendations from our team')
    },
    {
      icon: FaCalendarAlt,
      title: t('demo.benefits.flexibleScheduling.title', 'Flexible Scheduling'),
      description: t('demo.benefits.flexibleScheduling.description', 'Choose a time that works best for your schedule')
    },
    {
      icon: FaClock,
      title: t('demo.benefits.quickSetup.title', 'Quick Setup'),
      description: t('demo.benefits.quickSetup.description', 'Get your AI copilot running in just 15 minutes')
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header variant="light" />
      <main className="flex-1">
        <section className="w-full py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-50">
          <div className="max-w-7xl mx-auto px-4">
            {/* Header */}
            <div className={getAnimationClasses('demo-header', 'text-center mb-16')} {...registerElement('demo-header')}>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
                <FaVideo className="w-4 h-4 mr-2" />
                {t('demo.header.badge', 'Request Demo')}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {t('demo.header.title', 'See EcomCopilot in Action')}
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                {t('demo.header.description', 'Schedule a personalized demo to see how our AI copilot can transform your customer service. Get expert insights and see the platform tailored to your business needs.')}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Benefits */}
              <div className={getAnimationClasses('demo-benefits', 'space-y-8', { delay: 200 })} {...registerElement('demo-benefits')}>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  {t('demo.benefits.title', 'What You\'ll Get')}
                </h2>
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <benefit.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <div className="flex items-center mb-3">
                    <FaCheckCircle className="w-5 h-5 text-blue-600 mr-2" />
                    <h3 className="text-lg font-semibold text-blue-900">
                      {t('demo.benefits.noCommitment.title', 'No Commitment Required')}
                    </h3>
                  </div>
                  <p className="text-blue-800">
                    {t('demo.benefits.noCommitment.description', 'This is a free consultation to help you understand how EcomCopilot can benefit your business. No sales pressure, just valuable insights.')}
                  </p>
                </div>
              </div>

              {/* Right Column - Form */}
              <div className={getAnimationClasses('demo-form', 'bg-white rounded-2xl shadow-xl p-8 border border-gray-100', { delay: 400 })} {...registerElement('demo-form')}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {t('demo.form.title', 'Schedule Your Demo')}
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
                      {t('demo.form.fullName', 'Full Name')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder={t('demo.form.fullNamePlaceholder', 'Enter your full name')}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{getErrorMessage('name')}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('demo.form.emailAddress', 'Email Address')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder={t('demo.form.emailPlaceholder', 'Enter your email address')}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{getErrorMessage('email')}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('demo.form.companyName', 'Company Name')} *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.company ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder={t('demo.form.companyPlaceholder', 'Enter your company name')}
                    />
                    {errors.company && (
                      <p className="text-red-500 text-sm mt-1">{getErrorMessage('company')}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="businessType" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('demo.form.businessType', 'Business Type')}
                    </label>
                    <select
                      id="businessType"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.businessType ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">{t('demo.form.selectBusinessType', 'Select your business type')}</option>
                      <option value="ecommerce">{t('demo.form.businessTypes.ecommerce', 'E-commerce Store')}</option>
                      <option value="saas">{t('demo.form.businessTypes.saas', 'SaaS Company')}</option>
                      <option value="agency">{t('demo.form.businessTypes.agency', 'Digital Agency')}</option>
                      <option value="consulting">{t('demo.form.businessTypes.consulting', 'Consulting')}</option>
                      <option value="retail">{t('demo.form.businessTypes.retail', 'Retail Store')}</option>
                      <option value="other">{t('demo.form.businessTypes.other', 'Other')}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="expectedConversations" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('demo.form.expectedConversations', 'Expected Monthly Conversations')}
                    </label>
                    <select
                      id="expectedConversations"
                      name="expectedConversations"
                      value={formData.expectedConversations}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.expectedConversations ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">{t('demo.form.selectExpectedConversations', 'Select expected conversations')}</option>
                      <option value="1-100">{t('demo.form.conversationRanges.1-100', '1 - 100 conversations/month')}</option>
                      <option value="100-1000">{t('demo.form.conversationRanges.100-1000', '100 - 1,000 conversations/month')}</option>
                      <option value="1000-10000">{t('demo.form.conversationRanges.1000-10000', '1,000 - 10,000 conversations/month')}</option>
                      <option value="10000+">{t('demo.form.conversationRanges.10000+', '10,000+ conversations/month')}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('demo.form.preferredTime', 'Preferred Demo Time')}
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.preferredTime ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">{t('demo.form.selectPreferredTime', 'Select preferred time')}</option>
                      <option value="morning">{t('demo.form.timeSlots.morning', 'Morning (9 AM - 12 PM)')}</option>
                      <option value="afternoon">{t('demo.form.timeSlots.afternoon', 'Afternoon (12 PM - 5 PM)')}</option>
                      <option value="evening">{t('demo.form.timeSlots.evening', 'Evening (5 PM - 8 PM)')}</option>
                      <option value="flexible">{t('demo.form.timeSlots.flexible', 'Flexible - I\'ll work with your schedule')}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('demo.form.additionalInfo', 'Additional Information')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                        errors.message ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder={t('demo.form.additionalInfoPlaceholder', 'Tell us about your specific needs or questions...')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-cyan-700 focus:ring-4 focus:ring-blue-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        {t('demo.form.submitting', 'Submitting Request...')}
                      </>
                    ) : (
                      <>
                        {t('demo.form.submitButton', 'Request Demo')}
                        <FaArrowRight className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-sm text-gray-500 mt-4 text-center">
                  {t('demo.form.footer', 'We\'ll get back to you within 24 hours to schedule your personalized demo.')}
                </p>
                
                {/* No Credit Card Badge */}
                <div className="flex justify-center mt-4">
                  <NoCreditCardBadge variant="compact" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      
      {/* Success Modal */}
      <SuccessModal 
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        type="demo"
      />
    </div>
  );
}

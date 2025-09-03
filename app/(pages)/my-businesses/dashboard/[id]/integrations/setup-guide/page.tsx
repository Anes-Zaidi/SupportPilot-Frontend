"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { FaFacebook, FaInstagram, FaWhatsapp, FaArrowLeft, FaCheck, FaExternalLinkAlt } from "react-icons/fa";
import { BusinessLayout, Card } from "@/components/business";

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  steps: string[];
  tips?: string[];
}

export default function SetupGuidePage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStepCompletion = (stepId: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepId) 
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    );
  };

  const setupSteps: Step[] = [
    {
      id: 1,
      title: t("facebookPageConnection"),
      description: t("facebookPageConnectionDesc"),
      icon: <FaFacebook className="w-8 h-8" />,
      color: "#1877F3",
      steps: [
        "Go to the Integrations page in your dashboard",
        "Click 'Connect' on the Facebook integration card",
        "Log in to your Facebook account when prompted",
        "Grant permissions for EcomCopilot to access your pages",
        "Select which Facebook pages you want to connect",
        "Confirm the connection and wait for verification"
      ],
      tips: [
        "Make sure you're an admin of the Facebook page you want to connect",
        "Your page should have Messenger enabled for customer interactions",
        "You can connect multiple pages to one business account"
      ]
    },
    {
      id: 2,
      title: t("instagramDirectMessages"),
      description: t("instagramDirectMessagesDesc"),
      icon: <FaInstagram className="w-8 h-8" />,
      color: "#E1306C",
      steps: [
        "Ensure your Instagram account is connected to your Facebook page",
        "Go to the Integrations page and click 'Connect' on Instagram",
        "Authorize EcomCopilot to access your Instagram account",
        "Enable Instagram Direct messaging permissions",
        "Configure auto-reply settings for your business",
        "Test the connection by sending a test message"
      ],
      tips: [
        "Your Instagram account must be a Business or Creator account",
        "Instagram Direct integration requires a connected Facebook page",
        "Response times are typically under 1 minute for automated replies"
      ]
    },
    {
      id: 3,
      title: t("whatsappBusinessAPI"),
      description: t("whatsappBusinessAPIDesc"),
      icon: <FaWhatsapp className="w-8 h-8" />,
      color: "#25D366",
      steps: [
        "Set up a WhatsApp Business account if you don't have one",
        "Navigate to the Integrations page and select WhatsApp",
        "Verify your business phone number",
        "Configure your WhatsApp Business profile with business information",
        "Set up automated greeting and away messages",
        "Test the integration with a sample conversation"
      ],
      tips: [
        "WhatsApp Business API requires phone number verification",
        "You can only use one phone number per WhatsApp Business account",
        "Consider setting up business hours for automated responses"
      ]
    }
  ];

  return (
    <BusinessLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FaArrowLeft className="w-4 h-4 mr-2" />
            {t("backToIntegrations")}
          </button>
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t("setupGuideTitle")}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t("setupGuideDescription")}
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">{t("setupProgress")}</h2>
          <div className="flex items-center space-x-4">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(completedSteps.length / setupSteps.length) * 100}%` }}
              />
            </div>
            <span className="text-sm font-medium text-gray-700">
              {completedSteps.length} of {setupSteps.length} {t("completed")}
            </span>
          </div>
        </Card>

        {/* Setup Steps */}
        <div className="space-y-8">
          {setupSteps.map((step, index) => (
            <Card key={step.id} className="p-6">
              <div className="flex items-start space-x-4">
                {/* Step Icon */}
                <div 
                  className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${step.color}15`, color: step.color }}
                >
                  {step.icon}
                </div>

                <div className="flex-1">
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {t("step")} {step.id}: {step.title}
                      </h3>
                      <p className="text-gray-600">
                        {step.description}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleStepCompletion(step.id)}
                      className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        completedSteps.includes(step.id)
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {completedSteps.includes(step.id) && <FaCheck className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Step Instructions */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">{t("instructions")}</h4>
                      <ol className="space-y-2">
                        {step.steps.map((instruction, idx) => (
                          <li key={idx} className="flex items-start space-x-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-gray-100 text-gray-600 text-sm rounded-full flex items-center justify-center font-medium">
                              {idx + 1}
                            </span>
                            <span className="text-gray-700">{instruction}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Tips Section */}
                    {step.tips && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h4 className="font-medium text-yellow-800 mb-2">{t("proTips")}</h4>
                        <ul className="space-y-1">
                          {step.tips.map((tip, idx) => (
                            <li key={idx} className="text-yellow-700 text-sm">
                              • {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Resources */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">{t("additionalResources")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">{t("documentation")}</h3>
              <div className="space-y-2">
                <a 
                  href="#" 
                  className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
                >
                  <FaExternalLinkAlt className="w-3 h-3 mr-2" />
                  {t("facebookMessengerAPIGuide")}
                </a>
                <a 
                  href="#" 
                  className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
                >
                  <FaExternalLinkAlt className="w-3 h-3 mr-2" />
                  {t("instagramBusinessAccountSetup")}
                </a>
                <a 
                  href="#" 
                  className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
                >
                  <FaExternalLinkAlt className="w-3 h-3 mr-2" />
                  {t("whatsappBusinessAPIDocumentation")}
                </a>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">{t("support")}</h3>
              <div className="space-y-2">
                <a 
                  href="#" 
                  className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
                >
                  <FaExternalLinkAlt className="w-3 h-3 mr-2" />
                  {t("contactSupportTeam")}
                </a>
                <a 
                  href="#" 
                  className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
                >
                  <FaExternalLinkAlt className="w-3 h-3 mr-2" />
                  {t("videoTutorials")}
                </a>
                <a 
                  href="#" 
                  className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
                >
                  <FaExternalLinkAlt className="w-3 h-3 mr-2" />
                  {t("communityForum")}
                </a>
              </div>
            </div>
          </div>
        </Card>

        {/* Next Steps */}
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            {t("readyToGetStarted")}
          </h2>
          <p className="text-gray-700 mb-4">
            {t("readyToGetStartedDesc")}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => router.push('../integrations')}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t("goToIntegrations")}
            </button>
            <button
              onClick={() => router.push('../agent-config')}
              className="inline-flex items-center px-4 py-2 bg-white text-blue-600 text-sm font-medium rounded-lg border border-blue-300 hover:bg-blue-50 transition-colors"
            >
              {t("configureAIAgent")}
            </button>
          </div>
        </Card>
      </div>
    </BusinessLayout>
  );
}

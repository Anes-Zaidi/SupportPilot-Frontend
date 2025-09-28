"use client";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useFadeInAnimation } from "@/hooks/useFadeInAnimation";
import { config } from "@/app/core/config";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function FAQ() {
  const { t } = useTranslation("landing");
  const { getAnimationClasses, registerElement } = useScrollAnimation();
  const { getStaggeredClasses } = useFadeInAnimation({ delay: 200, staggerDelay: 150 });
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  // Get FAQ data from translations
  const faqItems: FAQItem[] = [
    {
      id: "what-is-ecomcopilot",
      question: t("faq.items.whatIsEcomCopilot.question"),
      answer: t("faq.items.whatIsEcomCopilot.answer")
    },
    {
      id: "how-does-it-work",
      question: t("faq.items.howDoesItWork.question"),
      answer: t("faq.items.howDoesItWork.answer")
    },
    {
      id: "pricing",
      question: t("faq.items.pricing.question"),
      answer: t("faq.items.pricing.answer")
    },
    {
      id: "integration",
      question: t("faq.items.integration.question"),
      answer: t("faq.items.integration.answer")
    },
    {
      id: "data-security",
      question: t("faq.items.dataSecurity.question"),
      answer: t("faq.items.dataSecurity.answer")
    },
    {
      id: "customization",
      question: t("faq.items.customization.question"),
      answer: t("faq.items.customization.answer")
    },
    {
      id: "support",
      question: t("faq.items.support.question"),
      answer: t("faq.items.support.answer")
    },
    {
      id: "trial",
      question: t("faq.items.trial.question"),
      answer: t("faq.items.trial.answer")
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className={getAnimationClasses('faq-header', 'inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-700 mb-4')} {...registerElement('faq-header')}>
            {t("faq.badge")}
          </div>
          <h2 className={getAnimationClasses('faq-title', 'text-4xl font-bold text-gray-900 mb-4')} {...registerElement('faq-title')}>
            {t("faq.title")}
          </h2>
          <p className={getAnimationClasses('faq-subtitle', 'text-xl text-gray-600 max-w-2xl mx-auto')} {...registerElement('faq-subtitle')}>
            {t("faq.subtitle")}
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={item.id}
              className={getStaggeredClasses(index, 'bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-blue-300 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10')}
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-blue-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {item.question}
                </h3>
                <div className="flex-shrink-0">
                  {openItems.has(item.id) ? (
                    <FaChevronUp className="w-5 h-5 text-blue-600" />
                  ) : (
                    <FaChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </div>
              </button>
              
              {openItems.has(item.id) && (
                <div className="px-6 pb-5">
                  <div className="pt-2 border-t border-gray-200">
                    <p className="text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={getAnimationClasses('faq-cta', 'text-center mt-12')} {...registerElement('faq-cta')}>
          <p className="text-lg text-gray-600 mb-6">
            {t("faq.cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/signup" target="_blank"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-blue-500/25"
            >
              {t("faq.cta.signup")}
            </a>
            <a
              href={config.DISCORD_COMMUNITY_URL} target="_blank"
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-xl text-gray-900 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              {t("faq.cta.joinDiscord")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
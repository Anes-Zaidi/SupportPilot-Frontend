"use client";
import React, { useState } from 'react';
import { FaChevronDown, FaShopify, FaShieldAlt, FaBolt, FaHeadset, FaCog, FaRocket } from 'react-icons/fa';

const faqs = [
  {
    icon: FaShopify,
    question: "Can it connect with Shopify / WooCommerce / Odoo?",
    answer: "Yes! AceKya AI integrates seamlessly with all major ecommerce platforms including Shopify, WooCommerce, Odoo, BigCommerce, and more. Setup takes just 5 minutes with our one-click integrations.",
    color: "text-green-500"
  },
  {
    icon: FaBolt,
    question: "What if AI makes mistakes?",
    answer: "Our AI is trained on millions of ecommerce conversations and has 95% accuracy. For complex issues, it seamlessly hands off to human agents. Plus, you can review and customize all AI responses to match your brand voice.",
    color: "text-blue-500"
  },
  {
    icon: FaShieldAlt,
    question: "Is my data safe and secure?",
    answer: "Absolutely. We use bank-level encryption, SOC 2 compliance, and GDPR-compliant data handling. Your customer data never leaves our secure servers, and we never share or sell your information.",
    color: "text-purple-500"
  },
  {
    icon: FaHeadset,
    question: "Do I still need human customer service?",
    answer: "AceKya AI handles 80% of common inquiries automatically. For complex issues, VIP customers, or escalations, it seamlessly transfers to your human team with full context. Best of both worlds!",
    color: "text-orange-500"
  },
  {
    icon: FaCog,
    question: "How long does setup take?",
    answer: "Most businesses are up and running in under 15 minutes. Connect your platforms, customize your AI's personality, and you're ready to go. Our team provides free setup assistance if needed.",
    color: "text-cyan-500"
  },
  {
    icon: FaRocket,
    question: "What if my business grows quickly?",
    answer: "AceKya AI scales automatically with your business. Whether you get 10 or 10,000 messages per day, our AI handles them all instantly. No need to hire more staff or upgrade plans.",
    color: "text-red-500"
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-6">
            ❓ FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Got Questions? We've Got Answers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about AceKya AI. Can't find what you're looking for? 
            <span className="text-blue-600 font-semibold"> Chat with us instantly!</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center`}>
                    <faq.icon className={`w-5 h-5 ${faq.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                </div>
                <FaChevronDown 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="pl-14">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help you get started with AceKya AI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200">
                💬 Chat with Us Now
              </button>
              <button className="px-8 py-3 bg-white border-2 border-gray-200 text-gray-900 rounded-xl font-semibold hover:border-blue-300 transition-all duration-200">
                📧 Send Email
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

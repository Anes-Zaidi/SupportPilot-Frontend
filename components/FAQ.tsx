"use client";

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle, ArrowRight, HelpCircle, FileText } from "lucide-react";
import { config } from "@/app/core/config";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function FAQ() {
  const { t } = useTranslation("landing");
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };


  const faqItems: FAQItem[] = [
    {
      id: "what-is-supportpilot",
      question: t("faq.items.whatIsSupportPilot.question", "What is SupportPilot?"),
      answer: t("faq.items.whatIsSupportPilot.answer", "SupportPilot is an AI-powered platform that enables businesses to create and launch their own intelligent workforce.")
    },
    {
      id: "copilot-actions",
      question: t("faq.items.copilotActions.question", "What makes 'Copilot Actions' unique?"),
      answer: t("faq.items.copilotActions.answer", "Unlike standard chatbots that only chat, SupportPilot can actually do work via secure backend integrations.")
    },
    {
      id: "how-does-it-work",
      question: t("faq.items.howDoesItWork.question", "How does SupportPilot work?"),
      answer: t("faq.items.howDoesItWork.answer", "SupportPilot uses advanced AI to understand intent rather than just keywords, handling inquiries immediately.")
    },
    {
      id: "pricing",
      question: t("faq.items.pricing.question", "What are the pricing options?"),
      answer: t("faq.items.pricing.answer", "We offer flexible plans for every stage of growth, starting with a Free Plan.")
    },
    {
      id: "integration",
      question: t("faq.items.integration.question", "How easy is it to integrate?"),
      answer: t("faq.items.integration.answer", "Seamless integration is at our core. Connect to website, social platforms, and CRM in minutes.")
    },
    {
      id: "data-security",
      question: t("faq.items.dataSecurity.question", "Is my data secure?"),
      answer: t("faq.items.dataSecurity.answer", "Absolutely. We use bank-level encryption and are GDPR compliant.")
    },
    {
      id: "customization",
      question: t("faq.items.customization.question", "Can I customize the AI?"),
      answer: t("faq.items.customization.answer", "Yes! You have granular control over personality, tone, and knowledge base.")
    },
    {
      id: "support",
      question: t("faq.items.support.question", "What kind of support do you provide?"),
      answer: t("faq.items.support.answer", "We provide comprehensive documentation, video tutorials, and dedicated support.")
    },
    {
      id: "trial",
      question: t("faq.items.trial.question", "Can I try SupportPilot for free?"),
      answer: t("faq.items.trial.answer", "Yes! Our Free Plan is free forever and includes generous limits.")
    }
  ];

  return (
    <section className="relative w-full py-24 bg-slate-950 overflow-hidden font-sans selection:bg-indigo-500/30" id="faq">
      
      {/* 1. BACKGROUND GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* 2. AMBIENT GLOWS */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
             </span>
             <span>{t("faq.badge", "KNOWLEDGE BASE")}</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            {t("faq.title", "Frequently Asked")}
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t("faq.subtitle", "Technical details on billing, security architecture, and system implementation.")}
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openItem === item.id;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`
                  group rounded-2xl border transition-all duration-300 overflow-hidden
                  ${isOpen 
                    ? 'bg-slate-900/80 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.15)]' 
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                  }
                `}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-mono transition-colors ${isOpen ? 'text-indigo-400' : 'text-slate-600'}`}>
                      0{index + 1}
                    </span>
                    <h3 className={`text-lg font-semibold transition-colors ${isOpen ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>
                      {item.question}
                    </h3>
                  </div>
                  
                  <div className={`p-1.5 rounded-full transition-all duration-300 ${isOpen ? 'bg-indigo-500/20 text-indigo-400 rotate-180' : 'text-slate-500 group-hover:text-slate-300 group-hover:bg-slate-800'}`}>
                     <ChevronDown size={20} />
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pl-14">
                        <div className="text-slate-400 leading-relaxed border-l-2 border-indigo-500/30 pl-4 prose prose-invert max-w-none prose-p:text-slate-400 prose-a:text-indigo-400">
                          {/* We render the answer, allowing the [Image] tags to remain for potential parsing or context */}
                          {item.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="text-center mt-20">
          <p className="text-slate-400 mb-8">
            {t("faq.cta.subtitle", "Need deeper technical assistance?")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/signup" target="_blank"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-500 transition-all duration-200 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-indigo-500/50"
            >
              {t("faq.cta.signup", "Initialize Project")}
              <ArrowRight size={18} />
            </a>
            <a
              href={config.DISCORD_COMMUNITY_URL} target="_blank"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-slate-300 border border-slate-700 rounded-lg font-semibold hover:text-white hover:border-slate-500 hover:bg-slate-800/50 transition-all duration-200"
            >
              <MessageCircle size={18} />
              {t("faq.cta.joinDiscord", "Join Dev Community")}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
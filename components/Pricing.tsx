"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Rocket, Sparkles, CreditCard, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started with AI automation.",
    monthlyInteractions: "1,000",
    features: [
      "1,000 customer interactions/month",
      "1 business profile",
      "2 communication channels",
      "Basic AI personality customization",
      "FAQ management",
      "Email support",
      "Basic analytics dashboard"
    ],
    cta: "Get Started Free",
    highlight: true,
    icon: Rocket,
    badge: "Free Forever",
    savings: "Launch Offer"
  }
];

export default function Pricing() {
  const { t } = useTranslation('landing');

  return (
    <section className="relative w-full py-24 bg-slate-950 overflow-hidden" id="pricing">
      
      {/* 1. BACKGROUND GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 2. AMBIENT GLOWS */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
             </span>
             <span>{t('pricing.badge', 'SIMPLE PRICING')}</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Start for free, <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              scale as you grow
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t('pricing.subtitle', 'No credit card required. Launch your first AI agent today with our generous free tier.')}
          </p>
        </div>

        {/* PRICING CARD WRAPPER */}
        <div className="flex justify-center">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative w-full max-w-lg"
              >
                {/* Glow Effect behind card */}
                <div className="absolute -inset-[1px] bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl opacity-30 blur-sm group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />

                <div className="relative h-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl overflow-hidden backdrop-blur-sm hover:border-indigo-500/50 transition-all duration-300">
                  
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-gradient-to-bl from-indigo-600 to-cyan-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl rounded-tr-lg shadow-lg">
                        {plan.badge}
                      </div>
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-indigo-400 shadow-inner">
                       <IconComponent size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                      {plan.savings && (
                        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 w-fit mt-1">
                          <Sparkles size={10} /> {plan.savings}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-400 mb-8 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-8 p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">Free</span>
                      <span className="text-slate-500 font-medium">/ forever</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-2 flex items-center gap-2">
                       <CreditCard size={14} /> No credit card required
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    <div className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                      What's Included
                    </div>
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                          <div className="mt-0.5 w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Link href="/signup" className="block">
                    <button className="w-full py-4 px-6 rounded-xl font-bold text-center transition-all duration-200 bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-indigo-500/50">
                      {plan.cta}
                    </button>
                  </Link>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM CTA / TRUST INDICATORS */}
        <div className="mt-16 border-t border-slate-800/50 pt-10">
           <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-slate-500">
             <div className="flex items-center gap-2">
               <ShieldCheck size={16} className="text-emerald-500" />
               <span>{t('pricing.bottomCta.noSetupFees', 'No Setup Fees')}</span>
             </div>
             <div className="w-1 h-1 rounded-full bg-slate-800 hidden sm:block" />
             <div className="flex items-center gap-2">
               <ShieldCheck size={16} className="text-emerald-500" />
               <span>{t('pricing.bottomCta.cancelAnytime', 'Cancel Anytime')}</span>
             </div>
             <div className="w-1 h-1 rounded-full bg-slate-800 hidden sm:block" />
             <div className="flex items-center gap-2">
               <ShieldCheck size={16} className="text-emerald-500" />
               <span>{t('pricing.bottomCta.support', '24/7 Community Support')}</span>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
}
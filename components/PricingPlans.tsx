"use client";

import { Check, Rocket, CreditCard, HelpCircle, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import routes from "@/app/lib/routes";
import { useUserStore } from "@/app/lib/states/UserState";
import { useTranslation } from 'react-i18next';

export function PricingPlans() {
  const router = useRouter();
  const initializeAuth = useUserStore((state) => state.initializeAuth);
  const { t } = useTranslation('landing'); 

  const launchFeaturesRaw = t('pricingPlans.launchSpecial.features', { returnObjects: true });
  const launchFeatures = Array.isArray(launchFeaturesRaw) ? launchFeaturesRaw : [];

  const enterpriseFeaturesRaw = t('pricingPlans.enterprise.features', { returnObjects: true });
  const enterpriseFeatures = Array.isArray(enterpriseFeaturesRaw) ? enterpriseFeaturesRaw : [];

  const plans = [
    {
      id: "launch",
      name: t('pricingPlans.launchSpecial.name'),
      price: t('pricingPlans.launchSpecial.price'),
      period: t('pricingPlans.launchSpecial.period'),
      description: t('pricingPlans.launchSpecial.description'),
      features: launchFeatures, 
      buttonText: t('pricingPlans.launchSpecial.button'),
      highlighted: true,
      icon: Rocket,
      isContact: false 
    },
    {
      id: "enterprise",
      name: t('pricingPlans.enterprise.name'),
      price: t('pricingPlans.enterprise.price'),
      period: t('pricingPlans.enterprise.period'),
      description: t('pricingPlans.enterprise.description'),
      features: enterpriseFeatures,
      buttonText: t('pricingPlans.enterprise.button'),
      highlighted: false,
      icon: Building2,
      isContact: true 
    }
  ];

  async function handlePlanClick(isContact: boolean) {
    if (isContact) {
      window.location.href = "mailto:support@supportpilot.cc?subject=Enterprise%20Plan%20Inquiry";
      return;
    }

    await initializeAuth();
    const currentState = useUserStore.getState();
    
    if (!currentState.isAuthenticated) {
      router.push(routes.signup);
      return;
    }

    if (currentState.businessId) {
      router.push(routes.DashboardId(currentState.businessId));
    } else {
      router.push(routes.home);
    }
  }
  
  return (
    <section className="relative min-h-screen py-24 bg-slate-950 overflow-hidden px-4 sm:px-6 lg:px-8">
      
      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* AMBIENT GLOWS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
             </span>
             <span>{t('pricingPlans.badge')}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 text-balance tracking-tight">
            {t('pricingPlans.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">{t('pricingPlans.titleHighlight')}</span> {t('pricingPlans.titleSuffix')}
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto text-balance leading-relaxed">
            {t('pricingPlans.subtitle')}
          </p>
        </div>

        {/* Pricing Cards Grid  */}
        <div className="flex justify-center mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl w-full">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            
            return (
              <div
                key={index}
                className={`relative rounded-3xl border transition-all duration-300 hover:shadow-2xl overflow-hidden flex flex-col
                  ${plan.highlighted 
                    ? "bg-slate-900/80 border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.15)] z-10 scale-100 lg:scale-105" 
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-600 hover:bg-slate-900/60"
                  }
                `}
              >
                {/* Recommended Badge */}
                {plan.highlighted && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white py-1.5 text-center font-bold text-xs uppercase tracking-widest z-20">
                    {t('pricingPlans.launchSpecial.badge')}
                  </div>
                )}

                {/* Content */}
                <div className={`relative p-8 md:p-10 flex-1 flex flex-col ${plan.highlighted ? "pt-12" : ""}`}>
                  
                  {/* Plan Name and Price */}
                  <div className="mb-8 border-b border-slate-800 pb-8">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border mb-4 shadow-inner
                      ${plan.highlighted 
                        ? "bg-slate-800 border-slate-700 text-indigo-400" 
                        : "bg-slate-800/50 border-slate-700/50 text-slate-300"
                      }
                    `}>
                      <Icon size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                        {plan.price}
                      </span>
                      {plan.period && (
                         <span className="text-slate-500 font-medium ml-2">{plan.period}</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-4 mb-8 flex-1">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                      {plan.highlighted ? t('pricingPlans.everythingIncluded') : t('pricingPlans.everythingIncluded')}
                    </div>
                    {Array.isArray(plan.features) && plan.features.map((feature: any, featureIndex: number) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0
                          ${plan.highlighted ? "bg-indigo-500/20 text-indigo-400" : "bg-slate-700/30 text-slate-300"}
                        `}>
                          <Check size={12} strokeWidth={3} />
                        </div>
                        <span className="text-sm text-slate-300 font-medium opacity-90">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <Button
                    className={`w-full py-6 font-bold text-lg rounded-xl shadow-lg transition-all duration-200 border
                      ${plan.highlighted 
                        ? "bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white hover:shadow-indigo-500/25 border-white/10"
                        : "bg-slate-800 hover:bg-slate-700 text-white border-slate-700"
                      }
                    `}
                    onClick={() => handlePlanClick(plan.isContact)}
                  >
                    {plan.buttonText}
                    {plan.isContact && <ArrowRight className="ml-2 w-4 h-4" />}
                  </Button>
                  
                  {!plan.isContact && (
                    <p className="text-center text-xs text-slate-500 mt-4 flex items-center justify-center gap-2">
                      <CreditCard size={12} /> {t('pricingPlans.noCreditCard')}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
          </div>
        </div>

        {/* Mini FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-slate-500">
              {t('pricingPlans.faq.title')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-left hover:border-indigo-500/30 transition-all duration-300 hover:bg-slate-900/80">
              <div className="flex items-center gap-3 mb-3">
                <HelpCircle className="text-indigo-400" size={20} />
                <h3 className="font-semibold text-white">
                  {t('pricingPlans.faq.plans.question')}
                </h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed pl-8 border-l border-slate-800 ml-2">
                {t('pricingPlans.faq.plans.answer')}
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-left hover:border-indigo-500/30 transition-all duration-300 hover:bg-slate-900/80">
               <div className="flex items-center gap-3 mb-3">
                <CreditCard className="text-cyan-400" size={20} />
                <h3 className="font-semibold text-white">
                  {t('pricingPlans.faq.creditCard.question')}
                </h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed pl-8 border-l border-slate-800 ml-2">
                {t('pricingPlans.faq.creditCard.answer')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
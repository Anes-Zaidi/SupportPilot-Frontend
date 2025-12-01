"use client";
import Link from "next/link";
import { FaCheck, FaRocket, FaBolt } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started",
    monthlyInteractions: "1,000",
    prices: {
      USD: 0,
      EUR: 0,
      DZD: 0
    },
    originalCost: 0,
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
    icon: FaRocket,
    badge: "Free Forever",
    savings: "Launch Offer"
  }
];

export default function Pricing() {
  const { t } = useTranslation('landing');

  return (
    <section className="w-full py-20 bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30" id="pricing">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <FaBolt className="w-4 h-4" />
            {t('pricing.badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 gap-8 max-w-2xl mx-auto">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            
            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-2xl ${
                  plan.highlight
                    ? 'border-blue-500 bg-white shadow-xl z-10'
                    : 'border-gray-200 bg-white shadow-lg hover:border-blue-300'
                }`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold ${
                    plan.highlight 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white' 
                      : 'bg-gray-900 text-white'
                  }`}>
                    {plan.badge}
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
                    plan.highlight 
                      ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-5xl font-bold text-gray-900">
                        Free
                      </span>
                    </div>
                    <div className="text-sm text-gray-500 mt-2">
                      No credit card required
                    </div>
                  </div>

                  {/* Interactions */}
                  <div className="text-sm text-gray-600 mb-6">
                    <strong>{plan.monthlyInteractions}</strong> customer interactions included
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <FaCheck className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href="/signup"
                  className="w-full py-4 px-6 rounded-xl font-semibold text-center transition-all duration-200 block bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 shadow-lg hover:shadow-xl"
                >
                  {plan.cta}
                </Link>

                {/* Launch Offer indicator */}
                {plan.savings && (
                  <div className="text-center mt-4">
                    <span className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1.5 rounded-full">
                      🚀 {plan.savings}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            {t('pricing.bottomCta.description')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <FaCheck className="w-4 h-4 text-green-500" />
              {t('pricing.bottomCta.noSetupFees')}
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="w-4 h-4 text-green-500" />
              {t('pricing.bottomCta.cancelAnytime')}
            </div>
            <div className="flex items-center gap-2">
              <FaCheck className="w-4 h-4 text-green-500" />
              {t('pricing.bottomCta.support')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 
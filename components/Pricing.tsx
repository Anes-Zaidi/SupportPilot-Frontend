"use client";
import Link from "next/link";
import { useState } from "react";
import { FaCheck, FaRocket, FaStar, FaCrown, FaBolt } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started",
    monthlyInteractions: "1,000",
    prices: {
      USD: 19,
      EUR: 17,
      DZD: 2550
    },
    originalCost: 13.70, // Our cost for 1k interactions
    features: [
      "1,000 customer interactions/month",
      "1 business profile",
      "2 communication channels",
      "Basic AI personality customization",
      "FAQ management",
      "Email support",
      "Basic analytics dashboard"
    ],
    cta: "Start Free Trial",
    highlight: false,
    icon: FaRocket,
    badge: "Most Popular",
    savings: "Save 30%"
  },
  {
    name: "Professional", 
    description: "Ideal for growing businesses with higher volume",
    monthlyInteractions: "5,000",
    prices: {
      USD: 79,
      EUR: 69,
      DZD: 10650
    },
    originalCost: 68.50, // Our cost for 5k interactions
    features: [
      "5,000 customer interactions/month",
      "3 business profiles",
      "Unlimited communication channels",
      "Advanced AI personality & workflows",
      "Product catalog integration",
      "Order management automation",
      "Google Sheets sync",
      "Priority support",
      "Advanced analytics & insights",
      "Custom branding"
    ],
    cta: "Upgrade to Pro",
    highlight: true,
    icon: FaStar,
    badge: "Best Value",
    savings: "Save 40%"
  },
  {
    name: "Enterprise",
    description: "For large businesses with custom requirements",
    monthlyInteractions: "25,000+",
    prices: {
      USD: 299,
      EUR: 259,
      DZD: 40350
    },
    originalCost: 342.50, // Our cost for 25k interactions
    features: [
      "25,000+ customer interactions/month",
      "Unlimited business profiles",
      "White-label solution",
      "Custom AI training & fine-tuning",
      "Advanced workflow automation",
      "API access & integrations",
      "Dedicated account manager",
      "24/7 priority support",
      "Custom reporting & analytics",
      "Multi-language support",
      "Advanced security & compliance",
      "Custom deployment options"
    ],
    cta: "Contact Sales",
    highlight: false,
    icon: FaCrown,
    badge: "Enterprise",
    savings: "Custom pricing"
  }
];

type Currency = {
  code: string;
  symbol: string;
  name: string;
}

const currencies : Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'DZD', symbol: 'د.ج', name: 'Algerian Dinar' }
];

export default function Pricing() {
  const { t } = useTranslation('landing');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [isAnnual, setIsAnnual] = useState(false);

  const currentCurrency = currencies.find(c => c.code === selectedCurrency);

  const getPrice = (plan: any) => {
    const basePrice = plan.prices[selectedCurrency];
    return isAnnual ? Math.round(basePrice * 12 * 0.85) : basePrice; // 15% discount for annual
  };

  const formatPrice = (price: number) => {
    if (selectedCurrency === 'DZD') {
      return price.toLocaleString('ar-DZ');
    }
    return price.toLocaleString();
  };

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

          {/* Currency Selector */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-sm font-medium text-gray-700">{t('pricing.currency')}:</span>
            <div className="flex bg-white rounded-lg border border-gray-200 overflow-hidden">
              {currencies.map((currency : Currency) => (
                <button
                  key={currency.code}
                  onClick={() => setSelectedCurrency(currency.code)}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    selectedCurrency === currency.code
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {currency.symbol} {currency.code}
                </button>
              ))}
            </div>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              {t('pricing.monthly')}
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                isAnnual ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${
                isAnnual ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              {t('pricing.yearly')}
            </span>
            {isAnnual && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                {t('pricing.save')}
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            const price = getPrice(plan);
            
            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-2xl ${
                  plan.highlight
                    ? 'border-blue-500 bg-white shadow-xl scale-105 z-10'
                    : 'border-gray-200 bg-white shadow-lg hover:border-blue-300'
                } ${index === 1 ? 'lg:-mt-4' : ''}`}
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
                      <span className="text-4xl font-bold text-gray-900">
                        {currentCurrency?.symbol}{formatPrice(price)}
                      </span>
                      <span className="text-gray-500">
                        /{isAnnual ? 'year' : 'month'}
                      </span>
                    </div>
                    {isAnnual && (
                      <div className="text-sm text-gray-500 mt-1">
                        {currentCurrency?.symbol}{formatPrice(Math.round(plan.prices[selectedCurrency as keyof typeof plan.prices]))} billed monthly
                      </div>
                    )}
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
                  href={plan.name === 'Enterprise' ? '/contact' : '/signup'}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-center transition-all duration-200 block ${
                    plan.highlight
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 shadow-lg hover:shadow-xl'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  {plan.cta}
                </Link>

                {/* Savings indicator */}
                {plan.savings && (
                  <div className="text-center mt-4">
                    <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                      {plan.savings}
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
"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import routes from "@/app/lib/routes";

const plans = [
    {
        name: "Starter",
        price: "$0",
        period: "/month",
        description:
            "Perfect for exploring and learning the basics of our platform.",
        features: [
            "Up to 5 projects",
            "1 GB storage",
            "Community support",
            "Basic analytics",
            "Standard templates",
        ],
        buttonText: "Get Started",
        buttonVariant: "outline" as const,
        highlighted: false,
        bgColor: "bg-slate-900",
        borderColor: "border-slate-700",
        textColor: "text-white",
    },
    {
        name: "Professional",
        price: "$29",
        period: "/month",
        description: "Ideal for growing teams and professional projects.",
        features: [
            "Unlimited projects",
            "100 GB storage",
            "Priority email support",
            "Advanced analytics",
            "Custom templates",
            "Team collaboration",
            "API access",
        ],
        buttonText: "Start Free Trial",
        buttonVariant: "default" as const,
        highlighted: true,
        bgColor: "bg-gradient-to-br from-cyan-500 to-blue-600",
        borderColor: "border-cyan-400",
        textColor: "text-white",
    },
    {
        name: "Enterprise",
        price: "$99",
        period: "/month",
        description:
            "For large organizations requiring advanced features and dedicated support.",
        features: [
            "Everything in Professional",
            "Unlimited storage",
            "24/7 phone support",
            "Custom integrations",
            "White-label options",
            "Dedicated account manager",
            "SLA guarantee",
            "Advanced security",
        ],
        buttonText: "Contact Sales",
        buttonVariant: "secondary" as const,
        highlighted: false,
        bgColor: "bg-slate-800",
        borderColor: "border-slate-600",
        textColor: "text-white",
    },
    {
        name: "Premium",
        price: "$199",
        period: "/month",
        description:
            "Maximum power and flexibility for mission-critical applications.",
        features: [
            "Everything in Enterprise",
            "Custom infrastructure",
            "Real-time collaboration",
            "Advanced AI features",
            "Custom workflows",
            "Priority feature requests",
            "Quarterly business reviews",
            "Custom training",
        ],
        buttonText: "Upgrade Now",
        buttonVariant: "default" as const,
        highlighted: false,
        bgColor: "bg-gradient-to-br from-purple-600 to-pink-600",
        borderColor: "border-purple-400",
        textColor: "text-white",
    },
];

async function handleSubmit() {
    // TODO: send plan info
    const response = await fetch(routes.PaymentAPI, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const body = await response.json();
    if (!body.checkout_url) {
        // TOOD: handle error className
        return;
    }
    window.open(body.checkout_url);
}

export function PricingPlans() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-block mb-4 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
                        <span className="text-cyan-400 text-sm font-medium">
                            New Pricing Model
                        </span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-balance">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto text-balance">
                        Choose the perfect plan for your needs. Scale up or down
                        anytime with no hidden fees.
                    </p>
                </div>

                {/* Pricing Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-2xl border-2 overflow-hidden transition-transform hover:scale-105 ${
                                plan.highlighted ? "lg:scale-105 lg:z-10" : ""
                            } ${plan.borderColor}`}
                        >
                            {/* Background */}
                            <div
                                className={`absolute inset-0 ${plan.bgColor}`}
                            />

                            {/* Recommended Badge */}
                            {plan.highlighted && (
                                <div className="absolute top-0 left-0 right-0 bg-cyan-500 text-slate-900 py-2 text-center font-semibold text-sm">
                                    Recommended
                                </div>
                            )}

                            {/* Content */}
                            <div
                                className={`relative p-8 ${plan.highlighted ? "pt-16" : ""}`}
                            >
                                {/* Plan Name and Price */}
                                <div className="mb-6">
                                    <h3
                                        className={`text-2xl font-bold ${plan.textColor} mb-2`}
                                    >
                                        {plan.name}
                                    </h3>
                                    <div className="flex items-baseline gap-1 mb-3">
                                        <span
                                            className={`text-4xl font-bold ${plan.textColor}`}
                                        >
                                            {plan.price}
                                        </span>
                                        <span
                                            className={`${plan.textColor} opacity-75`}
                                        >
                                            {plan.period}
                                        </span>
                                    </div>
                                    <p
                                        className={`text-sm ${plan.textColor} opacity-80`}
                                    >
                                        {plan.description}
                                    </p>
                                </div>

                                {/* Button */}
                                <Button
                                    className={`w-full mb-8 font-semibold ${
                                        plan.highlighted
                                            ? "bg-white text-slate-900 hover:bg-slate-100"
                                            : plan.buttonVariant === "outline"
                                              ? "border-white text-white hover:bg-white/10"
                                              : "bg-cyan-500 text-white hover:bg-cyan-600"
                                    }`}
                                    variant={plan.buttonVariant}
                                    onClick={handleSubmit}
                                >
                                    {plan.buttonText}
                                </Button>

                                {/* Features List */}
                                <div className="space-y-4">
                                    {plan.features.map(
                                        (feature, featureIndex) => (
                                            <div
                                                key={featureIndex}
                                                className="flex items-start gap-3"
                                            >
                                                <Check
                                                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.textColor}`}
                                                />
                                                <span
                                                    className={`text-sm ${plan.textColor} opacity-90`}
                                                >
                                                    {feature}
                                                </span>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-slate-400 mb-8">
                        All plans include a 14-day free trial. No credit card
                        required. Cancel anytime.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 text-left">
                            <h3 className="font-semibold text-white mb-2">
                                Can I change plans?
                            </h3>
                            <p className="text-slate-400 text-sm">
                                Yes, upgrade or downgrade your plan at any time.
                                Changes take effect immediately.
                            </p>
                        </div>
                        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 text-left">
                            <h3 className="font-semibold text-white mb-2">
                                What about refunds?
                            </h3>
                            <p className="text-slate-400 text-sm">
                                We offer a 30-day money-back guarantee if you're
                                not satisfied.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

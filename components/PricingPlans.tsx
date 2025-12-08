"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import routes from "@/app/lib/routes";
import { useUserStore } from "@/app/lib/states/UserState";

const plans = [
    {
        name: "Free Trial",
        price: "Free",
        period: "",
        description:
            "Perfect for exploring and learning how to build your own AI copilot. Start your free trial today!",
        features: [
            "API & Webwidget integration",
            "Facebook, Instagram & WhatsApp",
            "500 messages/month",
            "1MB Knowledge Base size",
            "1 Copilots",
        ],
        buttonText: "Start Free Trial",
        buttonVariant: "default" as const,
        highlighted: true,
        bgColor: "bg-gradient-to-br from-cyan-500 to-blue-600",
        borderColor: "border-cyan-400",
        textColor: "text-white",
    },
];



export function PricingPlans() {
    const router = useRouter();
    const initializeAuth = useUserStore((state) => state.initializeAuth);

    async function handleSubmit() {
        // Ensure auth state is initialized
        await initializeAuth();
        
        // Get the current state after initialization
        const currentState = useUserStore.getState();
        
        // Check if user is authenticated from store
        if (!currentState.isAuthenticated) {
            // User is not signed in, redirect to signup
            router.push(routes.signup);
            return;
        }

        // User is signed in, redirect to dashboard
        // If businessId exists, go to that business dashboard, otherwise go to home
        if (currentState.businessId) {
            router.push(routes.DashboardId(currentState.businessId));
        } else {
            router.push(routes.home);
        }
    
        // TODO: send plan info
        // const response = await fetch(routes.PaymentAPI, {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json",
        //     },
        // });
        // const body = await response.json();
        // if (!body.checkout_url) {
        //     // TODO: handle error
        //     return;
        // }
        // window.open(body.checkout_url);
    }
    
    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-block mb-4 px-3 py-1 bg-blue-100 border border-blue-200 rounded-full">
                        <span className="text-blue-700 text-sm font-medium">
                            🚀 Just Launched
                        </span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 text-balance">
                        Start Your Free Trial Today
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance">
                        Get started with our free trial. No credit card required.
                        Explore all features and see what we can do for you.
                    </p>
                </div>

                {/* Pricing Cards Grid */}
                <div className="flex justify-center mb-12">
                    <div className="w-full max-w-md">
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
                                    className="w-full mb-8 font-semibold bg-white text-slate-900 hover:bg-slate-100"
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
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto text-center">
                    <p className="text-gray-600 mb-8">
                        Start your free trial today. No credit card required.
                        Cancel anytime.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white border border-gray-200 rounded-lg p-6 text-left hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                            <h3 className="font-semibold text-gray-900 mb-2">
                                How long is the free trial?
                            </h3>
                            <p className="text-gray-600 text-sm">
                                The free trial gives you full access to all features for a month.
                                with the ability to renew it for free!. Start exploring today!
                            </p>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg p-6 text-left hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                            <h3 className="font-semibold text-gray-900 mb-2">
                                Do I need a credit card?
                            </h3>
                            <p className="text-gray-600 text-sm">
                                No credit card required to start your free trial.
                                Sign up and get started immediately.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

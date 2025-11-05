"use client";
import { useEffect, Suspense } from "react";
import { useTranslation } from "react-i18next";

import Head from "next/head";
import Script from "next/script";
import Hero from "@/components/Hero";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import BetaAccess from "@/components/BetaAccess";
import FAQ from "@/components/FAQ";

import { config } from "./core/config";
import { PricingPlans } from "@/components/PricingPlans";

// Extend Window interface
declare global {
    interface Window {
        ecomCopilotConfig: {
            primaryColor: string;
            welcomeText: string;
            suggestedQuestions: string[];
            copilotId: string;
            apiToken: string;
            showPopups: boolean;
            popupMessages: string[];
            popupDelay: number;
            popupInterval: number;
        };
    }
}

function LandingPageContent() {
    const { t } = useTranslation("landing");

    // Set the configuration immediately when component mounts
    useEffect(() => {
        window.ecomCopilotConfig = {
            primaryColor: "#3b82f6",
            welcomeText: "Hello! How can I help you?",
            copilotId: "9",
            suggestedQuestions: [
                "Why is having a copilot important for my business?",
                "What is ecomcopilot?",
            ],
            apiToken: config.COPILOT_ANON_KEY,
            showPopups: true,
            popupMessages: [
                "Hello! How can I help you?",
                "Are you curious to know how ecomcopilot works?",
                "Let's see how you can build your own AI-Copilot - just like me 😎",
            ],
            popupDelay: 40000,
            popupInterval: 45000,
        };
    }, []);

    return (
        <>
            <Head>
                <title>{t("metaTitle", "EcomCopilot")}</title>
                <meta
                    name="description"
                    content={t(
                        "metaDescription",
                        "EcomCopilot is an AI-powered platform that enables businesses to create and launch their own customer service copilot. It can handle customer inquiries around the clock, deliver instant responses, and seamlessly escalate complex issues to human agents—all without requiring any coding or technical skills.",
                    )}
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
            </Head>
            <div className="flex flex-col min-h-screen bg-white">
                <Header variant="light" />
                <main className="flex-1">
                    <Hero />
                    <Features />
                    {/* <PricingPlans /> */}
                    <HowItWorks />
                    <BetaAccess />
                    <FAQ />
                </main>
                <Footer />
            </div>
            {/* EcomCopilot Widget Script */}
            <Script
                src="https://ecom-copilot-chat-web-widget.vercel.app/ecomcopilot/dist/ecomcopilot.min.js"
                strategy="afterInteractive"
                onError={(error) => {
                    console.error("Failed to load EcomCopilot script:", error);
                }}
            />
        </>
    );
}

export default function LandingPage() {
    return (
        <>
            <LandingPageContent />
        </>
    );
}

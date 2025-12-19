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
import ComparisonSection from "@/components/ComparisonSection";
import FAQ from "@/components/FAQ";
import TrustSecurity from "@/components/TrustSecurity";
import { COMPANY_NAME, config } from "./core/config";
import { PricingPlans } from "@/components/PricingPlans";
import { useRouter } from "next/navigation";
import { useUserStore } from "./lib/states/UserState";
import routes from "@/app/lib/routes";
import { getLogger } from "./core";


const logger = getLogger('landing')

// Extend Window interface
declare global {
    interface Window {
        ecomCopilotConfig: {
            primaryColor: string;
            welcomeText: string;
            suggestedQuestions: string[];
            copilotId: string;
            apiToken: string;
            theme: string;
            showPopups: boolean;
            popupMessages: string[];
            popupDelay: number;
            popupInterval: number;
        };
    }
}

function LandingPageContent() {
    const { t } = useTranslation("landing");
    const router = useRouter();
    const { isAuthenticated, businessId, isInitialized, initializeAuth } = useUserStore();

    logger.debug("isAuthenticated", isAuthenticated)
    logger.debug("businessId", businessId)
    logger.debug("isInitialized", isInitialized)

    // handle post-auth redirection
    useEffect(() => {
        const checkAndRedirect = async () => {
            const hash = typeof window !== 'undefined' ? window.location.hash : '';
            logger.debug("Redirect check:", { isAuthenticated, businessId, hasHash: !!hash, isInitialized });

            if (hash && (hash.includes("access_token") || hash.includes("type=signup"))) {
                if (!isInitialized) {
                    logger.debug("Initializing auth for hash...");
                    await initializeAuth();
                    return; 
                }

                if (isAuthenticated && businessId) {
                    const target = routes.DashboardId(businessId);
                    logger.debug("Redirecting to:", target);
                    window.location.href = target;
                } else if (isInitialized && !isAuthenticated) {
                    logger.debug("Auth initialization finished but user is not authenticated.");
                } else if (isInitialized && isAuthenticated && !businessId) {
                    logger.debug("Authenticated but no businessId found yet.");
                }
            }
        };

        checkAndRedirect();
    }, [isAuthenticated, businessId, isInitialized, initializeAuth]);

    // Set the configuration immediately when component mounts
    useEffect(() => {
        window.ecomCopilotConfig = {
            primaryColor: "#3b82f6",
            welcomeText: "Hello! How can I help you?",
            copilotId: "203",
            suggestedQuestions: [
                "Why is having a professional customer support Copilot important for my business?",
                "How does SupportPilot work?",
                "How can I build my own professional customer support Copilot?",
                "What is SupportPilot?",
            ],
            apiToken: config.COPILOT_ANON_KEY,
            theme: "dark",
            showPopups: true,
            popupMessages: [
                "Hello! How can I help you?",
                "Are you curious to know how SupportPilot works?",
                "Do you want to know how you can build your own professional customer support Copilot?",
            ],
            popupDelay: 40000,
            popupInterval: 45000,
        };
    }, []);

    return (
        <>
            <Head>
                <title>{t("metaTitle", "SupportPilot")}</title>
                <meta
                    name="description"
                    content={t(
                        "metaDescription",
                        `Build your profesional customer support copilot with ${COMPANY_NAME}. It can handle customer inquiries around the clock, deliver instant responses, and seamlessly escalate complex issues to human agents—all without requiring any coding or technical skills.`,
                    )}
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
            </Head>
            <div className="flex flex-col min-h-screen bg-white">
                <Header variant="dark" />
                <main className="flex-1">
                    <Hero />
                    <Features />
                    <HowItWorks />
                    <ComparisonSection />
                    <TrustSecurity />
                    <PricingPlans />
                    <FAQ />
                </main>
                <Footer />
            </div>
            {/* EcomCopilot Widget Script */}
            <Script
                src="https://ecomcopilot.net/ecomcopilot/dist/ecomcopilot.min.js"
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

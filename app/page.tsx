"use client";
import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";

import Head from "next/head";
import Script from "next/script";
import Hero from "@/components/Hero";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Waitlist from "@/components/Waitlist";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";

import { CacheAffiliate, StoreAffiliate } from "@/app/actions";
import { getCurrentSupabaseUser } from "./lib/session";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Extend Window interface
declare global {
  interface Window {
    ecomCopilotConfig: {
      primaryColor: string;
      welcomeText: string;
      suggestedQuestions: string[];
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
  const { getAnimationClasses, registerElement } = useScrollAnimation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const affiliateId = searchParams?.get("affiliateId");

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentSupabaseUser();
      if (!user) return;
      await StoreAffiliate();
    };
    fetchUser();
  }, []);

  useEffect(() => {
    (async () => {
      if (!affiliateId) return;
      await CacheAffiliate(affiliateId);
    })();
    router.replace("/");
  }, [affiliateId]);

  // Set the configuration immediately when component mounts
  useEffect(() => {
    window.ecomCopilotConfig = {
      primaryColor: '#3b82f6',
      welcomeText: 'Hello! How can I help you?',
      suggestedQuestions: ['Why is having a copilot important for my business?', 'What is ecomcopilot?'],
      apiToken: "ecom_xOknZftuW1QXnL8Pt10FHwpsA0hOcvPJ1oI06q7nvYyJOOtzE0FvCWn-KpoR6C8U",
      showPopups: true,
      popupMessages: ['Hello! How can I help you?', 'Are you curious to know how ecomcopilot works?', 'Let\'s see how you can build your own AI-Copilot - just like me 😎'],
      popupDelay: 40000,
      popupInterval: 45000,
    };
  }, []);

  return (
    <>
      <Head>
        <title>{t("metaTitle")}</title>
        <meta name="description" content={t("metaDescription")} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        </Head>
      <div className="flex flex-col min-h-screen bg-white">
        <Header />
        <main className="flex-1">
          <Hero />
          <Features />
          <HowItWorks />
          <Waitlist />
          <FAQ />
        </main>
        <Footer />
      </div>

      {/* EcomCopilot Widget Script */}
      <Script
        src="https://ecom-copilot-chat-web-widget.vercel.app/ecomcopilot/dist/ecomcopilot.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log('EcomCopilot script loaded successfully');
          console.log('Config available:', window.ecomCopilotConfig);
        }}
        onError={(error) => {
          console.error('Failed to load EcomCopilot script:', error);
        }}
      />
    </>
  );
}

export default function LandingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <LandingPageContent />
    </Suspense>
  );
}

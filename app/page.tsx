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
import AffiliationLink from "@/components/AffiliationLink";

import { CacheAffiliate, StoreAffiliate } from "@/app/actions";
import { getCurrentSupabaseUser } from "./lib/session";
import Leaderboard from "@/components/Leaderboard";


function LandingPageContent() {
  const { t } = useTranslation("landing");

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
          {/* <Leaderboard /> */}
          {/* <AffiliationLink /> */}
        </main>
        <Footer />
      </div>

      {/* EcomCopilot Widget Configuration */}
      <Script
        id="ecomcopilot-config"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.ecomCopilotConfig = {
              primaryColor: '#3b82f6',
              welcomeText: 'Hello! How can I help you?',
              apiToken: '1234567890',
              suggestedQuestions: ['What are your hours?', 'Do you ship internationally?'],
              showPopups: true,
              popupMessages: ['👋 Need help? We\\'re here to assist you!', '💬 Have a question? Click to chat with us!'],
              popupDelay: 10000,
              popupInterval: 45000
            };
          `,
        }}
      />

      {/* EcomCopilot Widget Script via jsDelivr CDN */}
      <Script
        src="https://cdn.jsdelivr.net/gh/Anes-Zaidi/EcomCopilot-ChatWebWidget@main/ecomcopilot/dist/ecomcopilot.min.js?purge"
        strategy="afterInteractive"
        onLoad={() => {
          console.log('EcomCopilot script loaded successfully from jsDelivr');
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

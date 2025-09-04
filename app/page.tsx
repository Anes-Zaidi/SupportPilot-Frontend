"use client";
import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import PlatformIntegrationAnimation from "../components/PlatformIntegrationAnimation";
import Waitlist from "../components/Waitlist";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";
import AffiliationLink from "@/app/components/AffiliationLink";

export default function LandingPage() {
  const { t } = useTranslation("landing");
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
          <Waitlist />
          <AffiliationLink />
        </main>
        <Footer />
      </div>
    </>
  );
}

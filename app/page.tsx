"use client";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { logger } from "@/app/core";

import Head from "next/head";
import Hero from "@/components/Hero";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Waitlist from "@/components/Waitlist";
import Features from "@/components/Features";
import AffiliationLink from "@/components/AffiliationLink";

import { CacheAffiliate } from "@/app/actions";

export default function LandingPage() {
  const { t } = useTranslation("landing");

  const router = useRouter();
  const searchParams = useSearchParams();
  const affiliateId = searchParams.get("affiliateId");
  useEffect(() => {
    (async () => {
      if (!affiliateId) return;
      const result = await CacheAffiliate(affiliateId);
      logger.info(
        result ? "Affiliate stored successfully" : "Failed to store affiliate",
        affiliateId
      );
    })();
    // router.replace("/");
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
          <Waitlist />
          <AffiliationLink />
        </main>
        <Footer />
      </div>
    </>
  );
}

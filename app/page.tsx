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

import { CacheAffiliate, StoreAffiliate } from "@/app/actions";
import { getCurrentSupabaseUser } from "./lib/session";
import Leaderboard from "@/components/Leaderboard";

export default function LandingPage() {
  const { t } = useTranslation("landing");

  const router = useRouter();
  const searchParams = useSearchParams();
  const affiliateId = searchParams.get("affiliateId");

  useEffect(() => {
    (async () => {
      if (!affiliateId) return;
      await CacheAffiliate(affiliateId);
    })();
    router.replace("/");
  }, [affiliateId]);

  useEffect(() => {
    (async () => {
      const user = await getCurrentSupabaseUser();
      if (!user) return;
      await StoreAffiliate(user.id);
    })();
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
          <Waitlist />
          <Leaderboard />
          <AffiliationLink />
        </main>
        <Footer />
      </div>
    </>
  );
}

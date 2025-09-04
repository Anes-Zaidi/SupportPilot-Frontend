"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { StoreAffilate } from "./actions";

export default function Affiliation() {
  const searchParams = useSearchParams();
  const affiliateId = searchParams.get("affiliateId");
  const router = useRouter();

  useEffect(() => {
    (async () => {
      if (!affiliateId) return;
      const result = await StoreAffilate(affiliateId);
      alert(result);
    })();
    // router.replace("/");
  }, []);

  return <>Affiliating...</>;
}

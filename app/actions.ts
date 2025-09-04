"use server";

import { getCurrentSupabaseUser, getSession } from "@/app/lib/session";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { cookies } from "next/headers";
import { config } from "@/app/core";

// returns true if successful
export async function StoreAffilate(affiliateId: string): Promise<boolean> {
  // make sure user is not affiliating themselves
  const session = await getSession();
  if (session && session.user.id == affiliateId) return false;

  // make sure affiliateId is valid
  const { data: affiliate_user, error } = await PrivateSupabaseClient.from(
    "profile"
  )
    .select("id")
    .eq("id", affiliateId)
    .single();
  if (error || !affiliate_user) return false;

  // store affiliateId in cookie for 1 day
  const cookiesStore = await cookies();
  cookiesStore.set({
    name: config.AFFILIATE_COOKIE_NAME,
    maxAge: config.AFFILIATE_COOKIE_MAX_AGE,
    value: affiliateId,
  });

  return true;
}

// returns true if successful
export async function TryAffiliate(): Promise<boolean> {
  // check if affiliateId cookie exists, done on server side for security
  const cookiesStore = await cookies();
  const affiliateId = cookiesStore.get(config.AFFILIATE_COOKIE_NAME)?.value;
  if (!affiliateId) return false;

  // make sure user is not affiliating themselves
  const session = await getSession();
  if (session && session.user.id == affiliateId) return false;

  // increment affiliations count on affiliate's profile
  const { error } = await PrivateSupabaseClient.rpc("increment_field", {
    table_name: "profile",
    row_id: affiliateId,
    column_name: "affiliations",
    amount: 1,
  });
  if (error) return false;

  cookiesStore.delete(config.AFFILIATE_COOKIE_NAME);
  return true;
}

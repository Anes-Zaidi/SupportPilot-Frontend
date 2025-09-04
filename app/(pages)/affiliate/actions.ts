"use server";

import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { getCurrentSupabaseUser, getSession } from "@/app/lib/session";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { cookies } from "next/headers";

// TODO: move to config file
const _Config = {
  AFFILIATE_COOKIE_NAME: "affiliateId",
  AFFILIATE_COOKIE_MAX_AGE: 60 * 60 * 24,
};

function getAffiliateCookie(cookiesStore: ReadonlyRequestCookies) {
  const affiliateId = cookiesStore.get(_Config.AFFILIATE_COOKIE_NAME);
  return affiliateId?.value || null;
}

function setAffiliateCookie(
  cookiesStore: ReadonlyRequestCookies,
  affiliateId: string
) {
  cookiesStore.set({
    name: _Config.AFFILIATE_COOKIE_NAME,
    maxAge: _Config.AFFILIATE_COOKIE_MAX_AGE,
    value: affiliateId,
  });
}

function clearAffiliateCookie(cookiesStore: ReadonlyRequestCookies) {
  cookiesStore.delete(_Config.AFFILIATE_COOKIE_NAME);
}

// returns true if successful
export async function StoreAffilate(affiliateId: string): Promise<boolean> {
  // make sure user is not affiliating themselves
  // TODO: this doesn't work on server side, need to find another way
  const currUser = await getCurrentSupabaseUser();
  if (currUser && currUser.id == affiliateId) return false;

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
  setAffiliateCookie(cookiesStore, affiliateId);

  return true;
}

// returns true if successful
export async function TryAffiliate(): Promise<boolean> {
  // check if affiliateId cookie exists, done on server side for security
  const cookiesStore = await cookies();
  const affiliateId = getAffiliateCookie(cookiesStore);
  if (!affiliateId) return false;

  // make sure user is not affiliating themselves
  // TODO: this doesn't work on server side, need to find another way
  const currUser = await getCurrentSupabaseUser();
  if (currUser && currUser.id == affiliateId) return false;

  // increment affiliations count on affiliate's profile
  const { error } = await PublicSupabaseClient.rpc("increment_field", {
    table_name: "profile",
    row_id: affiliateId,
    column_name: "affiliations",
    amount: 1,
  });
  if (error) return false;

  clearAffiliateCookie(cookiesStore);
  return true;
}

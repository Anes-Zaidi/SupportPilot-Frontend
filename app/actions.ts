"use server";

import { getCurrentSupabaseUser } from "@/app/lib/session";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { config } from "@/app/core";
import { ApiResponse } from "./lib/api/response";
import { cookies } from "next/headers";

// returns true if successful
export async function CacheAffiliate(
  affiliateId: string
): Promise<ApiResponse<null>> {
  // make sure affiliateId is valid,
  // TODO: make sure the user deosn't try to affiliate themselves
  const { data: affiliate_user, error } = await PrivateSupabaseClient.from(
    "profile"
  )
    .select("id")
    .eq("id", affiliateId)
    .single();
  if (error || !affiliate_user) return ApiResponse.error("Invalid affiliate");

  // store affiliateId in cookie for 1 day
  const cookiesStore = await cookies();
  cookiesStore.set({
    name: config.AFFILIATE_COOKIE_NAME,
    maxAge: config.AFFILIATE_COOKIE_MAX_AGE,
    value: affiliateId,
  });

  return ApiResponse.success(null);
}

// returns true if successful
// TODO: don't trust userId passed in, get from session instead
export async function StoreAffiliate(
  userId: string
): Promise<ApiResponse<null>> {
  const cookiesStore = await cookies();

  const affiliateId = cookiesStore.get(config.AFFILIATE_COOKIE_NAME)?.value;
  if (affiliateId && userId == affiliateId)
    return ApiResponse.error("You cannot affiliate yourself");

  // increment affiliations count on affiliate's profile
  const { error } = await PrivateSupabaseClient.from("affiliations").insert({
    affiliate_id: affiliateId,
    user_id: userId,
  });
  if (error) return ApiResponse.error(error.message);

  return ApiResponse.success(null);
}

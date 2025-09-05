"use server";

import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { config, logger } from "@/app/core";
import { ApiResponse } from "./lib/api/response";
import { cookies } from "next/headers";

// should be called when a user visits affiliation url
// TODO: make sure the user deosn't try to affiliate themselves
export async function CacheAffiliate(
  affiliateId: string
): Promise<ApiResponse<null>> {
  // make sure affiliateId is valid,
  const { data: affiliate, error } = await PrivateSupabaseClient.from("profile")
    .select("id")
    .eq("id", affiliateId)
    .single();
  if (error || !affiliate) {
    logger.error("failed to cache affiliation:", error.message);
    return ApiResponse.error("Invalid affiliate");
  }

  // store affiliateId in cookie for 1 day
  const cookiesStore = await cookies();
  cookiesStore.set({
    name: config.AFFILIATE_COOKIE_NAME,
    maxAge: config.AFFILIATE_COOKIE_MAX_AGE,
    value: affiliateId,
  });

  return ApiResponse.success(null);
}

// should be called after a user signin
// TODO: don't trust userId passed in, get from session instead
export async function StoreAffiliate(
  userId: string
): Promise<ApiResponse<null>> {
  const cookiesStore = await cookies();

  // this mimicks a go like defer statement, takes advantage of anonymous closure functions
  const doStore = async () => {
    const affiliateId = cookiesStore.get(config.AFFILIATE_COOKIE_NAME)?.value;
    if (!affiliateId) {
      logger.error("You don't have an affiliate");
      return ApiResponse.error("You don't have an affiliate");
    }

    if (userId == affiliateId) {
      logger.error("You cannot affiliate yourself");
      return ApiResponse.error("You cannot affiliate yourself");
    }

    const { data: affiliate } = await PrivateSupabaseClient.from("affiliate")
      .select("*")
      .eq("id", affiliateId)
      .single();

    const affiliations: string[] = affiliate ? affiliate.affiliations : [];
    if (affiliations.includes(userId)) {
      logger.error("user has already been affiliated");
      return ApiResponse.error("user has already been affiliated");
    }

    const { error: updateError } = await PrivateSupabaseClient.from(
      "affiliate"
    ).upsert({
      id: affiliateId,
      affiliations: [...affiliations, userId],
    });
    if (updateError) {
      logger.error("failed to store affiliation:", updateError.message);
      return ApiResponse.error(updateError.message);
    }

    cookiesStore.delete(config.AFFILIATE_COOKIE_NAME);
    return ApiResponse.success(null);
  };

  const ret = await doStore();
  cookiesStore.delete(config.AFFILIATE_COOKIE_NAME);

  return ret;
}

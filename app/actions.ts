"use server";

import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { config, logger } from "@/app/core";
import { ApiResult, ApiResponse } from "./lib/api/response";
import { cookies } from "next/headers";

// should be called when a user visits affiliation url
export async function CacheAffiliate(
  affiliateId: string
): Promise<ApiResult<null>> {
  // make sure affiliateId is valid
  const { data: affiliate, error } = await PrivateSupabaseClient.from("profile")
    .select("id")
    .eq("id", affiliateId)
    .single();
  if (error || !affiliate) {
    logger.error(
      "[CacheAffiliate] failed to cache affiliation:",
      error.message
    );
    return ApiResponse.error("failed to cache affiliation:", error.message);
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
export async function StoreAffiliate(userId: string): Promise<ApiResult<null>> {
  const cookiesStore = await cookies();

  // this mimicks a go like defer statement, takes advantage of anonymous closure functions
  const doStore = async (): Promise<ApiResult<null>> => {
    const affiliateId = cookiesStore.get(config.AFFILIATE_COOKIE_NAME)?.value;
    if (!affiliateId) {
      logger.error("[StoreAffiliate] You don't have an affiliate");
      return ApiResponse.error("You don't have an affiliate");
    }

    // TODO: check for the user's existness
    // TODO: don't trust userId passed in, get from session instead
    if (userId == affiliateId) {
      logger.error("[StoreAffiliate] You cannot affiliate yourself");
      return ApiResponse.error("You cannot affiliate yourself");
    }

    const { data: affiliate } = await PrivateSupabaseClient.from("affiliate")
      .select("*")
      .eq("id", affiliateId)
      .single();

    const affiliations: string[] = affiliate ? affiliate.affiliations : [];
    if (affiliations.includes(userId)) {
      logger.error("[StoreAffiliate] user has already been affiliated");
      return ApiResponse.error("user has already been affiliated");
    }

    const { error: updateError } = await PrivateSupabaseClient.from(
      "affiliate"
    ).upsert({
      id: affiliateId,
      affiliations: [...affiliations, userId],
    });
    if (updateError) {
      logger.error(
        "[StoreAffiliate] failed to store affiliation:",
        updateError.message
      );
      return ApiResponse.error(updateError.message);
    }

    return ApiResponse.success(null);
  };

  const ret = doStore();
  ret.finally(() => {
    cookiesStore.delete(config.AFFILIATE_COOKIE_NAME);
  });

  return ret;
}

export type Affiliation = {
  userId: string;
  username: string;
  invites: number;
};

export async function fetchTopAffiliations(
  n: number
): Promise<ApiResult<Affiliation[]>> {
  const { data, error } = await PrivateSupabaseClient.from("affiliate")
    .select("id, affiliations")
    .order("array_length(affiliations, 1)", { ascending: false })
    .limit(n);
  if (error || !data) {
    logger.error(
      "[fetchTopAffiliations] Failed to fetch top affiliations:",
      error?.message
    );
    return ApiResponse.error(
      "Failed to fetch top affiliations:",
      error?.message
    );
  }

  const userIds = data.map((affiliation_record) => affiliation_record.id);
  const { data: profiles, error: profileError } =
    await PrivateSupabaseClient.from("profile")
      .select("id, name")
      .in("id", userIds);
  if (profileError || !profiles) {
    logger.error(
      "[fetchTopAffiliations] Failed to fetch user profiles:",
      profileError?.message
    );
    return ApiResponse.error(
      "Failed to fetch user profiles:",
      profileError?.message
    );
  }

  const profileMap = new Map(profiles.map((p) => [p.id, p.name]));
  const ret = data.map((affiliation_record) => ({
    userId: affiliation_record.id,
    username: profileMap.get(affiliation_record.id) ?? "Unknown",
    invites: Array.isArray(affiliation_record.affiliations)
      ? affiliation_record.affiliations.length
      : 0,
  }));
  return ApiResponse.success(ret);
}

export async function fetchUserAffiliation(
  userId: string
): Promise<ApiResult<Affiliation>> {
  const { data: affiliate, error } = await PrivateSupabaseClient.from(
    "affiliate"
  )
    .select("id, affiliations")
    .eq("id", userId)
    .single();
  if (error || !affiliate) {
    logger.error(
      "[fetchUserAffiliation] Failed to fetch user affiliation:",
      error?.message
    );
    return ApiResponse.error(
      "Failed to fetch user affiliation:",
      error?.message
    );
  }

  const { data: profile, error: profileError } =
    await PrivateSupabaseClient.from("profile")
      .select("id, name")
      .eq("id", userId)
      .single();
  if (profileError || !profile) {
    logger.error(
      "[fetchUserAffiliation] Failed to fetch user profile:",
      profileError?.message
    );
    return ApiResponse.error(
      "Failed to fetch user profile:",
      profileError?.message
    );
  }

  const ret = {
    userId: affiliate.id,
    username: profile.name ?? "Unknown",
    invites: Array.isArray(affiliate.affiliations)
      ? affiliate.affiliations.length
      : 0,
  };
  return ApiResponse.success(ret);
}

// NOTE: very slow
export async function fetchUserAffiliationRank(
  userId: string
): Promise<ApiResult<number>> {
  // Fetch all affiliates ordered by number of invites descending
  const { data, error } = await PrivateSupabaseClient.from("affiliate")
    .select("id, affiliations")
    .order("array_length(affiliations, 1)", { ascending: false });

  if (error || !data) {
    logger.error(
      "[fetchUserAffiliationRank] Failed to fetch affiliations for ranking:",
      error?.message
    );
    return ApiResponse.error(
      "Failed to fetch affiliations for ranking:",
      error?.message
    );
  }

  // Find the index (rank) of the user
  const rank = data.findIndex(
    (affiliation_record) => affiliation_record.id === userId
  );

  if (rank === -1) {
    logger.error("[fetchUserAffiliationRank] User not found in affiliations");
    return ApiResponse.error("User not found in affiliations");
  }

  // Rank is 1-based
  return ApiResponse.success(rank + 1);
}

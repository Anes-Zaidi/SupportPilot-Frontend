"use server";

import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { config, logger } from "@/app/core";
import { ApiResponseType, ApiResponse } from "./lib/api/response";
import { cookies } from "next/headers";

// should be called when a user visits affiliation url
export async function CacheAffiliate(
  affiliateId: string
): Promise<ApiResponseType<null>> {
  try {
    // Validate affiliateId format (basic UUID check)
    if (!affiliateId || typeof affiliateId !== 'string' || affiliateId.length < 10) {
      logger.error("[CacheAffiliate] Invalid affiliate ID format:", affiliateId);
      return ApiResponse.error("Invalid affiliate link format");
    }

    // Validate affiliate exists and is active
    const { data: affiliate, error } = await PrivateSupabaseClient
      .from("profile")
      .select("id, email, created_at")
      .eq("id", affiliateId)
      .single();

    if (error || !affiliate) {
      logger.error("[CacheAffiliate] Affiliate not found:", affiliateId, error?.message);
      return ApiResponse.error("Invalid affiliate link");
    }

    // Check if affiliate account is not too new (prevent abuse)
    const accountAge = Date.now() - new Date(affiliate.created_at).getTime();
    const minAccountAge = 24 * 60 * 60 * 1000; // 24 hours
    
    if (accountAge < minAccountAge) {
      logger.warn("[CacheAffiliate] Affiliate account too new:", affiliateId);
      return ApiResponse.error("Affiliate account is too new");
    }

    // Store affiliateId in cookie
    const cookiesStore = await cookies();
    cookiesStore.set({
      name: config.AFFILIATE_COOKIE_NAME,
      maxAge: config.AFFILIATE_COOKIE_MAX_AGE,
      value: affiliateId,
      httpOnly: true,
      secure: config.IS_PRODUCTION,
      sameSite: 'lax'
    });

    logger.info(`[CacheAffiliate] Successfully cached affiliate: ${affiliateId}`);
    return ApiResponse.success(null);

  } catch (error) {
    logger.error("[CacheAffiliate] Unexpected error:", error);
    return ApiResponse.error("Failed to cache affiliate");
  }
}

// should be called after a user signin
export async function StoreAffiliate(): Promise<ApiResponseType<null>> {
  const cookiesStore = await cookies();

  try {
    const affiliateId = cookiesStore.get(config.AFFILIATE_COOKIE_NAME)?.value;
    if (!affiliateId) {
      return ApiResponse.error("No affiliate found");
    }

    // Get current user from session (secure)
    const { data: { user }, error: userError } = await PrivateSupabaseClient.auth.getUser();
    if (userError || !user) {
      logger.error("[StoreAffiliate] User not authenticated:", userError?.message);
      return ApiResponse.error("User not authenticated");
    }

    const userId = user.id;

    // Validate affiliate exists
    const { data: affiliateProfile, error: profileError } = await PrivateSupabaseClient
      .from("profile")
      .select("id")
      .eq("id", affiliateId)
      .single();

    if (profileError || !affiliateProfile) {
      logger.error("[StoreAffiliate] Invalid affiliate ID:", affiliateId);
      return ApiResponse.error("Invalid affiliate link");
    }

    // Check for self-affiliation
    if (userId === affiliateId) {
      logger.error("[StoreAffiliate] You cannot affiliate yourself");
      return ApiResponse.error("You cannot affiliate yourself");
    }

    // Get existing affiliate record
    const { data: affiliate } = await PrivateSupabaseClient.from("affiliate")
      .select("*")
      .eq("id", affiliateId)
      .single();

    const affiliations: string[] = affiliate ? affiliate.affiliations : [];
    
    // Check for duplicate affiliation
    if (affiliations.includes(userId)) {
      logger.error("[StoreAffiliate] User has already been affiliated");
      return ApiResponse.error("You have already been affiliated by this user");
    }

    // Store the affiliation
    const { error: updateError } = await PrivateSupabaseClient.from("affiliate")
      .upsert({
        id: affiliateId,
        affiliations: [...affiliations, userId],
      });

    if (updateError) {
      logger.error("[StoreAffiliate] Failed to store affiliation:", updateError.message);
      return ApiResponse.error("Failed to store affiliation");
    }

    // Only delete cookie on success
    cookiesStore.delete(config.AFFILIATE_COOKIE_NAME);
    
    logger.info(`[StoreAffiliate] Successfully affiliated user ${userId} to ${affiliateId}`);
    return ApiResponse.success(null);

  } catch (error) {
    logger.error("[StoreAffiliate] Unexpected error:", error);
    return ApiResponse.error("Failed to process affiliation");
  }
}

export type Affiliation = {
  userId: string;
  username: string;
  invites: number;
};

export async function fetchTopAffiliations(
  n: number
): Promise<ApiResponseType<Affiliation[]>> {
  const { data, error } = await PrivateSupabaseClient.from(
    "affiliate_with_count"
  )
    .select("id, affiliations_count")
    .order("affiliations_count", { ascending: false })
    .limit(n);
  if (error || !data) {
    logger.error(
      `[fetchTopAffiliations] Failed to fetch top affiliations:, ${JSON.stringify(
        {
          error,
          data,
        }
      )}`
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
    invites: affiliation_record.affiliations_count || 0,
  }));
  return ApiResponse.success(ret);
}

export async function fetchUserAffiliation(
  userId: string
): Promise<ApiResponseType<Affiliation>> {
  const { data: affiliate, error } = await PrivateSupabaseClient.from(
    "affiliate_with_count"
  )
    .select("id, affiliations_count")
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
    invites: affiliate.affiliations_count || 0,
  };
  return ApiResponse.success(ret);
}

// NOTE: very slow
export async function fetchUserAffiliationRank(
  userId: string
): Promise<ApiResponseType<number>> {
  // Fetch all affiliates ordered by number of invites descending
  const { data, error } = await PrivateSupabaseClient.from(
    "affiliate_with_count"
  )
    .select("id, affiliations_count")
    .order("affiliations_count", { ascending: false });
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

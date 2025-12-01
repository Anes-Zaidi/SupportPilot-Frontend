"use server"

import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ApiResponseType } from "@/app/lib/api/response";

// Beta Access API
export const requestBetaAccess = async (userId: string): Promise<ApiResponseType<boolean>> => {
    try {
      const { error } = await PrivateSupabaseClient
        .from("profile")
        .update({ requested_beta_access: true })
        .eq("id", userId);
  
      if (error) {
        return {
          success: false,
          error: "Failed to request beta access"
        };
      }
  
      return {
        success: true,
        data: true
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Failed to request beta access"
      };
    }
  };
  
  export const getBetaAccessStatus = async (userId: string): Promise<ApiResponseType<{ requestedBetaAccess: boolean; betaAccessGranted: boolean }>> => {
    try {
      const { data: profile, error } = await PrivateSupabaseClient
        .from("profile")
        .select("requested_beta_access, beta_access_granted")
        .eq("id", userId)
        .single();
  
      if (error) {
        return {
          success: false,
          error: "Failed to get beta access status"
        };
      }
  
      return {
        success: true,
        data: { 
          requestedBetaAccess: profile?.requested_beta_access || false,
          betaAccessGranted: profile?.beta_access_granted || false
        }
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Failed to get beta access status"
      };
    }
  };
  
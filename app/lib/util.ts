import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { getCurrentSupabaseUser } from "./session";
import { PublicSupabaseClient } from "./supabase";
import logger from "../core/logger";

export function getFallback(str: string | null ): string {
    str ?  str.trim() : str = "?";
    if (str?.length) {
      return str
            .split(" ", 2)
            .map((word) => word[0])
            .join("")
            .toUpperCase()
    }
    return str; 
  }
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
  }

export async function handleBetaAccessRequest() : Promise<boolean> {
    const user = await getCurrentSupabaseUser();
    if (!user) return false;

    const { data, error} = await PublicSupabaseClient.from('profile').update({requested_beta_access: true}).eq('id', user?.id).single();
    logger.info('Requested beta access:', data);

    if(error) logger.error('Error requesting beta access:', error);

    return data ? true : false;
}
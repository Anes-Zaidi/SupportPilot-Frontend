import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ChannelType } from "@/app/lib/types/types";

export async function verifyIfWhatsAppIsLinked(businessId: number): Promise<boolean> {
  const { data, error } = await PrivateSupabaseClient
    .from("channels")
    .select("id")
    .eq("business_id", businessId)
    .eq("type", "WhatsApp" as ChannelType)
    .eq("status", "active")
    .limit(1);

  if (error) {
    console.error("Error checking WhatsApp link:", error);
    return false;
  }

  return data && data.length > 0;
}


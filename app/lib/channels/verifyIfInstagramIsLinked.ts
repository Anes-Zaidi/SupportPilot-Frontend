import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ChannelType } from "@/app/lib/types/types";

export async function verifyIfInstagramIsLinked(businessId: number): Promise<boolean> {
  const { data, error } = await PrivateSupabaseClient
    .from("channels")
    .select("id")
    .eq("business_id", businessId)
    .eq("type", "Instagram" as ChannelType);

  if (error) {
    throw new Error(`Failed to verify Instagram link: ${error.message}`);
  }

  return data && data.length > 0;
}

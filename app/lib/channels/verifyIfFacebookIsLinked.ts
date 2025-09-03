import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";

export enum ChannelType {
  FACEBOOK = "facebook",
}

export async function verifyIfFacebookIsLinked(businessId: number): Promise<boolean> {
  const { data, error } = await PrivateSupabaseClient
    .from("channels")
    .select("id")
    .eq("business_id", businessId)
    .eq("type", ChannelType.FACEBOOK);

  if (error) return false;
  return Array.isArray(data) && data.length > 0;
}



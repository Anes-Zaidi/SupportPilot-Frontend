import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ChannelRow, ChannelType, FacebookPage } from "../types/types";



export async function createFacebookChannel(page: FacebookPage, businessId: string, copilotId: string, userId: string) {
  // Check existing channel with same external_id
  const { data: existing, error: existingError } = await PrivateSupabaseClient
    .from("channels")
    .select("external_id")
    .match({ business_id: businessId, type: "Facebook" as ChannelType, copilot_id: copilotId });

  if (existingError) throw new Error(existingError.message);
  if (Array.isArray(existing) && existing.some((r) => r.external_id === page.id)) {
    throw new Error("Facebook channel already exists");
  }

  const expiresAt = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(); // ~60 days

  const row: ChannelRow = {
    business_id: businessId,
    copilot_id: copilotId,
    type: "Facebook" as ChannelType,
    token: page.access_token,
    token_expires_at: expiresAt,
    external_id: page.id,
    status: "active",
    name: page.name,
    user_id: userId,
    metadata: {
      page_id: page.id,
      page_name: page.name,
      page_picture: page.picture,
    },
  };

  const { data, error } = await PrivateSupabaseClient.from("channels").insert(row).select();
  if (error) throw new Error(error.message);
  return data?.[0] ?? row;
}



import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { InstagramAccountData } from "@/app/lib/types/instagram.types";
import { ChannelType } from "@/app/lib/types/types";

export async function createInstagramChannel(
  instagramAccount: InstagramAccountData,
  businessId: string,
  userId: string,
  pageId?: string
): Promise<void> {
  // For Instagram messaging, we need to store:
  // - external_id: Facebook page ID (to send messages through the page)
  // - token: Facebook page access token (to authenticate with the page)
  // - metadata: Instagram account details (for reference)
  
  if (!pageId) {
    throw new Error("Page ID is required for Instagram channel creation");
  }
  
  const { error } = await PrivateSupabaseClient
    .from("channels")
    .insert({
      business_id: parseInt(businessId),
      type: "Instagram" as ChannelType,
      external_id: pageId, // Facebook page ID for sending messages
      name: instagramAccount.name,
      token: instagramAccount.access_token, // This should be the Facebook page access token
      status: "active",
      user_id: userId,
      metadata: {
        page_id: pageId,
        instagram_account_id: instagramAccount.id,
        instagram_username: instagramAccount.name,
        picture: instagramAccount.picture,
        note: "Instagram messages are sent through the Facebook page using the page access token"
      }
    });

  if (error) {
    throw new Error(`Failed to create Instagram channel: ${error.message}`);
  }
}

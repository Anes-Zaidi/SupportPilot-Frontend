import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { ChannelType } from "../types/types";

export async function deleteFacebookChannel(businessId: number, pageId: string) {
  const { data: channels, error } = await PrivateSupabaseClient
    .from("channels")
    .select("id")
    .match({ 
      business_id: businessId, 
      type: "Facebook" as ChannelType,
      external_id: pageId 
    });

  if (error) throw new Error(error.message);
  
  if (!channels || channels.length === 0) {
    throw new Error("Facebook channel not found");
  }

  for (const channel of channels) {
    if (channel.id) {
      const { error: deleteError } = await PrivateSupabaseClient
        .from("channels")
        .delete()
        .eq("id", channel.id);
      
      if (deleteError) throw new Error(deleteError.message);
    }
  }

  return { success: true, message: "Facebook channel deleted successfully" };
}

"use server";

import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { Tables } from "@/app/lib/database.types";

export type Conversation = Tables<"conversations">;
export type Message = Tables<"messages">;

export interface ConversationWithDetails extends Conversation {
  messageCount?: number;
}

export interface ActionResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Fetch all conversations for a specific copilot
 */
export async function getConversations(
  copilotId: number,
  workspaceId: number
): Promise<ActionResult<ConversationWithDetails[]>> {
  try {
    const { data, error } = await PrivateSupabaseClient
      .from("conversations")
      .select("*")
      .eq("copilot_id", copilotId)
      .eq("workspace_id", workspaceId)
      .order("last_message_sent_at", { ascending: false });

    if (error) {
      console.error("Error fetching conversations:", error);
      return {
        success: false,
        error: error.message || "Failed to fetch conversations",
      };
    }

    // Get message counts for each conversation
    const conversationsWithCounts = await Promise.all(
      (data || []).map(async (conversation) => {
        const { count, error: countError } = await PrivateSupabaseClient
          .from("messages")
          .select("*", { count: "exact", head: true })
          .eq("conversation_id", conversation.id);

        if (countError) {
          console.error("Error counting messages:", countError);
        }

        return {
          ...conversation,
          messageCount: count || 0,
        };
      })
    );

    return {
      success: true,
      data: conversationsWithCounts,
    };
  } catch (error: any) {
    console.error("Error in getConversations:", error);
    return {
      success: false,
      error: error.message || "Failed to fetch conversations",
    };
  }
}

/**
 * Fetch all messages for a specific conversation
 */
export async function getConversationMessages(
  conversationId: number
): Promise<ActionResult<Message[]>> {
  try {
    const { data, error } = await PrivateSupabaseClient
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("sent_at", { ascending: true });

    if (error) {
      console.error("Error fetching messages:", error);
      return {
        success: false,
        error: error.message || "Failed to fetch messages",
      };
    }

    return {
      success: true,
      data: (data || []) as Message[],
    };
  } catch (error: any) {
    console.error("Error in getConversationMessages:", error);
    return {
      success: false,
      error: error.message || "Failed to fetch messages",
    };
  }
}


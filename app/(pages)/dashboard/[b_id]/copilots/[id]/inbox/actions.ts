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

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  hasMore: boolean;
}

/**
 * Fetch all conversations for a specific copilot
 */
export async function getConversations(
  copilotId: number,
  workspaceId: number,
  pagination: PaginationParams = {}
): Promise<ActionResult<PaginatedResult<ConversationWithDetails>>> {
  const pageSize = pagination.pageSize ?? 20;
  const page = pagination.page && pagination.page > 0 ? pagination.page : 1;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  try {
    const { data, error, count } = await PrivateSupabaseClient
      .from("conversations")
      .select("*", { count: "exact" })
      .eq("copilot_id", copilotId)
      .eq("workspace_id", workspaceId)
      .order("last_message_sent_at", { ascending: false })
      .range(from, to);

    if (error) {
      console.error("Error fetching conversations:", error);
      return {
        success: false,
        error: error.message || "Failed to fetch conversations",
      };
    }

    // Get message counts for each conversation in the current page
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

    const total = count ?? conversationsWithCounts.length;
    const hasMore = count !== null && count !== undefined ? to + 1 < count : conversationsWithCounts.length === pageSize;

    return {
      success: true,
      data: {
        items: conversationsWithCounts,
        total,
        hasMore,
      },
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
  conversationId: number,
  pagination: PaginationParams = {}
): Promise<ActionResult<PaginatedResult<Message>>> {
  const pageSize = pagination.pageSize ?? 25;
  const page = pagination.page && pagination.page > 0 ? pagination.page : 1;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  try {
    const { data, error, count } = await PrivateSupabaseClient
      .from("messages")
      .select("*", { count: "exact" })
      .eq("conversation_id", conversationId)
      .order("sent_at", { ascending: false })
      .range(from, to);

    if (error) {
      console.error("Error fetching messages:", error);
      return {
        success: false,
        error: error.message || "Failed to fetch messages",
      };
    }

    const orderedMessages = (data || [])
      .map((message) => message as Message)
      .sort((a, b) => new Date(a.sent_at).getTime() - new Date(b.sent_at).getTime());

    const total = count ?? orderedMessages.length;
    const hasMore = count !== null && count !== undefined ? to + 1 < count : orderedMessages.length === pageSize;

    return {
      success: true,
      data: {
        items: orderedMessages,
        total,
        hasMore,
      },
    };
  } catch (error: any) {
    console.error("Error in getConversationMessages:", error);
    return {
      success: false,
      error: error.message || "Failed to fetch messages",
    };
  }
}


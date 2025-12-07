"use client";

import { ConversationWithDetails } from "../actions";
import { MessageCircle, Facebook, Instagram, Globe, ServerCog, Play } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { formatDistanceToNow } from "../utils/dateUtils";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/app/lib/utils";

interface ConversationListProps {
  conversations: ConversationWithDetails[];
  selectedConversationId: number | null;
  onSelectConversation: (conversation: ConversationWithDetails) => void;
  totalCount?: number;
  hasMore?: boolean;
  onLoadMore?: () => void;
  isLoading?: boolean;
  isLoadingMore?: boolean;
}

const channelIcons: Record<string, React.ReactNode> = {
  Facebook: <FaFacebook className="w-4 h-4" />,
  Instagram: <FaInstagram className="w-4 h-4" />,
  WhatsApp: <FaWhatsapp className="w-4 h-4" />,
  WebWidget: <Globe className="w-4 h-4" />,
  API: <ServerCog className="w-4 h-4" />,
  Playground: <Play className="w-4 h-4" />,
};

const channelColors: Record<string, string> = {
  Facebook: "text-blue-500",
  Instagram: "text-pink-500",
  WhatsApp: "text-green-500",
  WebWidget: "text-cyan-500",
  API: "text-purple-500",
  Playground: "text-orange-500",
};

export default function ConversationList({
  conversations,
  selectedConversationId,
  onSelectConversation,
  totalCount,
  hasMore = false,
  onLoadMore,
  isLoading = false,
  isLoadingMore = false,
}: ConversationListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Loading conversations...</p>
        </div>
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <MessageCircle className="w-16 h-16 text-slate-600 mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">No conversations yet</h3>
        <p className="text-slate-400 max-w-md">
          Conversations from all channels will appear here once your copilot starts receiving messages.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-white">Conversations</h2>
        <p className="text-sm text-slate-400 mt-1">
          Showing {conversations.length}
          {typeof totalCount === "number" ? ` of ${totalCount}` : ""} conversation
          {totalCount !== 1 ? "s" : ""}
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-slate-700">
          {conversations.map((conversation) => {
            const isSelected = selectedConversationId === conversation.id;
            // last_message is now a string, not a JSON object
            const lastMessageText = conversation.last_message || "No messages";
            const channelIcon = channelIcons[conversation.channel] || <MessageCircle className="w-4 h-4" />;
            const channelColor = channelColors[conversation.channel] || "text-slate-400";

            return (
              <button
                key={conversation.id}
                onClick={() => onSelectConversation(conversation)}
                className={cn(
                  "w-full p-3 sm:p-4 text-left hover:bg-slate-800 transition-colors",
                  isSelected && "bg-slate-800 border-l-4 border-blue-600"
                )}
              >
                <div className="flex items-start gap-2 sm:gap-3">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    {conversation.sender_profile_picture ? (
                      <img
                        src={conversation.sender_profile_picture}
                        alt={conversation.sender_name || "User"}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-700 flex items-center justify-center">
                        <span className="text-white font-semibold text-xs sm:text-sm">
                          {(conversation.sender_name || "U")[0].toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1 gap-2">
                      <h3 className="text-sm font-semibold text-white truncate">
                        {conversation.sender_name || "Anonymous User"}
                      </h3>
                      <span className="text-xs text-slate-500 flex-shrink-0">
                        {formatDistanceToNow(new Date(conversation.last_message_sent_at), { addSuffix: true })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <div className={cn("flex items-center gap-1", channelColor)}>
                        {channelIcon}
                        <span className="text-xs font-medium">{conversation.channel}</span>
                      </div>
                      {conversation.messageCount !== undefined && conversation.messageCount > 0 && (
                        <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                          {conversation.messageCount} {conversation.messageCount === 1 ? "msg" : "msgs"}
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-slate-400 truncate">
                      {lastMessageText}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {hasMore && (
        <div className="p-4 border-t border-slate-700 bg-slate-900">
          <button
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className="w-full py-2 px-4 rounded-lg bg-slate-800 text-slate-100 hover:bg-slate-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoadingMore ? "Loading more conversations..." : "Load more conversations"}
          </button>
        </div>
      )}
    </div>
  );
}


"use client";

import { Message } from "../actions";
import { format } from "../utils/dateUtils";
import { Bot, User, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface ChatViewProps {
  conversation: {
    id: number;
    sender_name: string | null;
    sender_profile_picture: string | null;
    sender_id: string;
    channel: string;
  };
  messages: Message[];
  isLoading?: boolean;
  hasMoreMessages?: boolean;
  onLoadMoreMessages?: () => void;
  isLoadingMoreMessages?: boolean;
}

export default function ChatView({
  conversation,
  messages,
  isLoading = false,
  hasMoreMessages = false,
  onLoadMoreMessages,
  isLoadingMoreMessages = false,
}: ChatViewProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading messages...</p>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <Bot className="w-16 h-16 text-slate-600 mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">No messages yet</h3>
        <p className="text-slate-400 max-w-md">
          Messages from this conversation will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-3 sm:p-4 border-b border-slate-700 bg-slate-800/50">
        <div className="flex items-center gap-2 sm:gap-3">
          {conversation.sender_profile_picture ? (
            <img
              src={conversation.sender_profile_picture}
              alt={conversation.sender_name || "User"}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-semibold text-xs sm:text-sm">
                {(conversation.sender_name || "U")[0].toUpperCase()}
              </span>
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2 className="text-base sm:text-lg font-semibold text-white truncate">
              {conversation.sender_name || "Anonymous User"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 truncate">{conversation.channel}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
        {hasMoreMessages && (
          <div className="flex justify-center mb-2">
            <button
              onClick={onLoadMoreMessages}
              disabled={isLoadingMoreMessages}
              className="px-3 py-1 text-xs sm:text-sm rounded-full border border-slate-600 text-slate-200 hover:bg-slate-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoadingMoreMessages ? "Loading older messages..." : "Load older messages"}
            </button>
          </div>
        )}
        {messages.map((message) => {
          // Determine if message is from copilot based on author_type
          const isCopilot = message.author_type === "copilot";
          const isUser = message.author_type === "lead";
          const isHumanAgent = message.author_type === "human_agent";
          const isError = message.has_error === true;
          
          // Get message text from the message field
          const messageText = message.message || "";

          return (
            <div key={message.id} className="flex flex-col gap-2">
              {/* Message (User, Copilot, or Human Agent) */}
              <div className={cn(
                "flex gap-3",
                isUser ? "justify-end" : "justify-start"
              )}>
                {!isUser && (
                  <div className={cn(
                    "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                    isCopilot ? "bg-blue-600" : "bg-purple-600"
                  )}>
                    {isCopilot ? (
                      <Bot className="w-4 h-4 text-white" />
                    ) : (
                      <User className="w-4 h-4 text-white" />
                    )}
                  </div>
                )}
                
                <div className={cn(
                  "max-w-[85%] sm:max-w-[75%] md:max-w-[70%] rounded-lg p-2.5 sm:p-3",
                  isUser
                    ? "bg-blue-600 text-white"
                    : isCopilot
                    ? "bg-slate-700 text-white"
                    : "bg-purple-700 text-white"
                )}>
                  <p className="text-xs sm:text-sm whitespace-pre-wrap break-words">
                    {messageText}
                  </p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {format(new Date(message.sent_at), "HH:mm")}
                  </span>
                </div>

                {isUser && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              {/* Error Indicator */}
              {isError && (
                <div className="flex gap-2 items-center text-red-400 text-xs px-2">
                  <AlertCircle className="w-3 h-3" />
                  <span>An error occurred processing this message</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer - No reply for now */}
      <div className="p-3 sm:p-4 border-t border-slate-700 bg-slate-800/50">
        <div className="text-center text-xs sm:text-sm text-slate-400">
          Reply functionality coming soon
        </div>
      </div>
    </div>
  );
}


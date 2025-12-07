"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BusinessLayout } from "@/components/business";
import { ConversationWithDetails, Message, getConversations, getConversationMessages } from "./actions";
import ConversationList from "./components/ConversationList";
import ChatView from "./components/ChatView";
import { Inbox, ArrowLeft } from "lucide-react";

export default function InboxPage() {
  const params = useParams();
  const b_id = params?.b_id as string;
  const id = params?.id as string;
  const CONVERSATION_PAGE_SIZE = 20;
  const MESSAGE_PAGE_SIZE = 25;
  
  const [conversations, setConversations] = useState<ConversationWithDetails[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<ConversationWithDetails | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoadingConversations, setIsLoadingConversations] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isLoadingMoreConversations, setIsLoadingMoreConversations] = useState(false);
  const [isLoadingMoreMessages, setIsLoadingMoreMessages] = useState(false);
  const [conversationPage, setConversationPage] = useState(1);
  const [conversationsTotal, setConversationsTotal] = useState(0);
  const [hasMoreConversations, setHasMoreConversations] = useState(true);
  const [messagePage, setMessagePage] = useState(1);
  const [hasMoreMessages, setHasMoreMessages] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedConversation(null);
    setMessages([]);
    setConversationPage(1);
    setHasMoreConversations(true);
    fetchConversations(1, false);
  }, [id, b_id]);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation, 1, false);
    } else {
      setMessages([]);
    }
  }, [selectedConversation]);

  const fetchConversations = async (page = 1, append = false) => {
    try {
      if (append) {
        setIsLoadingMoreConversations(true);
      } else {
        setIsLoadingConversations(true);
      }
      setError(null);
      
      const result = await getConversations(parseInt(id), parseInt(b_id), {
        page,
        pageSize: CONVERSATION_PAGE_SIZE,
      });
      const payload = result.data;
      if (result.success && payload) {
        setConversations((prev) => {
          if (append) {
            const existingIds = new Set(prev.map((conv) => conv.id));
            const newItems = payload.items.filter((conv) => !existingIds.has(conv.id));
            return [...prev, ...newItems];
          }
          return payload.items;
        });
        setConversationsTotal(payload.total);
        setHasMoreConversations(payload.hasMore);
        setConversationPage(page);
      } else {
        setError(result.error || "Failed to load conversations");
      }
    } catch (err: any) {
      console.error("Error fetching conversations:", err);
      setError(err.message || "Failed to load conversations");
    } finally {
      setIsLoadingConversations(false);
      setIsLoadingMoreConversations(false);
    }
  };

  const fetchMessages = async (
    conversation: ConversationWithDetails,
    page = 1,
    append = false
  ) => {
    try {
      if (append) {
        setIsLoadingMoreMessages(true);
      } else {
        setIsLoadingMessages(true);
      }
      setError(null);
      
      const result = await getConversationMessages(conversation.id, {
        page,
        pageSize: MESSAGE_PAGE_SIZE,
      });
      const payload = result.data;
      if (result.success && payload) {
        setMessages((prev) => {
          const newItems = payload.items;
          if (append) {
            const existingIds = new Set(prev.map((msg) => msg.id));
            const filtered = newItems.filter((msg) => !existingIds.has(msg.id));
            return [...filtered, ...prev];
          }
          return newItems;
        });
        setHasMoreMessages(payload.hasMore);
        setMessagePage(page);
      } else {
        setError(result.error || "Failed to load messages");
      }
    } catch (err: any) {
      console.error("Error fetching messages:", err);
      setError(err.message || "Failed to load messages");
    } finally {
      if (append) {
        setIsLoadingMoreMessages(false);
      } else {
        setIsLoadingMessages(false);
      }
    }
  };

  const handleSelectConversation = (conversation: ConversationWithDetails) => {
    setSelectedConversation(conversation);
    setMessagePage(1);
    setHasMoreMessages(false);
  };

  const handleLoadMoreConversations = () => {
    if (!hasMoreConversations || isLoadingMoreConversations) return;
    fetchConversations(conversationPage + 1, true);
  };

  const handleLoadMoreMessages = () => {
    if (!selectedConversation || !hasMoreMessages || isLoadingMoreMessages) return;
    fetchMessages(selectedConversation, messagePage + 1, true);
  };

  return (
    <BusinessLayout
      title="Inbox"
      subtitle="View and manage all conversations from all channels"
      breadcrumbs={[
        { label: "Copilots", href: `/dashboard/${b_id}/copilots` },
        { label: "Inbox" }
      ]}
      className="p-0 bg-slate-950 min-h-screen"
    >
      <div className="flex flex-col md:flex-row h-[calc(100vh-4rem)]">
        {/* Conversation List Sidebar */}
        <div className={selectedConversation ? "hidden md:flex w-full md:w-96 border-r border-slate-700 bg-slate-900 flex-col" : "w-full md:w-96 border-r border-slate-700 bg-slate-900 flex flex-col"}>
          <ConversationList
            conversations={conversations}
            selectedConversationId={selectedConversation?.id || null}
            onSelectConversation={handleSelectConversation}
            isLoading={isLoadingConversations}
            totalCount={conversationsTotal}
            hasMore={hasMoreConversations}
            onLoadMore={handleLoadMoreConversations}
            isLoadingMore={isLoadingMoreConversations}
          />
        </div>

        {/* Chat View */}
        <div className="flex-1 bg-slate-950 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Mobile back button */}
              <div className="md:hidden p-3 sm:p-4 border-b border-slate-700 bg-slate-800">
                <button
                  onClick={() => setSelectedConversation(null)}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm sm:text-base"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to conversations</span>
                </button>
              </div>
              <ChatView
                conversation={{
                  id: selectedConversation.id,
                  sender_name: selectedConversation.sender_name,
                  sender_profile_picture: selectedConversation.sender_profile_picture,
                  sender_id: selectedConversation.sender_id,
                  channel: selectedConversation.channel,
                }}
                messages={messages}
                isLoading={isLoadingMessages}
                hasMoreMessages={hasMoreMessages}
                onLoadMoreMessages={handleLoadMoreMessages}
                isLoadingMoreMessages={isLoadingMoreMessages}
              />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <Inbox className="w-16 h-16 text-slate-600 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Select a conversation</h3>
              <p className="text-slate-400 max-w-md">
                Choose a conversation from the list to view messages and chat history.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-auto bg-red-600 text-white px-4 py-3 rounded-lg shadow-lg z-50 max-w-sm sm:max-w-none">
          <p className="text-sm">{error}</p>
        </div>
      )}
    </BusinessLayout>
  );
}


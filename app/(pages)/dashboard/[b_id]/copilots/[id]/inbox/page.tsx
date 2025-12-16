"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BusinessLayout } from "@/components/business";
import { ConversationWithDetails, Message, getConversations, getConversationMessages } from "./actions";
import ConversationList from "./components/ConversationList";
import ChatView from "./components/ChatView";
import { Inbox, ArrowLeft, MessageSquare, MessagesSquare } from "lucide-react";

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
      subtitle="Customer Conversations"
      breadcrumbs={[
        { label: "Dashboard", href: `/dashboard/${b_id}/copilots` }, 
        { label: "Inbox" }
      ]}
      className="bg-slate-950 min-h-screen font-sans text-slate-400 p-0 overflow-hidden"
    >
      <div className="relative w-full h-[calc(100vh-65px)] flex flex-col md:flex-row overflow-hidden">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* SIDEBAR: Conversation List */}
        <div 
          className={`
            ${selectedConversation ? "hidden md:flex" : "flex"} 
            w-full md:w-96 flex-col border-r border-slate-800 bg-slate-900/95 backdrop-blur-md h-full relative z-10
          `}
        >
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
             <div className="flex items-center gap-2">
                <MessagesSquare className="text-indigo-500 w-5 h-5" />
                <span className="text-sm font-semibold text-white">All Messages</span>
             </div>
             {conversationsTotal > 0 && (
               <span className="text-xs font-medium bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                 {conversationsTotal}
               </span>
             )}
          </div>
          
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

        {/* MAIN PANEL: Chat View */}
        <div className="flex-1 flex flex-col bg-slate-950/50 relative z-0 h-full overflow-hidden">
          
          {selectedConversation ? (
            <>
              {/* Mobile Header */}
              <div className="md:hidden p-3 border-b border-slate-800 bg-slate-900 flex items-center gap-3">
                <button
                  onClick={() => setSelectedConversation(null)}
                  className="p-2 -ml-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <span className="font-semibold text-white truncate">
                   {selectedConversation.sender_name || selectedConversation.sender_id}
                </span>
              </div>

              {/* Chat Interface */}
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
            /* Empty State / Select Conversation */
            <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-slate-950/80 backdrop-blur-sm">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-slate-800 shadow-lg">
                 <Inbox className="w-10 h-10 text-slate-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Your Inbox</h3>
              <p className="text-slate-500 max-w-sm text-sm leading-relaxed">
                Select a conversation from the left to view the chat history and manage customer interactions.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Toast / Error Notification */}
      {error && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4">
           <div className="bg-red-500/10 border border-red-500/20 text-red-200 px-4 py-3 rounded-lg shadow-2xl flex items-center gap-3 backdrop-blur-md">
              <p className="text-sm font-medium">{error}</p>
           </div>
        </div>
      )}
    </BusinessLayout>
  );
}
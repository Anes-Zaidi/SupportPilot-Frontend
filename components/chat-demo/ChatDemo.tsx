"use client";
import React, { useState, useEffect, useRef } from 'react';
import { ChatHeader } from './ChatHeader';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { ChatDemoProps, ChatMessage as ChatMessageType } from './types';
import { demoConversation } from './conversationData';

export const ChatDemo: React.FC<ChatDemoProps> = ({
  className = '',
  autoStart = true,
  conversationSpeed = 'normal'
}) => {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [visibleMessages, setVisibleMessages] = useState<Set<string>>(new Set());
  const [isPlaying, setIsPlaying] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const speedMultiplier = {
    slow: 1.5,
    normal: 1,
    fast: 0.7
  }[conversationSpeed];

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (autoStart) {
      startConversation();
    }
  }, [autoStart]);

  useEffect(() => {
    scrollToBottom();
  }, [visibleMessages]);

  const startConversation = () => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    setMessages([]);
    setVisibleMessages(new Set());

    // Convert conversation data to full messages with IDs
    const fullMessages: ChatMessageType[] = demoConversation.map((msg, index) => ({
      ...msg,
      id: `msg-${index}`,
      timestamp: msg.timestamp * speedMultiplier
    }));

    setMessages(fullMessages);

    // Schedule message appearances
    fullMessages.forEach((message, index) => {
      setTimeout(() => {
        setVisibleMessages(prev => {
          const newSet = new Set(prev);
          
          // If this is an AI message, remove any previous typing indicator
          if (message.type === 'ai') {
            fullMessages.forEach((msg, msgIndex) => {
              if (msgIndex < index && msg.type === 'typing') {
                newSet.delete(msg.id);
              }
            });
          }
          
          newSet.add(message.id);
          return newSet;
        });

        // If this is the last message, restart after a delay
        if (index === fullMessages.length - 1) {
          setTimeout(() => {
            setIsPlaying(false);
            setTimeout(() => startConversation(), 2000);
          }, 3000);
        }
      }, message.timestamp);
    });
  };

  return (
    <div className={`max-w-md mx-auto ${className}`}>
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
        <ChatHeader />
        
        {/* Chat Messages */}
        <div 
          ref={chatContainerRef}
          className="p-4 space-y-4 h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-gray-100"
        >
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              isVisible={visibleMessages.has(message.id)}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
        
        <ChatInput />
      </div>
      
      {/* Demo Label */}
      <div className="text-center mt-4">
        <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
          ⚡ Live Demo - Response time: 0.3s
        </span>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out both;
        }
      `}</style>
    </div>
  );
};

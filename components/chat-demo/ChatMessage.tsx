import React from 'react';
import { ChatMessage as ChatMessageType } from './types';

interface ChatMessageProps {
  message: ChatMessageType;
  isVisible: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isVisible }) => {
  if (!isVisible) return null;

  if (message.type === 'typing') {
    return (
      <div className="flex justify-start animate-fade-in">
        <div className="bg-blue-50 px-4 py-2 rounded-2xl rounded-bl-md">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-75"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
          </div>
        </div>
      </div>
    );
  }

  const isUser = message.type === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      <div
        className={`px-4 py-2 rounded-2xl max-w-xs ${
          isUser
            ? 'bg-gray-100 text-gray-800 rounded-br-md'
            : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-bl-md'
        }`}
      >
        <p className="text-sm">{message.content}</p>
        {message.metadata?.trackingNumber && (
          <p className="text-xs mt-1 opacity-90">
            Tracking: {message.metadata.trackingNumber} • Arrives tomorrow
          </p>
        )}
      </div>
    </div>
  );
};

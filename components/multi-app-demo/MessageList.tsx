import React from 'react';
import { Message } from './types';

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
}

export const MessageList: React.FC<MessageListProps> = ({ messages, isTyping }) => {
  return (
    <div className="h-full overflow-y-auto bg-gray-50 scrollbar-hide">
      <div className="p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'customer' ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm break-words ${
                message.sender === 'customer'
                  ? 'bg-white text-gray-800 border border-gray-200 hover:shadow-md transition-shadow'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
              <p className={`text-xs mt-2 ${message.sender === 'customer' ? 'text-gray-500' : 'text-blue-100'}`}>
                {message.time}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-end">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-3 rounded-2xl shadow-md">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

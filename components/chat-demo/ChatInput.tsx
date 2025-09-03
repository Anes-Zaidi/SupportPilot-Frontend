import React from 'react';
import { FaPaperPlane } from 'react-icons/fa';

interface ChatInputProps {
  placeholder?: string;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ 
  placeholder = "Type a message...", 
  disabled = true 
}) => {
  return (
    <div className="border-t border-gray-200 px-4 py-3 bg-gray-50">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <div className={`flex-1 bg-white border border-gray-200 rounded-full px-3 py-2 ${
          disabled ? 'opacity-60' : ''
        }`}>
          {placeholder}
        </div>
        <div className={`w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center ${
          disabled ? 'opacity-60' : 'hover:bg-blue-700 cursor-pointer'
        }`}>
          <FaPaperPlane className="w-3 h-3 text-white" />
        </div>
      </div>
    </div>
  );
};

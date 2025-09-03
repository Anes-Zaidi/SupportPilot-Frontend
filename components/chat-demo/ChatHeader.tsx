import React from 'react';

interface ChatHeaderProps {
  title?: string;
  isOnline?: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ 
  title = "AceKya AI Assistant", 
  isOnline = true 
}) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-3 flex items-center gap-3">
      <div 
        className={`w-3 h-3 rounded-full animate-pulse ${
          isOnline ? 'bg-green-400' : 'bg-gray-400'
        }`}
      ></div>
      <span className="font-semibold">{title}</span>
      <span className="text-xs bg-white/20 px-2 py-1 rounded-full ml-auto">
        {isOnline ? 'LIVE' : 'OFFLINE'}
      </span>
    </div>
  );
};

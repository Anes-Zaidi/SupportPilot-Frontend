import React from 'react';
import { FaRobot } from 'react-icons/fa';
import { AppScreen as AppScreenType } from './types';
import { AppHeader } from './AppHeader';
import { MessageList } from './MessageList';

interface AppScreenProps {
  screen: AppScreenType;
  currentApp: string;
  isTyping: boolean;
}

export const AppScreen: React.FC<AppScreenProps> = ({ screen, currentApp, isTyping }) => {
  return (
    <div
      className={`absolute inset-0 bg-white rounded-2xl overflow-hidden transition-all duration-500 shadow-lg flex flex-col ${
        screen.app === currentApp ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}
    >
      {/* App Header */}
      <AppHeader appName={screen.app} customerName={screen.customerName} />
      
      {/* Messages - Flex-1 to take remaining space */}
      <div className="flex-1 min-h-0">
        <MessageList messages={screen.messages} isTyping={isTyping} />
      </div>
      
      {/* Input Area - Fixed at bottom */}
      <div className="border-t border-gray-200 p-4 bg-white flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm text-gray-500 hover:bg-gray-200 transition-colors focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500">
            Type a message...
          </div>
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
            <FaRobot className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

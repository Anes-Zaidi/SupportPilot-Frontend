import React from 'react';
import { AppScreen as AppScreenType, Notification } from './types';
import { AppScreen } from './AppScreen';
import { NotificationPopup } from './NotificationPopup';
import { useScrollRotation } from '@/hooks/useScrollRotation';

interface PhoneFrameProps {
  screens: AppScreenType[];
  currentApp: string;
  isTyping: boolean;
  showNotification: boolean;
  currentNotification: Notification | null;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  screens,
  currentApp,
  isTyping,
  showNotification,
  currentNotification
}) => {
  const { registerElement, getTransformStyle, getContainerStyle } = useScrollRotation({
    initialRotation: 70,
    finalRotation: 0,
    axis: 'x',
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  });

  return (
    <div style={getContainerStyle()} className="w-full flex justify-center">
      <div 
        {...registerElement()}
        style={getTransformStyle(1200)}
        className="relative bg-gradient-to-b from-gray-900 via-gray-800
          to-gray-900 rounded-[3rem] p-3 shadow-2xl w-80 sm:w-75 md:w-100 
          phone-hover-scale"
      >
      {/* Phone Notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-30 h-6 bg-black rounded-b-3xl z-20"></div>
      
      {/* Screen */}
      <div className="bg-white rounded-[2.5rem] overflow-hidden h-[600px] lg:h-[600px] relative">
        {/* Status Bar */}
        <div className="bg-black text-white px-6 py-2 flex justify-between items-center text-xs font-medium">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-6 h-2 bg-white rounded-sm"></div>
            <div className="w-1 h-2 bg-white rounded-sm"></div>
          </div>
        </div>

        {/* Notification Popup */}
        {showNotification && currentNotification && (
          <NotificationPopup notification={currentNotification} />
        )}

        {/* App Screens */}
        <div className="relative h-full">
          {screens.map((screen) => (
            <AppScreen
              key={screen.id}
              screen={screen}
              currentApp={currentApp}
              isTyping={isTyping}
            />
          ))}
        </div>
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full opacity-60"></div>
      
        {/* Subtle Glow Effect */}
        <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-b from-blue-500/10 to-cyan-500/10 pointer-events-none"></div>
      </div>
    </div>
  );
};

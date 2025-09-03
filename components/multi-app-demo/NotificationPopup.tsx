import React from 'react';
import { FaTimes } from 'react-icons/fa';
import { Notification } from './types';
import { appConfig } from './config';

interface NotificationPopupProps {
  notification: Notification;
}

export const NotificationPopup: React.FC<NotificationPopupProps> = ({ notification }) => {
  const config = appConfig[notification.app];
  const IconComponent = config.icon;
  
  return (
    <div className="absolute top-0 left-0 right-0 bg-white rounded-t-2xl shadow-xl border border-gray-200 p-4 transform transition-all duration-300 z-10">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 ${config.color} rounded-full flex items-center justify-center shadow-md`}>
          <IconComponent className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="font-semibold text-sm text-gray-900">{notification.title}</div>
          <div className="text-xs text-gray-600 mt-1">{notification.message}</div>
          <div className="text-xs text-gray-500 mt-1">{notification.time}</div>
        </div>
        <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100">
          <FaTimes className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

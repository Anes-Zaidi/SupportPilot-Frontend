import React from 'react';
import { FaPhone, FaVideo, FaEllipsisH } from 'react-icons/fa';
import { appConfig } from './config';

interface AppHeaderProps {
  appName: string;
  customerName?: string;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ appName, customerName }) => {
  const config = appConfig[appName as keyof typeof appConfig];
  const IconComponent = config.icon;

  return (
    <div className={`${config.color} text-white px-4 py-3 flex items-center gap-3 shadow-sm`}>
      <IconComponent className="w-5 h-5" />
      <div className="flex-1">
        <div className="font-semibold text-sm">{config.name}</div>
        {customerName && (
          <div className="text-xs opacity-90">{customerName}</div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <FaPhone className="w-4 h-4 opacity-80" />
        <FaVideo className="w-4 h-4 opacity-80" />
        <FaEllipsisH className="w-4 h-4 opacity-80" />
      </div>
    </div>
  );
};

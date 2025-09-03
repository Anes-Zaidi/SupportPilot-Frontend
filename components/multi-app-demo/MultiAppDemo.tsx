"use client";
import React from 'react';
import { MultiAppDemoProps } from './types';
import { useMultiAppDemo } from './hooks/useMultiAppDemo';
import { PhoneFrame } from './PhoneFrame';
import { DemoStats } from './DemoStats';

export const MultiAppDemo: React.FC<MultiAppDemoProps> = ({
  className = '',
  autoStart = true
}) => {
  const {
    screens,
    currentApp,
    isTyping,
    showNotification,
    currentNotification
  } = useMultiAppDemo(autoStart);

  return (
    <div className={`w-full mx-auto ${className}`}>
      {/* Phone Frame */}
      <PhoneFrame
        screens={screens}
        currentApp={currentApp}
        isTyping={isTyping}
        showNotification={showNotification}
        currentNotification={currentNotification}
      />

      {/* Demo Stats */}
      <DemoStats />
    </div>
  );
};

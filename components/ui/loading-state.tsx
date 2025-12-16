import React from 'react';

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export function LoadingState({ 
  message = "INITIALIZING_DATA_STREAM...",
  className = ""
}: LoadingStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center h-96 ${className}`}>
      <div className="relative">
        <div className="w-12 h-12 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
        </div>
      </div>
      <p className="mt-4 text-slate-500 font-mono text-sm animate-pulse">{message}</p>
    </div>
  );
}

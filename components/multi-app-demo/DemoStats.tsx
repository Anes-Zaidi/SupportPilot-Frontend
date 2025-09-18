import React from 'react';

export const DemoStats: React.FC = () => {
  return (
    <>
      {/* Demo Label */}
      <div className="text-center w-full mt-6 px-2">
        <span className="inline-block text-xs sm:text-sm text-gray-500 bg-white px-2 sm:px-4 py-2 rounded-full border border-gray-200 shadow-sm w-full">
          <span className="block sm:inline">🌍 AI Multi-Language Support</span>
          <span className="hidden sm:inline"> - </span>
          <span className="block sm:inline mt-1 sm:mt-0">
            English • العربية • Français • الدارجة
          </span>
        </span>
      </div>
    </>
  );
};

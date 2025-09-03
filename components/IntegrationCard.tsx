"use client";

import { ReactNode } from "react";

type Props = {
  icon: ReactNode;
  name: string;
  description: string;
  connected: boolean;
  loading?: boolean;
  onClick: () => void;
  connectedBadge?: ReactNode;
  actionLabel?: string;
  disconnectLabel?: string;
};

export default function IntegrationCard({
  icon,
  name,
  description,
  connected,
  loading = false,
  onClick,
  connectedBadge,
  actionLabel = "Connect",
  disconnectLabel = "Disconnect",
}: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center gap-4">
        {icon}
        <div>
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-lg font-semibold text-black">{name}</h2>
            {connectedBadge}
          </div>
        </div>
      </div>
      <p className="text-gray-600 text-sm max-w-md">{description}</p>
      <div className="flex items-center gap-2 mt-4 md:mt-0">
        <button
          className={`px-5 py-2 rounded-lg font-medium shadow transition border text-black ${
            connected
              ? "bg-blue-600 text-white border-0 hover:bg-blue-700"
              : "bg-white border-blue-600 hover:bg-gray-100"
          }`}
          onClick={onClick}
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              {connected ? disconnectLabel : actionLabel}
            </span>
          ) : connected ? (
            disconnectLabel
          ) : (
            actionLabel
          )}
        </button>
        <span className={`ml-2 text-xs font-semibold ${connected ? "text-green-600" : "text-gray-400"}`}>
          {connected ? "Connected" : "Not connected"}
        </span>
      </div>
    </div>
  );
}



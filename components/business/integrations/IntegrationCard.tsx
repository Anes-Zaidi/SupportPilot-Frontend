"use client";

import { ReactNode } from "react";
import { Card, Button, StatusBadge } from "../shared";

interface IntegrationCardProps {
  name: string;
  description: string;
  icon: ReactNode;
  isConnected: boolean;
  isLoading?: boolean;
  onToggle: () => void;
  connectedPages?: Array<{ id: string; name: string }>;
  color?: string;
}

export default function IntegrationCard({
  name,
  description,
  icon,
  isConnected,
  isLoading = false,
  onToggle,
  connectedPages = [],
  color = "#6B7280"
}: IntegrationCardProps) {
  return (
    <Card className="h-full">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div 
            className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${color}20` }}
          >
            <div style={{ color }}>{icon}</div>
          </div>
          
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
              <StatusBadge 
                status={isConnected ? "active" : "inactive"}
                text={isConnected ? "Connected" : "Not Connected"}
                className="flex-shrink-0"
              />
              </div>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-1">{description}</p>

        {/* Connected Pages */}
        {isConnected && connectedPages.length > 0 && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs font-medium text-gray-700 mb-2">Connected Pages:</p>
            <div className="flex flex-wrap gap-1">
              {connectedPages.slice(0, 3).map((page) => (
                <span
                  key={page.id}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                >
                  {page.name}
                </span>
              ))}
              {connectedPages.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  +{connectedPages.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-auto">
          <Button
            variant={isConnected ? "danger" : "primary"}
            onClick={onToggle}
            loading={isLoading}
            className="w-full"
          >
            {isConnected ? "Disconnect" : "Connect"}
          </Button>
        </div>
      </div>
    </Card>
  );
}

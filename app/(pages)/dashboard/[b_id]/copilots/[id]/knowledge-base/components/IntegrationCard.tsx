"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Clock, 
  ExternalLink, 
  Settings,
  AlertCircle,
  Zap,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Integration } from "./types";

interface IntegrationCardProps {
  integration: Integration;
  isConnected: boolean;
  isLoading: boolean;
  onConnect: (integration: Integration) => void;
  onManage: (integration: Integration) => void;
}

export default function IntegrationCard({
  integration,
  isConnected,
  isLoading,
  onConnect,
  onManage
}: IntegrationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusBadge = () => {
    if (isConnected) {
      return (
        <Badge variant="default" className="bg-green-600 hover:bg-green-700">
          <CheckCircle className="w-3 h-3 mr-1" />
          Connected
        </Badge>
      );
    }

    switch (integration.status) {
      case 'available':
        return (
          <Badge variant="secondary" className="bg-blue-600 hover:bg-blue-700 text-white">
            <Zap className="w-3 h-3 mr-1" />
            Available
          </Badge>
        );
      case 'coming_soon':
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-500">
            <Clock className="w-3 h-3 mr-1" />
            Coming Soon
          </Badge>
        );
      case 'error':
        return (
          <Badge variant="destructive">
            <AlertCircle className="w-3 h-3 mr-1" />
            Error
          </Badge>
        );
      default:
        return null;
    }
  };

  const getActionButton = () => {
    if (isConnected) {
      return (
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onManage(integration)}
          className="border-slate-600 text-slate-300 hover:bg-slate-800"
        >
          <Settings className="w-4 h-4 mr-2" />
          Manage
        </Button>
      );
    }

    if (integration.status === 'available') {
      return (
        <Button 
          size="sm"
          onClick={() => onConnect(integration)}
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Connecting...
            </>
          ) : (
            <>
              <ExternalLink className="w-4 h-4 mr-2" />
              Connect
            </>
          )}
        </Button>
      );
    }

    if (integration.status === 'coming_soon') {
      return (
        <Button 
          variant="outline" 
          size="sm"
          disabled
          className="border-slate-600 text-slate-500"
        >
          <Clock className="w-4 h-4 mr-2" />
          Coming Soon
        </Button>
      );
    }

    return null;
  };

  return (
    <Card className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: `${integration.color}20` }}
            >
              <div style={{ color: integration.color }}>
                {integration.icon}
              </div>
            </div>
            <div className="flex-1">
              <CardTitle className="text-white text-lg">
                {integration.name}
              </CardTitle>
              <div className="flex items-center space-x-2 mt-1">
                {getStatusBadge()}
                <span className="text-xs text-slate-400">
                  {integration.setupTime}
                </span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-slate-400 hover:text-slate-300"
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-slate-300 text-sm mb-4 leading-relaxed">
          {integration.description}
        </p>
        
        {isExpanded && (
          <div className="space-y-3 mb-4">
            <div>
              <h4 className="text-sm font-medium text-slate-200 mb-2">
                Features:
              </h4>
              <ul className="space-y-1">
                  {integration.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center text-xs text-slate-400">
                    <div className="w-1 h-1 bg-slate-500 rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        
        <div className="pt-2">
          {getActionButton()}
        </div>
      </CardContent>
    </Card>
  );
}

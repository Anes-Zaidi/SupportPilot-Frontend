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
  Zap
} from "lucide-react";
import { Integration } from "./types";

interface CategoryGridProps {
  category: string;
  integrations: Integration[];
  connectedIntegrations: Set<string>;
  businessId: string;
  onConnect: (integration: Integration) => void;
  onManage: (integration: Integration) => void;
  loadingStates: Set<string>;
}

export default function CategoryGrid({ 
  category, 
  integrations, 
  connectedIntegrations, 
  businessId,
  onConnect,
  onManage,
  loadingStates
}: CategoryGridProps) {

  const filteredIntegrations = integrations.filter(integration => 
    integration.category === category
  );

  const getStatusBadge = (integration: Integration) => {
    const isConnected = connectedIntegrations.has(integration.id);
    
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

  const handleConnect = (integration: Integration) => {
    if (integration.status !== 'available') return;
    onConnect(integration);
  };

  const handleManage = (integration: Integration) => {
    onManage(integration);
  };

  const getActionButton = (integration: Integration) => {
    const isConnected = connectedIntegrations.has(integration.id);
    const isLoading = loadingStates.has(integration.id);

    if (isConnected) {
      return (
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleManage(integration)}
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
          onClick={() => handleConnect(integration)}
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

  if (filteredIntegrations.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-slate-400 mb-4">
          <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No integrations available</h3>
          <p>No integrations found for this category.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredIntegrations.map((integration) => (
        <Card 
          key={integration.id} 
          className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors"
        >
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
                <div>
                  <CardTitle className="text-white text-lg">
                    {integration.name}
                  </CardTitle>
                  <div className="flex items-center space-x-2 mt-1">
                    {getStatusBadge(integration)}
                    <span className="text-xs text-slate-400">
                      {integration.setupTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0">
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              {integration.description}
            </p>
            
            <div className="space-y-3">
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
              
              <div className="pt-2">
                {getActionButton(integration)}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  AlertCircle, 
  Clock,
  Zap,
  TrendingUp
} from "lucide-react";
import { Integration } from "./types";

interface ConnectionStatusProps {
  integrations: Integration[];
  connectedIntegrations: Set<string>;
}

export default function ConnectionStatus({ 
  integrations, 
  connectedIntegrations 
}: ConnectionStatusProps) {
  const totalIntegrations = integrations.length;
  const connectedCount = connectedIntegrations.size;
  const availableCount = integrations.filter(i => i.status === 'available').length;
  const comingSoonCount = integrations.filter(i => i.status === 'coming_soon').length;

  const getStatusColor = () => {
    if (connectedCount === 0) return "text-slate-400";
    if (connectedCount < totalIntegrations / 2) return "text-yellow-500";
    return "text-green-500";
  };

  const getStatusIcon = () => {
    if (connectedCount === 0) return <AlertCircle className="w-5 h-5" />;
    if (connectedCount < totalIntegrations / 2) return <Clock className="w-5 h-5" />;
    return <CheckCircle className="w-5 h-5" />;
  };

  const getStatusText = () => {
    if (connectedCount === 0) return "No integrations connected";
    if (connectedCount < totalIntegrations / 2) return "Partially connected";
    return "Fully connected";
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Overall Status */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
            <TrendingUp className="w-4 h-4 mr-2" />
            Overall Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <div className={getStatusColor()}>
              {getStatusIcon()}
            </div>
            <div>
              <p className={`text-sm font-medium ${getStatusColor()}`}>
                {getStatusText()}
              </p>
              <p className="text-xs text-slate-400">
                {connectedCount} of {totalIntegrations} connected
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connected */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
            <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
            Connected
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-green-500">
              {connectedCount}
            </span>
            <Badge variant="default" className="bg-green-600 hover:bg-green-700">
              Active
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Available */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
            <Zap className="w-4 h-4 mr-2 text-blue-500" />
            Available
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-blue-500">
              {availableCount}
            </span>
            <Badge variant="secondary" className="bg-blue-600 hover:bg-blue-700 text-white">
              Ready
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
            <Clock className="w-4 h-4 mr-2 text-yellow-500" />
            Coming Soon
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-yellow-500">
              {comingSoonCount}
            </span>
            <Badge variant="outline" className="border-yellow-500 text-yellow-500">
              Pending
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

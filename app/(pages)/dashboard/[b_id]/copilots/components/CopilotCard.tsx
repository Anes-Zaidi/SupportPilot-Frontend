"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Play, 
  Pause, 
  Edit, 
  Trash2,
  MessageSquare,
  Users,
  Activity,
  Calendar,
  MoreVertical,
  Settings
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CopilotData {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  lastUpdated: string;
  stats: {
    conversations: number;
    users: number;
    satisfaction: number;
  };
}

interface CopilotCardProps {
  copilot: CopilotData;
  onToggleStatus: (copilotId: string, currentStatus: string) => void;
  onEdit: (copilotId: string) => void;
  onDelete: (copilotId: string) => void;
  onViewAnalytics: (copilotId: string) => void;
}

export default function CopilotCard({
  copilot,
  onToggleStatus,
  onEdit,
  onDelete,
  onViewAnalytics
}: CopilotCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-600 hover:bg-green-700">Active</Badge>;
      case 'inactive':
        return <Badge variant="secondary" className="bg-slate-600">Inactive</Badge>;
      case 'draft':
        return <Badge variant="outline" className="border-yellow-500 text-yellow-500">Draft</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />;
      case 'inactive':
        return <div className="w-2 h-2 bg-slate-500 rounded-full" />;
      case 'draft':
        return <div className="w-2 h-2 bg-yellow-500 rounded-full" />;
      default:
        return <div className="w-2 h-2 bg-slate-500 rounded-full" />;
    }
  };

  return (
    <Card 
      className={`bg-slate-800 border-slate-700 hover:border-slate-600 transition-all duration-200 ${
        isHovered ? 'shadow-lg shadow-slate-900/20' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              {getStatusIcon(copilot.status)}
            </div>
            <div className="flex-1">
              <CardTitle className="text-white text-lg">{copilot.name}</CardTitle>
              <div className="flex items-center space-x-2 mt-1">
                {getStatusBadge(copilot.status)}
                <span className="text-xs text-slate-400">
                  Updated {new Date(copilot.lastUpdated).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-slate-300"
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-slate-800 border-slate-700">
              <DropdownMenuItem 
                onClick={() => onEdit(copilot.id)}
                className="text-slate-300 hover:bg-slate-700"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Settings
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onViewAnalytics(copilot.id)}
                className="text-slate-300 hover:bg-slate-700"
              >
                <Activity className="w-4 h-4 mr-2" />
                View Analytics
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDelete(copilot.id)}
                className="text-red-400 hover:bg-red-900/20"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-slate-300 text-sm mb-4 line-clamp-2">{copilot.description}</p>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-2 bg-slate-700/50 rounded-lg">
            <div className="text-lg font-semibold text-white">{copilot.stats.conversations}</div>
            <div className="text-xs text-slate-400 flex items-center justify-center">
              <MessageSquare className="w-3 h-3 mr-1" />
              Conversations
            </div>
          </div>
          <div className="text-center p-2 bg-slate-700/50 rounded-lg">
            <div className="text-lg font-semibold text-white">{copilot.stats.users}</div>
            <div className="text-xs text-slate-400 flex items-center justify-center">
              <Users className="w-3 h-3 mr-1" />
              Users
            </div>
          </div>
          <div className="text-center p-2 bg-slate-700/50 rounded-lg">
            <div className="text-lg font-semibold text-white">{copilot.stats.satisfaction}%</div>
            <div className="text-xs text-slate-400 flex items-center justify-center">
              <Activity className="w-3 h-3 mr-1" />
              Satisfaction
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleStatus(copilot.id, copilot.status)}
            className={`flex-1 ${
              copilot.status === 'active' 
                ? 'border-orange-600 text-orange-400 hover:bg-orange-900/20' 
                : 'border-green-600 text-green-400 hover:bg-green-900/20'
            }`}
          >
            {copilot.status === 'active' ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Activate
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(copilot.id)}
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

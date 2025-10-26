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
    messages: number; // Only message count
  };
}

interface CopilotCardProps {
  copilot: CopilotData;
  onToggleStatus: (copilotId: string, currentStatus: string) => void;
  onEdit: (copilotId: string) => void;
  onDelete: (copilotId: string) => void;
  onViewAnalytics: (copilotId: string) => void;
  isDeleting?: boolean;
}

export default function CopilotCard({
  copilot,
  onToggleStatus,
  onEdit,
  onDelete,
  onViewAnalytics,
  isDeleting = false
}: CopilotCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-600 hover:bg-green-700">Active</Badge>;
      case 'inactive':
        return <Badge variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">Inactive</Badge>;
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
          <div className="flex items-center w-full space-x-3">
            <div className="relative">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex-1 w-full px-2">
              <div className="flex w-full items-center justify-between">

                <CardTitle className="text-white text-lg">{copilot.name}</CardTitle>
                <div className="flex items-center space-x-2 mt-1">
                  {getStatusBadge(copilot.status)}
                </div>
              </div>
                <span className="text-xs text-slate-400">
                  Updated {new Date(copilot.lastUpdated).toLocaleDateString()}
                </span>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-slate-800 border-slate-700 ">
              <DropdownMenuItem 
                onClick={() => onEdit(copilot.id)}
                className="text-slate-300 hover:bg-slate-700"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Settings
              </DropdownMenuItem>
              {/* <DropdownMenuItem 
                onClick={() => onViewAnalytics(copilot.id)}
                className="text-slate-300 hover:bg-slate-700"
              >
                <Activity className="w-4 h-4 mr-2" />
                View Analytics
              </DropdownMenuItem> */}
              <DropdownMenuItem 
                onClick={() => onDelete(copilot.id)}
                className="text-red-400 hover:bg-red-900/20"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin mr-2" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-slate-300 text-sm mb-4 line-clamp-2">{copilot.description}</p>
        
        {/* Stats */}
        <div className="text-center p-2 bg-slate-700/50 rounded-lg mb-4">
          <div className="text-2xl font-bold text-white">{copilot.stats.messages}</div>
          <div className="text-sm text-slate-400 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 mr-2" />
            Messages
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleStatus(copilot.id, copilot.status)}
            className={`flex-1 ${
              copilot.status === 'active' 
                ? 'border-orange-600 text-orange-400 hover:bg-orange-900/20 border-1 hover:border-none hover:text-gray-200' 
                : 'border-green-600 text-green-400 hover:bg-green-900/20 border-1 hover:border-none hover:text-gray-200'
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
        </div>
      </CardContent>
    </Card>
  );
}

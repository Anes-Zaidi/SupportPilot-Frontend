"use client";

import { Button } from "@/components/ui/button";
import { 
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia
} from "@/components/ui/empty";
import { 
  Bot, 
  Plus
} from "lucide-react";

interface EmptyStateProps {
  onCreateCopilot: () => void;
}

export default function EmptyState({ onCreateCopilot }: EmptyStateProps) {
  return (
    <Empty className="bg-slate-800 border-slate-700">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="w-15 h-15 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl">
          <Bot className="w-10 h-10 text-white" />
        </EmptyMedia>
        <EmptyTitle className="text-2xl font-bold text-white">
          Create Your First AI Copilot
        </EmptyTitle>
        <EmptyDescription className="text-slate-400 leading-relaxed">
          Build an intelligent customer service assistant that can handle inquiries, 
          provide support, and engage with your customers 24/7.
        </EmptyDescription>
      </EmptyHeader>
      
      <EmptyContent>
        <Button
          onClick={onCreateCopilot}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 transition-all duration-500 text-white px-8 py-3 text-lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Your First Copilot
        </Button>
        <p className="text-xs text-slate-500">
          Takes less than 5 minutes to set up
        </p>
      </EmptyContent>
    </Empty>
  );
}

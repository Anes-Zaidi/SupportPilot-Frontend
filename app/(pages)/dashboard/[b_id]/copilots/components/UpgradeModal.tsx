"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Crown, 
  X, 
  Zap
} from "lucide-react";
import { Database as SupabaseDatabase } from "@/app/lib/database.types";

type WorkspaceUsageData = SupabaseDatabase["public"]["Tables"]["workspace_usage"]["Row"];

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUsage: Partial<WorkspaceUsageData>;
}


export default function UpgradeModal({ 
  isOpen, 
  onClose,  
  currentUsage 
}: UpgradeModalProps) {
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    try {
      // TODO: Implement actual upgrade logic
      console.log('Redirecting to upgrade page...');
      
      // Simulate upgrade process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Close modal after successful upgrade
      onClose();
    } catch (error) {
      console.error('Upgrade failed:', error);
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-slate-900 border-slate-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            <Crown className="w-8 h-8 inline-block mr-2 text-yellow-500" />
            Copilot Limit Reached
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6 text-center">
          {/* Limit Warning */}
          <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-6 mb-6">
            <Zap className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="font-semibold text-orange-400 text-lg mb-2">Plan Limit Reached</h3>
            <p className="text-slate-300">
              You're currently using <span className="font-bold">{currentUsage.copilots_number}</span> out of <span className="font-bold">{currentUsage.copilots_limit}</span> copilots on your current plan.
            </p>
            <p className="text-slate-400 text-sm mt-2">
              Upgrade your plan to create more AI assistants for your business.
            </p>
          </div>

          {/* Upgrade CTA */}
          <div className="space-y-4">
            <Button
              onClick={handleUpgrade}
              disabled={isUpgrading}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 px-6 rounded-lg"
            >
              {isUpgrading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Redirecting...
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4 mr-2" />
                  Upgrade Plan
                </>
              )}
            </Button>

            <Button
              variant="outline"
              onClick={onClose}
              className="w-full border-slate-600 text-slate-800 hover:bg-slate-700 hover:text-gray-200"
            >
              <X className="w-4 h-4 mr-2" />
              Maybe Later
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

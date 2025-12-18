"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Crown, 
  X, 
  Zap,
  ArrowRight,
  AlertCircle
} from "lucide-react";
import { WorkspaceUsageType } from "@/app/lib/types/businessConfig.types";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUsage: WorkspaceUsageType;
  businessId?: string;
}

export default function UpgradeModal({ 
  isOpen, 
  onClose,   
  currentUsage,
  businessId
}: UpgradeModalProps) {
  const [isUpgrading, setIsUpgrading] = useState(false);
  const router = useRouter();

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    setTimeout(()=>{
      onClose();
      setIsUpgrading(false);
    },600)
    // try {
    //   await new Promise(resolve => setTimeout(resolve, 600));
    //   const billingPath = businessId 
    //     ? `/dashboard/${businessId}/settings/billing` 
    //     : '/dashboard/settings/billing';
    //   router.push(billingPath);
    //   onClose();
    // } catch (error) {
    //   console.error('Navigation failed:', error);
    // } finally {
    //   setIsUpgrading(false);
    // }
  };

  const usagePercentage = Math.min(
    (currentUsage.copilots_number / currentUsage.copilots_limit) * 100, 
    100
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-slate-950 border border-slate-800 text-white shadow-2xl overflow-hidden p-0 gap-0">
        
        {/* --- 1. ARCHITECTURAL GRID BACKGROUND --- */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none opacity-50" />

        {/* --- 2. AMBIENT GLOW --- */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/10 blur-[80px] -z-10 pointer-events-none" />

        <div className="relative z-10 p-6 sm:p-8">
          <DialogHeader>
            <div className="flex justify-center mb-6">
              {/* Icon Container: Glassmorphism style */}
              <div className="relative w-16 h-16 rounded-2xl bg-slate-900/60 border border-slate-700/50 flex items-center justify-center shadow-inner backdrop-blur-sm">
                 <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl blur-xl"></div>
                 <Crown className="w-7 h-7 text-indigo-400 relative z-10" strokeWidth={1.5} />
              </div>
            </div>
            
            <DialogTitle className="text-2xl font-bold text-center text-white tracking-tight">
              Expand Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Capacity</span>
            </DialogTitle>
          </DialogHeader>

          <div className="mt-6 text-center">
            
            {/* --- 3. THE "HUD" STATUS CARD --- */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 mb-6 relative overflow-hidden backdrop-blur-md group hover:border-indigo-500/30 transition-colors duration-300">
              
              {/* Progress Bar Background (Bottom Line) */}
              <div className="absolute bottom-0 left-0 h-[2px] bg-slate-800 w-full">
                 <div 
                   className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-700 ease-out" 
                   style={{ width: `${usagePercentage}%` }}
                 />
              </div>

              <div className="flex items-center justify-between gap-3 mb-4">
                 <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-400" />
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">System Limit</span>
                 </div>
                 <span className="text-xs font-mono text-orange-400 bg-orange-400/10 px-2 py-0.5 rounded border border-orange-400/20">
                    MAX_REACHED
                 </span>
              </div>
              
              <div className="flex items-baseline justify-center gap-2 text-sm text-slate-300">
                <span>Usage:</span>
                {/* --- 4. MONOSPACE NUMBERS --- */}
                <div className="font-mono text-lg tracking-wider">
                  <span className="text-white font-bold">{currentUsage.copilots_number}</span>
                  <span className="text-slate-600 mx-1">/</span>
                  <span className="text-slate-400">{currentUsage.copilots_limit}</span>
                </div>
                <span>Copilots</span>
              </div>
            </div>

            <p className="text-slate-400 text-sm mb-8 px-2 leading-relaxed">
               Initialize an upgrade to unlock unlimited copilots, advanced neural analytics, and priority handling.
            </p>

            {/* --- 5. BUTTONS --- */}
            <div className="space-y-3">
              <Button
                onClick={handleUpgrade}
                disabled={isUpgrading}
                className="w-full h-12 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.15)] hover:shadow-indigo-500/25 transition-all border border-white/10"
              >
                {isUpgrading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    Initialize Upgrade <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>

              <Button
                variant="ghost"
                onClick={onClose}
                className="w-full text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-colors"
              >
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
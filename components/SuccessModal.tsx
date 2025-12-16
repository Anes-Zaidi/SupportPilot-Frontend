"use client";

import { useTranslation } from "react-i18next";
import { CheckCircle2, Mail, Rocket, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export type SuccessModalType = "beta-access" | "waitlist" | "demo";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: SuccessModalType;
}

export default function SuccessModal({ 
  isOpen, 
  onClose,
  type
}: SuccessModalProps) {
  const { t } = useTranslation("landing");

  const getModalConfig = (type: SuccessModalType) => {
    switch (type) {
      case "beta-access":
        return {
          title: t("betaAccess.requestBetaSuccess", "Access Requested"),
          description: t("betaAccess.requestBetaDescription", "Your request has been queued. We are reviewing applications on a rolling basis."),
          emailMessage: "Status updates will be sent to your inbox.",
          icon: Sparkles,
          iconColor: "text-emerald-400",
          iconBg: "bg-emerald-500/10",
          borderColor: "border-emerald-500/20"
        };
      case "waitlist":
        return {
          title: t("waitlist.form.success.title", "You're on the list!"),
          description: t("waitlist.form.success.description", "Spot secured. We'll notify you the moment we initialize your cohort."),
          emailMessage: t("waitlist.form.success.nextSteps", "Check your email for confirmation."),
          icon: Rocket,
          iconColor: "text-indigo-400",
          iconBg: "bg-indigo-500/10",
          borderColor: "border-indigo-500/20"
        };
      case "demo":
        return {
          title: "Request Acknowledged",
          description: "Our engineering team has received your demo request. Expect a scheduling link within 24 hours.",
          emailMessage: "Confirmation email sent.",
          icon: CheckCircle2,
          iconColor: "text-cyan-400",
          iconBg: "bg-cyan-500/10",
          borderColor: "border-cyan-500/20"
        };
      default:
        return {
          title: "Operation Successful",
          description: "Your request has been processed successfully.",
          emailMessage: "We will contact you soon.",
          icon: CheckCircle2,
          iconColor: "text-emerald-400",
          iconBg: "bg-emerald-500/10",
          borderColor: "border-emerald-500/20"
        };
    }
  };

  const config = getModalConfig(type);
  const IconComponent = config.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-slate-900 border border-slate-800 shadow-2xl p-0 overflow-hidden gap-0">
        
        {/* Decorative Top Line */}
        <div className={`h-1 w-full bg-gradient-to-r from-transparent via-${config.iconColor.split('-')[1]}-500 to-transparent opacity-50`} />

        <div className="p-6">
          <DialogHeader className="text-center mb-6">
            {/* Icon Container */}
            <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border ${config.borderColor} ${config.iconBg} shadow-[0_0_30px_-10px_rgba(255,255,255,0.1)]`}>
              <IconComponent className={`h-8 w-8 ${config.iconColor}`} strokeWidth={1.5} />
            </div>
            
            <DialogTitle className="text-xl font-bold text-white tracking-tight">
              {config.title}
            </DialogTitle>
            
            <DialogDescription className="text-slate-400 mt-2">
              {config.description}
            </DialogDescription>
          </DialogHeader>
          
          {/* Email Notification Box */}
          <div className="flex items-center gap-3 rounded-lg bg-slate-950 border border-slate-800 p-4 mb-6">
            <div className="p-2 rounded-full bg-slate-900 text-slate-400">
               <Mail className="h-4 w-4" />
            </div>
            <span className="text-sm text-slate-300 font-medium">
              {config.emailMessage}
            </span>
          </div>

          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <Button 
                className="w-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all font-semibold"
              >
                Close Notification
              </Button>
            </DialogClose>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
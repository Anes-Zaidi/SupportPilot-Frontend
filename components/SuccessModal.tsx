"use client";

import { useTranslation } from "react-i18next";
import { FaCheckCircle, FaEnvelope, FaRocket } from "react-icons/fa";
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
          title: t("betaAccess.requestBetaSuccess"),
          description: t("betaAccess.requestBetaDescription"),
          emailMessage: "We will contact you with results very soon via email",
          icon: FaCheckCircle,
          iconColor: "text-green-600",
          iconBg: "bg-green-100"
        };
      case "waitlist":
        return {
          title: t("waitlist.form.success.title", "You're on the list! 🎉"),
          description: t("waitlist.form.success.description", "Thanks for joining our waitlist. We'll notify you as soon as we launch!"),
          emailMessage: t("waitlist.form.success.nextSteps", "Next steps: Check your email for confirmation and keep an eye out for launch updates."),
          icon: FaRocket,
          iconColor: "text-blue-600",
          iconBg: "bg-blue-100"
        };
      case "demo":
        return {
          title: "Demo Request Received! 🎉",
          description: "Thank you for requesting a demo. We'll get back to you within 24 hours to schedule your personalized demo.",
          emailMessage: "Check your email for confirmation and next steps.",
          icon: FaRocket,
          iconColor: "text-blue-600",
          iconBg: "bg-blue-100"
        };
      default:
        return {
          title: "Success!",
          description: "Your request has been processed successfully.",
          emailMessage: "We will contact you soon via email",
          icon: FaCheckCircle,
          iconColor: "text-green-600",
          iconBg: "bg-green-100"
        };
    }
  };

  const config = getModalConfig(type);
  const IconComponent = config.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200">
        <DialogHeader className="text-center">
          <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${config.iconBg}`}>
            <IconComponent className={`h-8 w-8 ${config.iconColor}`} />
          </div>
          <DialogTitle className="text-xl font-semibold text-gray-900">
            {config.title}
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            {config.description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex items-center justify-center space-x-2 rounded-lg bg-blue-50 p-4">
          <FaEnvelope className="h-5 w-5 text-blue-600" />
          <span className="text-sm text-blue-800">
            {config.emailMessage}
          </span>
        </div>

        <DialogFooter className="flex justify-center">
          <DialogClose asChild>
            <Button 
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
            >
              Got it!
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

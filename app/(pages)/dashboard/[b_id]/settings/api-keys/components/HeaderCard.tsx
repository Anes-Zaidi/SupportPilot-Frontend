import { Shield } from "lucide-react";
import { Card } from "@/components/business";

export const HeaderCard = () => {
  return (
    <Card className="bg-gradient-to-r from-slate-800 to-slate-700 border-slate-600">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">API Keys Management</h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Create and manage anonymous and private API keys to securely access your business data and integrate with external services.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Shield className="w-5 h-5" />
          <span>Secure & Encrypted</span>
        </div>
      </div>
    </Card>
  );
};


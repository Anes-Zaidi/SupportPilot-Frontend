import { Key } from "lucide-react";
import { Card } from "@/components/business";

export const EmptyState = () => {
  return (
    <Card className="text-center py-12 bg-slate-800 border-slate-700">
      <Key className="w-12 h-12 text-slate-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-white mb-2">No API Keys</h3>
      <p className="text-slate-400">Use the controls above to create your first API key and start integrating with external services.</p>
    </Card>
  );
};


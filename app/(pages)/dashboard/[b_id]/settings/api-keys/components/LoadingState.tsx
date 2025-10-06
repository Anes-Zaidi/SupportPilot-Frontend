import { Card } from "@/components/business";

export const LoadingState = () => {
  return (
    <Card className="text-center py-12 bg-slate-800 border-slate-700">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-4 border-slate-600 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-slate-400 font-medium">Loading API keys...</p>
      </div>
    </Card>
  );
};


import { CheckCircle, Settings, ArrowRight, AlertTriangle, Database, Zap, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SuccessStepProps {
  copilotName: string;
  onConfigureKnowledgeBase: () => void;
  onClose: () => void;
}

export default function SuccessStep({ copilotName, onConfigureKnowledgeBase, onClose }: SuccessStepProps) {
  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center mb-6">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full shadow-lg shadow-green-500/30">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 p-1.5 bg-amber-500 rounded-full animate-pulse">
              <AlertTriangle className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Copilot Created!</h3>
        <p className="text-slate-400">
          <span className="text-blue-400 font-semibold">"{copilotName}"</span> is ready but needs configuration
        </p>
      </div>

      {/* Important Notice */}
      <Card className="bg-amber-500/10 border-amber-500/30">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-amber-500/20 rounded-lg shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h4 className="text-amber-300 font-semibold mb-1">Complete Your Setup</h4>
              <p className="text-amber-200/80 text-sm">
                Your copilot won't be able to answer questions until you configure its knowledge base and settings. 
                Click below to finish the setup.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What's Next Card */}
      <Card className="bg-slate-700/50 border-slate-600">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-lg flex items-center">
            <Zap className="w-5 h-5 mr-2 text-blue-400" />
            Next Steps to Activate Your Copilot
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Database className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-200 text-sm font-medium">Add Knowledge Base</p>
              <p className="text-slate-400 text-xs">Upload FAQs, documents, and business info</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <MessageSquare className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <p className="text-slate-200 text-sm font-medium">Connect Channels</p>
              <p className="text-slate-400 text-xs">Link Facebook, Instagram, or web chat</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <Settings className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-slate-200 text-sm font-medium">Customize Behavior</p>
              <p className="text-slate-400 text-xs">Fine-tune personality and response style</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button
          onClick={onConfigureKnowledgeBase}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white h-12 text-base font-medium shadow-lg shadow-blue-600/20"
        >
          <Settings className="w-5 h-5 mr-2" />
          Configure Copilot Now
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        <Button
          variant="outline"
          onClick={onClose}
          className="border-slate-600 text-slate-300 hover:bg-slate-700 h-12"
        >
          I'll Do It Later
        </Button>
      </div>
    </div>
  );
}

import { CheckCircle, Database, ArrowRight, Bot } from "lucide-react";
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
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-green-600 rounded-full">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-2">Copilot Created Successfully!</h3>
        <p className="text-slate-400">
          Your AI copilot <span className="text-blue-400 font-medium">"{copilotName}"</span> has been created and is ready for configuration.
        </p>
      </div>

      <Card className="bg-slate-700 border-slate-600">
        <CardHeader className="pb-4">
          <CardTitle className="text-white flex items-center">
            <Database className="w-5 h-5 mr-2" />
            Knowledge Base Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-300">
            To make your copilot truly effective, you need to train it with your business knowledge. 
            This includes:
          </p>
          <ul className="text-slate-300 space-y-2 ml-4">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              Frequently Asked Questions (FAQs)
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              Product information and specifications
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              Company policies and procedures
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              Support documentation and guides
            </li>
          </ul>
          <div className="pt-4">
            <Button
              onClick={onConfigureKnowledgeBase}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-lg"
            >
              <Database className="w-5 h-5 mr-2" />
              Configure Knowledge Base
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center space-x-4">
        <Button
          variant="outline"
          onClick={onClose}
          className="border-slate-600 text-slate-300 hover:bg-slate-700"
        >
          Close
        </Button>
      </div>
    </div>
  );
}

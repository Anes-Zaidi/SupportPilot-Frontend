import { CheckCircle, Bot, MessageSquare, Settings, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StepProps } from "./types";

export default function OverviewStep({ formData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-white mb-2">Overview Summary</h3>
        <p className="text-slate-400">Review your copilot configuration before creating it.</p>
      </div>

      <div className="grid gap-6">
        {/* Basic Information */}
        <Card className="bg-slate-700 border-slate-600">
          <CardHeader className="pb-4">
            <CardTitle className="text-white flex items-center">
              <Bot className="w-5 h-5 mr-2" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-slate-400 font-medium">Name:</span>
              <span className="text-white text-right">{formData.name || 'Not set'}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-slate-400 font-medium">Task Description:</span>
              <span className="text-white text-right max-w-md">
                {formData.task_description || 'No task description provided'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Language Preference:</span>
              <span className="text-white">
                {formData.language_preference === 'auto' ? 'Auto Detect' : 
                 formData.language_preference === 'en' ? 'English' :
                 formData.language_preference === 'es' ? 'Spanish' :
                 formData.language_preference === 'fr' ? 'French' :
                 formData.language_preference === 'de' ? 'German' :
                 formData.language_preference === 'it' ? 'Italian' :
                 formData.language_preference === 'pt' ? 'Portuguese' :
                 formData.language_preference === 'ru' ? 'Russian' :
                 formData.language_preference === 'ja' ? 'Japanese' :
                 formData.language_preference === 'ko' ? 'Korean' :
                 formData.language_preference === 'zh' ? 'Chinese' :
                 formData.language_preference === 'ar' ? 'Arabic' :
                 formData.language_preference === 'hi' ? 'Hindi' :
                 formData.language_preference || 'Auto Detect'}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Personality & Style */}
        <Card className="bg-slate-700 border-slate-600">
          <CardHeader className="pb-4">
            <CardTitle className="text-white flex items-center">
              <MessageSquare className="w-5 h-5 mr-2" />
              Personality & Style
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-slate-400 font-medium">Personality Traits:</span>
              <div className="flex flex-wrap gap-2 max-w-md justify-end">
                {formData.personality.length > 0 ? (
                  formData.personality.map((trait) => (
                    <Badge key={trait} variant="secondary" className="bg-blue-600 text-white">
                      {trait}
                    </Badge>
                  ))
                ) : (
                  <span className="text-slate-500 text-sm">No traits selected</span>
                )}
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Use Emojis:</span>
              <div className="flex items-center">
                {formData.useEmojis ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <span className="text-slate-500 text-sm">Disabled</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rules & Configuration */}
        <Card className="bg-slate-700 border-slate-600">
          <CardHeader className="pb-4">
            <CardTitle className="text-white flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Rules & Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-slate-400 font-medium">Behavioral Rules:</span>
              <div className="text-right">
                {formData.rules.length > 0 ? (
                  <div className="space-y-2">
                    {formData.rules.map((rule, index) => (
                      <div key={index} className="text-white text-sm bg-slate-600 p-2 rounded">
                        {rule}
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-500 text-sm">No rules defined</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps Info */}
        <Card className="bg-blue-900/20 border-blue-500/30">
          <CardHeader className="pb-4">
            <CardTitle className="text-blue-300 flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Next Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-blue-200 text-sm">
              After creating your copilot, you'll be prompted to configure its knowledge base 
              to train it with your business information and FAQs.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

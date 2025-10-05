import { useState } from "react";
import { Settings, Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StepProps } from "./types";

export default function RulesStep({ formData, setFormData }: StepProps) {
  const [newRule, setNewRule] = useState('');

  const handleAddRule = () => {
    if (newRule.trim()) {
      setFormData(prev => ({
        ...prev,
        rules: [...prev.rules, newRule.trim()]
      }));
      setNewRule('');
    }
  };

  const handleRemoveRule = (index: number) => {
    setFormData(prev => ({
      ...prev,
      rules: prev.rules.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-white mb-2">Rules & Configuration</h3>
        <p className="text-slate-400">Set behavioral guidelines and finalize your copilot.</p>
      </div>

      <div className="space-y-6">
        {/* Behavioral Rules */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6">Behavioral Rules</h4>
          <div className="space-y-4">
            <div className="flex space-x-3">
              <Input
                value={newRule}
                onChange={(e) => setNewRule(e.target.value)}
                placeholder="Add a behavioral rule..."
                className="bg-slate-700 border-slate-600 text-white h-11"
                onKeyPress={(e) => e.key === 'Enter' && handleAddRule()}
              />
              <Button
                onClick={handleAddRule}
                disabled={!newRule.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white h-11 px-4"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            {formData.rules.length > 0 && (
              <div className="space-y-3">
                {formData.rules.map((rule, index) => (
                  <Card key={index} className="bg-slate-700 border-slate-600">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300 text-sm">{rule}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveRule(index)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <Card className="bg-slate-700 border-slate-600">
          <CardHeader className="pb-4">
            <CardTitle className="text-white">Copilot Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Name:</span>
              <span className="text-white">{formData.name || 'Not set'}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-slate-400 font-medium">Personality:</span>
              <div className="flex flex-wrap gap-2">
                {formData.personality.map((trait) => (
                  <Badge key={trait} variant="secondary" className="bg-blue-600 text-white">
                    {trait}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Language:</span>
              <span className="text-white">{formData.languagePreference.toUpperCase()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Rules:</span>
              <span className="text-white">{formData.rules.length}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

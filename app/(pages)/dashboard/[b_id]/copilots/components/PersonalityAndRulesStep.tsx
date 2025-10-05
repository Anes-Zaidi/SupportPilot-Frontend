import { useState } from "react";
import { MessageSquare, Check, Plus, X, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StepProps } from "./types";
import { personalityOptions } from "./constants";

export default function PersonalityAndRulesStep({ formData, setFormData }: StepProps) {
  const [newRule, setNewRule] = useState('');

  const handlePersonalityToggle = (value: string) => {
    setFormData(prev => ({
      ...prev,
      personality: prev.personality.includes(value)
        ? prev.personality.filter(p => p !== value)
        : prev.personality.length < 1 
          ? [...prev.personality, value]
          : prev.personality // Don't add if already at limit
    }));
  };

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
    <div className="space-y-8">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Personalities & Rules</h3>
        <p className="text-slate-400">Define your copilot's personality and behavioral guidelines.</p>
      </div>

      <div className="space-y-8">
        {/* Personality Traits */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-semibold text-white flex items-center">
              <MessageSquare className="w-5 h-5 mr-2" />
              Personality Traits *
            </h4>
            <span className="text-sm text-slate-400">
              {formData.personality.length}/1 selected
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {personalityOptions.map((option) => (
              <Card
                key={option.value}
                className={`cursor-pointer transition-all ${
                  formData.personality.includes(option.value)
                    ? 'border-blue-500 bg-blue-500/10'
                    : formData.personality.length >= 2 && !formData.personality.includes(option.value)
                    ? 'border-slate-600 bg-slate-700/30 opacity-50 cursor-not-allowed'
                    : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                }`}
                onClick={() => handlePersonalityToggle(option.value)}
              >
                <CardContent className="p-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{option.icon}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white">{option.label}</div>
                      <div className="text-xs text-slate-400">{option.description}</div>
                    </div>
                    {formData.personality.includes(option.value) && (
                      <Check className="w-5 h-5 text-blue-500" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Options */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="useEmojis"
              checked={formData.useEmojis}
              onChange={(e) => setFormData(prev => ({ ...prev, useEmojis: e.target.checked }))}
              className="rounded border-slate-600 bg-slate-700 h-5 w-5"
            />
            <Label htmlFor="useEmojis" className="text-slate-300 text-lg">Use Emojis</Label>
          </div>
        </div>

        {/* Behavioral Rules */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6 flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            Behavioral Rules
          </h4>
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
      </div>
    </div>
  );
}

import { MessageSquare, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { StepProps } from "./types";
import { personalityOptions, communicationStyles, greetingStyles, closingStyles } from "./constants";

export default function PersonalityStep({ formData, setFormData }: StepProps) {
  const handlePersonalityToggle = (value: string) => {
    setFormData(prev => ({
      ...prev,
      personality: prev.personality.includes(value)
        ? prev.personality.filter(p => p !== value)
        : prev.personality.length < 2 
          ? [...prev.personality, value]
          : prev.personality // Don't add if already at limit
    }));
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-2">
        <h3 className="text-xl font-semibold text-white mb-2">Personality & Style</h3>
        <p className="text-slate-400">Define how your copilot will communicate with customers.</p>
      </div>

      <div className="space-y-6">
        {/* Personality Traits */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-semibold text-white">Personality Traits *</h4>
            <span className="text-sm text-slate-400">
              {formData.personality.length}/2 selected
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
                <CardContent className="p-2">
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
      </div>
    </div>
  );
}

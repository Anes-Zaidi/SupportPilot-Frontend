import { User, Smile } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { StepProps } from "./types";

export default function BasicInfoStep({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center">
          <h3 className="text-xl font-semibold text-white mb-2 text-right">Basic Information</h3>
        </div>
        <p className="text-slate-400">Let's start with the basics. Give your copilot a name and configure its settings.</p>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-slate-300 text-sm font-medium">Copilot Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., Customer Support Bot"
            className="bg-slate-700 border-slate-600 text-white h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="language_preference" className="text-slate-300 text-sm font-medium">Language Preference</Label>
          <Select
            value={formData.language_preference}
            onValueChange={(value) => setFormData(prev => ({ ...prev, language_preference: value }))}
          >
            <SelectTrigger className="bg-slate-700 border-slate-600 text-white h-11">
              <SelectValue placeholder="Select language preference" />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="auto" className="text-white hover:bg-slate-600">Auto Detect</SelectItem>
              <SelectItem value="en" className="text-white hover:bg-slate-600">English</SelectItem>
              <SelectItem value="es" className="text-white hover:bg-slate-600">Spanish</SelectItem>
              <SelectItem value="fr" className="text-white hover:bg-slate-600">French</SelectItem>
              <SelectItem value="de" className="text-white hover:bg-slate-600">German</SelectItem>
              <SelectItem value="it" className="text-white hover:bg-slate-600">Italian</SelectItem>
              <SelectItem value="pt" className="text-white hover:bg-slate-600">Portuguese</SelectItem>
              <SelectItem value="ru" className="text-white hover:bg-slate-600">Russian</SelectItem>
              <SelectItem value="ja" className="text-white hover:bg-slate-600">Japanese</SelectItem>
              <SelectItem value="ko" className="text-white hover:bg-slate-600">Korean</SelectItem>
              <SelectItem value="zh" className="text-white hover:bg-slate-600">Chinese</SelectItem>
              <SelectItem value="ar" className="text-white hover:bg-slate-600">Arabic</SelectItem>
              <SelectItem value="hi" className="text-white hover:bg-slate-600">Hindi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Emoji Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 rounded-lg">
              <Smile className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <Label htmlFor="useEmojis" className="text-slate-200 text-sm font-medium cursor-pointer">
                Use Emojis in Responses
              </Label>
              <p className="text-slate-400 text-xs mt-0.5">
                Allow your copilot to use emojis for a friendlier tone 😊
              </p>
            </div>
          </div>
          <Switch
            id="useEmojis"
            checked={formData.useEmojis}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, useEmojis: checked }))}
            className="data-[state=checked]:bg-blue-600"
          />
        </div>
      </div>
    </div>
  );
}

import { User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StepProps } from "./types";

export default function BasicInfoStep({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-3">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center">
          <h3 className="text-xl font-semibold text-white mb-2 text-right">Basic Information</h3>
        </div>
        <p className="text-slate-400">Let's start with the basics. Give your copilot a name and description.</p>
      </div>

      <div className="space-y-3">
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
          <Label htmlFor="task_description" className="text-slate-300 text-sm font-medium">Task Description *</Label>
          <Textarea
            id="task_description"
            value={formData.task_description}
            onChange={(e) => setFormData(prev => ({ ...prev, task_description: e.target.value }))}
            placeholder="Describe the specific purpose and tasks this copilot is designed for..."
            className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
            rows={3}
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

      </div>
    </div>
  );
}

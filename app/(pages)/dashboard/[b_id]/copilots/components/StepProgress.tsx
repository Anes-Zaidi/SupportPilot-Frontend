import { Check } from "lucide-react";
import { StepProgressProps } from "./types";

export default function StepProgress({ currentStep, steps }: StepProgressProps) {
  return (
    <div className="flex items-center justify-between mb-2">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;
        
        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all
                ${isActive ? 'bg-blue-600 text-white' : 
                  isCompleted ? 'bg-green-600 text-white' : 
                  'bg-slate-700 text-slate-400'}
              `}>
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              <div className="text-center">
                <div className={`text-sm font-medium ${isActive ? 'text-white' : 'text-slate-400'}`}>
                  {step.title}
                </div>
                <div className="text-xs text-slate-500 hidden md:block">
                  {step.description}
                </div>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-px mx-4 ${isCompleted ? 'bg-green-600' : 'bg-slate-700'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

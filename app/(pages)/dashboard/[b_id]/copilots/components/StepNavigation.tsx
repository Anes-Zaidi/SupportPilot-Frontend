import { ArrowRight, ArrowLeft, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StepNavigationProps } from "./types";
import { getStyles } from "@/app/core/constants";
const { containerStyles, backButtonStyles } = getStyles('dark');
export default function StepNavigation({
  currentStep,
  onNext,
  onPrevious,
  onClose,
  onSubmit,
  isStepValid,
  loading
}: StepNavigationProps) {
  const totalSteps = 2;

  return (
    <div className={`flex justify-between pt-6 border-t border-slate-700`}>
      <Button
        variant="outline"
        onClick={currentStep === 1 ? onClose : onPrevious}
        className={`border-slate-600 text-slate-300 hover:bg-slate-700 ${backButtonStyles}`}
      >
        {currentStep === 1 ? (
          'Cancel'
        ) : (
          <>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </>
        )}
      </Button>

      <div className="flex space-x-3">
        {currentStep < totalSteps ? (
          <Button
            onClick={onNext}
            disabled={!isStepValid(currentStep)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button
            onClick={onSubmit}
            disabled={loading || !isStepValid(1) || !isStepValid(2)}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Bot className="w-4 h-4 mr-2" />
                Create Copilot
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

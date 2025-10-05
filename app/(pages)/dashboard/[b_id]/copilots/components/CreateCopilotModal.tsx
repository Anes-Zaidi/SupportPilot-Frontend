"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Bot } from "lucide-react";

// Import components
import StepProgress from "./StepProgress";
import BasicInfoStep from "./BasicInfoStep";
import PersonalityAndRulesStep from "./PersonalityAndRulesStep";
import OverviewStep from "./OverviewStep";
import SuccessStep from "./SuccessStep";
import StepNavigation from "./StepNavigation";

// Import types and constants
import { CreateCopilotModalProps, CopilotFormData, CopilotCreationState } from "./types";
import { steps } from "./constants";


export default function CreateCopilotModal({
  isOpen,
  onClose,
  onCreate,
  loading = false
}: CreateCopilotModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [creationState, setCreationState] = useState<CopilotCreationState>({
    isCreating: false,
    isSuccess: false,
    isError: false
  });
  const [formData, setFormData] = useState<CopilotFormData>({
    name: '',
    task_description: '',
    language_preference: 'auto',
    personality: [],
    useEmojis: true,
    rules: []
  });


  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setCreationState({ isCreating: true, isSuccess: false, isError: false });
    try {
      await onCreate(formData);
      setCreationState({ isCreating: false, isSuccess: true, isError: false });
      setCurrentStep(4); // Move to success step
    } catch (error) {
      setCreationState({ 
        isCreating: false, 
        isSuccess: false, 
        isError: true,
        errorMessage: error instanceof Error ? error.message : 'Failed to create copilot'
      });
    }
  };

  const handleConfigureKnowledgeBase = () => {
    // This would typically navigate to the knowledge base configuration page
    // For now, we'll just close the modal
    handleClose();
    // TODO: Navigate to knowledge base configuration
  };

  const handleClose = () => {
    setCurrentStep(1);
    setFormData({
      name: '',
      task_description: '',
      language_preference: 'auto',
      personality: [],
      useEmojis: true,
      rules: []
    });
    onClose();  
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name.trim() !== '' && 
               formData.task_description.trim() !== '' && 
               formData.language_preference.trim() !== '';
      case 2:
        return formData.personality.length > 0;
      case 3:
        return true; // Overview step is always valid
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <BasicInfoStep formData={formData} setFormData={setFormData} />;
      case 2:
        return <PersonalityAndRulesStep formData={formData} setFormData={setFormData} />;
      case 3:
        return <OverviewStep formData={formData} setFormData={setFormData} />;
      case 4:
        return (
          <SuccessStep 
            copilotName={formData.name}
            onConfigureKnowledgeBase={handleConfigureKnowledgeBase}
            onClose={handleClose}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-xl">
            <div className="p-2 bg-blue-600 rounded-lg mr-3">
              <Bot className="w-5 h-5 text-white" />
            </div>
            Create New AI Copilot
          </DialogTitle>
        </DialogHeader>

        {/* Progress Steps - Only show for steps 1-3 */}
        {currentStep <= 3 && (
          <>
            <StepProgress currentStep={currentStep} steps={steps} />
            <Separator className="bg-slate-700 mb-2" />
          </>
        )}

        {/* Step Content */}
        <div className="min-h-[400px]">
          {renderStepContent()}
        </div>  

        {/* Navigation - Only show for steps 1-3 */}
        {currentStep <= 3 && (
          <StepNavigation
            currentStep={currentStep}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onClose={handleClose}
            onSubmit={handleSubmit}
            isStepValid={isStepValid}
            loading={creationState.isCreating}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

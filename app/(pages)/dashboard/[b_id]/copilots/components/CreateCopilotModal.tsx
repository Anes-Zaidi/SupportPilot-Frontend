"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Bot } from "lucide-react";
import { getStyles } from "@/app/core/constants";
import routes from "@/app/lib/routes";

// Import components
import StepProgress from "./StepProgress";
import BasicInfoStep from "./BasicInfoStep";
import OverviewStep from "./OverviewStep";
import SuccessStep from "./SuccessStep";
import StepNavigation from "./StepNavigation";

// Import types and constants
import { CreateCopilotModalProps, CopilotFormData, CopilotCreationState } from "./types";
import { steps } from "./constants";

const { containerStyles, separatorStyles, titleStyles, titleTextStyles, subtitleStyles } = getStyles('dark');


export default function CreateCopilotModal({
  isOpen,
  onClose,
  onCreate,
  onConfigureCopilot,
}: CreateCopilotModalProps) {
  const router = useRouter();
  const params = useParams();
  const businessId = params?.b_id as string;
  
  const [currentStep, setCurrentStep] = useState(1);
  const [createdCopilotId, setCreatedCopilotId] = useState<string | null>(null);
  const [creationState, setCreationState] = useState<CopilotCreationState>({
    isCreating: false,
    isSuccess: false,
    isError: false
  });
  const [formData, setFormData] = useState<CopilotFormData>({
    name: '',
    language_preference: 'auto',
    useEmojis: true,
  });

  const totalSteps = 2;

  const handleNext = () => {
    if (currentStep < totalSteps) {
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
      const copilotId = await onCreate(formData);
      
      if (copilotId) {
        // Creation successful - redirect to agent-settings page
        setCreatedCopilotId(copilotId);
        setCreationState({ isCreating: false, isSuccess: true, isError: false });
        
        // Close the modal and redirect to agent-settings
        handleClose();
        if (businessId && copilotId) {
          router.push(routes.AgentSettings(businessId, copilotId));
        }
      } else {
        // Creation returned null - show error
        setCreationState({ 
          isCreating: false, 
          isSuccess: false, 
          isError: true,
          errorMessage: 'Failed to create copilot. Please try again.'
        });
      }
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
    // Navigate to the copilot configuration page
    if (createdCopilotId && onConfigureCopilot) {
      onConfigureCopilot(createdCopilotId);
    }
    handleClose();
  };

  const handleClose = () => {
    setCurrentStep(1);
    setCreatedCopilotId(null);
    setCreationState({
      isCreating: false,
      isSuccess: false,
      isError: false
    });
    setFormData({
      name: '',
      language_preference: 'auto',
      useEmojis: true
    });
    onClose();  
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name.trim() !== '' &&
          formData.language_preference.trim() !== '';
      case 2:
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
        return <OverviewStep formData={formData} setFormData={setFormData} />;
      case 3:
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

  // Show success step (step 3) after creation
  const isSuccessStep = currentStep === 3;

  // Handle dialog close attempts
  const handleDialogOpenChange = (open: boolean) => {
    // Only allow closing if not creating and not on success step
    // User must use the buttons on success step to close
    if (!open && !creationState.isCreating && currentStep !== 3) {
      handleClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogOpenChange}>
      <DialogContent 
        className="bg-slate-800 border-slate-700 text-white sm:max-w-5xl lg:max-w-4xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
        onEscapeKeyDown={(e) => {
          // Prevent closing via ESC during creation or success step
          if (creationState.isCreating || currentStep === 3) {
            e.preventDefault();
          }
        }}
        onInteractOutside={(e) => {
          // Prevent closing on outside click during creation or success step
          if (creationState.isCreating || currentStep === 3) {
            e.preventDefault();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle className={`flex items-center text-xl ${titleTextStyles}`}>
            <div className={`p-2 rounded-lg mr-3 ${isSuccessStep ? 'bg-green-600' : 'bg-blue-600'}`}>
              <Bot className="w-5 h-5 text-white" />
            </div>
            {isSuccessStep ? 'Copilot Created!' : 'Create New AI Copilot'}
          </DialogTitle>
        </DialogHeader>

        {/* Progress Steps - Only show for steps 1-2 (not success step) */}
        {currentStep <= totalSteps && (
          <>
            <StepProgress currentStep={currentStep} steps={steps} />
            <Separator className={separatorStyles} />
          </>
        )}

        {/* Error Message */}
        {creationState.isError && creationState.errorMessage && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
            <p className="text-red-400 text-sm">{creationState.errorMessage}</p>
          </div>
        )}

        {/* Step Content */}
        <div className="min-h-[400px]">
          {renderStepContent()}
        </div>  

        {/* Navigation - Only show for steps 1-2 (not success step) */}
        {currentStep <= totalSteps && (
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

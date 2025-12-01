export interface CopilotFormData {
  name: string;
  language_preference: string;
  useEmojis: boolean;
}

export interface CopilotCreationState {
  isCreating: boolean;
  isSuccess: boolean;
  isError: boolean;
  errorMessage?: string;
}

export interface CreateCopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (copilotData: CopilotFormData) => Promise<string | null>; // Returns copilot ID on success
  onConfigureCopilot?: (copilotId: string) => void;
  loading?: boolean;
}

export interface StepProps {
  formData: CopilotFormData;
  setFormData: React.Dispatch<React.SetStateAction<CopilotFormData>>;
}

export interface StepNavigationProps {
  currentStep: number;
  onNext: () => void;
  onPrevious: () => void;
  onClose: () => void;
  onSubmit: () => void;
  isStepValid: (step: number) => boolean;
  loading: boolean;
}

export interface StepProgressProps {
  currentStep: number;
  steps: Array<{
    id: number;
    title: string;
    description: string;
    icon: React.ComponentType<any>;
  }>;
}

export interface PersonalityOption {
  value: string;
  label: string;
  description: string;
  icon: string;
}

export interface StyleOption {
  value: string;
  label: string;
}

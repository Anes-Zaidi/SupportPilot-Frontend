import { BusinessDetails } from "./business.types";

export interface WorkHours {
    day: string;
    open: string;
    close: string;
    isOpen: boolean;
  }
  
  
  export interface AgentConfig {
    personality?: string[];
    communicationStyle?: string;
    greetingStyle?: string;
    closingStyle?: string;
    copilotName?: string;
    culturalContext?: string;
    languagePreference?: string;
    useEmojis?: boolean;
    isActive?: boolean;
    rules?: string[];
  }

  export interface KnowledgeBaseConfig {
    faqs?: FAQ[];
    businessPolicies?: BusinessPolicies;
    businessDetails?: BusinessDetails;
    sheetUrl?: string;
  }
  
  export interface InventoryConfig {
    inventorySheetUrl?: string;
    ordersSheetUrl?: string;
  }
  
  export interface SheetValidationRequest {
    sheetUrl: string;
    businessId: string;
  }
  
  export interface SheetValidationResponse {
    success: boolean;
    isValid: boolean;
    error?: string;
    message?: string;
  }
  
  export interface PersonalityTrait {
    value: string;
    label: string;
    description: string;
  }
  
  export interface BusinessPolicies {
    privacyPolicy: string;
    shippingPolicy: string;
    returnRefundPolicy: string;
    termsConditions: string;
  }
  
  export interface FAQ {
    id: string;
    question: string;
    answer: string;
  }
  
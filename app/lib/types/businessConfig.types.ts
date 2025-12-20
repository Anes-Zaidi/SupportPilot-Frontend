import { BusinessDetails } from "./business.types";

export interface WorkspaceUsageType {
    id: string;
    messages: number;
    messages_limit: number;
    actions_limit: number;
    copilots_number: number;
    copilots_limit: number;
    knowledge_base_size: number;
    knowledge_base_size_limit: number;
    channels: string[];
    plan_expiration: string;
    plan_id: number;
    plan_name: string;
}

export interface WorkHours {
    day: string;
    open: string;
    close: string;
    isOpen: boolean;
  }
  
  
  export interface PivotAndPitchProtocol {
    active: boolean;
    competitors: string;
    competitorLabel: string;
    competitorDownside: string;
    killerFeature: string;
  }
  
  export interface AgentConfig {
    copilotName: string;
    languagePreference?: string;
    prompt?: string;
    useEmojis?: boolean;
    useMarkdown?: boolean;
    isActive?: boolean;
    pivot_and_pitch_protocol?: PivotAndPitchProtocol;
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
  
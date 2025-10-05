import { User, MessageSquare, Settings } from "lucide-react";
import { PersonalityOption, StyleOption } from "./types";

export const personalityOptions: PersonalityOption[] = [
  { value: 'friendly', label: 'Friendly', description: 'Warm and approachable', icon: '😊' },
  { value: 'professional', label: 'Professional', description: 'Formal and business-like', icon: '💼' },
  { value: 'casual', label: 'Casual', description: 'Relaxed and informal', icon: '😎' },
  { value: 'enthusiastic', label: 'Enthusiastic', description: 'Energetic and positive', icon: '🚀' },
  { value: 'empathetic', label: 'Empathetic', description: 'Understanding and supportive', icon: '🤗' },
  { value: 'knowledgeable', label: 'Knowledgeable', description: 'Expert and informative', icon: '🧠' }
];

export const communicationStyles: StyleOption[] = [
  { value: 'friendly', label: 'Friendly' },
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'formal', label: 'Formal' }
];

export const greetingStyles: StyleOption[] = [
  { value: 'warm', label: 'Warm' },
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'enthusiastic', label: 'Enthusiastic' }
];

export const closingStyles: StyleOption[] = [
  { value: 'professional', label: 'Professional' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'casual', label: 'Casual' },
  { value: 'helpful', label: 'Helpful' }
];

export const steps = [
  {
    id: 1,
    title: "Name & Description",
    description: "Set up your copilot's identity",
    icon: User
  },
  {
    id: 2,
    title: "Personalities & Rules",
    description: "Define personality and behavior",
    icon: MessageSquare
  },
  {
    id: 3,
    title: "Overview Summary",
    description: "Review and create your copilot",
    icon: Settings
  }
];

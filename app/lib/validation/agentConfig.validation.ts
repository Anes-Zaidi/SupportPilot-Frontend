import { z } from "zod";

// Character limits
export const LIMITS = {
  BUSINESS_NAME: 50,
  BUSINESS_IDENTITY: 3000,
  FAQ_QUESTION: 100,
  FAQ_ANSWER: 200,
  BUSINESS_POLICY: 10000,
  RULE: 150,
  MESSAGE: 1000,
  MAX_FAQS: 5,
  MAX_RULES: 5,
  ADDRESS_STREET: 100,
  ADDRESS_CITY: 50,
  ADDRESS_STATE: 50,
  ADDRESS_ZIP: 20,
  ADDRESS_COUNTRY: 50,
};

// Address validation schema
export const addressSchema = z.object({
  street: z.string()
    .min(1, "Street address is required")
    .max(LIMITS.ADDRESS_STREET, `Street address must be ${LIMITS.ADDRESS_STREET} characters or less`),
  city: z.string()
    .min(1, "City is required")
    .max(LIMITS.ADDRESS_CITY, `City must be ${LIMITS.ADDRESS_CITY} characters or less`),
  state: z.string()
    .min(1, "State is required")
    .max(LIMITS.ADDRESS_STATE, `State must be ${LIMITS.ADDRESS_STATE} characters or less`),
  zipCode: z.string()
    .min(1, "ZIP code is required")
    .max(LIMITS.ADDRESS_ZIP, `ZIP code must be ${LIMITS.ADDRESS_ZIP} characters or less`),
  country: z.string()
    .min(1, "Country is required")
    .max(LIMITS.ADDRESS_COUNTRY, `Country must be ${LIMITS.ADDRESS_COUNTRY} characters or less`),
});

// Zod validation schemas
export const businessDetailsSchema = z.object({
  name: z.string()
    .min(1, "Business name is required")
    .max(LIMITS.BUSINESS_NAME, `Business name must be ${LIMITS.BUSINESS_NAME} characters or less`),
  identity: z.string()
    .max(LIMITS.BUSINESS_IDENTITY, `Business identity must be ${LIMITS.BUSINESS_IDENTITY} characters or less`),
  phone: z.string()
    .optional()
    .refine((val) => !val || /^[\+]?[1-9][\d]{0,15}$/.test(val), {
      message: "Please enter a valid phone number"
    }),
  email: z.string()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  isOnlineOnly: z.boolean(),
  address: addressSchema.optional(),
}).refine((data) => {
  // If not online only, address is required
  if (!data.isOnlineOnly && !data.address) {
    return false;
  }
  return true;
}, {
  message: "Address is required for physical businesses",
  path: ["address"],
});

export const faqSchema = z.object({
  question: z.string()
    .min(1, "Question is required")
    .max(LIMITS.FAQ_QUESTION, `Question must be ${LIMITS.FAQ_QUESTION} characters or less`),
  answer: z.string()
    .min(1, "Answer is required")
    .max(LIMITS.FAQ_ANSWER, `Answer must be ${LIMITS.FAQ_ANSWER} characters or less`),
});

export const businessPolicySchema = z.string()
  .max(LIMITS.BUSINESS_POLICY, `Policy must be ${LIMITS.BUSINESS_POLICY} characters or less`);

export const ruleSchema = z.string()
  .min(1, "Rule cannot be empty")
  .max(LIMITS.RULE, `Rule must be ${LIMITS.RULE} characters or less`);

// Validation functions
export const validateBusinessDetails = (data: {
  name: string;
  identity: string;
  phone?: string;
  email?: string;
  isOnlineOnly: boolean;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}) => {
  const errors: Record<string, string> = {};
  
  try {
    businessDetailsSchema.parse({
      name: data.name,
      identity: data.identity,
      phone: data.phone || undefined,
      email: data.email || undefined,
      isOnlineOnly: data.isOnlineOnly,
      address: data.address,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      error.errors.forEach((err) => {
        const path = err.path;
        if (path.length === 1) {
          errors[`business_${path[0]}`] = err.message;
        } else if (path.length === 2 && path[0] === 'address') {
          errors[`address_${path[1]}`] = err.message;
        } else if (path[0] === 'address' && path.length === 1) {
          errors['address_general'] = err.message;
        }
      });
    }
  }
  
  return errors;
};

export const validateFaq = (faq: { id?: string; question: string; answer: string }) => {
  const errors: Record<string, string> = {};
  
  try {
    faqSchema.parse({
      question: faq.question,
      answer: faq.answer,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[`faq_${faq.id || 'new'}_${err.path[0]}`] = err.message;
        }
      });
    }
  }
  
  return errors;
};

export const validatePolicy = (policy: string, key: string) => {
  const errors: Record<string, string> = {};
  
  try {
    businessPolicySchema.parse(policy);
  } catch (error) {
    if (error instanceof z.ZodError) {
      errors[`policy_${key}`] = error.errors[0]?.message || "Invalid policy";
    }
  }
  
  return errors;
};

export const validateRule = (rule: string, index: number) => {
  const errors: Record<string, string> = {};
  
  try {
    ruleSchema.parse(rule);
  } catch (error) {
    if (error instanceof z.ZodError) {
      errors[`rule_${index}`] = error.errors[0]?.message || "Invalid rule";
    }
  }
  
  return errors;
};

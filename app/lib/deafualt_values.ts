export interface PersonalityTrait {
  value: string;
  label: string;
  description: string;
  icon: string;
}

export interface BusinessPolicies {
  privacyPolicy: string;
  shippingPolicy: string;
  returnRefundPolicy: string;
  termsConditions: string;
}

export interface FAQType {
  id: string;
  question: string;
  answer: string;
}


export const policyTemplates = {
    privacyPolicy: `# Privacy Policy
  
  ## Information We Collect
  We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.
  
  ## How We Use Your Information
  We use the information we collect to:
  - Process your orders and payments
  - Communicate with you about your orders
  - Send you marketing communications (with your consent)
  - Improve our services
  
  ## Information Sharing
  We do not sell, trade, or otherwise transfer your personal information to third parties without your consent.
  
  ## Data Security
  We implement appropriate security measures to protect your personal information.
  
  ## Contact Us
  If you have questions about this privacy policy, please contact us.`,
  
    returnRefundPolicy: `# Return and Refund Policy
  
  ## Return Window
  You have 30 days from the date of purchase to return items for a refund or exchange.
  
  ## Return Conditions
  Items must be:
  - In original condition
  - Unused and unworn
  - In original packaging
  - Accompanied by proof of purchase
  
  ## Refund Process
  - Refunds will be processed within 5-7 business days
  - Original shipping costs are non-refundable
  - Return shipping costs are the responsibility of the customer
  
  ## Exchanges
  We offer exchanges for different sizes or colors, subject to availability.
  
  ## Contact Us
  For return requests, please contact us with your order number.`,
  
    shippingPolicy: `# Shipping Policy
  
  ## Processing Time
  Orders are typically processed within 1-2 business days.
  
  ## Shipping Methods
  - Standard Shipping: 3-5 business days
  - Express Shipping: 1-2 business days
  - Overnight Shipping: Next business day
  
  ## Shipping Costs
  - Free shipping on orders over $50
  - Standard shipping: $5.99
  - Express shipping: $12.99
  - Overnight shipping: $24.99
  
  ## International Shipping
  We ship to most countries. International shipping costs and delivery times vary by location.
  
  ## Tracking
  You will receive a tracking number via email once your order ships.`,
  
    termsConditions: `# Terms and Conditions
  
  ## Acceptance of Terms
  By using our services, you agree to these terms and conditions.
  
  ## Order Acceptance
  All orders are subject to acceptance and availability. We reserve the right to refuse any order.
  
  ## Pricing
  Prices are subject to change without notice. All prices are in USD unless otherwise stated.
  
  ## Payment
  We accept major credit cards and PayPal. Payment is processed at the time of order.
  
  ## Limitation of Liability
  Our liability is limited to the amount paid for the product or service.
  
  ## Governing Law
  These terms are governed by the laws of [Your State/Country].
  
  ## Changes to Terms
  We may update these terms from time to time. Continued use constitutes acceptance of changes.`,
  };      
  
  
  export const defaultFaqs: FAQ[] = [
    { id: "1", question: "What are your opening hours?", answer: "We are open from 9am to 6pm, Monday to Saturday." },
    { id: "2", question: "How do I place an order?", answer: "You can place an order through our website or by contacting us on WhatsApp." },
    { id: "3", question: "What is your return policy?", answer: "Returns are accepted within 14 days of purchase with a valid receipt." },
  ];
  
  export const defaultRules = [
    "Do not answer questions unrelated to our business.",
    "Never provide personal or sensitive information.",
    "Always be polite and professional.",
  ];
  
  export const personalityOptions: PersonalityTrait[] = [
  { value: "professional", label: "Professional", description: "Formal, business-like, and authoritative tone", icon: "handshake" },
  { value: "friendly", label: "Friendly", description: "Warm, approachable, and conversational tone", icon: "smile" },
  { value: "casual", label: "Casual", description: "Relaxed, informal, and easy-going tone", icon: "coffee" },
  { value: "enthusiastic", label: "Enthusiastic", description: "Energetic, positive, and excited tone", icon: "fire" },
  { value: "helpful", label: "Helpful", description: "Supportive, patient, and solution-focused tone", icon: "heart" },
  { value: "formal", label: "Formal", description: "Reserved, proper, and traditional tone", icon: "graduation-cap" },
];

export const productSheetHeader = ["Product Name", "Description", "Price", "Stock", "Category"];
export const productSheetExample = ["T-shirt", "100% cotton, blue, size M", "$19.99", "50", "Apparel"];
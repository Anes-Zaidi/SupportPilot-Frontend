
// Currency enum
export enum Currency {
    DZD = 'DZD',
    USD = 'USD',
    EUR = 'EUR',
    GBP = 'GBP',
    JPY = 'JPY',
    CAD = 'CAD',
    AUD = 'AUD',
    CHF = 'CHF',
    CNY = 'CNY',
    INR = 'INR'
  }


// Product Management Types
export interface Product {
    id: number;
    name: string;
    description: string;
    category: string;
    picture?: string;
    price?: number;
    currency?: Currency;
    is_active?: boolean;
    stockId?: number;
    createdAt: string;
    variants?: VariantType[];
    product_variants?: ProductVariant[];
    business_id: string;
    author_id: string;
  }
  
  export interface ProductVariant {
    id: number;
    productId: number;
    description?: string;
    image?: string;
    price: number;
    currency?: Currency;
    quantity: number;
    is_active: boolean;
    color?: string;
    capacity?: string;
    createdAt: string;
    use_main_price?: boolean;
    variant_options: Variant[];
  }
  
  export interface VariantOption {
    id: number;
    variantId: number;
    optionTypeId: number;
    optionValueId: number;
    optionType: VariantOptionType;
    optionValue: VariantOptionValue;
  }
  
  export interface VariantOptionType {
    id: number;
    name: string;
    slug: string;
    productId: number;
  }
  
  
  export interface VariantOptionValue {
    id: number;
    value: string;
    optionTypeId: number;
  }
  
  // Form Types
  export interface ProductFormData {
    name: string;
    description: string;
    category: string;
    price: number;
    currency: Currency;
    author_id: string;
    variants: VariantType[];
  }
  
  export interface ProductRequest {
    name: string;
    description: string;
    category: string;
    price: number;
    currency: Currency;
    business_id: string;
    author_id: string;
    picture?: string;
  }
  
  export interface VariantType {
    enabled?: boolean;
    name: string;
    value: string[];
  }

  export type Variant = {
    name: string;
    value: string;
  };
  
  
  export interface CreateProductWithVariantsRequest {
    product: ProductRequest;
    variants: VariantType[];
  }

  export interface ProductVariantFormData {
    price: number;
    currency: Currency;
    quantity?: number;
    is_active: boolean;
    description?: string;
    use_main_price: boolean;
    variant_options?: Variant[];
  }
  
  export interface CreateProductVariantRequest {
    product_id?: string | number;
    business_id?: string | number;
    author_id?: string;
    variant_data: ProductVariantFormData;
  }

  export interface DeleteProductVariantRequest {
    product_variant_id?: string | number;
    product_id?: string | number;
    business_id?: string | number;
    author_id?: string;
  }

  export interface DeleteProductRequest {
    product_id?: string | number;
    business_id?: string | number;
    author_id?: string;
  }


  // Dynamic variant form data used by create/edit modals
  export interface DynamicVariantFormData {
    name?: string;
    description?: string;
    price: number;
    currency: Currency;
    quantity: number;
    is_active: boolean;
    use_main_price: boolean;
    variant_options: Variant[];
  }


  export interface UpdateProductVariantRequest {
  description?: string;
  price?: number;
  currency?: string;
  quantity?: number;
  is_active?: boolean;
  use_main_price?: boolean;
  variant_options?: { name: string; value: string }[];
  business_id: string | number;
  product_id: string | number;
  user_id: string;
  product_variant_id?: number
}


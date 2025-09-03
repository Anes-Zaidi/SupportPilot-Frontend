import { ProductFormData, CreateProductWithVariantsRequest, Currency, Product, VariantType } from "@/app/lib/types/products.types";
import { User } from "@/app/lib/types/types";

export const validateForm = (formData: ProductFormData, setErrors: (errors: { name?: string; description?: string; category?: string; price?: string; variants?: string }) => void): boolean => {
    const newErrors: { name?: string; description?: string; category?: string; price?: string; variants?: string } = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }
    if (!formData.category) {
      newErrors.category = "Category is required";
    }
    if (formData.price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    // Validate variants - require at least 2 enabled variants
    const enabledVariants = formData.variants.length;

    if (enabledVariants < 2) {
      newErrors.variants = "At least 2 variant types are required (e.g., Size + Color, or Size + Custom)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  export const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  export const handleCustomOptionKeyPress = 
  (e: React.KeyboardEvent,
  optionIndex: number,
  name: string,
  value: string,
  formData: ProductFormData,
  handleVariantChange: (name: string, value: any, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => void,
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (value.trim()) {
        handleCustomOptionChange(name, optionIndex, 'name', value, formData, handleVariantChange, setFormData);
      }
    }
  };


  export const handleSubmit = (e: React.FormEvent, formData: ProductFormData, onSubmit: (formData: ProductFormData) => void, onClose: () => void, setErrors: (errors: { name?: string; description?: string; category?: string; price?: string; variants?: string }) => void) => {
    e.preventDefault();
    if (validateForm(formData, setErrors )) {
      onSubmit(formData);
      onClose();
    }
  };

  export const handleVariantChange =
  (name: string,
  value: any,
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {
    setFormData(prev => ({
      ...prev,
      variants: [...prev.variants, {
        name: name,
        value: [value]
      }]
    }));
  }


  export const addCustomOption =
   (name: string,
    formData: ProductFormData,
  handleVariantChange: (name: string, value: any, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => void, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {
    const newOptions = [...formData.variants, { name: name, value: [] }];
    handleVariantChange(name, newOptions, setFormData);
  };

  export const removeCustomOption =
   (name: string, index: number, formData: ProductFormData, handleVariantChange: (name: string, value: any, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => void, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {
    const newOptions = formData.variants.filter((_, i) => i !== index);
    handleVariantChange(name, newOptions, setFormData);
  };

  export const handleCustomOptionChange = 
    (name: string,
    optionIndex: number,
    field: 'name' | 'values',
    value: any,
    formData: ProductFormData,
    handleVariantChange: (name: string, value: any, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => void,
    setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {

      const newOptions = [...formData.variants];
      newOptions[optionIndex] = {
        ...newOptions[optionIndex],
        [field]: value
      };
      handleVariantChange(name, newOptions, setFormData);
    };

  export const addCustomOptionValue = (optionIndex: number, formData: ProductFormData, handleVariantChange: (name: string, field: string, value: any, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => void, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {
    const newOptions = [...formData.variants];
    newOptions[optionIndex].value.push('');
    handleVariantChange('custom', 'options', newOptions, setFormData);
  };

  export const removeCustomOptionValue = (optionIndex: number, valueIndex: number, formData: ProductFormData, handleVariantChange: (name: string, field: string, value: any, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => void, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {
    const newOptions = [...formData.variants];
    newOptions[optionIndex].value = newOptions[optionIndex].value.filter((_, i) => i !== valueIndex);
    handleVariantChange('custom', 'options', newOptions, setFormData);
  };

  export const handleCustomOptionValueChange = (optionIndex: number, valueIndex: number, value: string, formData: ProductFormData, handleVariantChange: (name: string, field: string, value: any, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => void, setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>) => {
    const newOptions = [...formData.variants];
    newOptions[optionIndex].value[valueIndex] = value;
    handleVariantChange('custom', 'options', newOptions, setFormData);
  };



  export const handleAddProduct = (productData: ProductFormData, id: string, user: User, addProduct: (product: CreateProductWithVariantsRequest , user_id: string) => void) => {
    const variants: VariantType[] = [];
  
    productData.variants.forEach((option) => {
      variants.push({
        name: option.name,
        value: option.value
      });
    });

    const product_request: CreateProductWithVariantsRequest = {
      product: {
        name: productData.name,
        description: productData.description,
        category: productData.category,
        price: productData.price,
        currency: productData.currency,
        business_id: id as string,
        author_id: user?.id as string,
        picture: ""
      },
      variants: variants
    };
    addProduct(product_request , user?.id as string)
  };

  export const handleEditProduct = (product: Product , setEditingProduct : (obj : any)=> void , setShowAddModal : (state:boolean)=> void) => {
    setEditingProduct({
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      currency: product.currency || Currency.DZD,
      author_id: product.author_id,
      variants: product.variants
    });
    setShowAddModal(true);
  };

  export const handleDeleteProduct = (productId: number , deleteProduct : (txt : string)=>void) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(productId.toString());
    }
  };

  export const handleViewProduct = (productId: number , id: string) => {
    window.location.href = `/my-businesses/dashboard/${id}/products/${productId}`;
  };




import { useState, useEffect } from "react";
import { Currency, ProductFormData, VariantType } from "@/app/lib/types/products.types";
import { Categories } from "@/app/lib/types/categories.types";


// Product Form Modal Component
export default function ProductFormModal({ 
    isOpen, 
    onClose, 
    onSubmit, 
    initialData,
    user_id,
    variantTypes = []
  }: { 
    isOpen: boolean; 
    onClose: () => void; 
    onSubmit: (data: ProductFormData) => void;
    initialData?: ProductFormData;
    user_id: string;
    variantTypes?: VariantType[];
  }) {
    const [formData, setFormData] = useState<ProductFormData>({
      name: "",
      description: "",
      category: "",
      price: 0,
      currency: Currency.DZD,
      author_id: user_id,
      variants: []
    });
    const [errors, setErrors] = useState<{ name?: string; description?: string; category?: string; price?: string; currency?: string; variants?: string }>({});
    
    // Local state for managing variant types and their values
    const [variantTypesState, setVariantTypesState] = useState<VariantType[]>(variantTypes);
  
    useEffect(() => {
      if (initialData) {
        setFormData(initialData);
        // Parse existing variants to populate local state
        if (initialData.variants && Array.isArray(initialData.variants) && initialData.variants.length > 0) {
          console.log("initialData.variants", initialData.variants);
          // Ensure each variant has the correct structure
          setVariantTypesState(initialData.variants);
        } else {
          setVariantTypesState([]);
        }
      } else {
        setFormData({ 
          name: "", 
          description: "", 
          category: "", 
          price: 0, 
          currency: Currency.DZD,
          author_id: user_id,
          variants: []
        });
        setVariantTypesState([]);
      }
      setErrors({});
    }, [initialData, isOpen, user_id]);
  
    const validateForm = (): boolean => {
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

      // Validate variants - require at least one variant type
      if (variantTypesState.length === 0) {
        newErrors.variants = "At least one variant type is required";
      } else {
        // Check that each variant type has at least one value
        const invalidVariants = variantTypesState.filter(variant => 
          !variant.name.trim() || !variant.value || variant.value.length === 0
        );
        if (invalidVariants.length > 0) {
          newErrors.variants = "Each variant type must have a name and at least one value";
        }
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (validateForm()) {
        // Build variants array from local state - convert to Record<string, any[]>[] format
        const variants: VariantType[] = variantTypesState
          .filter((variant: VariantType) => variant.name.trim() && variant.value && variant.value.filter((v: string) => v.trim()).length > 0)
          .map((variant: VariantType) => ({
            name: variant.name.trim(),
            value: variant.value.filter((v: string) => v.trim())
          }));


        const finalFormData: ProductFormData = {
          ...formData,
          variants: variants
        };

        onSubmit(finalFormData);
        onClose();
      }
    };

    const addVariantType = () => {
      setVariantTypesState([...variantTypesState, { name: '', value: [''] }]);
    };

    const removeVariantType = (index: number) => {
      setVariantTypesState(variantTypesState.filter((_, i) => i !== index));
    };

    const updateVariantTypeName = (index: number, name: string) => {
      const newTypes = [...variantTypesState] as VariantType[];
      newTypes[index] = { ...newTypes[index], name };
      setVariantTypesState(newTypes);
    };

    const addVariantValue = (typeIndex: number) => {
      const newTypes = [...variantTypesState] as VariantType[];
      newTypes[typeIndex] = { 
        ...newTypes[typeIndex], 
        value: [...(newTypes[typeIndex].value || []), ''] 
      };
      setVariantTypesState(newTypes);
    };

    const removeVariantValue = (typeIndex: number, valueIndex: number) => {
      const newTypes = [...variantTypesState] as VariantType[];
      newTypes[typeIndex] = { 
        ...newTypes[typeIndex], 
        value: (newTypes[typeIndex].value || []).filter((_, i) => i !== valueIndex) 
      };
      setVariantTypesState(newTypes);
    };

    const updateVariantValue = (typeIndex: number, valueIndex: number, value: string) => {
      const newTypes = [...variantTypesState] as VariantType[];
      newTypes[typeIndex] = { 
        ...newTypes[typeIndex], 
        value: newTypes[typeIndex].value.map((v: string, i: number) => i === valueIndex ? value : v) 
      };
      setVariantTypesState(newTypes);
    };

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl mx-auto max-h-[95vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                {initialData ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-8">
            {/* Basic Product Information */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Basic Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full border-2 rounded-lg px-4 py-3 text-gray-800 text-base transition-colors ${
                      errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'
                    } focus:outline-none focus:ring-0`}
                    placeholder="Enter product name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-2 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>
  
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className={`w-full border-2 rounded-lg px-4 py-3 text-gray-800 text-base transition-colors ${
                      errors.category ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'
                    } focus:outline-none focus:ring-0`}
                  >
                    <option value="">Select a category</option>
                    {Categories.map((category) => (
                        <option key={category.key} value={category.key}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="text-red-500 text-sm mt-2 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.category}
                    </p>
                  )}
                </div>
              </div>
  
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className={`w-full border-2 rounded-lg px-4 py-3 text-gray-800 text-base transition-colors resize-none ${
                    errors.description ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'
                  } focus:outline-none focus:ring-0`}
                  placeholder="Describe your product..."
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.description}
                  </p>
                )}
              </div>
  
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price *
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    className={`w-full border-2 rounded-lg px-4 py-3 text-gray-800 text-base transition-colors ${
                      errors.price ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'
                    } focus:outline-none focus:ring-0`}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                  {errors.price && (
                    <p className="text-red-500 text-sm mt-2 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.price}
                    </p>
                  )}
                </div>
  
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Currency *
                  </label>
                  <select
                    value={formData.currency}
                    onChange={(e) => setFormData({ ...formData, currency: e.target.value as Currency })}
                    className={`w-full border-2 rounded-lg px-4 py-3 text-gray-800 text-base transition-colors ${
                      errors.currency ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'
                    } focus:outline-none focus:ring-0`}
                  >
                    {Object.values(Currency).map((currency) => (
                      <option key={currency} value={currency}>
                        {currency}
                      </option>
                    ))}
                  </select>
                  {errors.currency && (
                    <p className="text-red-500 text-sm mt-2 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.currency}
                    </p>
                  )}
                </div>
              </div>
            </div>
  
            {/* Variant Types and Values */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Variant Types & Values</h3>
              </div>
              <p className="text-gray-600 text-sm -mt-4 mb-4">Define the types of variations your product can have and their possible values.</p>
              
              {/* Variant Examples */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="text-sm font-semibold text-blue-800 mb-2">💡 Examples:</h4>
                <div className="text-sm text-blue-700 space-y-1">
                  <p><strong>iPhone 13:</strong> Color (Black, White, Blue) + Storage (128GB, 256GB, 512GB)</p>
                  <p><strong>T-Shirt:</strong> Size (S, M, L, XL) + Color (Red, Blue, Green)</p>
                  <p><strong>Laptop:</strong> Storage (256GB, 512GB, 1TB) + RAM (8GB, 16GB, 32GB) + Color (Silver, Space Gray)</p>
                </div>
              </div>
  
              {errors.variants && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <p className="text-red-700 text-sm font-medium">{errors.variants}</p>
                  </div>
                </div>
              )}
  
              {/* Variant Types List */}
              <div className="space-y-4">
                {variantTypesState.length > 0 && variantTypesState.map((variantType, typeIndex) => (
                  <div key={typeIndex} className="border-2 border-gray-100 rounded-xl p-6 bg-gradient-to-br from-purple-50 to-indigo-50">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-purple-600">{typeIndex + 1}</span>
                        </div>
                        <input
                          type="text"
                          value={variantType.name}
                          onChange={(e) => updateVariantTypeName(typeIndex, e.target.value)}
                          className="text-lg font-medium text-gray-800 bg-transparent border-none focus:outline-none focus:ring-0 placeholder-gray-500"
                          placeholder="Variant type name (e.g., Color, Size, Storage)"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeVariantType(typeIndex)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove variant type"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="space-y-3 bg-white rounded-lg p-4 border border-purple-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Possible values:</span>
                        <button
                          type="button"
                          onClick={() => addVariantValue(typeIndex)}
                          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-purple-600 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          Add Value
                        </button>
                      </div>
                      
                      {variantType.value?.map((value: string, valueIndex: number) => (
                        <div key={valueIndex} className="flex items-center space-x-3">
                          <input
                            type="text"
                            value={value}
                            onChange={(e) => updateVariantValue(typeIndex, valueIndex, e.target.value)}
                            className="flex-1 border-2 border-gray-200 rounded-lg px-3 py-2 text-gray-800 text-sm focus:border-purple-500 focus:outline-none focus:ring-0 transition-colors"
                            placeholder="Value (e.g., Black, 256GB, Large)"
                          />
                          <button
                            type="button"
                            onClick={() => removeVariantValue(typeIndex, valueIndex)}
                            className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Remove value"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      ))}
                      {(!variantType.value || variantType.value.length === 0) && (
                        <p className="text-xs text-gray-500 italic">Add at least one value for this variant type</p>
                      )}
                    </div>
                  </div>
                ))}
                
                {variantTypesState.length === 0 && (
                  <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No variant types defined</h3>
                    <p className="mt-1 text-sm text-gray-500">Add variant types to define how your product can vary.</p>
                  </div>
                )}
                
                <button
                  type="button"
                  onClick={addVariantType}
                  className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-purple-600 bg-purple-50 border-2 border-purple-200 rounded-lg hover:bg-purple-100 hover:border-purple-300 transition-colors"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Variant Type
                </button>
              </div>
            </div>
  
            {/* Form Actions */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 text-base font-medium text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 text-base font-medium text-white bg-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-700 hover:border-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
              >
                {initialData ? "Update Product" : "Create Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
  
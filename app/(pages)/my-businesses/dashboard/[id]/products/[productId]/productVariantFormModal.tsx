import { useState, useEffect } from "react";
import { Currency, Variant, VariantType } from "@/app/lib/types/products.types";

interface DynamicVariantFormData {
  price: number;
  currency: Currency;
  quantity: number;
  is_active: boolean;
  description?: string;
  use_main_price: boolean;
  variant_options: Variant[];
}

interface ProductVariantFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: DynamicVariantFormData) => void;
  initialData?: DynamicVariantFormData;
  productId?: string;
  variantTypes: VariantType[];
}

export default function ProductVariantFormModal({ 
  isOpen, 
  onClose, 
  onSubmit, 
  initialData,
  productId,
  variantTypes = [],
}: ProductVariantFormModalProps) {
  const [formData, setFormData] = useState<DynamicVariantFormData>({
    price: 0,
    currency: Currency.DZD,
    quantity: 0,
    is_active: true,
    description: "",
    use_main_price: true,
    variant_options: [],
  });
  const [errors, setErrors] = useState<{ price?: string; quantity?: string; currency?: string; variant_options?: string }>({});

  // The naming of the form data is consistent with the backend,
  //  It should allways match the CreateProductVariantRequest type

  useEffect(() => {
    if (initialData) {
      // Deduplicate incoming initialData by variant name
      const map = new Map<string, string>();
      initialData.variant_options.forEach(opt => map.set(opt.name, opt.value));
      const dedupedOptions: Variant[] = Array.from(map.entries()).map(([name, value]) => ({ name, value }));
      setFormData({ ...initialData, variant_options: dedupedOptions });
    } else {
      // Initialize unique variant options with empty values for each type
      const uniqueNames = Array.from(new Set(variantTypes.map(t => t.name)));
      const initialVariantOptions: Variant[] = uniqueNames.map(name => ({ name, value: "" }));

      setFormData({
        price: 0,
        currency: Currency.DZD,
        quantity: 0,
        is_active: true,
        description: "",
        use_main_price: true,
        variant_options: initialVariantOptions,
      });
    }
    setErrors({});
  }, [initialData, isOpen, variantTypes]);

  const validateForm = (): boolean => {
    const newErrors: { price?: string; quantity?: string; currency?: string; variant_options?: string } = {};
    
    if (formData.price < 0) {
      newErrors.price = "Price must be non-negative";
    }
    if (formData.quantity < 0) {
      newErrors.quantity = "Quantity must be non-negative";
    }

    // Validate that all variant options are selected
    const unselectedOptions = formData.variant_options
      .filter((option) => !option.value)
      .map((option) => option.name);
    
    if (unselectedOptions.length > 0) {
      newErrors.variant_options = `Please select values for: ${unselectedOptions.join(", ")}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("formData", formData); // variants have a value here 
      onSubmit(formData);
      onClose();
    }
  };

  const handleVariantOptionChange = (variantTypeName: string, value: string) => {
    setFormData(prev => {
      // Build a name->value map to ensure uniqueness by name
      const map = new Map<string, string>();
      prev.variant_options.forEach(opt => map.set(opt.name, opt.value));
      map.set(variantTypeName, value);

      // Preserve only options for the variant types that exist (dedupe by name)
      const allowedNames = new Set(variantTypes.map(t => t.name));
      const deduped: Variant[] = [];
      map.forEach((val, name) => {
        if (allowedNames.has(name)) deduped.push({ name, value: val });
      });

      // Ensure stable order as in variantTypes
      const ordered = Array.from(allowedNames).map(name => {
        const val = map.get(name) ?? "";
        return { name, value: val } as Variant;
      });

      return { ...prev, variant_options: ordered };
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl text-gray-800 font-bold mb-4">
          {initialData ? "Edit Variant" : "Add New Variant"}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Dynamic Variant Options */}
          {variantTypes.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-700">Variant Options</h3>
              {variantTypes.map((variantType : VariantType, index: number) => (
                <div key={index}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {variantType.name} *
                  </label>
                  <select
                    value={formData.variant_options.find(option => option.name === variantType.name)?.value || ""}
                    onChange={(e) => handleVariantOptionChange(variantType.name, e.target.value)}
                    className={`w-full border rounded-lg px-3 py-2 text-sm ${
                      errors.variant_options ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-2 focus:ring-blue-500 text-gray-800 focus:border-transparent`}
                    required
                  >
                    <option value="">Select {variantType.name}</option>
                    {variantType.value.map((value: string, index: number) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              {errors.variant_options && (
                <p className="text-red-500 text-xs mt-1">{errors.variant_options}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={2}
              className="w-full border border-gray-300 text-gray-800 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter variant description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price *
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                className={`w-full border rounded-lg px-3 py-2 text-sm ${
                  errors.price ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-blue-500  text-gray-800 focus:border-transparent`}
                placeholder="0.00"
                disabled={formData.use_main_price}
              />
              {errors.price && (
                <p className="text-red-500 text-xs mt-1">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Currency *
              </label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value as Currency })}
                className={`w-full border rounded-lg px-3 py-2 text-sm ${
                  errors.currency ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-blue-500 text-gray-800 focus:border-transparent`}
                disabled={formData.use_main_price}
              >
                {Object.values(Currency).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
              {errors.currency && (
                <p className="text-red-500 text-xs mt-1">{errors.currency}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity *
            </label>
            <input
              type="number"
              min="0"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
              className={`w-full border rounded-lg px-3 py-2 text-sm ${
                errors.quantity ? 'border-red-500' : 'border-gray-300'
              } focus:ring-2 focus:ring-blue-500  text-gray-800 focus:border-transparent`}
              placeholder="0"
            />
            {errors.quantity && (
              <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>
            )}
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
              Active variant
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="useMainPrice"
              checked={formData.use_main_price}
              onChange={(e) => setFormData({ ...formData, use_main_price: e.target.checked })}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="useMainPrice" className="ml-2 block text-sm text-gray-900">
              Use main product price
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {initialData ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
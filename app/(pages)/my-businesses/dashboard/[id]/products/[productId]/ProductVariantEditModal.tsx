"use client";
import { useEffect, useMemo, useState } from "react";
import { Currency, DynamicVariantFormData, Variant, VariantType } from "@/app/lib/types/products.types";

interface ProductVariantEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: DynamicVariantFormData) => void;
  initialData?: Partial<DynamicVariantFormData> & { id?: number };
  variantTypes: VariantType[];
}

export default function ProductVariantEditModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  variantTypes = [],
}: ProductVariantEditModalProps) {
  const [formData, setFormData] = useState<DynamicVariantFormData>({
    description: "",
    price: 0,
    currency: Currency.DZD,
    quantity: 0,
    is_active: true,
    use_main_price: true,
    variant_options: [],
  });

  const [errors, setErrors] = useState<{ price?: string; quantity?: string; variant_options?: string }>(
    {}
  );

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      // Deduplicate variant options by name
      const map = new Map<string, string>();
      (initialData.variant_options || []).forEach((opt) => map.set(opt.name, opt.value));
      const dedupedOptions: Variant[] = Array.from(map.entries()).map(([name, value]) => ({ name, value }));
      setFormData((prev) => ({
        ...prev,
        description: initialData.description ?? prev.description,
        price: initialData.price ?? prev.price,
        currency: initialData.currency ?? prev.currency,
        quantity: initialData.quantity ?? prev.quantity,
        is_active: initialData.is_active ?? prev.is_active,
        use_main_price: initialData.use_main_price ?? true,
        variant_options: dedupedOptions.length
          ? dedupedOptions
          : variantTypes.map((t) => ({ name: t.name, value: "" })),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        variant_options: variantTypes.map((t) => ({ name: t.name, value: "" })),
      }));
    }
    setErrors({});
  }, [initialData, isOpen, variantTypes]);

  const validate = () => {
    const next: typeof errors = {};
    if (!formData.use_main_price && formData.price < 0) next.price = "Price must be non-negative";
    if (formData.quantity < 0) next.quantity = "Quantity must be non-negative";
    const unselected = formData.variant_options.filter((o) => !o.value).map((o) => o.name);
    if (unselected.length > 0) next.variant_options = `Please select values for: ${unselected.join(", ")}`;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
    onClose();
  };

  const setVariantValue = (variantTypeName: string, value: string) => {
    setFormData((prev) => {
      const map = new Map<string, string>();
      prev.variant_options.forEach((opt) => map.set(opt.name, opt.value));
      map.set(variantTypeName, value);
      const allowed = new Set(variantTypes.map((t) => t.name));
      const ordered = Array.from(allowed).map((name) => ({ name, value: map.get(name) ?? "" }));
      return { ...prev, variant_options: ordered };
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto text-gray-800">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">Edit Variant</h2>
          <p className="mt-1 text-sm text-gray-500">Update variant details like pricing, availability, and option values. Changes will apply to this specific variant only.</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe this variant"
              />
              <p className="mt-1 text-xs text-gray-500">Optional: briefly describe what sets this variant apart.</p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Use main product price</label>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.use_main_price}
                  onChange={(e) => setFormData({ ...formData, use_main_price: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">Use main price by default</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">Enable to inherit the product price. Disable to set a custom price for this variant.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                className={`w-full border rounded-lg px-3 py-2 text-sm ${
                  errors.price ? 'border-red-500' : formData.use_main_price ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' : 'border-gray-300'
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                placeholder="0.00"
                disabled={formData.use_main_price}
              />
              {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
              {!errors.price && !formData.use_main_price && (
                <p className="mt-1 text-xs text-gray-500">Set a custom price if this variant differs from the main product price.</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value as Currency })}
                className={`w-full border rounded-lg px-3 py-2 text-sm ${
                  formData.use_main_price ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed' : 'border-gray-300'
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                disabled={formData.use_main_price}
              >
                {Object.values(Currency).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {!formData.use_main_price && (
                <p className="mt-1 text-xs text-gray-500">Choose the currency for the custom price.</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input
                type="number"
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                className={`w-full border rounded-lg px-3 py-2 text-sm ${
                  errors.quantity ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                placeholder="0"
              />
              {errors.quantity && <p className="text-xs text-red-500 mt-1">{errors.quantity}</p>}
              {!errors.quantity && (
                <p className="mt-1 text-xs text-gray-500">Available stock quantity for this variant.</p>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Variant Options</label>
              <p className="mb-2 text-xs text-gray-500">Select a value for each option to fully specify this variant.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {variantTypes.map((vt) => (
                  <div key={vt.name}>
                    <label className="block text-xs font-medium text-gray-600 mb-1">{vt.name}</label>
                    <select
                      value={formData.variant_options.find((o) => o.name === vt.name)?.value || ''}
                      onChange={(e) => setVariantValue(vt.name, e.target.value)}
                      className={`w-full border rounded-lg px-3 py-2 text-sm ${
                        errors.variant_options ? 'border-red-500' : 'border-gray-300'
                      } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                    >
                      <option value="">Select {vt.name}</option>
                      {vt.value.map((val) => (
                        <option key={val} value={val}>
                          {val}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              {errors.variant_options && (
                <p className="text-xs text-red-500 mt-1">{errors.variant_options}</p>
              )}
            </div>
            <div className="md:col-span-2 flex items-center">
              <input
                type="checkbox"
                id="isActiveEdit"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="isActiveEdit" className="ml-2 text-sm text-gray-900">
                Active variant
              </label>
              <span className="ml-2 text-xs text-gray-500">Uncheck to make this variant unavailable for purchase.</span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}



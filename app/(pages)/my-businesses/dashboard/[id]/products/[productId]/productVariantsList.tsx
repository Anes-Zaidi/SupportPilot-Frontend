"use client"
import { Product, ProductVariant } from "@/app/lib/types/products.types";
import { FaCheck, FaEdit, FaPlus, FaTimes, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";
import { FaBox } from "react-icons/fa6";
import { User } from "@/app/lib/types/types";

interface ProductVariantsListProps {    
    product: Product;
    handleToggleVariantStatus: (variantId: string, currentStatus: boolean) => void;
    isTogglingVariantStatus: boolean;
    handleEditVariant: (variant: ProductVariant, setEditingVariant: (editingVariant: ProductVariant) => void, setShowAddVariantModal: (showAddVariantModal: boolean) => void) => void;
    isUpdatingVariant: boolean;
    isDeletingVariant: boolean;
    setEditingVariant: (editingVariant: ProductVariant) => void;
    setShowAddVariantModal: (showAddVariantModal: boolean) => void;
    handleDeleteVariant: (variantId: number, product: Product, user: User, id: string, productId: number, setIsDeletingVariant: (isDeletingVariant: boolean) => void, setShowAddVariantModal: (showAddVariantModal: boolean) => void) => void;
    isAddingVariant: boolean;
    user: User;
    id: number;
    productId: number;
    setIsDeletingVariant: (isDeletingVariant: boolean) => void;
}

export default function ProductVariantsList(
    {product,
    handleToggleVariantStatus,
    isTogglingVariantStatus,
    handleEditVariant,
    isUpdatingVariant,
    isDeletingVariant,
    setEditingVariant,
    setShowAddVariantModal,
    handleDeleteVariant,
    isAddingVariant,
    user,
    id,
    productId,
    setIsDeletingVariant
    }: ProductVariantsListProps) {
    return (
        <>
        {product.product_variants && product.product_variants.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Variant Type
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Values
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {product.product_variants.map((variant: ProductVariant, index: number) => (
                     <tr key={index} className="hover:bg-gray-50">
                       <td className="px-6 py-4">
                         <div className="text-sm font-medium text-gray-900 capitalize">
                           {variant.description || 'Variant'}
                         </div>
                       </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {(Array.isArray((variant as any).variant_options)
                              ? (variant as any).variant_options.map((opt: any) => opt.value)
                              : Array.isArray((variant as any).options)
                              ? (variant as any).options.map((opt: any) => opt.optionValue?.value)
                              : []
                            ).filter(Boolean).map((value: string, valueIndex: number) => (
                              <span
                                key={valueIndex}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                              >
                                {value}
                              </span>
                            ))}
                          </div>
                        </td>
                       <td className="px-6 py-4">
                         <div className="flex items-center gap-2">
                           <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${
                             variant.is_active 
                               ? 'bg-green-100 text-green-800' 
                               : 'bg-gray-100 text-gray-800'
                           }`}>
                             {variant.is_active ? (
                               <>
                                 <FaCheck className="w-3 h-3 mr-1" />
                                 Active
                               </>
                             ) : (
                               <>
                                 <FaTimes className="w-3 h-3 mr-1" />
                                 Inactive
                               </>
                             )}
                           </span>
                           <button
                             onClick={() => handleToggleVariantStatus(variant.id.toString(), variant.is_active)}
                             className={`p-1 rounded transition-colors ${
                               variant.is_active 
                                 ? 'text-green-600 hover:text-green-800' 
                                 : 'text-gray-400 hover:text-gray-600'
                             }`}
                             title={variant.is_active ? 'Deactivate variant' : 'Activate variant'}
                             disabled={isTogglingVariantStatus}
                           >
                             {variant.is_active ? (
                               <FaToggleOn className="w-4 h-4" />
                             ) : (
                               <FaToggleOff className="w-4 h-4" />
                             )}
                           </button>
                         </div>
                       </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditVariant(variant, setEditingVariant, setShowAddVariantModal)}
                            disabled={isUpdatingVariant || isDeletingVariant}
                            className="text-gray-600 hover:text-gray-900 p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Edit variant"
                          >
                            {isUpdatingVariant ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                            ) : (
                              <FaEdit className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            onClick={() => handleDeleteVariant(variant.id, product, user as User, id.toString(), productId, setIsDeletingVariant, setShowAddVariantModal)}
                            disabled={isDeletingVariant || isUpdatingVariant}
                            className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Delete variant"
                          >
                            {isDeletingVariant ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                            ) : (
                              <FaTrash className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <FaBox className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No variants</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by creating your first variant.
              </p>
              <div className="mt-6">
                <button
                  onClick={() => setShowAddVariantModal(true)}
                  disabled={isAddingVariant}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAddingVariant ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Adding...
                    </>
                  ) : (
                    <>
                      <FaPlus className="w-4 h-4 mr-2" />
                      Add Variant
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </>
    )
}
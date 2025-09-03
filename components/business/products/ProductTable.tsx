"use client";

import { FaBox, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { StatusBadge } from "../shared";
import type { Product } from "@/app/lib/types/products.types";
import type { Categories, Category } from "@/app/lib/types/categories.types";

interface ProductTableProps {
  products: Product[];
  onProductClick?: (product: Product) => void;
  onProductEdit?: (product: Product) => void;
  onProductDelete?: (product: Product) => void;
  onProductView?: (product: Product) => void;
}

export default function ProductTable({
  products,
  onProductClick,
  onProductEdit,
  onProductDelete,
  onProductView
}: ProductTableProps) {
  const handleRowClick = (product: Product, e: React.MouseEvent) => {
    // Don't trigger row click if clicking on action buttons
    if ((e.target as HTMLElement).closest('.action-button')) {
      return;
    }
    onProductClick?.(product);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price Range
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Variants
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => {
              // Calculate stats
              const activeVariants = product.product_variants ? 
                product.product_variants.filter((v: any) => v.is_active).length : 0;
              
              const totalQuantity = (product.product_variants || []).reduce((sum: number, v: any) => {
                const q = typeof v.quantity === 'number' ? v.quantity : parseInt(v.quantity || '0');
                return sum + (Number.isNaN(q) ? 0 : q);
              }, 0);

              const prices = (product.product_variants || []).map((v: any) => Number(v.price)).filter((n: number) => !Number.isNaN(n));
              const priceRange = prices.length > 0
                ? `${product.currency || 'USD'} ${Math.min(...prices)} - ${product.currency || 'USD'} ${Math.max(...prices)}`
                : product.price ? `${product.currency || 'USD'} ${product.price}` : "No pricing";

              // Get category info
              const category = Categories?.find((c: Category) => c.key === product.category);

              return (
                <tr
                  key={product.id}
                  onClick={onProductClick ? (e) => handleRowClick(product, e) : undefined}
                  className={`hover:bg-gray-50 transition-colors ${onProductClick ? 'cursor-pointer' : ''}`}
                >
                  {/* Product */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaBox className="text-gray-500 w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {product.description}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-gray-900">
                      {category && (
                        <>
                          <span>{category.icon}</span>
                          <span>{category.name}</span>
                        </>
                      )}
                    </div>
                  </td>

                  {/* Price Range */}
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{priceRange}</div>
                  </td>

                  {/* Variants */}
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {product.product_variants?.length || 0}
                    </div>
                    <div className="text-xs text-gray-500">
                      {activeVariants} active
                    </div>
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{totalQuantity}</div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <StatusBadge 
                      status={activeVariants > 0 ? "active" : "inactive"}
                    />
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      {onProductView && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onProductView(product);
                          }}
                          className="action-button p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                          title="View details"
                        >
                          <FaEye className="w-4 h-4" />
                        </button>
                      )}
                      {onProductEdit && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onProductEdit(product);
                          }}
                          className="action-button p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
                          title="Edit product"
                        >
                          <FaEdit className="w-4 h-4" />
                        </button>
                      )}
                      {onProductDelete && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onProductDelete(product);
                          }}
                          className="action-button p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          title="Delete product"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

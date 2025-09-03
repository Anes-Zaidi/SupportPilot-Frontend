"use client";

import { FaBox, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { Card, StatusBadge } from "../shared";
import type { Product } from "@/app/lib/types/products.types";
import { Categories, Category } from "@/app/lib/types/categories.types";

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  onView?: (product: Product) => void;
  onClick?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onEdit,
  onDelete,
  onView,
  onClick
}: ProductCardProps) {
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

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger card click if clicking on action buttons
    if ((e.target as HTMLElement).closest('.action-button')) {
      return;
    }
    onClick?.(product);
  };

  return (
    <Card 
      hover 
      onClick={onClick ? () => handleCardClick : undefined}
      className={onClick ? "cursor-pointer" : ""}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          {/* Product Icon */}
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FaBox className="text-gray-500 w-5 h-5" />
          </div>
          
          {/* Product Info */}
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
            <p className="text-sm text-gray-600 line-clamp-2 mt-1">{product.description}</p>
            
            {/* Category */}
            {category && (
              <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Status Badge */}
        <StatusBadge 
          status={activeVariants > 0 ? "active" : "inactive"}
          className="flex-shrink-0"
        />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500">Price Range</p>
          <p className="text-sm font-medium text-gray-900 truncate">{priceRange}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Variants</p>
          <p className="text-sm font-medium text-gray-900">
            {product.product_variants?.length || 0} ({activeVariants} active)
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Total Stock</p>
          <p className="text-sm font-medium text-gray-900">{totalQuantity}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Created</p>
          <p className="text-sm font-medium text-gray-900">
            {new Date(product.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Actions */}
      {(onView || onEdit || onDelete) && (
        <div className="flex items-center justify-end gap-2 pt-4 border-t border-gray-100">
          {onView && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onView(product);
              }}
              className="action-button p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
              title="View details"
            >
              <FaEye className="w-4 h-4" />
            </button>
          )}
          {onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(product);
              }}
              className="action-button p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
              title="Edit product"
            >
              <FaEdit className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(product);
              }}
              className="action-button p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              title="Delete product"
            >
              <FaTrash className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </Card>
  );
}

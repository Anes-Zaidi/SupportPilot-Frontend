"use client";

import { useState } from "react";
import { FaSearch, FaFilter, FaTh, FaList } from "react-icons/fa";
import ProductCard from "./ProductCard";
import ProductTable from "./ProductTable";
import { Button } from "../shared";
import type { Product } from "@/app/lib/types/products.types";

interface ProductsGridProps {
  products: Product[];
  isLoading?: boolean;
  onProductClick?: (product: Product) => void;
  onProductEdit?: (product: Product) => void;
  onProductDelete?: (product: Product) => void;
  onProductView?: (product: Product) => void;
}

export default function ProductsGrid({
  products,
  isLoading = false,
  onProductClick,
  onProductEdit,
  onProductDelete,
  onProductView
}: ProductsGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [sortBy, setSortBy] = useState<"name" | "created_at" | "price">("name");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!matchesSearch) return false;

      if (filterStatus === "all") return true;
      
      const activeVariants = product.product_variants ? 
        product.product_variants.filter((v: any) => v.is_active).length : 0;
      
      return filterStatus === "active" ? activeVariants > 0 : activeVariants === 0;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "created_at":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "price":
          const aPrice = a.price || 0;
          const bPrice = b.price || 0;
          return aPrice - bPrice;
        default:
          return 0;
      }
    });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {/* Loading skeleton */}
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200 rounded-lg mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-gray-200 h-48 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters and Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center flex-1">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as "all" | "active" | "inactive")}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "name" | "created_at" | "price")}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="name">Sort by Name</option>
              <option value="created_at">Sort by Date</option>
              <option value="price">Sort by Price</option>
            </select>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <Button
            variant={viewMode === "grid" ? "primary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("grid")}
            icon={<FaTh />}
            className="!px-3 !py-2"
          />
          <Button
            variant={viewMode === "table" ? "primary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("table")}
            icon={<FaList />}
            className="!px-3 !py-2"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          Showing {filteredProducts.length} of {products.length} products
        </span>
        {searchTerm && (
          <span>
            Results for "{searchTerm}"
          </span>
        )}
      </div>

      {/* Products Display */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductClick}
              onEdit={onProductEdit}
              onDelete={onProductDelete}
              onView={onProductView}
            />
          ))}
        </div>
      ) : (
        <ProductTable
          products={filteredProducts}
          onProductClick={onProductClick}
          onProductEdit={onProductEdit}
          onProductDelete={onProductDelete}
          onProductView={onProductView}
        />
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <FaSearch className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm ? "No products found" : "No products match your filters"}
          </h3>
          <p className="text-gray-600">
            {searchTerm 
              ? `Try adjusting your search term "${searchTerm}"` 
              : "Try changing your filter criteria"
            }
          </p>
          {(searchTerm || filterStatus !== "all") && (
            <Button
              variant="secondary"
              onClick={() => {
                setSearchTerm("");
                setFilterStatus("all");
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { FaPlus, FaBox } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { User } from "@/app/lib/types/types";
import { PublicSupabaseClient } from "@/app/lib/supabase";
import { ProductFormData, Product, VariantType } from "@/app/lib/types/products.types";
import { addProduct } from "@/app/lib/api";
import ProductFormModal from "./formModal";
import { 
  BusinessLayout, 
  Card, 
  EmptyState, 
  LoadingSpinner, 
  Button,
  ProductsGrid
} from "@/components/business";

export default function ProductsPage() {
  const { t } = useTranslation('common');
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [variantTypes, setVariantTypes] = useState<VariantType[]>([]);

  const handleCreateProduct = async (data: ProductFormData) => {
    if (!user || !id) return;
    
    const request = {
      product: {
        name: data.name,
        description: data.description,
        category: data.category,
        price: data.price,
        currency: data.currency,
        business_id: String(id),
        author_id: user.id,
      },
      variants: data.variants || [],
    };
    
    const res = await addProduct(request as any, user.id);
    if (res.success) {
      setShowAddModal(false);
      await fetchProducts();
    }
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await PublicSupabaseClient
        .from("product")
        .select("*")
        .eq("business_id", id as string);

      const baseProducts = (response.data as Product[]) || [];

      // Fetch product variants
      const productIds = baseProducts.map((p) => p.id);
      let variantsByProductId: Record<number, any[]> = {};
      
      if (productIds.length > 0) {
        const pv = await PublicSupabaseClient
          .from("product_variant")
          .select("id, product_id, price, currency, quantity, is_active")
          .in("product_id", productIds as any);
        
        const rows = pv.data || [];
        variantsByProductId = rows.reduce((acc: Record<number, any[]>, v: any) => {
          const pid = v.product_id as number;
          if (!acc[pid]) acc[pid] = [];
          acc[pid].push(v);
          return acc;
        }, {});
      }

      const withVariants = baseProducts.map((p) => ({
        ...p,
        product_variants: variantsByProductId[p.id] || [],
      }));

      setProducts(withVariants);

      if (response.error) {
        console.error("Error fetching products:", response.error);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await PublicSupabaseClient.auth.getUser();
      setUser(data.user);
    };
    fetchUser().catch((error) => {
      console.error("Error fetching user:", error);
    });
  }, []);

  useEffect(() => {
    if (id) {
      fetchProducts();
    }
  }, [id]);

  const handleProductClick = (product: Product) => {
    router.push(`/my-businesses/dashboard/${id}/products/${product.id}`);
  };

  return (
    <BusinessLayout
      title="Products"
      subtitle="Manage your product catalog and inventory"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Products" }
      ]}
      headerAction={
        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          icon={<FaPlus />}
        >
          Add Product
        </Button>
      }
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-7xl mx-auto">
        {isLoading ? (
          <Card className="text-center py-12">
            <LoadingSpinner size="lg" text="Loading products..." />
          </Card>
        ) : products.length === 0 ? (
          <Card>
            <EmptyState
              icon={<FaBox />}
              title="No Products Yet"
              description="Start building your product catalog. Add products with variants, pricing, and inventory tracking to get started."
              action={
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setShowAddModal(true)}
                  icon={<FaPlus />}
                >
                  Add Your First Product
                </Button>
              }
            />
          </Card>
        ) : (
          <Card padding="lg">
            <ProductsGrid
              products={products}
              isLoading={isLoading}
              onProductClick={handleProductClick}
              onProductEdit={(product) => {
                // Handle edit - could open edit modal
                console.log("Edit product:", product);
              }}
              onProductDelete={(product) => {
                // Handle delete - could show confirmation dialog
                console.log("Delete product:", product);
              }}
              onProductView={handleProductClick}
            />
          </Card>
        )}
      </div>

      {/* Add Product Modal */}
      <ProductFormModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleCreateProduct}
        user_id={user?.id || ""}
        variantTypes={variantTypes}
      />
    </BusinessLayout>
  );
}
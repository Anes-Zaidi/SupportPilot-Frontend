"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { FaPlus, FaEdit, FaTrash, FaArrowLeft, FaBox, FaBars, FaExclamationTriangle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Sidebar from "@/components/SideBar";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Avatar from "@/components/avatar";
import Breadcrumbs from "@/components/Breadcrumbs";
import { User } from "@/app/lib/types/types";
import { 
  Currency,
  Product, 
  ProductVariant,
  VariantType,
  ProductFormData,
  ProductVariantFormData,
  UpdateProductVariantRequest
} from "@/app/lib/types/products.types";
import { ToogleActiveProductVariant, updateProductVariant, deleteProductVariant, createProductVariant } from "@/app/lib/api";
import ProductVariantFormModal from "./productVariantFormModal";
import ProductVariantEditModal from "./ProductVariantEditModal";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import ProductFormModal from "../formModal";
import { fetchProduct,
  handleUpdateProduct,
  handleDeleteProduct} from "./util";
import { createDebouncedStatusToggle } from "@/app/lib/utils/debouncedToggle";
import ProductVariantsList from "./productVariantsList";





function ProductDetail() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { id, productId } = useParams();
  
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showAddVariantModal, setShowAddVariantModal] = useState(false);
  const [showEditVariantModal, setShowEditVariantModal] = useState(false);
  const [showEditProductModal, setShowEditProductModal] = useState(false);
  const [showDeleteWarning, setShowDeleteWarning] = useState(false);
  const [editingVariant, setEditingVariant] = useState<any>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAddingVariant, setIsAddingVariant] = useState(false);
  const [isUpdatingVariant, setIsUpdatingVariant] = useState(false);
  const [isDeletingVariant, setIsDeletingVariant] = useState(false);
  const [isUpdatingProduct, setIsUpdatingProduct] = useState(false);
  const [isDeletingProduct, setIsDeletingProduct] = useState(false);
  const [isTogglingVariantStatus, setIsTogglingVariantStatus] = useState(false);
  const [variantTypes, setVariantTypes] = useState<VariantType[]>([]);
  const [productVariants, setProductVariants] = useState<ProductVariant[]>([]);

  // Wrapper function to match the expected signature
  const toggleVariantStatusWrapper = async (product_variant_id: string, product_id: string, business_id: string, author_id: string, is_active: boolean) => {
    return await ToogleActiveProductVariant(product_variant_id, product_id, business_id, author_id, is_active);
  };

  // Debounced toggle function for variants
  const debouncedToggleVariantStatus = createDebouncedStatusToggle(
    toggleVariantStatusWrapper,
    (updater) => {
      setProduct(prevProduct=> {
        if (!prevProduct) return prevProduct;
        return {
          ...prevProduct,
          variants: updater(prevProduct.variants || []) as VariantType[]
        };
      });
    },
    (variants, variantId) => variants.find((variant: any) => variant.id.toString() === variantId),
    (variant: any, isActive) => ({ ...variant, is_active: isActive }),
    setIsTogglingVariantStatus,
    500
  );

  const handleToggleVariantStatus = (variantId: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    
    // Optimistically update the UI
    setProduct(prevProduct => {
      if (!prevProduct) return prevProduct;
      return {
        ...prevProduct,
        variants: prevProduct.variants
      };
    });
    
    // Call the debounced function
    debouncedToggleVariantStatus(variantId, productId as string, id as string, user!.id, newStatus);
  };

  // Responsive effect
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      if (width >= 1024) {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Get user
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentSupabaseUser();
      setUser(user);
      if (user) {
        fetchProduct(
          productId as string,
          id as string, user.id,
          setIsLoading,
          setProduct,
          setVariantTypes
        );
      }
    };
    fetchUser().catch((error) => {
      console.error("Error fetching user:", error);
    })
  }, []);


  const handleBackToProducts = (id: string) => {
    router.push(`/my-businesses/dashboard/${id}/products`);
  };


  const handleUpdateVariant = async (variantData: ProductVariantFormData, product: Product, editingVariant: any, user: User, id: string, productId: string, setIsUpdatingVariant: (isUpdatingVariant: boolean) => void, setShowAddVariantModal: (showAddVariantModal: boolean) => void) => {
    if (product && editingVariant && user) {
      setIsUpdatingVariant(true);
      try {
        // Find the variant to update
        const variantToUpdate = product.variants?.find((v: VariantType) => 
          v.name.toString() === editingVariant.name?.toString()
        );

        
        if (variantToUpdate) {
          const updateData: UpdateProductVariantRequest = {
            description: variantData.description,
            price: variantData.price,
            currency: variantData.currency,
            quantity: variantData.quantity,
            is_active: variantData.is_active,
            business_id: id as string,
            product_id: productId as string,
            user_id: user.id,
            product_variant_id: editingVariant.id
          };
          
          const response = await updateProductVariant(
            updateData
            );
          if (response.success) {
            // Refresh the product data to show the updated variant
          await fetchProduct(productId as string, id as string, user.id, setIsLoading, setProduct, setVariantTypes);
            setShowAddVariantModal(false);
            setEditingVariant(null);
          } else {
            console.error("Error updating variant:", response.error);
          }
        }
      } catch (error) {
        console.error("Error updating variant:", error);
      } finally {
        setIsUpdatingVariant(false);
      }
    }
  };


  const handleEditVariant = (
    variant: any,
    setEditingVariant: (editingVariant: any) => void,
    _setShowAddVariantModal: (showAddVariantModal: boolean) => void
  ) => {
    // Prefer new API shape: variant.variant_options = [{ name, value }]
    let mappedVariantOptions: { name: string; value: string }[] = [];
    if (Array.isArray(variant.variant_options)) {
      mappedVariantOptions = variant.variant_options.map((opt: any) => ({
        name: String(opt.name),
        value: String(opt.value),
      }));
    } else if (Array.isArray(variant.options)) {
      // Fallback to legacy nested shape
      mappedVariantOptions = variant.options.map((opt: any) => ({
        name: opt.optionType?.name || "",
        value: opt.optionValue?.value || "",
      }));
    }

    // Align and order by available variantTypes from product.variants
    const orderedNames: string[] = (product?.variants || []).map((vt: any) => vt.name);
    const nameToValue = new Map<string, string>();
    mappedVariantOptions.forEach((o) => nameToValue.set(o.name, o.value));
    mappedVariantOptions = orderedNames.map((name) => ({ name, value: nameToValue.get(name) || "" }));

    setEditingVariant({
      id: variant.id,
      description: variant.description || "",
      price: typeof variant.price === 'number' ? variant.price : parseFloat(variant.price || '0'),
      currency: (variant.currency as any) || Currency.DZD,
      quantity: typeof variant.quantity === 'number' ? variant.quantity : parseInt(variant.quantity || '0'),
      is_active: variant.is_active,
      use_main_price: true,
      variant_options: mappedVariantOptions,
    });
    setShowEditVariantModal(true);
  };


  const handleDeleteVariant = async (variantId: number, product: Product, user: User, id: string, productId: number, setIsDeletingVariant: (isDeletingVariant: boolean) => void, setShowAddVariantModal: (showAddVariantModal: boolean) => void) => {
    if (product && user && confirm("Are you sure you want to delete this variant?")) {
      setIsDeletingVariant(true);
      try {
        const response = await deleteProductVariant(variantId, productId, parseInt(id), user.id);
        if (response.success) {
          // Refresh the product data to show the updated variants
          await fetchProduct(productId.toString(), id as string, user.id, setIsLoading, setProduct, setVariantTypes);
          router.push(`/my-businesses/dashboard/${id}/products`);
        } else {
          console.error("Error deleting variant:", response.error);
        }
      } catch (error) {
        console.error("Error deleting variant:", error);
      } finally {
        setIsDeletingVariant(false);
      }
    }
  };


  const handleSubmitProductVariant = async (data: ProductVariantFormData) => {
    await createProductVariant(productId as string, id as string, user?.id as string, data).then(() => {
      setShowAddVariantModal(false);
      setEditingVariant(null);
      fetchProduct(productId as string, id as string, user?.id as string, setIsLoading, setProduct, setVariantTypes)
    });
  }

  const handleSubmitEditProductVariant = async (data: ProductVariantFormData) => {
    if (!product || !editingVariant || !user) return;
    // Reuse existing update handler by shaping data to ProductVariantFormData
    const payload: UpdateProductVariantRequest = {
      description: data.description || "",
      price: data.price,
      currency: data.currency as Currency,
      quantity: data.quantity,
      is_active: data.is_active,
      use_main_price: data.use_main_price,
      variant_options: data.variant_options || [],
      business_id: id as string,
      product_id: productId as string,
      user_id: user?.id as string
    }
    await updateProductVariant(payload).then(() => {
      setShowEditVariantModal(false);
      setEditingVariant(null);
      fetchProduct(productId as string, id as string, user?.id as string, setIsLoading, setProduct, setVariantTypes);
    });
    setEditingVariant(null);
    await fetchProduct(productId as string, id as string, user?.id as string, setIsLoading, setProduct, setVariantTypes);
  };


  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <h3 className="mt-4 text-sm font-medium text-gray-900">Loading product...</h3>
          <p className="mt-1 text-sm text-gray-500">
            Please wait while we fetch the product details.
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FaBox className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Product not found</h3>
          <p className="mt-1 text-sm text-gray-500">
            The product you're looking for doesn't exist.
          </p>
          <div className="mt-6">
            <button
              onClick={() => handleBackToProducts(id as string)}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <FaArrowLeft className="w-4 h-4 mr-2" />
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:relative lg:z-30
        w-64 flex flex-col
      `}>
        <Sidebar />
      </aside>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            <div className="flex items-center gap-3 lg:gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                aria-label="Toggle sidebar"
              >
                <FaBars className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">{product.name}</h1>
                <span className="hidden sm:inline-block text-sm text-gray-500 font-normal">• Product details</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 sm:gap-4">
              <LanguageSwitcher />
              <Avatar picture={user?.user_metadata.avatar_url} name={user?.email || ""} size={32} />
              <span className="hidden sm:block text-gray-700 font-medium text-sm">{user?.email}</span>
            </div>
          </div>
          
          <Breadcrumbs items={[
            { label: "My Businesses", href: "/my-businesses" },
            { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
            { label: "Products", href: `/my-businesses/dashboard/${id}/products` },
            { label: product.name },
          ]} />
        </header>
        
        <main className="flex-1 p-3 sm:p-4 lg:p-6 max-w-7xl mx-auto w-full space-y-4 sm:space-y-6 lg:space-y-8 pt-6">
          
          {/* Back Button */}
          <div className="flex items-center justify-between">
            <button   
              onClick={() => handleBackToProducts(id as string)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Products
            </button>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowEditProductModal(true)}
                disabled={isUpdatingProduct}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isUpdatingProduct ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <FaEdit className="w-4 h-4 mr-2" />
                    Edit Product
                  </>
                )}
              </button>
              
              <button
                onClick={() => setShowDeleteWarning(true)}
                disabled={isDeletingProduct}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isDeletingProduct ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Deleting...
                  </>
                ) : (
                  <>
                    <FaTrash className="w-4 h-4 mr-2" />
                    Delete Product
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Product Info */}
                <div className="flex-1 space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h2> 
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Category</label>
                      <p className="text-lg font-semibold text-gray-900 capitalize">
                        {product.category}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Price</label>
                      <p className="text-lg font-semibold text-gray-900">
                        {product.price ? `${product.currency || 'USD'} ${product.price.toFixed(2)}` : 'Not set'}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Created</label>
                      <p className="text-lg font-semibold text-gray-900">
                        {new Date(product.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-1">Variants</label>
                      <p className="text-lg font-semibold text-gray-900">
                        {product.product_variants?.length} variant{(product.product_variants?.length) !== 1 ? 's' : ''}
                      </p>
                    </div>
                    
                     <div className="bg-gray-50 rounded-lg p-4">
                       <label className="block text-sm font-medium text-gray-500 mb-1">Status</label>
                       <span className={`inline-flex items-center px-2 py-1 text-sm font-semibold rounded-full ${
                         product.product_variants?.some(v => v.is_active)
                           ? 'bg-green-100 text-green-800'
                           : 'bg-gray-100 text-gray-800'
                       }`}>
                         {product.product_variants?.some(v => v.is_active) ? 'Active' : 'Inactive'}
                       </span>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Variants Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Product Variants</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Manage product variants and their specifications
                  </p>
                </div>
                <button
                  onClick={() => setShowAddVariantModal(true)}
                  disabled={isAddingVariant}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
            <ProductVariantsList
              product={product}
              handleToggleVariantStatus={handleToggleVariantStatus}
              isTogglingVariantStatus={isTogglingVariantStatus}
              handleEditVariant={handleEditVariant}
              isUpdatingVariant={isUpdatingVariant}
              isDeletingVariant={isDeletingVariant}
              setEditingVariant={setEditingVariant}
              setShowAddVariantModal={setShowAddVariantModal}
              handleDeleteVariant={handleDeleteVariant}
              isAddingVariant={isAddingVariant}
              user={user as User}
              id={parseInt(id as string)}
              productId={parseInt(productId as string)}
              setIsDeletingVariant={setIsDeletingVariant}
            />
          </div>
        </main>
      </div>

      {/* Delete Warning Modal */}
      {showDeleteWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-auto">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <FaExclamationTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-medium text-gray-900">Delete Product</h3>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Are you sure you want to delete <strong>"{product.name}"</strong>? This action cannot be undone and will permanently remove the product and all its variants.
                </p>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDeleteWarning(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteProduct(product, user as User, id as string, setIsDeletingProduct, setShowDeleteWarning, router)}
                  disabled={isDeletingProduct}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeletingProduct ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline"></div>
                      Deleting...
                    </>
                  ) : (
                    'Delete Product'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Variant Form Modal */}
      <ProductVariantFormModal
        isOpen={showAddVariantModal}
        onClose={() => {
          setShowAddVariantModal(false);
          setEditingVariant(null);
        }}
        onSubmit={(data: ProductVariantFormData) => {
          handleSubmitProductVariant(data);
        }}
        initialData={editingVariant || undefined}
        variantTypes={variantTypes}
      />

      {/* Product Variant Edit Modal */}
      <ProductVariantEditModal
        isOpen={showEditVariantModal}
        onClose={() => {
          setShowEditVariantModal(false);
          setEditingVariant(null);
        }}
        onSubmit={handleSubmitEditProductVariant}
        initialData={editingVariant || undefined}
        variantTypes={variantTypes}
      />

      {/* Product Edit Modal */}
      <ProductFormModal
        isOpen={showEditProductModal}
        onClose={() => setShowEditProductModal(false)}
        onSubmit={(data: ProductFormData) => {handleUpdateProduct(data, product, user as User, id as string, setIsUpdatingProduct, setProduct, setShowEditProductModal).then(()=>{
          fetchProduct(productId as string, id as string, user?.id as string, setIsLoading, setProduct, setVariantTypes);
        })}}
        user_id={user?.id as string}
        variantTypes={variantTypes}
        initialData={product as ProductFormData}
      />
    </div>
  );
}

// Wrapper component with provider
export default function ProductDetailPage() {
  return (
    <ProductDetail />
  );
} 
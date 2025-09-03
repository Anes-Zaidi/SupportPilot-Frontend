import { Product, ProductFormData, VariantType } from "@/app/lib/types/products.types";
import { User } from "@/app/lib/types/types";
import { getProductById, updateProduct, deleteProduct } from "@/app/lib/api";
             


export const fetchProduct = async (
  productId: string,
  id: string,
  user_id: string,
  setIsLoading: (isLoading: boolean) => void,
  setProduct: (product: Product) => void,
  setVariantTypes: (variantTypes: VariantType[]) => void) => {

    if (!productId || !id || !user_id) return;
    
    setIsLoading(true);
    try {
      const response = await getProductById(productId as string, id as string, user_id);
      if (response.success && response.data) {
        setProduct(response.data as Product);
        const variant = response.data.variants as VariantType[]; 
        console.log('variant', variant);
        setVariantTypes(variant);
      } else {
        console.error("Error fetching product:", response.error);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setIsLoading(false);
    }
  };

  export const handleUpdateProduct = async (productData: ProductFormData, product: Product, user: User, id: string, setIsUpdatingProduct: (isUpdatingProduct: boolean) => void, setProduct: (product: Product) => void, setShowEditProductModal: (showEditProductModal: boolean) => void) => {
    if (product && user) {
      setIsUpdatingProduct(true);
      try {
        const response = await updateProduct(product.id.toString(), productData, id as string, user.id);
        if (response.success) {
          setProduct(response.data as Product);
          setShowEditProductModal(false);
        } else {
          console.error("Error updating product:", response.error);
        }
      } catch (error) {
        console.error("Error updating product:", error);
      } finally {
        setIsUpdatingProduct(false);
      }
    }
  };

  export const handleDeleteProduct = async (product: Product, user: User, id: string, setIsDeletingProduct: (isDeletingProduct: boolean) => void, setShowDeleteWarning: (showDeleteWarning: boolean) => void, router: any) => {
    if (product && user) {
      setIsDeletingProduct(true);
      try {
        const response = await deleteProduct(product.id.toString(), id as string, user.id);
        if (response.success) {
          router.push(`/my-businesses/dashboard/${id}/products`);
        } else {
          console.error("Error deleting product:", response.error);
        }
      } catch (error) {
        console.error("Error deleting product:", error);
      } finally {
        setIsDeletingProduct(false);
        setShowDeleteWarning(false);
      }
    }
  };                
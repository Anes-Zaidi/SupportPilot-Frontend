import { useDebounce } from "@/app/lib/hooks/useDebounce";

export const createDebouncedStatusToggle = <T>(
  toggleFunction: (product_variant_id: string, product_id: string, business_id: string, author_id: string, is_active: boolean) => Promise<any>,
  updateStateFunction: (updater: (prev: T[]) => T[]) => void,
  findItemFunction: (items: T[], id: string) => T | undefined,
  updateItemFunction: (item: T, isActive: boolean) => T,
  setIsLoading: (loading: boolean) => void,
  delay: number = 500
) => {
  return useDebounce(async (
    product_variant_id?: string,
    product_id?: string,
    business_id?: string,
    author_id?: string,
    is_active?: boolean
  ) => {
    if (!product_variant_id || !product_id || !business_id || !author_id) return;
    
    setIsLoading(true);
    try {
      const response = await toggleFunction(product_variant_id, product_id, business_id, author_id, is_active);
      if (response.success) { 
        // Update the item in the local state
        updateStateFunction(prevItems => 
          prevItems.map(item => {
            const foundItem = findItemFunction([item], product_variant_id);
            return foundItem ? updateItemFunction(item, is_active) : item;
          })
        );
      } else {
        console.error("Error toggling status:", response.error);
        // Revert the change if the API call failed
        updateStateFunction(prevItems => 
          prevItems.map(item => {
            const foundItem = findItemFunction([item], product_variant_id);
            return foundItem ? updateItemFunction(item, !is_active) : item;
          })
        );
      }
    } catch (error) {
      console.error("Error toggling status:", error);
      // Revert the change if the API call failed
      updateStateFunction(prevItems => 
        prevItems.map(item => {
          const foundItem = findItemFunction([item], product_variant_id);
          return foundItem ? updateItemFunction(item, !is_active) : item;
        })
      );
    } finally {
      setIsLoading(false);
    }
  }, delay);
}; 
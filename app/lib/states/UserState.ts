import { persist } from 'zustand/middleware'
import {create} from "zustand"
import { type User } from "@supabase/supabase-js";
import { getCurrentSupabaseUser } from "../session";
import { getWorkspaceUsage, getUserBusinesses } from "../api";
import { WorkspaceUsageType } from "../types/businessConfig.types";

type Plan = 'free' | 'pro' | 'business' | 'enterprise'

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  userId: string | null;
  plan: Plan;
  businessId: string; 
  copilotsId: string[];
  isInitialized: boolean;
  workspaceUsage: WorkspaceUsageType | null;
  setUser: (userId: string, plan: Plan) => void;
  setAuthUser: (user: User | null) => void;
  updatePlan: (plan: Plan) => void;
  initializeAuth: () => Promise<void>;
  reset: () => void;
  refreshUsage: () => Promise<void>; 
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      userId: null,
      plan: 'free',
      businessId : "", 
      copilotsId : [""],
      isInitialized: false,
      workspaceUsage: null,
      setUser: (userId, plan) => set({ userId, plan }),
      setAuthUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        userId: user?.id || null 
      }),
      updatePlan: (plan) => set({ plan }),
      refreshUsage: async () => {
        const { businessId } = get();
        if (!businessId) return;
        try {
           const usageRes = await getWorkspaceUsage(businessId);
           if (usageRes.success && usageRes.data) {
             set({ workspaceUsage: usageRes.data });
           }
        } catch(e) {
           console.error("Failed to refresh usage", e);
        }
      },
      initializeAuth: async () => {
        if (get().isInitialized) return;
        
        try {
          const user = await getCurrentSupabaseUser();
          
          if (!user) {
            set({ 
              user: null, 
              isAuthenticated: false,
              userId: null,
              isInitialized: true 
            });
            return;
          }

          let currentPlan: Plan = get().plan;
          let currentBusinessId = get().businessId;
          let currentUsage: WorkspaceUsageType | null = null;

          // Try to get a business ID if we don't have one
          if (!currentBusinessId) {
            try {
              const businessesRes = await getUserBusinesses(user.id);
              if (businessesRes.success && businessesRes.data && businessesRes.data.length > 0) {
                // @ts-ignore
                currentBusinessId = businessesRes.data[0].id.toString();
              }
            } catch (e) {
              console.error("Failed to fetch user businesses", e);
            }
          }

          // If we have a business ID, sync the plan
          if (currentBusinessId) {
            try {
              const usageRes = await getWorkspaceUsage(currentBusinessId);
              if (usageRes.success && usageRes.data) {
                currentUsage = usageRes.data;
                const fetchedPlan = usageRes.data.plan_name.toLowerCase();
                if (['free', 'pro', 'business', 'enterprise'].includes(fetchedPlan)) {
                  currentPlan = fetchedPlan as Plan;
                }
              }
            } catch (e) {
              console.error("Failed to fetch workspace usage", e);
            }
          }

          set({ 
            user, 
            isAuthenticated: !!user,
            userId: user.id,
            businessId: currentBusinessId,
            plan: currentPlan,
            workspaceUsage: currentUsage,
            isInitialized: true 
          });

        } catch (error) {
          console.error('Failed to initialize auth:', error);
          set({ 
            user: null, 
            isAuthenticated: false,
            userId: null,
            isInitialized: true 
          });
        }
      },
      reset: () => set({ 
        user: null,
        isAuthenticated: false,
        userId: null, 
        plan: 'free',
        businessId: "",
        copilotsId: [""],
        isInitialized: false,
        workspaceUsage: null
      }),
    }),
    {
      name: 'user-storage', // localStorage key
      partialize: (state) => ({
        userId: state.userId,
        plan: state.plan,
        businessId: state.businessId,
        copilotsId: state.copilotsId,
        workspaceUsage: state.workspaceUsage,
        // Don't persist user object and auth state for security
      }),
    }
  )
);
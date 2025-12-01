import { persist } from 'zustand/middleware'
import {create} from "zustand"
import { type User } from "@supabase/supabase-js";
import { getCurrentSupabaseUser } from "../session";

type Plan = 'free' | 'pro' | 'business' | 'enterprise'

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  userId: string | null;
  plan: Plan;
  businessId: string; 
  copilotsId: string[];
  isInitialized: boolean;
  setUser: (userId: string, plan: Plan) => void;
  setAuthUser: (user: User | null) => void;
  updatePlan: (plan: Plan) => void;
  initializeAuth: () => Promise<void>;
  reset: () => void;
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
      setUser: (userId, plan) => set({ userId, plan }),
      setAuthUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        userId: user?.id || null 
      }),
      updatePlan: (plan) => set({ plan }),
      initializeAuth: async () => {
        if (get().isInitialized) return;
        
        try {
          const user = await getCurrentSupabaseUser();
          set({ 
            user, 
            isAuthenticated: !!user,
            userId: user?.id || null,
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
        isInitialized: false
      }),
    }),
    {
      name: 'user-storage', // localStorage key
      partialize: (state) => ({
        userId: state.userId,
        plan: state.plan,
        businessId: state.businessId,
        copilotsId: state.copilotsId,
        // Don't persist user object and auth state for security
      }),
    }
  )
);
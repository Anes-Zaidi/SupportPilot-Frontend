import { persist } from 'zustand/middleware'
import {create} from "zustand"

type Plan = 'free' | 'pro' | 'business' | 'enterprise'

interface UserState {
  userId: string | null;
  plan: Plan;
  businessId: string; 
  copilotsId: string[];
  setUser: (userId: string, plan: Plan) => void;
  updatePlan: (plan: Plan) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userId: null,
      plan: 'free',
      businessId : "", 
      copilotsId : [""],  
      setUser: (userId, plan) => set({ userId, plan }),
      updatePlan: (plan) => set({ plan }),
      reset: () => set({ userId: null, plan: 'free' }),
    }),
    {
      name: 'user-storage', // localStorage key
    }
  )
);
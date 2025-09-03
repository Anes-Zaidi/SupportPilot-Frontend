import type { Tables } from '@/app/lib/database.types';
import { WorkHours } from './businessConfig.types';

export type Business = Tables<"business">;


export interface BusinessAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface BusinessDetails {
    name: string;
    identity: string;
    phone: string;
    email: string;
    workHours?: WorkHours[];
    isOnlineOnly: boolean;
    address?: BusinessAddress;
  }

  export interface CreateBusinessRequest {
    name: string;
    user_id: string;
  }

  



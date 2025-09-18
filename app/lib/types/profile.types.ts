export interface Profile {
  id: string;
  email: string | null;
  name: string | null;
  avatar: string | null;
  beta_access_granted: boolean;
  requested_beta_access: boolean;
  created_at: string;
  updated_at: string | null;
}

export interface CreateProfileRequest {
  email: string;
  name?: string;
  avatar?: string;
}

export interface UpdateProfileRequest {
  name?: string;
  avatar?: string;
  beta_access_granted?: boolean;
  requested_beta_access?: boolean;
}

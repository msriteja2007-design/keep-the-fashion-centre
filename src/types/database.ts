export type UserRole = 'BUYER' | 'DESIGNER';

export interface Profile {
  id: string; // matches auth.users.id
  email: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  active_role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface BuyerProfile {
  id: string;
  user_id: string;
  preferred_styles: string[];
  budget_range: string | null;
  created_at: string;
}

export interface DesignerProfile {
  id: string;
  user_id: string;
  brand_name: string | null;
  bio: string | null;
  specialties: string[];
  hourly_rate: number;
  is_student: boolean;
  is_verified: boolean;
  city: string | null;
  created_at: string;
}

export interface UserSessionData {
  user: { id: string; email: string | null } | null;
  profile: Profile | null;
  buyerProfile: BuyerProfile | null;
  designerProfile: DesignerProfile | null;
}

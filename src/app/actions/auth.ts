'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { UserRole, UserSessionData } from '@/types/database';

export async function getUserSessionData(): Promise<UserSessionData> {
  const supabase = createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { user: null, profile: null, buyerProfile: null, designerProfile: null };
  }

  // Fetch Master Profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  // Fetch Buyer Profile
  const { data: buyerProfile } = await supabase
    .from('buyer_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single();

  // Fetch Designer Profile
  const { data: designerProfile } = await supabase
    .from('designer_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single();

  return {
    user: { id: user.id, email: user.email ?? null },
    profile: profile || null,
    buyerProfile: buyerProfile || null,
    designerProfile: designerProfile || null,
  };
}

export async function signUpAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;
  const initialRole = (formData.get('initialRole') as UserRole) || 'BUYER';
  const brandName = formData.get('brandName') as string || undefined;

  if (!email || !password || !fullName) {
    return { error: 'Please provide all required fields.' };
  }

  const supabase = createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        initial_role: initialRole,
        brand_name: brandName,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function signInAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Please enter both email and password.' };
  }

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function signOutAction() {
  const supabase = createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/login');
}

export async function switchRoleAction(newRole: UserRole) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  // NOTE: profiles has COLUMN-LEVEL UPDATE grants — only
  // (full_name, phone, avatar_url, active_role) are writable.
  // updated_at is NOT granted, so it must not be included here.
  const { error } = await supabase
    .from('profiles')
    .update({ active_role: newRole })
    .eq('id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/', 'layout');
  revalidatePath('/dashboard');
  redirect('/dashboard');
}

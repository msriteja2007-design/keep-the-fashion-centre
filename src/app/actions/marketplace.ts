'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createRequestAction(formData: FormData) {
  const title = (formData.get('title') as string)?.trim();
  const description = (formData.get('description') as string)?.trim();
  const maxBudget = parseFloat(formData.get('maxBudget') as string);
  const deadline = (formData.get('deadline') as string) || null;

  if (!title || !description) {
    return { error: 'Title and description are required.' };
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { error: 'Please sign in first.' };
  }

  const { error } = await supabase.from('custom_requests').insert({
    buyer_id: user.id,
    title,
    description,
    max_budget: Number.isFinite(maxBudget) && maxBudget > 0 ? maxBudget : null,
    deadline,
    status: 'OPEN',
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/requests');
  revalidatePath('/market-requests');
  redirect('/requests');
}

export async function submitQuotationAction(formData: FormData) {
  const requestId = formData.get('requestId') as string;
  const material = parseFloat(formData.get('material') as string) || 0;
  const labour = parseFloat(formData.get('labour') as string) || 0;
  const platform = parseFloat(formData.get('platform') as string) || 0;
  const delivery = parseFloat(formData.get('delivery') as string) || 0;
  const days = parseInt(formData.get('days') as string, 10) || 0;
  const notes = (formData.get('notes') as string)?.trim() || null;

  const finalPrice = material + labour + platform + delivery;

  if (!requestId || finalPrice <= 0 || days <= 0) {
    return { error: 'Request, positive costs and estimated days are required.' };
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { error: 'Please sign in first.' };
  }

  const { error } = await supabase.from('quotations').insert({
    request_id: requestId,
    designer_id: user.id,
    material_cost: material,
    labour_cost: labour,
    platform_fee: platform,
    delivery_cost: delivery,
    final_price: finalPrice,
    estimated_days: days,
    notes,
    status: 'PENDING',
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/market-requests');
  revalidatePath('/requests');
  return { success: true };
}

-- ==============================================================================
-- 4B. SAFE IDEMPOTENT CONSTRAINT MIGRATIONS (For Existing Databases)
-- Ensures constraints are added even if tables were created previously.
-- ==============================================================================
DO $$ 
BEGIN
  -- 1. Enforce Pricing Formula Check on public.quotations
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'check_quotation_final_price_sum' 
      AND conrelid = 'public.quotations'::regclass
  ) THEN
    -- Explicit pre-flight validation: NEVER silently coerce NULLs to zero.
    -- Fails loudly with a descriptive error if legacy rows contain NULL costs
    -- or final_price mismatches, preserving all existing financial values.
    IF EXISTS (
      SELECT 1 FROM public.quotations
      WHERE material_cost IS NULL
         OR labour_cost IS NULL
         OR platform_fee IS NULL
         OR delivery_cost IS NULL
         OR final_price IS NULL
         OR final_price IS DISTINCT FROM (material_cost + labour_cost + platform_fee + delivery_cost)
    ) THEN
      RAISE EXCEPTION 'Cannot enforce check_quotation_final_price_sum: existing quotations contain NULL cost components or final_price mismatches. Repair or remove those rows manually, then re-run this script.';
    END IF;

    ALTER TABLE public.quotations 
      ADD CONSTRAINT check_quotation_final_price_sum 
      CHECK (final_price = (material_cost + labour_cost + platform_fee + delivery_cost));
  END IF;

  -- 2. Enforce Unique Milestone per Order & Stage on public.order_milestones
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'unique_order_milestone_stage' 
      AND conrelid = 'public.order_milestones'::regclass
  ) THEN
    ALTER TABLE public.order_milestones 
      ADD CONSTRAINT unique_order_milestone_stage 
      UNIQUE (order_id, stage_name);
  END IF;

  -- 3. Enforce Unique Quotation per Order on public.orders
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'orders_quotation_id_key' 
      AND conrelid = 'public.orders'::regclass
  ) THEN
    ALTER TABLE public.orders 
      ADD CONSTRAINT orders_quotation_id_key 
      UNIQUE (quotation_id);
  END IF;
END $$;

-- ==============================================================================
-- 4C. EXISTING USER BACKFILL (Idempotent)
-- Creates profile rows for auth.users that registered before this schema or
-- whose signup trigger did not fire. Safe to re-run: ON CONFLICT DO NOTHING.
-- Must be executed by a privileged role (e.g. postgres / SQL Editor), which
-- bypasses RLS. Never grants is_verified or other privileged flags.
-- ==============================================================================
INSERT INTO public.profiles (id, email, full_name, avatar_url, active_role)
SELECT 
  u.id,
  u.email,
  COALESCE(u.raw_user_meta_data->>'full_name', pg_catalog.split_part(u.email, '@', 1)),
  u.raw_user_meta_data->>'avatar_url',
  CASE WHEN u.raw_user_meta_data->>'initial_role' = 'DESIGNER'
       THEN 'DESIGNER'::public.user_role
       ELSE 'BUYER'::public.user_role END
FROM auth.users u
WHERE u.email IS NOT NULL
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.buyer_profiles (user_id)
SELECT p.id FROM public.profiles p
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.designer_profiles (user_id, brand_name)
SELECT 
  p.id,
  COALESCE(
    (SELECT u.raw_user_meta_data->>'brand_name' FROM auth.users u WHERE u.id = p.id),
    p.full_name || ' Studio',
    'Independent Studio'
  )
FROM public.profiles p
WHERE NOT EXISTS (SELECT 1 FROM public.designer_profiles d WHERE d.user_id = p.id)
ON CONFLICT (user_id) DO NOTHING;


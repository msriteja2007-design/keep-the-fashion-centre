-- ==============================================================================
-- KEEP THE FASHION CENTRE BY YAS - PRODUCTION POSTGRESQL SCHEMA & RLS
-- ==============================================================================
-- 100% Idempotent, safe to run on fresh or existing Supabase instances.
-- Enforces strict multi-tenant authorization between Buyers and Designers.
-- Zero search_path vulnerabilities; valid standard PostgreSQL syntax.
-- ==============================================================================

-- ==============================================================================
-- 1. CLEAN UP LEGACY & CURRENT POLICIES (Idempotent Rerunnability)
-- ==============================================================================
DO $$ 
BEGIN
  -- Profiles
  EXECUTE 'DROP POLICY IF EXISTS "Public profiles are viewable by authenticated users" ON public.profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles';
  EXECUTE 'DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles';
  EXECUTE 'DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles';
  
  -- Buyer Profiles
  EXECUTE 'DROP POLICY IF EXISTS "Buyer profiles viewable by authenticated users" ON public.buyer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Buyers can update their own buyer profile" ON public.buyer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Buyers can only read own buyer profile" ON public.buyer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Buyers can update own buyer profile" ON public.buyer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "buyer_profiles_select_own" ON public.buyer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "buyer_profiles_insert_own" ON public.buyer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "buyer_profiles_update_own" ON public.buyer_profiles';
  
  -- Designer Profiles
  EXECUTE 'DROP POLICY IF EXISTS "Designer profiles viewable by all authenticated users" ON public.designer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Designers can update their own designer profile" ON public.designer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Designer profiles are discoverable by everyone" ON public.designer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "Designers can update own designer profile" ON public.designer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "designer_profiles_select_public" ON public.designer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "designer_profiles_insert_own" ON public.designer_profiles';
  EXECUTE 'DROP POLICY IF EXISTS "designer_profiles_update_own" ON public.designer_profiles';

  -- Custom Requests
  EXECUTE 'DROP POLICY IF EXISTS "requests_select_policy" ON public.custom_requests';
  EXECUTE 'DROP POLICY IF EXISTS "requests_insert_own" ON public.custom_requests';
  EXECUTE 'DROP POLICY IF EXISTS "requests_update_own" ON public.custom_requests';
  EXECUTE 'DROP POLICY IF EXISTS "requests_delete_own" ON public.custom_requests';

  -- Quotations
  EXECUTE 'DROP POLICY IF EXISTS "quotations_select_participants" ON public.quotations';
  EXECUTE 'DROP POLICY IF EXISTS "quotations_insert_designer" ON public.quotations';
  EXECUTE 'DROP POLICY IF EXISTS "quotations_update_participants" ON public.quotations';
  EXECUTE 'DROP POLICY IF EXISTS "quotations_update_designer" ON public.quotations';
  EXECUTE 'DROP POLICY IF EXISTS "quotations_update_buyer" ON public.quotations';

  -- Orders
  EXECUTE 'DROP POLICY IF EXISTS "orders_select_participants" ON public.orders';
  EXECUTE 'DROP POLICY IF EXISTS "orders_insert_buyer" ON public.orders';
  EXECUTE 'DROP POLICY IF EXISTS "orders_update_participants" ON public.orders';

  -- Order Milestones
  EXECUTE 'DROP POLICY IF EXISTS "milestones_select_participants" ON public.order_milestones';
  EXECUTE 'DROP POLICY IF EXISTS "milestones_insert_designer" ON public.order_milestones';
  EXECUTE 'DROP POLICY IF EXISTS "milestones_update_designer" ON public.order_milestones';
  EXECUTE 'DROP POLICY IF EXISTS "milestones_delete_designer" ON public.order_milestones';

  -- Storage Objects Legacy & Current
  EXECUTE 'DROP POLICY IF EXISTS "Public can view portfolio media" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Authenticated users can upload portfolio media" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Portfolio media is publicly viewable" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Designers can upload own portfolio media" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Designers can update own portfolio media" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Designers can delete own portfolio media" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_portfolio_select" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_portfolio_insert" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_portfolio_update" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_portfolio_delete" ON storage.objects';

  EXECUTE 'DROP POLICY IF EXISTS "Users can view their own wardrobe items" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can upload their own wardrobe items" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can only view own wardrobe items" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can only upload own wardrobe items" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can only update own wardrobe items" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can only delete own wardrobe items" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_wardrobe_select" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_wardrobe_insert" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_wardrobe_update" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_wardrobe_delete" ON storage.objects';

  EXECUTE 'DROP POLICY IF EXISTS "Users can view request inspirations" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Authenticated users can upload request inspirations" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can view own request inspirations" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can upload own request inspirations" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can update own request inspirations" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can delete own request inspirations" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_inspirations_select" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_inspirations_insert" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_inspirations_update" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_inspirations_delete" ON storage.objects';

  EXECUTE 'DROP POLICY IF EXISTS "Authenticated users can view order milestones" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Authenticated users can upload order milestones" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can view own order milestones" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can upload own order milestones" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can update own order milestones" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "Users can delete own order milestones" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_milestones_select" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_milestones_insert" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_milestones_update" ON storage.objects';
  EXECUTE 'DROP POLICY IF EXISTS "storage_milestones_delete" ON storage.objects';
EXCEPTION
  WHEN undefined_table THEN NULL;
END $$;

-- ==============================================================================
-- 2. ENUMS (Safe Idempotent Creation)
-- ==============================================================================
DO $$ BEGIN
  CREATE TYPE public.user_role AS ENUM ('BUYER', 'DESIGNER');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.request_status AS ENUM ('OPEN', 'CANCELLED', 'ASSIGNED', 'COMPLETED');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.quote_status AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.order_stage AS ENUM ('FABRIC_SOURCING', 'CUTTING', 'STITCHING', 'TRIAL_FITTING', 'DISPATCHED', 'DELIVERED');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- ==============================================================================
-- 3. CORE IDENTITY TABLES
-- ==============================================================================

-- Master Profiles Table (Linked 1:1 to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  active_role public.user_role DEFAULT 'BUYER'::public.user_role NOT NULL,
  created_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL
);

-- Buyer Profiles (Strictly private personal preferences)
CREATE TABLE IF NOT EXISTS public.buyer_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  preferred_styles TEXT[] DEFAULT '{}',
  budget_range TEXT,
  created_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL
);

-- Designer Profiles (Public studio lookbook & credentials)
CREATE TABLE IF NOT EXISTS public.designer_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  brand_name TEXT,
  bio TEXT,
  specialties TEXT[] DEFAULT '{}',
  hourly_rate NUMERIC(10, 2) DEFAULT 500.00 NOT NULL CHECK (hourly_rate >= 0),
  is_student BOOLEAN DEFAULT FALSE NOT NULL,
  is_verified BOOLEAN DEFAULT FALSE NOT NULL,
  city TEXT,
  created_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL
);

-- ==============================================================================
-- 4. MARKETPLACE, QUOTATION & ORDER TABLES
-- ==============================================================================

-- Custom Clothing Requests (Created by Buyers)
CREATE TABLE IF NOT EXISTS public.custom_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  inspiration_images TEXT[] DEFAULT '{}',
  max_budget NUMERIC(12, 2) CHECK (max_budget >= 0),
  deadline DATE,
  status public.request_status DEFAULT 'OPEN'::public.request_status NOT NULL,
  created_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL
);

-- Quotations (Submitted by Designers for specific Requests)
CREATE TABLE IF NOT EXISTS public.quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID REFERENCES public.custom_requests(id) ON DELETE CASCADE NOT NULL,
  designer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  material_cost NUMERIC(12, 2) NOT NULL CHECK (material_cost >= 0),
  labour_cost NUMERIC(12, 2) NOT NULL CHECK (labour_cost >= 0),
  platform_fee NUMERIC(12, 2) NOT NULL CHECK (platform_fee >= 0),
  delivery_cost NUMERIC(12, 2) NOT NULL CHECK (delivery_cost >= 0),
  final_price NUMERIC(12, 2) NOT NULL CHECK (final_price > 0),
  estimated_days INTEGER NOT NULL CHECK (estimated_days > 0),
  notes TEXT,
  status public.quote_status DEFAULT 'PENDING'::public.quote_status NOT NULL,
  created_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL
);

-- Production Orders (Formed ONLY upon quote acceptance)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quotation_id UUID UNIQUE REFERENCES public.quotations(id) ON DELETE RESTRICT NOT NULL,
  buyer_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT NOT NULL,
  designer_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT NOT NULL,
  total_amount NUMERIC(12, 2) NOT NULL CHECK (total_amount > 0),
  stage public.order_stage DEFAULT 'FABRIC_SOURCING'::public.order_stage NOT NULL,
  payment_status TEXT DEFAULT 'SIMULATED_PAID' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL
);

-- Order Milestones (Step-by-step progress proofs)
CREATE TABLE IF NOT EXISTS public.order_milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  stage_name public.order_stage NOT NULL,
  photo_proof_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT pg_catalog.now() NOT NULL
);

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

-- ==============================================================================
-- 5. BUSINESS LOGIC TRIGGERS & VALIDATION FUNCTIONS
-- ==============================================================================

-- 5A. Handle New User Registration (Safe string check; no invalid cast failures)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
DECLARE
  v_initial_role public.user_role;
  v_full_name TEXT;
  v_brand_name TEXT;
  v_raw_role TEXT;
BEGIN
  -- Safe role validation: Any unrecognized or malformed string defaults to 'BUYER'
  v_raw_role := NEW.raw_user_meta_data->>'initial_role';
  IF v_raw_role = 'DESIGNER' THEN
    v_initial_role := 'DESIGNER'::public.user_role;
  ELSE
    v_initial_role := 'BUYER'::public.user_role;
  END IF;

  v_full_name := COALESCE(NEW.raw_user_meta_data->>'full_name', pg_catalog.split_part(NEW.email, '@', 1));
  v_brand_name := COALESCE(NEW.raw_user_meta_data->>'brand_name', v_full_name || ' Studio');

  -- 1. Create Master Profile
  INSERT INTO public.profiles (id, email, full_name, avatar_url, active_role)
  VALUES (
    NEW.id,
    NEW.email,
    v_full_name,
    NEW.raw_user_meta_data->>'avatar_url',
    v_initial_role
  )
  ON CONFLICT (id) DO NOTHING;

  -- 2. Create Buyer Profile (Private)
  INSERT INTO public.buyer_profiles (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  -- 3. Create Designer Profile (Public Lookbook)
  INSERT INTO public.designer_profiles (user_id, brand_name)
  VALUES (NEW.id, v_brand_name)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5B. Profile Immutability: Protects id, email, created_at
CREATE OR REPLACE FUNCTION public.enforce_profile_immutability()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
BEGIN
  NEW.id := OLD.id;
  NEW.email := OLD.email;
  NEW.created_at := OLD.created_at;
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS enforce_profile_immutability_trigger ON public.profiles;
CREATE TRIGGER enforce_profile_immutability_trigger
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.enforce_profile_immutability();

-- 5B2. Designer Verification Guard: Users can NEVER self-assign is_verified.
-- INSERT forces is_verified = FALSE; UPDATE preserves the stored value.
-- Only privileged contexts (service_role key or direct postgres session,
-- e.g. SQL Editor) may change verification status.
CREATE OR REPLACE FUNCTION public.enforce_designer_profile_guard()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
DECLARE
  v_is_privileged BOOLEAN;
BEGIN
  -- Privileged = service_role API key OR a direct database session
  -- (SQL Editor / Dashboard runs as postgres with no request JWT).
  -- session_user is used because SECURITY DEFINER changes current_user.
  v_is_privileged :=
    COALESCE((SELECT auth.jwt())->>'role', '') = 'service_role'
    OR pg_catalog.session_user IN ('postgres', 'supabase_admin');

  IF TG_OP = 'INSERT' THEN
    IF NOT v_is_privileged THEN
      NEW.is_verified := FALSE;
    END IF;
    RETURN NEW;
  END IF;

  -- UPDATE: freeze ownership and verification for non-privileged callers
  NEW.id := OLD.id;
  NEW.user_id := OLD.user_id;
  NEW.created_at := OLD.created_at;
  IF NOT v_is_privileged THEN
    NEW.is_verified := OLD.is_verified;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS enforce_designer_profile_guard_trigger ON public.designer_profiles;
CREATE TRIGGER enforce_designer_profile_guard_trigger
  BEFORE INSERT OR UPDATE ON public.designer_profiles
  FOR EACH ROW EXECUTE FUNCTION public.enforce_designer_profile_guard();

-- STRICT Column-Level Privileges on public.profiles:
-- Explicitly revoke any previous table-level UPDATE grant before granting column-level privileges.
REVOKE UPDATE ON public.profiles FROM authenticated;
REVOKE UPDATE ON public.profiles FROM anon, PUBLIC;
GRANT UPDATE (full_name, phone, avatar_url, active_role) ON public.profiles TO authenticated;

-- 5C. Quotation Mutation Guard: Validates pricing formula, freeze, and status flow
CREATE OR REPLACE FUNCTION public.check_quotation_mutations()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
DECLARE
  v_caller UUID;
  v_request_buyer_id UUID;
  v_request_status public.request_status;
  v_calculated_price NUMERIC(12, 2);
BEGIN
  v_caller := (SELECT auth.uid());

  -- Validate price formula consistency: final_price = material + labour + platform + delivery
  v_calculated_price := NEW.material_cost + NEW.labour_cost + NEW.platform_fee + NEW.delivery_cost;
  IF NEW.final_price <> v_calculated_price THEN
    RAISE EXCEPTION 'Price mismatch: final_price (%) must exactly equal the sum of costs (%).',
      NEW.final_price, v_calculated_price;
  END IF;

  -- ON INSERT: Ensure request is OPEN and caller is not the request buyer
  IF TG_OP = 'INSERT' THEN
    SELECT buyer_id, status INTO v_request_buyer_id, v_request_status
    FROM public.custom_requests
    WHERE id = NEW.request_id;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Referenced custom request does not exist.';
    END IF;

    IF v_request_status <> 'OPEN'::public.request_status THEN
      RAISE EXCEPTION 'Quotations can only be submitted for OPEN requests.';
    END IF;

    IF v_request_buyer_id = v_caller THEN
      RAISE EXCEPTION 'Buyers cannot submit quotations on their own requests.';
    END IF;

    NEW.status := 'PENDING'::public.quote_status;
    NEW.created_at := pg_catalog.now();
    NEW.updated_at := pg_catalog.now();
    RETURN NEW;
  END IF;

  -- ON UPDATE:
  IF TG_OP = 'UPDATE' THEN
    SELECT buyer_id INTO v_request_buyer_id
    FROM public.custom_requests
    WHERE id = OLD.request_id;

    -- Strict immutability for foreign identifiers
    NEW.id := OLD.id;
    NEW.request_id := OLD.request_id;
    NEW.designer_id := OLD.designer_id;
    NEW.created_at := OLD.created_at;
    NEW.updated_at := pg_catalog.now();

    -- Check if transition to ACCEPTED is originating from trusted atomic order creation workflow
    IF NEW.status = 'ACCEPTED'::public.quote_status THEN
      IF pg_catalog.current_setting('keep_fashion.order_creation', true) IS DISTINCT FROM 'active' THEN
        RAISE EXCEPTION 'Quotations cannot be directly accepted via update. Use the accept_quotation_and_create_order workflow.';
      END IF;
      RETURN NEW;
    END IF;

    -- CASE 1: Designer modifying their own quote
    IF v_caller = OLD.designer_id THEN
      IF OLD.status <> 'PENDING'::public.quote_status THEN
        RAISE EXCEPTION 'Cannot modify a quotation that is already %.', OLD.status;
      END IF;

      -- Designer can only transition status to WITHDRAWN or keep PENDING
      IF NEW.status NOT IN ('PENDING'::public.quote_status, 'WITHDRAWN'::public.quote_status) THEN
        RAISE EXCEPTION 'Designers can only withdraw or keep pending their quotation.';
      END IF;

      RETURN NEW;
    END IF;

    -- CASE 2: Buyer rejecting the quote directly
    IF v_caller = v_request_buyer_id THEN
      -- Buyer CANNOT alter price calculations, days, or designer notes
      NEW.material_cost := OLD.material_cost;
      NEW.labour_cost := OLD.labour_cost;
      NEW.platform_fee := OLD.platform_fee;
      NEW.delivery_cost := OLD.delivery_cost;
      NEW.final_price := OLD.final_price;
      NEW.estimated_days := OLD.estimated_days;
      NEW.notes := OLD.notes;

      IF OLD.status <> 'PENDING'::public.quote_status THEN
        RAISE EXCEPTION 'Cannot reject a quotation that is already %.', OLD.status;
      END IF;

      -- Direct buyer update can ONLY set REJECTED
      IF NEW.status <> 'REJECTED'::public.quote_status THEN
        RAISE EXCEPTION 'Buyers can only directly reject pending quotations.';
      END IF;

      RETURN NEW;
    END IF;

    RAISE EXCEPTION 'Unauthorized to modify this quotation.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_quotation_mutation ON public.quotations;
CREATE TRIGGER trg_quotation_mutation
  BEFORE INSERT OR UPDATE ON public.quotations
  FOR EACH ROW EXECUTE FUNCTION public.check_quotation_mutations();

-- 5D. Custom Request Status Guard: Prevents direct transition to ASSIGNED
CREATE OR REPLACE FUNCTION public.check_request_mutations()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
BEGIN
  -- ON INSERT: requests always enter as OPEN. Status transitions are
  -- exclusively controlled by the UPDATE guard / order workflow below.
  IF TG_OP = 'INSERT' THEN
    NEW.status := 'OPEN'::public.request_status;
    NEW.created_at := pg_catalog.now();
    NEW.updated_at := pg_catalog.now();
    RETURN NEW;
  END IF;

  NEW.id := OLD.id;
  NEW.buyer_id := OLD.buyer_id;
  NEW.created_at := OLD.created_at;
  NEW.updated_at := pg_catalog.now();

  IF OLD.status <> NEW.status THEN
    -- Allowed transition 1: OPEN -> CANCELLED by buyer
    IF OLD.status = 'OPEN'::public.request_status AND NEW.status = 'CANCELLED'::public.request_status THEN
      RETURN NEW;
    END IF;

    -- Allowed transition 2: OPEN -> ASSIGNED strictly via trusted order creation workflow
    IF OLD.status = 'OPEN'::public.request_status AND NEW.status = 'ASSIGNED'::public.request_status THEN
      IF pg_catalog.current_setting('keep_fashion.order_creation', true) IS DISTINCT FROM 'active' THEN
        RAISE EXCEPTION 'Requests can only be transitioned to ASSIGNED via the order creation workflow.';
      END IF;
      RETURN NEW;
    END IF;

    -- Allowed transition 3: ASSIGNED -> COMPLETED when order is DELIVERED
    IF OLD.status = 'ASSIGNED'::public.request_status AND NEW.status = 'COMPLETED'::public.request_status THEN
      IF EXISTS (
        SELECT 1 FROM public.orders o 
        JOIN public.quotations q ON o.quotation_id = q.id 
        WHERE q.request_id = OLD.id AND o.stage = 'DELIVERED'::public.order_stage
      ) THEN
        RETURN NEW;
      ELSE
        RAISE EXCEPTION 'Cannot mark request as COMPLETED until the associated order is marked DELIVERED.';
      END IF;
    END IF;

    RAISE EXCEPTION 'Invalid request status transition from % to %.', OLD.status, NEW.status;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_request_mutations ON public.custom_requests;
CREATE TRIGGER trg_request_mutations
  BEFORE INSERT OR UPDATE ON public.custom_requests
  FOR EACH ROW EXECUTE FUNCTION public.check_request_mutations();

-- 5E. Order Mutation Guard: Enforces STRICT SEQUENTIAL STAGE ADVANCEMENT and binds stage changes to advance_order_stage()
CREATE OR REPLACE FUNCTION public.check_order_mutations()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
DECLARE
  v_caller UUID;
BEGIN
  v_caller := (SELECT auth.uid());

  -- Immutable core fields for both buyer and designer
  NEW.id := OLD.id;
  NEW.quotation_id := OLD.quotation_id;
  NEW.buyer_id := OLD.buyer_id;
  NEW.designer_id := OLD.designer_id;
  NEW.total_amount := OLD.total_amount;
  NEW.payment_status := OLD.payment_status; -- Strictly frozen against both buyer and designer
  NEW.created_at := OLD.created_at;
  NEW.updated_at := pg_catalog.now();

  -- Designer modifications
  IF v_caller = OLD.designer_id THEN
    IF OLD.stage <> NEW.stage THEN
      -- Direct stage updates CANNOT bypass milestone creation
      IF pg_catalog.current_setting('keep_fashion.stage_advance', true) IS DISTINCT FROM 'active' THEN
        RAISE EXCEPTION 'Order stages cannot be updated directly. Use the advance_order_stage function to advance stages and record milestone proofs atomically.';
      END IF;

      -- Enforce strict sequential progression:
      -- FABRIC_SOURCING -> CUTTING -> STITCHING -> TRIAL_FITTING -> DISPATCHED -> DELIVERED
      IF NOT (
        (OLD.stage = 'FABRIC_SOURCING'::public.order_stage AND NEW.stage = 'CUTTING'::public.order_stage) OR
        (OLD.stage = 'CUTTING'::public.order_stage AND NEW.stage = 'STITCHING'::public.order_stage) OR
        (OLD.stage = 'STITCHING'::public.order_stage AND NEW.stage = 'TRIAL_FITTING'::public.order_stage) OR
        (OLD.stage = 'TRIAL_FITTING'::public.order_stage AND NEW.stage = 'DISPATCHED'::public.order_stage) OR
        (OLD.stage = 'DISPATCHED'::public.order_stage AND NEW.stage = 'DELIVERED'::public.order_stage)
      ) THEN
        RAISE EXCEPTION 'Invalid stage transition from % to %. Stages must advance strictly: FABRIC_SOURCING -> CUTTING -> STITCHING -> TRIAL_FITTING -> DISPATCHED -> DELIVERED.',
          OLD.stage, NEW.stage;
      END IF;
    END IF;
    RETURN NEW;
  END IF;

  -- Buyer modifications: Buyer CANNOT modify tailoring production stage
  IF v_caller = OLD.buyer_id THEN
    NEW.stage := OLD.stage;
    RETURN NEW;
  END IF;

  RAISE EXCEPTION 'Unauthorized to modify this order.';
END;
$$;

DROP TRIGGER IF EXISTS trg_order_mutations ON public.orders;
CREATE TRIGGER trg_order_mutations
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.check_order_mutations();

-- 5F. Order Milestone Mutation Guard: Supports trusted initial creation and synchronized stage updates
CREATE OR REPLACE FUNCTION public.check_milestone_mutations()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
DECLARE
  v_caller UUID;
  v_assigned_designer UUID;
  v_order_stage public.order_stage;
  v_order_id UUID;
BEGIN
  -- CASE 1: Trusted atomic order creation workflow (creates initial FABRIC_SOURCING milestone)
  IF TG_OP <> 'DELETE' AND pg_catalog.current_setting('keep_fashion.order_creation', true) = 'active' THEN
    IF TG_OP = 'INSERT' AND NEW.stage_name = 'FABRIC_SOURCING'::public.order_stage THEN
      NEW.created_at := pg_catalog.now();
      NEW.updated_at := pg_catalog.now();
      RETURN NEW;
    END IF;
  END IF;

  -- CASE 2: Trusted atomic stage advancement workflow.
  -- Hardened: the milestone stage MUST equal the order's current (just-advanced)
  -- stage and the caller MUST be the assigned designer. This prevents the
  -- transaction-local flag from being abused to attach arbitrary milestones.
  IF TG_OP <> 'DELETE' AND pg_catalog.current_setting('keep_fashion.stage_advance', true) = 'active' THEN
    IF TG_OP = 'INSERT' THEN
      SELECT stage, designer_id INTO v_order_stage, v_assigned_designer
      FROM public.orders
      WHERE id = NEW.order_id;

      IF NOT FOUND THEN
        RAISE EXCEPTION 'Referenced order does not exist.';
      END IF;

      IF NEW.stage_name IS DISTINCT FROM v_order_stage THEN
        RAISE EXCEPTION 'Stage-advance milestone rejected: milestone stage (%) must equal the order''s current stage (%).',
          NEW.stage_name, v_order_stage;
      END IF;

      IF v_assigned_designer IS DISTINCT FROM (SELECT auth.uid()) THEN
        RAISE EXCEPTION 'Stage-advance milestone rejected: caller is not the assigned designer.';
      END IF;

      NEW.created_at := pg_catalog.now();
      NEW.updated_at := pg_catalog.now();
      RETURN NEW;
    END IF;
  END IF;

  -- CASE 3: Direct designer manipulation (INSERT / UPDATE / DELETE)
  v_caller := (SELECT auth.uid());
  IF v_caller IS NULL THEN
    RAISE EXCEPTION 'Authentication required.';
  END IF;

  v_order_id := CASE WHEN TG_OP = 'DELETE' THEN OLD.order_id ELSE NEW.order_id END;

  SELECT designer_id, stage INTO v_assigned_designer, v_order_stage
  FROM public.orders
  WHERE id = v_order_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Referenced order does not exist.';
  END IF;

  IF v_caller <> v_assigned_designer THEN
    RAISE EXCEPTION 'Only the assigned designer for this order can manage milestones.';
  END IF;

  -- DELIVERED orders are immutable proof records: no milestone may be
  -- inserted, edited, or deleted once the order reaches DELIVERED.
  IF v_order_stage = 'DELIVERED'::public.order_stage THEN
    RAISE EXCEPTION 'Milestones of a DELIVERED order are immutable proof records and cannot be modified.';
  END IF;

  -- On manual INSERT, ensure the milestone matches the order's current stage
  IF TG_OP = 'INSERT' THEN
    IF NEW.stage_name <> v_order_stage THEN
      RAISE EXCEPTION 'Milestone stage (%) must match current order stage (%). Use advance_order_stage to advance.',
        NEW.stage_name, v_order_stage;
    END IF;
    NEW.created_at := pg_catalog.now();
    NEW.updated_at := pg_catalog.now();
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE' THEN
    NEW.id := OLD.id;
    NEW.order_id := OLD.order_id;
    NEW.stage_name := OLD.stage_name; -- Stage name of an existing milestone is immutable
    NEW.created_at := OLD.created_at;
    NEW.updated_at := pg_catalog.now();
    RETURN NEW;
  END IF;

  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_milestone_mutations ON public.order_milestones;
CREATE TRIGGER trg_milestone_mutations
  BEFORE INSERT OR UPDATE OR DELETE ON public.order_milestones
  FOR EACH ROW EXECUTE FUNCTION public.check_milestone_mutations();

-- ==============================================================================
-- 6. ATOMIC TRANSACTION WORKFLOW FUNCTIONS
-- ==============================================================================

-- 6A. Atomic Quotation Acceptance & Order Creation
CREATE OR REPLACE FUNCTION public.accept_quotation_and_create_order(p_quotation_id UUID)
RETURNS UUID 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
DECLARE
  v_caller UUID;
  v_request_id UUID;
  v_buyer_id UUID;
  v_designer_id UUID;
  v_final_price NUMERIC(12, 2);
  v_quote_status public.quote_status;
  v_request_status public.request_status;
  v_new_order_id UUID;
BEGIN
  v_caller := (SELECT auth.uid());
  IF v_caller IS NULL THEN
    RAISE EXCEPTION 'Authentication required.';
  END IF;

  -- 1. Enable transaction-scoped authorization flag (is_local = true)
  PERFORM pg_catalog.set_config('keep_fashion.order_creation', 'active', true);

  -- 2. Fetch & lock quotation
  SELECT request_id, designer_id, final_price, status
  INTO v_request_id, v_designer_id, v_final_price, v_quote_status
  FROM public.quotations
  WHERE id = p_quotation_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Quotation not found.';
  END IF;

  -- 3. Fetch & lock request
  SELECT buyer_id, status
  INTO v_buyer_id, v_request_status
  FROM public.custom_requests
  WHERE id = v_request_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Associated custom request not found.';
  END IF;

  -- 4. Verify caller is the request owner
  IF v_buyer_id <> v_caller THEN
    RAISE EXCEPTION 'Only the buyer who posted the request can accept a quotation.';
  END IF;

  -- 5. Verify request is still OPEN
  IF v_request_status <> 'OPEN'::public.request_status THEN
    RAISE EXCEPTION 'Cannot accept quote: Request is already %.', v_request_status;
  END IF;

  -- 6. Verify quotation is still PENDING
  IF v_quote_status <> 'PENDING'::public.quote_status THEN
    RAISE EXCEPTION 'Quotation is no longer pending (current status: %).', v_quote_status;
  END IF;

  -- 7. Prevent duplicate orders
  IF EXISTS (SELECT 1 FROM public.orders WHERE quotation_id = p_quotation_id) THEN
    RAISE EXCEPTION 'An order has already been created for this quotation.';
  END IF;

  -- 8. Transition accepted quote to ACCEPTED
  UPDATE public.quotations
  SET status = 'ACCEPTED'::public.quote_status, updated_at = pg_catalog.now()
  WHERE id = p_quotation_id;

  -- 9. Transition competing pending quotes on this request to REJECTED
  UPDATE public.quotations
  SET status = 'REJECTED'::public.quote_status, updated_at = pg_catalog.now()
  WHERE request_id = v_request_id AND id <> p_quotation_id AND status = 'PENDING'::public.quote_status;

  -- 10. Transition request to ASSIGNED
  UPDATE public.custom_requests
  SET status = 'ASSIGNED'::public.request_status, updated_at = pg_catalog.now()
  WHERE id = v_request_id;

  -- 11. Create production order
  INSERT INTO public.orders (
    quotation_id,
    buyer_id,
    designer_id,
    total_amount,
    stage,
    payment_status
  )
  VALUES (
    p_quotation_id,
    v_buyer_id,
    v_designer_id,
    v_final_price,
    'FABRIC_SOURCING'::public.order_stage,
    'SIMULATED_PAID'
  )
  RETURNING id INTO v_new_order_id;

  -- 12. Create initial milestone record
  INSERT INTO public.order_milestones (
    order_id,
    stage_name,
    notes
  )
  VALUES (
    v_new_order_id,
    'FABRIC_SOURCING'::public.order_stage,
    'Order confirmed. Fabric sourcing initiated.'
  );

  RETURN v_new_order_id;
END;
$$;

-- 6B. Atomic Order Stage Advancement & Milestone Proof Creation
CREATE OR REPLACE FUNCTION public.advance_order_stage(
  p_order_id UUID,
  p_next_stage public.order_stage,
  p_photo_proof_url TEXT DEFAULT NULL,
  p_notes TEXT DEFAULT NULL
)
RETURNS UUID 
LANGUAGE plpgsql 
SECURITY DEFINER 
SET search_path = ''
AS $$
DECLARE
  v_caller UUID;
  v_designer_id UUID;
  v_current_stage public.order_stage;
  v_milestone_id UUID;
BEGIN
  v_caller := (SELECT auth.uid());
  IF v_caller IS NULL THEN
    RAISE EXCEPTION 'Authentication required.';
  END IF;

  -- 1. Fetch & lock order
  SELECT designer_id, stage
  INTO v_designer_id, v_current_stage
  FROM public.orders
  WHERE id = p_order_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order not found.';
  END IF;

  -- 2. Verify caller is the assigned designer
  IF v_caller <> v_designer_id THEN
    RAISE EXCEPTION 'Only the assigned designer can advance the order stage.';
  END IF;

  -- 3. Set transaction-scoped token for stage advancement
  PERFORM pg_catalog.set_config('keep_fashion.stage_advance', 'active', true);

  -- 4. Advance order stage (trigger trg_order_mutations strictly validates sequential progression)
  UPDATE public.orders
  SET stage = p_next_stage, updated_at = pg_catalog.now()
  WHERE id = p_order_id;

  -- 5. Insert corresponding milestone record
  INSERT INTO public.order_milestones (
    order_id,
    stage_name,
    photo_proof_url,
    notes
  )
  VALUES (
    p_order_id,
    p_next_stage,
    p_photo_proof_url,
    p_notes
  )
  RETURNING id INTO v_milestone_id;

  RETURN v_milestone_id;
END;
$$;

-- Function Execution Privileges
REVOKE ALL ON FUNCTION public.accept_quotation_and_create_order(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.accept_quotation_and_create_order(UUID) TO authenticated;

REVOKE ALL ON FUNCTION public.advance_order_stage(UUID, public.order_stage, TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.advance_order_stage(UUID, public.order_stage, TEXT, TEXT) TO authenticated;

-- Revoke direct execution of trigger functions (they must only fire on table events)
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, authenticated, anon;
REVOKE ALL ON FUNCTION public.enforce_profile_immutability() FROM PUBLIC, authenticated, anon;
REVOKE ALL ON FUNCTION public.enforce_designer_profile_guard() FROM PUBLIC, authenticated, anon;
REVOKE ALL ON FUNCTION public.check_quotation_mutations() FROM PUBLIC, authenticated, anon;
REVOKE ALL ON FUNCTION public.check_request_mutations() FROM PUBLIC, authenticated, anon;
REVOKE ALL ON FUNCTION public.check_order_mutations() FROM PUBLIC, authenticated, anon;
REVOKE ALL ON FUNCTION public.check_milestone_mutations() FROM PUBLIC, authenticated, anon;

-- ==============================================================================
-- 7. SECURE PUBLIC DESIGNER DIRECTORY VIEW
-- ==============================================================================
CREATE OR REPLACE VIEW public.designer_directory AS
SELECT 
  d.id AS designer_profile_id,
  d.user_id,
  d.brand_name,
  d.bio,
  d.specialties,
  d.hourly_rate,
  d.is_student,
  d.is_verified,
  d.city,
  p.full_name,
  p.avatar_url,
  d.created_at
FROM public.designer_profiles d
JOIN public.profiles p ON p.id = d.user_id;

GRANT SELECT ON public.designer_directory TO authenticated, anon;

-- ==============================================================================
-- 8. ROW LEVEL SECURITY (RLS) POLICIES & TABLE GRANTS
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buyer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.designer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_milestones ENABLE ROW LEVEL SECURITY;

-- 8A. Table Level DML Grants
-- STRICT: No table-level UPDATE is granted on profiles. Column grants only.
GRANT SELECT ON public.profiles TO authenticated;

-- Direct INSERT on public.orders is REVOKED. Orders are formed solely via accept_quotation_and_create_order()
REVOKE INSERT ON public.orders FROM authenticated, anon, PUBLIC;
GRANT SELECT, UPDATE ON public.orders TO authenticated;

GRANT SELECT, INSERT, UPDATE ON public.buyer_profiles TO authenticated;
GRANT SELECT, INSERT ON public.designer_profiles TO authenticated;
-- Column-level UPDATE on designer_profiles: is_verified is NEVER user-writable.
REVOKE UPDATE ON public.designer_profiles FROM authenticated;
REVOKE UPDATE ON public.designer_profiles FROM anon, PUBLIC;
GRANT UPDATE (brand_name, bio, specialties, hourly_rate, is_student, city) ON public.designer_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.custom_requests TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.quotations TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.order_milestones TO authenticated;

-- 8B. Profiles: Users can only read and update their own record
DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own" 
  ON public.profiles FOR SELECT TO authenticated 
  USING (id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" 
  ON public.profiles FOR UPDATE TO authenticated 
  USING (id = (SELECT auth.uid()))
  WITH CHECK (id = (SELECT auth.uid()));

-- 8C. Buyer Profiles: Strictly private to owner
DROP POLICY IF EXISTS "buyer_profiles_select_own" ON public.buyer_profiles;
CREATE POLICY "buyer_profiles_select_own" 
  ON public.buyer_profiles FOR SELECT TO authenticated 
  USING (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "buyer_profiles_insert_own" ON public.buyer_profiles;
CREATE POLICY "buyer_profiles_insert_own" 
  ON public.buyer_profiles FOR INSERT TO authenticated 
  WITH CHECK (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "buyer_profiles_update_own" ON public.buyer_profiles;
CREATE POLICY "buyer_profiles_update_own" 
  ON public.buyer_profiles FOR UPDATE TO authenticated 
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- 8D. Designer Profiles: Public discovery, owner-only mutation
DROP POLICY IF EXISTS "designer_profiles_select_public" ON public.designer_profiles;
CREATE POLICY "designer_profiles_select_public" 
  ON public.designer_profiles FOR SELECT TO authenticated 
  USING (true);

DROP POLICY IF EXISTS "designer_profiles_insert_own" ON public.designer_profiles;
CREATE POLICY "designer_profiles_insert_own" 
  ON public.designer_profiles FOR INSERT TO authenticated 
  WITH CHECK (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "designer_profiles_update_own" ON public.designer_profiles;
CREATE POLICY "designer_profiles_update_own" 
  ON public.designer_profiles FOR UPDATE TO authenticated 
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- 8E. Custom Requests
DROP POLICY IF EXISTS "requests_select_policy" ON public.custom_requests;
CREATE POLICY "requests_select_policy" 
  ON public.custom_requests FOR SELECT TO authenticated 
  USING (buyer_id = (SELECT auth.uid()) OR status = 'OPEN'::public.request_status);

DROP POLICY IF EXISTS "requests_insert_own" ON public.custom_requests;
CREATE POLICY "requests_insert_own" 
  ON public.custom_requests FOR INSERT TO authenticated 
  WITH CHECK (buyer_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "requests_update_own" ON public.custom_requests;
CREATE POLICY "requests_update_own" 
  ON public.custom_requests FOR UPDATE TO authenticated 
  USING (buyer_id = (SELECT auth.uid()))
  WITH CHECK (buyer_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "requests_delete_own" ON public.custom_requests;
CREATE POLICY "requests_delete_own" 
  ON public.custom_requests FOR DELETE TO authenticated 
  USING (buyer_id = (SELECT auth.uid()) AND status = 'OPEN'::public.request_status);

-- 8F. Quotations
DROP POLICY IF EXISTS "quotations_select_participants" ON public.quotations;
CREATE POLICY "quotations_select_participants" 
  ON public.quotations FOR SELECT TO authenticated 
  USING (
    designer_id = (SELECT auth.uid()) OR 
    EXISTS (
      SELECT 1 FROM public.custom_requests r 
      WHERE r.id = request_id AND r.buyer_id = (SELECT auth.uid())
    )
  );

DROP POLICY IF EXISTS "quotations_insert_designer" ON public.quotations;
CREATE POLICY "quotations_insert_designer" 
  ON public.quotations FOR INSERT TO authenticated 
  WITH CHECK (designer_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "quotations_update_participants" ON public.quotations;
CREATE POLICY "quotations_update_participants" 
  ON public.quotations FOR UPDATE TO authenticated 
  USING (
    designer_id = (SELECT auth.uid()) OR 
    EXISTS (
      SELECT 1 FROM public.custom_requests r 
      WHERE r.id = request_id AND r.buyer_id = (SELECT auth.uid())
    )
  );

-- 8G. Orders: Read and update strictly for participating buyer and designer
-- No direct INSERT policy exists. Inserts occur exclusively through accept_quotation_and_create_order()
DROP POLICY IF EXISTS "orders_select_participants" ON public.orders;
CREATE POLICY "orders_select_participants" 
  ON public.orders FOR SELECT TO authenticated 
  USING (buyer_id = (SELECT auth.uid()) OR designer_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "orders_update_participants" ON public.orders;
CREATE POLICY "orders_update_participants" 
  ON public.orders FOR UPDATE TO authenticated 
  USING (buyer_id = (SELECT auth.uid()) OR designer_id = (SELECT auth.uid()));

-- 8H. Order Milestones: Read for order participants; mutations strictly by assigned designer
DROP POLICY IF EXISTS "milestones_select_participants" ON public.order_milestones;
CREATE POLICY "milestones_select_participants" 
  ON public.order_milestones FOR SELECT TO authenticated 
  USING (
    EXISTS (
      SELECT 1 FROM public.orders o 
      WHERE o.id = order_id AND (o.buyer_id = (SELECT auth.uid()) OR o.designer_id = (SELECT auth.uid()))
    )
  );

DROP POLICY IF EXISTS "milestones_insert_designer" ON public.order_milestones;
CREATE POLICY "milestones_insert_designer" 
  ON public.order_milestones FOR INSERT TO authenticated 
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders o 
      WHERE o.id = order_id AND o.designer_id = (SELECT auth.uid())
    )
  );

DROP POLICY IF EXISTS "milestones_update_designer" ON public.order_milestones;
CREATE POLICY "milestones_update_designer" 
  ON public.order_milestones FOR UPDATE TO authenticated 
  USING (
    EXISTS (
      SELECT 1 FROM public.orders o 
      WHERE o.id = order_id AND o.designer_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders o 
      WHERE o.id = order_id AND o.designer_id = (SELECT auth.uid())
    )
  );

DROP POLICY IF EXISTS "milestones_delete_designer" ON public.order_milestones;
CREATE POLICY "milestones_delete_designer" 
  ON public.order_milestones FOR DELETE TO authenticated 
  USING (
    EXISTS (
      SELECT 1 FROM public.orders o 
      WHERE o.id = order_id AND o.designer_id = (SELECT auth.uid())
    )
  );

-- ==============================================================================
-- 9. STORAGE BUCKETS & COMPREHENSIVE CRUD POLICIES
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('portfolio-media', 'portfolio-media', true),
  ('request-inspirations', 'request-inspirations', false),
  ('wardrobe-items', 'wardrobe-items', false),
  ('order-milestones', 'order-milestones', false)
ON CONFLICT (id) DO NOTHING;

-- BUCKET 1: Portfolio Media (Public lookbook; owner-only write/update/delete)
DROP POLICY IF EXISTS "storage_portfolio_select" ON storage.objects;
CREATE POLICY "storage_portfolio_select" ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "storage_portfolio_insert" ON storage.objects;
CREATE POLICY "storage_portfolio_insert" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

DROP POLICY IF EXISTS "storage_portfolio_update" ON storage.objects;
CREATE POLICY "storage_portfolio_update" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'portfolio-media' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text))
  WITH CHECK (bucket_id = 'portfolio-media' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

DROP POLICY IF EXISTS "storage_portfolio_delete" ON storage.objects;
CREATE POLICY "storage_portfolio_delete" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'portfolio-media' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

-- BUCKET 2: Wardrobe Items (Strictly private personal closet)
DROP POLICY IF EXISTS "storage_wardrobe_select" ON storage.objects;
CREATE POLICY "storage_wardrobe_select" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'wardrobe-items' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

DROP POLICY IF EXISTS "storage_wardrobe_insert" ON storage.objects;
CREATE POLICY "storage_wardrobe_insert" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'wardrobe-items' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

DROP POLICY IF EXISTS "storage_wardrobe_update" ON storage.objects;
CREATE POLICY "storage_wardrobe_update" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'wardrobe-items' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text))
  WITH CHECK (bucket_id = 'wardrobe-items' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

DROP POLICY IF EXISTS "storage_wardrobe_delete" ON storage.objects;
CREATE POLICY "storage_wardrobe_delete" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'wardrobe-items' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

-- BUCKET 3: Request Inspirations (Private bucket)
-- Path conventions:
--   Staging (pre-request):  <buyer_uid>/draft/<file_uuid>.<ext>
--   Attached (post-request): <buyer_uid>/<request_id>/<file>
-- SELECT: the owning buyer (folder[1] = uid) OR a designer whose quotation on
-- that request is still eligible (PENDING or ACCEPTED). WITHDRAWN and REJECTED
-- quotations lose access automatically because policies re-evaluate per query.
-- The 'draft' segment can never match a request_id::text, so staged uploads
-- remain owner-only until formally associated with a request.
DROP POLICY IF EXISTS "storage_inspirations_select" ON storage.objects;
CREATE POLICY "storage_inspirations_select" ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'request-inspirations'
    AND (
      (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text)
      OR EXISTS (
        SELECT 1 FROM public.quotations q
        WHERE q.designer_id = (SELECT auth.uid())
          AND q.status IN ('PENDING'::public.quote_status, 'ACCEPTED'::public.quote_status)
          AND q.request_id::text = (string_to_array(name, '/'))[2]
      )
    )
  );

-- INSERT: owner folder, at least 3 path segments, image content only, and
-- EITHER the reserved 'draft' staging segment (pre-request uploads) OR a
-- request_id segment referencing a custom_requests row owned by the uploader.
DROP POLICY IF EXISTS "storage_inspirations_insert" ON storage.objects;
CREATE POLICY "storage_inspirations_insert" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'request-inspirations'
    AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text)
    AND cardinality(string_to_array(name, '/')) >= 3
    AND (metadata ->> 'mimetype') LIKE 'image/%'
    AND (
      (string_to_array(name, '/'))[2] = 'draft'
      OR EXISTS (
        SELECT 1 FROM public.custom_requests r
        WHERE r.id::text = (string_to_array(name, '/'))[2]
          AND r.buyer_id = (SELECT auth.uid())
      )
    )
  );

DROP POLICY IF EXISTS "storage_inspirations_update" ON storage.objects;
CREATE POLICY "storage_inspirations_update" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'request-inspirations' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text))
  WITH CHECK (bucket_id = 'request-inspirations' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

DROP POLICY IF EXISTS "storage_inspirations_delete" ON storage.objects;
CREATE POLICY "storage_inspirations_delete" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'request-inspirations' AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text));

-- BUCKET 4: Order Milestones (Private bucket)
-- Path convention: <uploader_uid>/<order_id>/<filename>
-- SELECT: the uploader OR any participant (buyer/designer) of that order.
DROP POLICY IF EXISTS "storage_milestones_select" ON storage.objects;
CREATE POLICY "storage_milestones_select" ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'order-milestones'
    AND (
      (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text)
      OR EXISTS (
        SELECT 1 FROM public.orders o
        WHERE o.id::text = (string_to_array(name, '/'))[2]
          AND (o.buyer_id = (SELECT auth.uid()) OR o.designer_id = (SELECT auth.uid()))
      )
    )
  );

-- INSERT: owner folder, >=3 segments, image only, and folder[2] must be an
-- order_id for which the caller is the ASSIGNED DESIGNER. Buyers cannot upload
-- milestone proofs; unrelated designers cannot attach files to foreign orders.
DROP POLICY IF EXISTS "storage_milestones_insert" ON storage.objects;
CREATE POLICY "storage_milestones_insert" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'order-milestones'
    AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text)
    AND cardinality(string_to_array(name, '/')) >= 3
    AND (metadata ->> 'mimetype') LIKE 'image/%'
    AND EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (string_to_array(name, '/'))[2]
        AND o.designer_id = (SELECT auth.uid())
    )
  );

-- UPDATE/DELETE: owner folder only, and blocked once the order is DELIVERED
-- (mirrors the order_milestones record-level immutability trigger).
DROP POLICY IF EXISTS "storage_milestones_update" ON storage.objects;
CREATE POLICY "storage_milestones_update" ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'order-milestones'
    AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text)
    AND NOT EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (string_to_array(name, '/'))[2]
        AND o.stage = 'DELIVERED'::public.order_stage
    )
  )
  WITH CHECK (
    bucket_id = 'order-milestones'
    AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text)
    AND NOT EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (string_to_array(name, '/'))[2]
        AND o.stage = 'DELIVERED'::public.order_stage
    )
  );

DROP POLICY IF EXISTS "storage_milestones_delete" ON storage.objects;
CREATE POLICY "storage_milestones_delete" ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'order-milestones'
    AND (string_to_array(name, '/'))[1] = (SELECT auth.uid()::text)
    AND NOT EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (string_to_array(name, '/'))[2]
        AND o.stage = 'DELIVERED'::public.order_stage
    )
  );

-- ==============================================================================
-- 10. PERFORMANCE INDEXES (Idempotent)
-- Covers all foreign-key lookup paths used by RLS policies and queries.
-- UNIQUE constraints already index profiles.id, buyer_profiles.user_id,
-- designer_profiles.user_id, orders.quotation_id and order_milestones
-- (order_id, stage_name).
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_custom_requests_buyer_id ON public.custom_requests (buyer_id);
CREATE INDEX IF NOT EXISTS idx_custom_requests_status ON public.custom_requests (status);
CREATE INDEX IF NOT EXISTS idx_quotations_request_id ON public.quotations (request_id);
CREATE INDEX IF NOT EXISTS idx_quotations_designer_id ON public.quotations (designer_id);
CREATE INDEX IF NOT EXISTS idx_orders_buyer_id ON public.orders (buyer_id);
CREATE INDEX IF NOT EXISTS idx_orders_designer_id ON public.orders (designer_id);
CREATE INDEX IF NOT EXISTS idx_order_milestones_order_id ON public.order_milestones (order_id);

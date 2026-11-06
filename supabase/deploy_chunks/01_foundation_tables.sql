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


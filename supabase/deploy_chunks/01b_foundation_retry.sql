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


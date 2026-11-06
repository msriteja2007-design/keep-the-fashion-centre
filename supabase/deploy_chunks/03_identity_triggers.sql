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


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


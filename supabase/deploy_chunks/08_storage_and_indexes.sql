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

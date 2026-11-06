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


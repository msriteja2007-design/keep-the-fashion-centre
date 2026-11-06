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


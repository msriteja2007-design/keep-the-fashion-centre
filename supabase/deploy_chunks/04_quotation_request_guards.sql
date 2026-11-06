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


# KFC Schema — Chunked Deployment Guide

These 8 files are **exact, unmodified slices** of `../schema.sql` (verified: concatenating
`01` through `08` in order reproduces `schema.sql` byte-for-byte). Execute them **in order**,
one at a time, in the **Supabase SQL Editor** of project `rkkokvaunigxfhnhqucv`.

> Paste each file's full contents into a fresh SQL Editor query and click **Run**.
> Wait for "Success. No rows returned" (normal for DDL) before proceeding.

---

## Execution order & verification

### Chunk 01 — `01_foundation_tables.sql` (236 lines)
**Contains:** legacy policy cleanup, all 4 enums, all 7 tables
(`profiles`, `buyer_profiles`, `designer_profiles`, `custom_requests`,
`quotations`, `orders`, `order_milestones`).

**Verify after running:**
```sql
SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY 1;
```
Expect exactly 7 tables. If 0 → wrong project selected; stop.

### Chunk 02 — `02_constraints_and_backfill.sql` (91 lines)
**Contains:** pricing/milestone/order constraint migrations (4B) and the
idempotent existing-user backfill (4C).

**Verify:**
```sql
SELECT COUNT(*) FROM public.profiles;
```
Expect ≥ 1 row per existing `auth.users` entry (your test account included).
If the script raised an exception about NULL/mismatched quotation prices,
existing data needs manual repair before re-running — do not force it.

### Chunk 03 — `03_identity_triggers.sql` (128 lines)
**Contains:** `handle_new_user` signup trigger, profile immutability trigger,
designer verification guard, profiles column-level UPDATE grant.

**Verify:**
```sql
SELECT tgname FROM pg_trigger
WHERE tgrelid IN ('public.profiles'::regclass, 'public.designer_profiles'::regclass)
  AND NOT tgisinternal;
```
Expect `on_auth_user_created`, `enforce_profile_immutability_trigger`,
`enforce_designer_profile_guard_trigger`.

### Chunk 04 — `04_quotation_request_guards.sql` (177 lines)
**Contains:** quotation mutation guard (pricing formula, status flow,
accept-via-workflow-only) and custom-request status guard (INSERT forced OPEN,
ASSIGNED only via workflow).

**Verify:** triggers `trg_quotation_mutation`, `trg_request_mutations` exist
(same `pg_trigger` query with `quotations`/`custom_requests` regclasses).

### Chunk 05 — `05_order_milestone_guards.sql` (171 lines)
**Contains:** order sequential-stage guard and milestone mutation guard
(incl. DELETE protection and DELIVERED immutability).

**Verify:** triggers `trg_order_mutations`, `trg_milestone_mutations` exist.

### Chunk 06 — `06_workflow_functions.sql` (203 lines)
**Contains:** `accept_quotation_and_create_order()` and
`advance_order_stage()` RPCs plus all EXECUTE privilege grants/revokes.

**Verify:**
```sql
SELECT proname FROM pg_proc WHERE pronamespace = 'public'::regnamespace;
```
Expect 8 functions (6 triggers + 2 RPCs).

### Chunk 07 — `07_view_and_rls.sql` (206 lines)
**Contains:** `designer_directory` view, all table grants, and every RLS policy.

**Verify:**
```sql
SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';
SELECT COUNT(*) FROM pg_policies WHERE schemaname = 'public';
```
All 7 tables `rowsecurity = true`; expect ~15 public policies.

### Chunk 08 — `08_storage_and_indexes.sql` (183 lines)
**Contains:** 4 storage buckets, all storage.objects policies
(portfolio, wardrobe, inspirations incl. draft staging, milestones),
and performance indexes.

**Verify:**
```sql
SELECT id, public FROM storage.buckets ORDER BY id;
```
Expect `order-milestones`, `portfolio-media`, `request-inspirations`,
`wardrobe-items` (only `portfolio-media` public = true).

---

## After all 8 chunks

Run the full smoke test: sign up a new user → profile rows auto-created →
`/dashboard` loads. Then re-run **all 8 chunks once more** to confirm
idempotency (every statement is `IF NOT EXISTS` / `OR REPLACE` /
`DROP ... IF EXISTS` / `ON CONFLICT DO NOTHING`).

## If a chunk fails

- **Do not continue** to the next chunk.
- The Supabase SQL Editor runs each file as one implicit transaction batch;
  an error mid-file may leave earlier statements applied. Re-running the same
  chunk is safe (all statements are idempotent).
- Paste the exact error message for diagnosis.

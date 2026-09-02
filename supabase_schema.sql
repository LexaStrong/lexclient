-- =======================================================
-- LEXTECH SOLUTIONS - COMPLETE RESET & RECREATE SCRIPT
-- =======================================================

-- STEP 1: FORCE DELETE / DROP EVERYTHING RELATED TO SUBMISSIONS
DROP TRIGGER IF EXISTS on_submission_created ON public.submissions;
DROP POLICY IF EXISTS "Allow public inserts" ON public.submissions;
DROP POLICY IF EXISTS "Allow service role full access" ON public.submissions;
DROP INDEX IF EXISTS idx_submissions_created_at;
DROP INDEX IF EXISTS idx_submissions_ref;
DROP TABLE IF EXISTS public.submissions CASCADE;

-- STEP 2: RECREATE THE SUBMISSIONS TABLE FROM SCRATCH
CREATE TABLE public.submissions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  reference_number text,
  status text DEFAULT 'New' NOT NULL, -- 'New', 'Contacted', 'In Progress', 'Won', 'Closed'
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  business_name text,
  primary_goal text NOT NULL,
  budget_band text,
  target_date text,
  raw_data jsonb NOT NULL -- Stores the entire form response exactly as submitted
);

-- STEP 3: CREATE SPEED & SEARCH INDEXES
CREATE INDEX idx_submissions_created_at ON public.submissions (created_at DESC);
CREATE INDEX idx_submissions_ref ON public.submissions (reference_number);

-- STEP 4: ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

-- STEP 5: PERMIT ANONYMOUS INTAKE INSERTS FROM DISCOVERY WIZARD
CREATE POLICY "Allow public inserts" ON public.submissions
  FOR INSERT
  WITH CHECK (true);

-- STEP 6: PERMIT SERVICE ROLE COMPLETE ACCESS FOR ADMIN DASHBOARD
CREATE POLICY "Allow service role full access" ON public.submissions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

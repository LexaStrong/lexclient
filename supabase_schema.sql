-- Create the submissions table
CREATE TABLE submissions (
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

-- Index for speedy lookups by reference number & created_at
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_ref ON submissions (reference_number);

-- Turn on Row Level Security (RLS)
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (so public users can submit the form)
CREATE POLICY "Allow public inserts" ON submissions
  FOR INSERT
  WITH CHECK (true);

-- Allow admins to read all (uses service_role key which bypasses RLS)


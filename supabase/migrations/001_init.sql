-- Initial Supabase schema for Human Rights Platform
-- Creates core tables, enables RLS, and adds example seed data

-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- campaigns
CREATE TABLE IF NOT EXISTS public.campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  category text NOT NULL,
  summary text,
  body text,
  cover_image text,
  goal_amount numeric(12,2) DEFAULT 0,
  raised_amount numeric(12,2) DEFAULT 0,
  status text DEFAULT 'draft',
  created_at timestamptz DEFAULT now()
);

-- donations
CREATE TABLE IF NOT EXISTS public.donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid REFERENCES public.campaigns(id) ON DELETE SET NULL,
  donor_name text,
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  message text,
  created_at timestamptz DEFAULT now()
);

-- articles / case_studies / policy_briefs / research_reports unified table example
CREATE TABLE IF NOT EXISTS public.contents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL, -- article | case_study | policy_brief | research_report
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  category text,
  body text,
  pdf_url text,
  is_premium boolean DEFAULT false,
  published_at timestamptz,
  source_citation text,
  created_at timestamptz DEFAULT now()
);

-- profiles linking to auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  role text,
  is_premium_member boolean DEFAULT false,
  premium_started_at timestamptz
);

-- newsletter_subscribers
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  subscribed_at timestamptz DEFAULT now()
);

-- contact_submissions
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  email text,
  message text,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security where appropriate
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

-- Policies
-- campaigns: allow public SELECT for published campaigns (status = 'published')
CREATE POLICY "Public select published campaigns" ON public.campaigns
  FOR SELECT USING (status = 'published');

-- contents: allow public select for non-premium content; premium only for premium members
CREATE POLICY "Public select non-premium contents" ON public.contents
  FOR SELECT USING (is_premium = false OR (
    EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.is_premium_member = true
    )
  ));

-- donations: allow inserts from anon/any user if amount > 0
CREATE POLICY "Allow insert donations" ON public.donations
  FOR INSERT WITH CHECK (amount > 0);

-- Simple select policy for donations (admins or none). For now deny public SELECT to protect donor info.

-- Seed sample data (campaigns across categories)

-- Seed sample contents
INSERT INTO public.contents (kind, title, slug, category, body, is_premium, published_at, source_citation)
VALUES
  ('article', 'Understanding the Regional Crisis', 'understanding-regional-crisis', 'childrens-rights', 'Article body text...', false, now(), 'UN Field Report, 2025'),
  ('case_study', 'Legal Aid Outcomes 2024', 'legal-aid-outcomes-2024', 'gender-equality', 'Case study body...', false, now(), 'Internal Evaluation Report'),
  ('policy_brief', 'Policy Recommendations for Climate Adaptation', 'policy-climate-adapt', 'climate-justice', 'Policy brief PDF URL...', false, now(), 'Institute for Climate Policy'),
  ('research_report', 'Longitudinal Study on Displacement', 'longitudinal-displacement-2023', 'refugee-support', 'Research report body...', true, now(), 'Peer-reviewed study, 2023');

-- Seed newsletter subscriber
INSERT INTO public.newsletter_subscribers (email) VALUES ('researcher@example.com') ON CONFLICT DO NOTHING;

-- Seed contact submission example
INSERT INTO public.contact_submissions (name, email, message) VALUES ('Jane Doe', 'jane@example.com', 'Interested in collaborating on policy brief research') ON CONFLICT DO NOTHING;

-- Notes:
-- - Profiles (auth.users) should be created via Supabase Auth flows; create corresponding rows in public.profiles for premium members.
-- - For production, tighten donation policies, add triggers for raised_amount updates, and add appropriate indexes.

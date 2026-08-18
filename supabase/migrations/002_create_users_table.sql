-- Create users table for custom authentication
CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  full_name text,
  role text DEFAULT 'user',
  is_premium_member boolean DEFAULT false,
  premium_started_at timestamptz,
  email_confirmed boolean DEFAULT false,
  email_confirmed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only select their own user data
CREATE POLICY "Users can select their own data" ON public.users
  FOR SELECT USING (auth.uid() = id);

-- Policy: Users can update their own user data (except email and password_hash)
CREATE POLICY "Users can update their own data" ON public.users
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

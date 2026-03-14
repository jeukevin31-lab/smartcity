-- 1. Create custom types
CREATE TYPE user_role AS ENUM ('citizen', 'authority', 'admin');
CREATE TYPE incident_status AS ENUM ('pending', 'in_progress', 'resolved');

-- 2. Create tables
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  role user_role DEFAULT 'citizen'::user_role NOT NULL,
  full_name TEXT,
  zone TEXT, -- For authorities to filter incidents by zone
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.incident_types (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.incidents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  citizen_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  type_id UUID REFERENCES public.incident_types(id) ON DELETE RESTRICT NOT NULL,
  description TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  address TEXT,
  photo_url TEXT,
  status incident_status DEFAULT 'pending'::incident_status NOT NULL,
  zone TEXT, -- Automatically assigned based on coordinates (e.g., via Edge Function or DB trigger)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.incident_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.incidents ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS Policies

-- Profiles: Users can read their own profile. Admins can read all.
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Incident Types: Everyone can read incident types
CREATE POLICY "Everyone can view incident types" ON public.incident_types
  FOR SELECT USING (true);

-- Incidents:
-- Citizens can insert their own incidents
CREATE POLICY "Citizens can insert own incidents" ON public.incidents
  FOR INSERT WITH CHECK (auth.uid() = citizen_id);

-- Citizens can view their own incidents
CREATE POLICY "Citizens can view own incidents" ON public.incidents
  FOR SELECT USING (auth.uid() = citizen_id);

-- Authorities can view all incidents (or filter by zone in the app, or enforce here)
CREATE POLICY "Authorities can view all incidents" ON public.incidents
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('authority', 'admin'))
  );

-- Authorities can update incident status
CREATE POLICY "Authorities can update incidents" ON public.incidents
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('authority', 'admin'))
  );

-- 5. Realtime setup
-- Enable realtime for incidents table
alter publication supabase_realtime add table incidents;

-- 6. Insert default incident types
INSERT INTO public.incident_types (name, icon) VALUES
  ('Accident de route', 'car-crash'),
  ('Incendie', 'flame'),
  ('Panne de courant', 'zap'),
  ('Fuite d''eau', 'droplet'),
  ('Trouble à l''ordre public', 'alert-triangle');

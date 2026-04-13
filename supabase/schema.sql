-- ──────────────────────────────────────────────────────────────────────────────
-- Restaurant Gojo – Supabase Schema
-- Run in: Supabase Dashboard → SQL Editor → New Query
-- ──────────────────────────────────────────────────────────────────────────────

-- Reservations table
create table if not exists public.reservations (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null,
  email         text not null,
  phone         text not null,
  date          date not null,
  time          text not null,
  guests        integer not null check (guests >= 1),
  special_requests text,
  status        text not null default 'pending'
                check (status in ('pending', 'confirmed', 'cancelled'))
);

-- Contact messages table
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name       text not null,
  email      text not null,
  subject    text not null,
  message    text not null
);

-- Enable Row Level Security
alter table public.reservations enable row level security;
alter table public.contact_messages enable row level security;

-- Allow anonymous inserts (forms submit without auth)
create policy "Allow anon inserts on reservations"
  on public.reservations for insert
  to anon
  with check (true);

create policy "Allow anon inserts on contact_messages"
  on public.contact_messages for insert
  to anon
  with check (true);

-- Only authenticated users (admins) can read
create policy "Allow authenticated reads on reservations"
  on public.reservations for select
  to authenticated
  using (true);

create policy "Allow authenticated reads on contact_messages"
  on public.contact_messages for select
  to authenticated
  using (true);

-- Indexes
create index if not exists reservations_date_idx on public.reservations (date);
create index if not exists reservations_email_idx on public.reservations (email);
create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

-- Jobs table
CREATE TABLE IF NOT EXISTS public.jobs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text NOT NULL,
  requirements text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Applications table
CREATE TABLE IF NOT EXISTS public.applications (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  job_id uuid REFERENCES public.jobs(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  motivation text NOT NULL,
  cv_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

alter table public.jobs enable row level security;
alter table public.applications enable row level security;

create policy "Allow anon reads on jobs"
  on public.jobs for select
  to anon
  using (is_active = true);

create policy "Allow authenticated reads on jobs"
  on public.jobs for select
  to authenticated
  using (true);

create policy "Allow anon inserts on applications"
  on public.applications for insert
  to anon
  with check (true);

create policy "Allow authenticated reads on applications"
  on public.applications for select
  to authenticated
  using (true);

-- Seed Data for Jobs
INSERT INTO public.jobs (title, description, requirements) VALUES 
('Sous-Chef', 'We zijn op zoek naar een ervaren Sous-Chef om onze keuken te versterken, met een focus op de authentieke Ethiopische keuken en het managen van de drukke diensten. Je zorgt voor hoge gerechtsstandaarden en bewaakt onze culinaire visie.', 'Minimaal 3 jaar ervaring in een drukke keuken. Diepe waardering voor Ethiopische kruiden en traditionele kookmethodes is een grote pre. Sterke leiderschapsvaardigheden en een echte teamplayer.'),
('Bediening / Gastheer(vrouw)', 'Sluit je aan bij ons dynamische team! Je bent primair verantwoordelijk voor uitstekende gastvrijheid, je legt ons unieke menu met plezier uit aan gasten die nog onbekend zijn met de Ethiopische keuken, en je zorgt steevast voor een warme ''Gojo'' (thuis) ervaring.', 'Eerdere horeca e-ervaring is gewenst. Uitstekende communicatieve vaardigheden in het Nederlands en Engels. Een ware passie voor horeca en gretig om bij te leren over de Ethiopische cultuur.'),
('Keukenhulp / Afwasser', 'Een essentiële rol in ons team. Je zorgt ervoor dat de keuken soepel, schoon en georganiseerd blijft draaien. Jouw taken bevatten het afwassen, voorbereidend kookwerk (prep) en natuurlijk het bewaken van de hygiënestandaarden.', 'Geen specifieke eerdere ervaring vereist, maar een sterke werkethiek en kunnen presteren in een dynamische keuken is cruciaal. Je bent simpelweg een extreem betrouwbare teamspeler.');

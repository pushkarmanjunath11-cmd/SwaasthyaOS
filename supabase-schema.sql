-- Run this in your Supabase SQL Editor to create the required tables.

-- Bookings table
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  service text not null,
  staff_name text not null,
  booking_date date not null,
  booking_time time not null,
  status text not null default 'pending'
    check (status in ('pending','confirmed','cancelled','completed')),
  notes text
);

-- Customers table
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text not null,
  email text not null unique,
  phone text not null,
  membership_type text check (membership_type in ('basic','premium','elite')),
  membership_expires date,
  total_sessions integer default 0,
  last_visit date,
  avatar_url text,
  health_notes text
);

-- Staff table
create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  email text not null,
  phone text not null,
  specialization text[] default '{}',
  avatar_url text,
  is_active boolean default true
);

-- Enable RLS
alter table public.bookings enable row level security;
alter table public.customers enable row level security;
alter table public.staff enable row level security;

-- Public policy for bookings (insert from booking form)
create policy "Allow public insert on bookings"
  on public.bookings for insert
  to anon
  with check (true);

create policy "Allow public select on bookings"
  on public.bookings for select
  to anon
  using (true);

-- Seed sample staff
insert into public.staff (name, role, email, phone, specialization, is_active) values
  ('Dr. Anika Sharma',  'Physiotherapist',  'anika@swaasthya.com',  '9876540001', array['Ortho Physio','Sports Rehab','Manual Therapy'], true),
  ('Coach Vikram Singh','Personal Trainer',  'vikram@swaasthya.com', '9876540002', array['Strength','Conditioning','HIIT'], true),
  ('Priya Nair',        'Yoga Therapist',    'priya@swaasthya.com',  '9876540003', array['Hatha Yoga','Therapeutic Yoga','Pranayama'], true),
  ('Dr. Meera Joshi',   'Physiotherapist',  'meera@swaasthya.com',  '9876540004', array['Neuro Physio','Electrotherapy'], true),
  ('Arjun Patel',       'Sports Therapist', 'arjun@swaasthya.com',  '9876540005', array['Sports Massage','Cupping','Recovery'], true),
  ('Rahul Verma',       'Wellness Coach',   'rahul@swaasthya.com',  '9876540006', array['Mindfulness','CBT Coaching'], false)
on conflict do nothing;

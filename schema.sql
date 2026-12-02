-- =============================================================================
-- AROCENA A LA MESA — Esquema PostgreSQL / Supabase (Sincronizado con producción)
-- =============================================================================

create table if not exists public.chefs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  badge text not null default 'Perfil demostrativo',
  display_name text not null,
  project_name text not null,
  specialty text not null,
  culinary_philosophy text not null,
  featured_concepts text[] not null default '{}',
  image_url text,
  is_demo boolean not null default true,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_chefs_published_order
  on public.chefs (is_published, sort_order);

create table if not exists public.editions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  edition_number text not null,
  title text not null,
  subtitle text not null,
  category text not null check (category in ('Arte', 'Temporada', 'Chefs invitados', 'Exposiciones')),
  status text not null check (status in ('conceptual', 'proxima', 'disponible', 'finalizada')),
  layout_span text not null default 'standard',
  accent_color text not null default '#54242C',
  surface_tint text not null default '#171717',
  short_description text not null,
  story text not null,
  artistic_inspiration text not null,
  artistic_theme text not null,
  chef_id uuid references public.chefs (id) on delete set null,
  chef_label text,
  chef_note text,
  event_date text,
  event_schedule text,
  access_info text,
  price_mxn numeric(10, 2) check (price_mxn is null or price_mxn >= 0),
  courses_count integer not null default 4 check (courses_count > 0),
  max_capacity integer check (max_capacity is null or max_capacity > 0),
  includes text[] not null default '{}',
  has_dessert_activity boolean not null default false,
  dessert_activity_context text,
  hero_image_url text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_editions_category_status
  on public.editions (category, status)
  where is_published = true;

create index if not exists idx_editions_chef_id
  on public.editions (chef_id);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions (id) on delete cascade,
  course_type text not null check (
    course_type in (
      'Entradas',
      'Platos principales',
      'Postres',
      'Bebidas y coctelería',
      'Maridajes'
    )
  ),
  name text not null,
  artistic_tag text not null,
  price_label text not null default 'Incluido en el menú',
  ingredients_description text not null,
  curatorial_story text not null,
  pairing_note text,
  chef_credit text not null,
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_menu_items_edition_course
  on public.menu_items (edition_id, course_type, sort_order);

create table if not exists public.interest_registrations (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid references public.editions (id) on delete set null,
  edition_slug text,
  edition_title text not null,
  full_name text not null,
  email text not null,
  phone text,
  guests_count integer not null default 2 check (guests_count between 1 and 12),
  preferred_date_note text,
  special_requests text,
  estimated_total_mxn numeric(10, 2),
  is_simulation boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_interest_registrations_edition_created
  on public.interest_registrations (edition_id, created_at desc);

alter table public.chefs enable row level security;
alter table public.editions enable row level security;
alter table public.menu_items enable row level security;
alter table public.interest_registrations enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.chefs, public.editions, public.menu_items to anon, authenticated;
grant insert on public.interest_registrations to anon, authenticated;

create policy "Public read published chefs"
  on public.chefs for select
  to anon, authenticated
  using (is_published = true);

create policy "Public read published editions"
  on public.editions for select
  to anon, authenticated
  using (is_published = true);

create policy "Public read menu items of published editions"
  on public.menu_items for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.editions e
      where e.id = menu_items.edition_id
        and e.is_published = true
    )
  );

create policy "Public insert interest registration"
  on public.interest_registrations for insert
  to anon, authenticated
  with check (is_simulation = true);

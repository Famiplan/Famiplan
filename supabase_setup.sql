-- Jalankan skrip ini di SQL Editor Supabase jika ingin menyambungkan Famiplan ke Cloud
create table if not exists public.famiplan_states (
  family_id text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.famiplan_states enable row level security;

create policy "Allow read write by family_id"
  on public.famiplan_states
  for all
  using (true)
  with check (true);

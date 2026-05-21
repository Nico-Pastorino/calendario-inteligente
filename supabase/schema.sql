create extension if not exists "pgcrypto";

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date date not null,
  start_time time not null,
  end_time time not null,
  location text not null default '',
  description text not null default '',
  category text not null default '',
  color text not null default '#2563eb',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_date_idx on public.events(date);
create index if not exists events_date_time_idx on public.events(date, start_time);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists events_set_updated_at on public.events;
create trigger events_set_updated_at
before update on public.events
for each row
execute function public.set_updated_at();

alter table public.events enable row level security;

drop policy if exists "events public read" on public.events;
drop policy if exists "events public insert" on public.events;
drop policy if exists "events public update" on public.events;
drop policy if exists "events public delete" on public.events;

create policy "events public read" on public.events for select using (true);
create policy "events public insert" on public.events for insert with check (true);
create policy "events public update" on public.events for update using (true) with check (true);
create policy "events public delete" on public.events for delete using (true);

insert into public.events (title, date, start_time, end_time, location, description, category, color)
values
  ('Reunion de organizacion', current_date + interval '1 day', '19:30', '21:00', 'Sede central', 'Revisar calendario del mes y definir responsables.', 'Reunion', '#2563eb'),
  ('Actividad al aire libre', current_date + interval '6 days', '16:00', '18:30', 'Predio norte', 'Encuentro abierto con cupos limitados.', 'Actividad', '#12a970'),
  ('Cena mensual', current_date + interval '13 days', '21:00', '23:30', 'Salon principal', '', 'Social', '#f59e0b')
on conflict do nothing;

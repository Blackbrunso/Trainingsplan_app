-- Trainingsplan-App: Datenbank für Benutzerkonten
-- Einmal im Supabase-Dashboard unter "SQL Editor" ausführen. Mehrfaches Ausführen schadet nicht.
--
-- Prinzip: Jede Person hat genau eine Zeile mit ihren eigenen Daten (Plan, Einstellungen, Fortschritt).
-- Row Level Security sorgt in der Datenbank selbst dafür, dass niemand fremde Zeilen lesen,
-- anlegen, ändern oder löschen kann, egal was der Browser schickt.

-- 1. Persönliche Daten ---------------------------------------------------------------------------

create table if not exists public.user_data (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  constraint user_data_size check (pg_column_size(data) < 2000000)
);

alter table public.user_data enable row level security;

revoke all on table public.user_data from anon, authenticated;
grant select, insert, update, delete on table public.user_data to authenticated;

drop policy if exists "eigene Daten lesen" on public.user_data;
drop policy if exists "eigene Daten anlegen" on public.user_data;
drop policy if exists "eigene Daten ändern" on public.user_data;
drop policy if exists "eigene Daten löschen" on public.user_data;

create policy "eigene Daten lesen" on public.user_data
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "eigene Daten anlegen" on public.user_data
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "eigene Daten ändern" on public.user_data
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "eigene Daten löschen" on public.user_data
  for delete to authenticated using ((select auth.uid()) = user_id);

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists user_data_touch on public.user_data;
create trigger user_data_touch before insert or update on public.user_data
  for each row execute function public.touch_updated_at();

-- 2. Tageslimit für den KI-Assistenten -----------------------------------------------------------
-- Niemand kann diese Tabelle direkt lesen oder schreiben. Nur die Funktion use_ai_quota zählt hoch,
-- und zwar immer nur für die angemeldete Person selbst.

create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null default current_date,
  calls   integer not null default 0,
  primary key (user_id, day)
);

alter table public.ai_usage enable row level security;
revoke all on table public.ai_usage from anon, authenticated;

create or replace function public.use_ai_quota(daily_limit integer) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  n integer;
begin
  if uid is null then
    return false;
  end if;
  insert into public.ai_usage as u (user_id, day, calls) values (uid, current_date, 1)
    on conflict (user_id, day) do update set calls = u.calls + 1
    returning u.calls into n;
  return n <= least(greatest(daily_limit, 0), 200);
end $$;

revoke all on function public.use_ai_quota(integer) from public, anon;
grant execute on function public.use_ai_quota(integer) to authenticated;

-- 3. Konto selbst löschen ------------------------------------------------------------------------
-- Löscht das eigene Konto. Persönliche Daten und Zähler verschwinden über "on delete cascade" mit.

create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

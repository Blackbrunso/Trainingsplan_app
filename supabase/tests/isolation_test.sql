-- Prüft die Datentrennung zwischen zwei Benutzern direkt in der Datenbank.
-- Nach schema.sql im Supabase "SQL Editor" ausführen. Alles läuft in einer Transaktion,
-- die am Ende zurückgerollt wird: Es bleiben keine Testdaten oder Testkonten übrig.
-- Erwartetes Ergebnis: keine Fehlermeldung, drei Meldungen, die mit "OK" beginnen.
-- Jede Meldung mit "FEHLER" bricht ab und zeigt, was nicht stimmt.

begin;

insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'isolation-test-a@example.invalid'),
  ('22222222-2222-2222-2222-222222222222', 'isolation-test-b@example.invalid');

set local role authenticated;

-- Benutzer A legt seine Daten an
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}', true);
insert into public.user_data (user_id, data) values ('11111111-1111-1111-1111-111111111111', '{"wer":"A"}');

-- Benutzer B legt seine Daten an und versucht dann, an die von A zu kommen
select set_config('request.jwt.claims', '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}', true);
insert into public.user_data (user_id, data) values ('22222222-2222-2222-2222-222222222222', '{"wer":"B"}');

do $$
declare n integer;
begin
  select count(*) into n from public.user_data;
  if n <> 1 then raise exception 'FEHLER: Benutzer B sieht % Zeilen statt nur seiner eigenen', n; end if;

  select count(*) into n from public.user_data where user_id = '11111111-1111-1111-1111-111111111111';
  if n <> 0 then raise exception 'FEHLER: Benutzer B kann die Daten von A lesen'; end if;

  update public.user_data set data = '{"wer":"verändert"}' where user_id = '11111111-1111-1111-1111-111111111111';
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FEHLER: Benutzer B kann die Daten von A ändern'; end if;

  begin
    update public.user_data set user_id = '11111111-1111-1111-1111-111111111111' where user_id = '22222222-2222-2222-2222-222222222222';
    raise exception 'FEHLER: Benutzer B kann seine Zeile auf A umschreiben';
  exception when insufficient_privilege then
    null;
  end;
  raise notice 'OK: Benutzer B sieht und ändert nur eigene Daten';
end $$;

do $$
declare n integer;
begin
  delete from public.user_data where user_id = '11111111-1111-1111-1111-111111111111';
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FEHLER: Benutzer B kann die Daten von A löschen'; end if;
  begin
    insert into public.user_data (user_id, data) values ('33333333-3333-3333-3333-333333333333', '{}');
    raise exception 'FEHLER: Benutzer B kann Daten unter fremder Kennung anlegen';
  exception when insufficient_privilege or foreign_key_violation then
    null;
  end;
  begin
    perform 1 from public.ai_usage;
    raise exception 'FEHLER: Die KI-Zähler sind direkt lesbar';
  exception when insufficient_privilege then
    null;
  end;
  raise notice 'OK: Löschen, fremdes Anlegen und Zähler sind geschützt';
end $$;

-- Ohne Anmeldung (anon) darf gar nichts gehen
reset role;
set local role anon;
select set_config('request.jwt.claims', '{"role":"anon"}', true);

do $$
begin
  perform 1 from public.user_data;
  raise exception 'FEHLER: Ohne Anmeldung sind Daten lesbar';
exception when insufficient_privilege then
  raise notice 'OK: Ohne Anmeldung kein Zugriff';
end $$;

rollback;

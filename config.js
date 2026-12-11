/* Verbindung zu Supabase (Konten und Datenbank). Leer lassen = App läuft wie bisher nur auf diesem Gerät.
   supabaseUrl: Project URL, z. B. https://abcdefgh.supabase.co
   supabaseKey: der öffentliche Schlüssel (Publishable key "sb_publishable_…" oder der alte "anon"-Key).
   Dieser Schlüssel darf öffentlich sein: Die Datenbank schützt jede Zeile selbst (Row Level Security).
   Niemals hier eintragen: den secret/service_role-Key oder den Anthropic-API-Schlüssel. */
window.APP_CONFIG = {
  supabaseUrl: '',
  supabaseKey: ''
};

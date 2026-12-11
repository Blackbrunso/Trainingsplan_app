// Trainingsplan-App: KI-Trainingsassistent als Supabase Edge Function.
//
// Der Anthropic-Schlüssel liegt nur hier auf dem Server (Secret ANTHROPIC_API_KEY) und erreicht nie den Browser.
// Jede Anfrage muss von einer angemeldeten Person kommen; das prüft die Funktion selbst bei Supabase Auth.
// Pro Person und Tag gibt es ein Limit (COACH_DAILY_LIMIT), damit niemand das Guthaben aufbraucht.
// Die Funktion speichert nichts: Sie schlägt nur einen Plan vor. Übernommen wird er erst in der App,
// nach Bestätigung, im Konto der angemeldeten Person.
//
// Deploy: supabase functions deploy coach --no-verify-jwt
// (die Anmeldung wird unten im Code geprüft, das funktioniert mit alten und neuen Supabase-Schlüsseln)

import Anthropic from "npm:@anthropic-ai/sdk@^1.18.0";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const MODEL = Deno.env.get("COACH_MODEL") ?? "claude-opus-5-5";
const EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;
type Effort = (typeof EFFORTS)[number];
const EFFORT: Effort = (EFFORTS as readonly string[]).includes(Deno.env.get("COACH_EFFORT") ?? "")
  ? (Deno.env.get("COACH_EFFORT") as Effort)
  : "medium";
const DAILY_LIMIT = Math.max(0, Math.min(200, Number(Deno.env.get("COACH_DAILY_LIMIT") ?? "20") || 20));
const ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);

// Schlüssel nur aus den Secrets. Fehlt er, antwortet die Funktion mit "config" und die App plant ohne KI.
const API_KEY = Deno.env.get("ANTHROPIC_API_KEY") ?? "";
const client = API_KEY ? new Anthropic({ apiKey: API_KEY }) : null;

/* ---------- Hilfen ---------- */

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  const allow = ORIGINS.length === 0 ? "*" : ORIGINS.includes(origin) ? origin : ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function reply(req: Request, status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), "Content-Type": "application/json" },
  });
}

const str = (v: unknown, max: number): string => (typeof v === "string" ? v.trim().slice(0, max) : "");
const int = (v: unknown, lo: number, hi: number, def: number): number => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : def;
};
const pick = (v: unknown, allowed: readonly string[]): string[] =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && allowed.includes(x)))] : [];

/* ---------- Anmeldung und Tageslimit (immer im Namen der angemeldeten Person) ---------- */

function authHeaders(req: Request): Record<string, string> | null {
  const auth = req.headers.get("authorization") ?? "";
  const key = req.headers.get("apikey") ?? "";
  if (!/^Bearer\s+[\w.-]+$/.test(auth) || !key || !SUPABASE_URL) return null;
  return { authorization: auth, apikey: key };
}

async function currentUserId(h: Record<string, string>): Promise<string | null> {
  const r = await fetch(SUPABASE_URL + "/auth/v1/user", { headers: h });
  if (!r.ok) return null;
  const u = await r.json().catch(() => null);
  return u && typeof u.id === "string" ? u.id : null;
}

async function takeQuota(h: Record<string, string>): Promise<boolean> {
  const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/use_ai_quota", {
    method: "POST",
    headers: { ...h, "Content-Type": "application/json" },
    body: JSON.stringify({ daily_limit: DAILY_LIMIT }),
  });
  if (!r.ok) throw new Error("use_ai_quota " + r.status);
  return (await r.json()) === true;
}

/* ---------- Eingaben prüfen ---------- */

const GOALS = ["schlag", "knie", "sprung", "muskel", "kraft", "fitness", "abnehmen", "beweglich"] as const;
const LEVELS = ["anfaenger", "fortgeschritten", "profi"] as const;
const MUSCLES = ["ganz", "brust", "ruecken", "schulter", "arme", "rumpf", "beine", "gesaess", "waden"] as const;
const EQUIP = ["koerper", "kurzhantel", "langhantel", "maschinen", "kabel", "band", "medizinball", "box", "klimmzug"] as const;
const STYLES = ["kraft", "hypertrophie", "athletik", "zirkel", "mobility", "volleyball"] as const;
const KINDS = ["gym", "vb", "rest"] as const;
const LANGS = { de: "German", it: "Italian", en: "English" } as const;

type LibItem = { id: string; name: string; cat: string };
type PlanItem = { id: string; name: string; sets: string; note: string };
type PlanDay = { weekday: number; title: string; kind: string; goals: string[]; minutes: number; items: PlanItem[] };
type Plan = { name: string; summary: string; changes: string; days: PlanDay[] };

function cleanLibrary(v: unknown): LibItem[] {
  if (!Array.isArray(v)) return [];
  return v.slice(0, 300).map((x) => ({ id: str(x?.id, 40), name: str(x?.name, 80), cat: str(x?.cat, 20) }))
    .filter((x) => /^[\w-]+$/.test(x.id) && x.name);
}

function cleanPlan(v: unknown, lib: Set<string>): Plan | null {
  if (!v || typeof v !== "object") return null;
  const p = v as Record<string, unknown>;
  const seen = new Set<number>();
  const days: PlanDay[] = (Array.isArray(p.days) ? p.days : []).slice(0, 7).map((d: Record<string, unknown>) => ({
    weekday: int(d?.weekday, 0, 6, 0),
    title: str(d?.title, 60) || "Training",
    kind: (KINDS as readonly string[]).includes(d?.kind as string) ? (d.kind as string) : "gym",
    goals: pick(d?.goals, ["schlag", "knie", "sprung"]),
    minutes: int(d?.minutes, 10, 240, 60),
    items: (Array.isArray(d?.items) ? d.items : []).slice(0, 20).map((it: Record<string, unknown>) => {
      const id = str(it?.id, 40);
      let sets = str(it?.sets, 40);
      if (!/^\d+\s*×/.test(sets)) sets = "3 × " + (sets || "10");
      return { id: lib.has(id) ? id : "", name: str(it?.name, 80), sets, note: str(it?.note, 200) };
    }).filter((it: PlanItem) => it.id || it.name),
  })).filter((d: PlanDay) => !seen.has(d.weekday) && seen.add(d.weekday) && (d.items.length > 0 || d.kind === "rest"));
  if (!days.length) return null;
  return { name: str(p.name, 60) || "Plan", summary: str(p.summary, 600), changes: str(p.changes, 600), days };
}

/* ---------- Auftrag an Claude ---------- */

const PLAN_SCHEMA = {
  type: "object",
  properties: {
    name: { type: "string", description: "Short plan name, max 40 characters" },
    summary: { type: "string", description: "2 to 3 sentences: why this plan fits the person" },
    changes: { type: "string", description: "When revising: what changed and why, 1 to 2 sentences. Otherwise empty." },
    days: {
      type: "array",
      description: "Only the training days. Days not listed are rest days.",
      items: {
        type: "object",
        properties: {
          weekday: { type: "integer", description: "0 = Monday ... 6 = Sunday" },
          title: { type: "string", description: "Session name, max 40 characters" },
          kind: { type: "string", enum: ["gym", "vb", "rest"], description: "gym = strength/athletic session, vb = volleyball practice day, rest = active recovery" },
          goals: { type: "array", items: { type: "string", enum: ["schlag", "knie", "sprung"] }, description: "Only if the session serves spike power (schlag), knee health (knie) or jump height (sprung)" },
          minutes: { type: "integer", description: "Planned duration in minutes" },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string", description: "Exercise id from the library, or empty string for an exercise that is not in the library" },
                name: { type: "string", description: "Exercise name in the requested language" },
                sets: { type: "string", description: "Always 'N × reps', e.g. '3 × 8–10' or '3 × 30 sec' in the requested language" },
                note: { type: "string", description: "One short coaching cue, or empty" },
              },
              required: ["id", "name", "sets", "note"],
              additionalProperties: false,
            },
          },
        },
        required: ["weekday", "title", "kind", "goals", "minutes", "items"],
        additionalProperties: false,
      },
    },
  },
  required: ["name", "summary", "changes", "days"],
  additionalProperties: false,
};

function systemPrompt(lang: keyof typeof LANGS, lib: LibItem[]): string {
  return [
    "You are an experienced strength and conditioning coach inside a training-plan app.",
    "You build weekly training plans that a person will follow on their own, so every plan must be safe, realistic for the stated time, and easy to follow.",
    "",
    "How to build the plan:",
    "- Prefer exercises from the library below and use their exact id. Use an empty id only when the library has nothing suitable, and then give a clear, common exercise name.",
    "- Respect the available equipment strictly. Never plan an exercise that needs equipment the person does not have.",
    "- Match volume to the level: beginners 2 to 3 sets and fewer exercises, advanced 3 to 4 sets, pros up to 5 sets on main lifts.",
    "- Fit each session into the stated minutes, counting about 2 to 3 minutes per set including rest, plus warm-up.",
    "- Spread the training days over the week with rest between hard sessions for the same muscles.",
    "- If the person mentions knee pain or jumper's knee, or chose the knee goal: no jumps or plyometrics, slow controlled leg work, isometric holds, and hip work.",
    "- Do not diagnose. If the notes describe acute pain or an injury, keep the plan gentle and say in the summary that a doctor or physiotherapist should check it.",
    "- When revising, keep everything the person did not ask to change, and explain the change in 'changes'.",
    "- Write every text field in " + LANGS[lang] + ". The 'sets' field always starts with the number of sets, then ' × ', then the reps or time.",
    "",
    "Exercise library (id | name | category):",
    ...lib.map((x) => x.id + " | " + x.name + " | " + x.cat),
  ].join("\n");
}

function userPrompt(a: Record<string, unknown>, mode: string, plan: Plan | null, wish: string): string {
  const lines = [
    "Answers from the person:",
    "- Goals: " + (a.goals as string[]).join(", "),
    "- Level: " + a.level,
    "- Training days per week: " + a.days,
    "- Minutes per session: " + a.minutes,
    "- Muscle groups to focus on: " + ((a.muscles as string[]).join(", ") || "whole body"),
    "- Available equipment: " + ((a.equipment as string[]).join(", ") || "body weight only"),
    "- Preferred training style: " + ((a.styles as string[]).join(", ") || "no preference"),
    "- Preferred weekdays (0 = Monday): " + ((a.weekdays as number[]).join(", ") || "any"),
    "- Notes: " + (a.notes || "none"),
  ];
  if (mode === "revise" && plan) {
    lines.push("", "Current plan (JSON):", JSON.stringify(plan), "", "Change request from the person:", wish || "Improve the plan.");
  } else {
    lines.push("", "Create the weekly plan now.");
  }
  return lines.join("\n");
}

/* ---------- Anfrage ---------- */

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(req) });
  if (req.method !== "POST") return reply(req, 405, { error: "method" });

  const h = authHeaders(req);
  if (!h) return reply(req, 401, { error: "auth" });
  const uid = await currentUserId(h).catch(() => null);
  if (!uid) return reply(req, 401, { error: "auth" });

  const raw = await req.text();
  if (raw.length > 60000) return reply(req, 413, { error: "size" });
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return reply(req, 400, { error: "input" }); }

  const lang = (Object.keys(LANGS) as (keyof typeof LANGS)[]).includes(body.lang as keyof typeof LANGS)
    ? (body.lang as keyof typeof LANGS) : "de";
  const mode = body.mode === "revise" ? "revise" : "create";
  const lib = cleanLibrary(body.library);
  const libIds = new Set(lib.map((x) => x.id));
  const ans = (body.answers && typeof body.answers === "object" ? body.answers : {}) as Record<string, unknown>;
  const answers = {
    goals: pick(ans.goals, GOALS),
    level: (LEVELS as readonly string[]).includes(ans.level as string) ? ans.level : "fortgeschritten",
    days: int(ans.days, 1, 7, 3),
    minutes: int(ans.minutes, 15, 180, 60),
    muscles: pick(ans.muscles, MUSCLES),
    equipment: pick(ans.equipment, EQUIP),
    styles: pick(ans.styles, STYLES),
    weekdays: Array.isArray(ans.weekdays) ? [...new Set(ans.weekdays.map((x) => int(x, 0, 6, 0)))].slice(0, 7) : [],
    notes: str(ans.notes, 400),
  };
  if (!answers.goals.length) answers.goals = ["fitness"];
  const plan = mode === "revise" ? cleanPlan(body.plan, libIds) : null;
  const wish = str(body.wish, 500);
  if (lib.length < 5) return reply(req, 400, { error: "input" });
  if (mode === "revise" && !plan) return reply(req, 400, { error: "input" });

  if (!client) return reply(req, 500, { error: "config" });

  try {
    if (!(await takeQuota(h))) return reply(req, 429, { error: "limit", limit: DAILY_LIMIT });
  } catch (e) {
    console.error("quota", e);
    return reply(req, 500, { error: "server" });
  }

  const params = {
    model: MODEL,
    max_tokens: 16000,
    system: systemPrompt(lang, lib),
    messages: [{ role: "user" as const, content: userPrompt(answers, mode, plan, wish) }],
    output_config: { effort: EFFORT, format: { type: "json_schema" as const, schema: PLAN_SCHEMA } },
  };

  try {
    // Server-seitiger Fallback bei Ablehnungen; für Haiku gibt es ihn nicht.
    const msg = MODEL.startsWith("claude-haiku")
      ? await client.messages.create(params)
      : await client.beta.messages.create({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });

    if (msg.stop_reason === "refusal") return reply(req, 422, { error: "refusal" });
    if (msg.stop_reason === "max_tokens") return reply(req, 502, { error: "server" });
    let text = "";
    for (const block of msg.content) if (block.type === "text") text += block.text;
    const out = cleanPlan(JSON.parse(text), libIds);
    if (!out) return reply(req, 502, { error: "server" });
    return reply(req, 200, { plan: out });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError || e instanceof Anthropic.InternalServerError) {
      console.error("anthropic busy", e.status);
      return reply(req, 503, { error: "busy" });
    }
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) {
      console.error("anthropic key", e.status);
      return reply(req, 500, { error: "config" });
    }
    if (e instanceof Anthropic.APIError) {
      console.error("anthropic", e.status, e.message);
      return reply(req, 502, { error: "server" });
    }
    console.error("coach", e);
    return reply(req, 500, { error: "server" });
  }
});

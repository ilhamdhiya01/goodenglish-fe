import type { BrowserContext, Page, Route } from "@playwright/test";

import type {
  MenuId,
  SessionData,
  TrialSummary,
} from "@/lib/types/session.types";

// Browser-side stand-in for the backend: every request under /api/v1 is
// answered here, and progress writes are recorded so tests can assert what
// would have been saved.

export const API = "/api/v1";

export const ALL_MENUS: MenuId[] = [
  "plan",
  "vocab",
  "review",
  "scenario",
  "errors",
  "grammar",
  "pronunciation",
  "cheatsheet",
  "ai",
  "simulasi",
];

export const fullSession: SessionData = {
  label: "E2E",
  role: "learner",
  menus: ALL_MENUS,
  levels: ["beginner", "pre", "inter", "upper"],
  expiresAt: null,
};

// The restricted token from the redesign checklist: 3 menus, 1 level, no AI.
export const limitedSession: SessionData = {
  label: "E2E terbatas",
  role: "learner",
  menus: ["plan", "vocab", "review"],
  levels: ["beginner"],
  expiresAt: null,
};

/** "Now" for the mock data; E2E_NOW (an ISO date) pins it for visual runs. */
export const now = () =>
  process.env.E2E_NOW ? Date.parse(process.env.E2E_NOW) : Date.now();

/** A WIB day (YYYY-MM-DD) `daysAgo` before "now", as the server stores
 * Bacaan and Menyimak days. */
export const wibDay = (daysAgo = 0) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(
    now() - daysAgo * 86_400_000,
  );

/** Same epoch-day number the app uses (lib/helpers/storage.helper.ts). */
// The app's learning day: the token's time zone (default Asia/Jakarta).
export const today = () => {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
  })
    .format(now())
    .split("-")
    .map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
};

// Pre-intermediate week 1 words (lib/content/raw/w1.js); the 'pre' level has
// no key prefix.
export const DUE_KEYS = ["1:w:be", "1:w:have", "1:w:do"];

/** Progress with three known words due for review today. */
export const progressWithDue = () => ({
  level: "pre",
  known: Object.fromEntries(DUE_KEYS.map((k) => [k, 1])),
  srs: Object.fromEntries(DUE_KEYS.map((k) => [k, { st: 1, due: today() }])),
});

/** "Coba gratis" that ends in `sisa` days (1 = today is the last, 0 = over
 * since midnight). It lasts three days (WIB). */
export const trialSession = (sisa = 3): SessionData => {
  // 00.00 WIB, `days` from today.
  const midnight = (days: number) =>
    new Date((today() + days) * 86_400_000 - 7 * 3_600_000).toISOString();
  return {
    ...fullSession,
    label: "Rani Putri",
    menus: [...ALL_MENUS, "roleplay", "listening", "reading", "progress"],
    levels: ["beginner", "pre", "inter", "upper", "adv"],
    expiresAt: midnight(sisa),
    googleEmail: "rani@example.com",
    googleOnly: true,
    trial: {
      startedAt: midnight(sisa - 3),
      ended: sisa <= 0,
      keptUntil: midnight(sisa + 90),
    },
  };
};

export const adminSession: SessionData = { ...fullSession, role: "admin" };

export const progressSession: SessionData = {
  ...fullSession,
  menus: [...ALL_MENUS, "listening", "reading", "progress"],
};

/** A learner's progress docs with something in every "Progres" section. */
export const progressDocs = () => {
  const T = today();
  const iso = (d: number) => new Date(d * 86400000 + 3 * 3600000).toISOString();
  return {
    level: "pre",
    known: { "1:w:be": 1, "beginner|1:w:be": 1, "1:w:have": 1 },
    // One card due, so today's Rencana stays open (RencanaWriter rewrites
    // today from the activity log): the streak is the 2 days before.
    srs: { "1:w:have": { st: 1, due: T } },
    plan: {
      days: {
        [T - 1]: { b1: true, b2: true, b3: true },
        [T - 2]: { b1: true, b2: true, b3: true },
      },
      quiz: [{ d: T, scope: "week", level: "pre", week: 1, score: 17 }],
      week: { "pre|1": { rec: true, gpt: true } },
    },
    askprac: {
      tense1: { seen: 12, right: 6 },
      r1: { seen: 10, right: 9 },
    },
    activity: {
      v: 1,
      since: T - 20,
      days: {
        [T]: { m: { vocab: 600, grammar: 300 }, r: 8, g: 6, l: 5 },
        [T - 1]: { m: { review: 120 }, l: 2 },
      },
      events: [],
    },
    exam: {
      placement: {
        status: "done",
        date: iso(T - 3),
        recommended: { level: "inter", week: 5 },
      },
      attempts: [
        {
          id: "e1",
          level: "pre",
          date: iso(T - 1),
          pct: 82,
          passed: true,
          sections: {
            vocab: { right: 13, total: 15 },
            grammar: { right: 12, total: 15 },
            listening: { right: 8, total: 10 },
          },
        },
      ],
      base: "pre",
    },
  };
};

/** A learner who may also open "Menyimak". */
export const listeningSession: SessionData = {
  ...fullSession,
  menus: [...ALL_MENUS, "listening"],
};

/** A learner who may also open "Bacaan". */
export const readingSession: SessionData = {
  ...fullSession,
  menus: [...ALL_MENUS, "reading"],
};

/** Today's published "Bacaan" text (level pre; uses week 1 words: be,
 * have, do). */
export const readingText = (id: string, o: object = {}) => ({
  id,
  level: "pre",
  week: 0,
  slot: "A",
  day: wibDay(0),
  goal: null,
  status: "published",
  title: "A rainy morning",
  paragraphs: [
    {
      en: "I have a small quokka toy. We do our homework every day.",
      id: "Aku punya mainan quokka kecil. Kami mengerjakan PR setiap hari.",
    },
    {
      en: "It can be fun to jump in a puddle!",
      id: "Melompat ke genangan air bisa menyenangkan!",
    },
  ],
  targetWordsUsed: ["be", "have", "do"],
  glossary: [{ word: "puddle", meaningId: "genangan air" }],
  questions: [
    ...[1, 2, 3].map((n) => ({
      type: "mcq",
      question: `Question ${n}?`,
      options: ["Right", "Wrong 1", "Wrong 2", "Wrong 3"],
      answerIndex: 0,
      explanationId: `Penjelasan ${n}.`,
    })),
    {
      type: "true_false",
      statement: "They do homework every day.",
      answer: true,
      explanationId: "Disebut di paragraf 1.",
    },
    {
      type: "find_word",
      promptId: 'Temukan kata di teks yang artinya "genangan air"',
      answer: "puddle",
    },
  ],
  wordCount: 19,
  warnings: [],
  createdBy: "Admin",
  publishedAt: new Date(now()).toISOString(),
  createdAt: new Date(now()).toISOString(),
  updatedAt: new Date(now()).toISOString(),
  ...o,
});

/** A published Menyimak audio (level pre): Rina and Dan before a meeting.
 * Run-together phrases on lines 1 and 2 (did you, going to), so the flow
 * has both "Tangkap kata" gaps; line 4 is the one dictated. */
export const listenItem = (id: string, o: object = {}) => ({
  id,
  level: "pre",
  week: 0,
  day: wibDay(0),
  status: "published",
  type: "dialog",
  title: `Item ${id}`,
  speakers: {
    A: { name: "Rina", gender: "f" },
    B: { name: "Dan", gender: "m" },
  },
  lines: [
    { speaker: "A", text: "Morning, Dan. Did you finish the report?" },
    { speaker: "B", text: "Not yet. I'm going to send it this afternoon." },
    {
      speaker: "A",
      text: "Okay. What's holding it up?",
      note: "hold something up = menghambat",
    },
    {
      speaker: "B",
      text: "I'm still waiting for the sales numbers from Maya.",
    },
    { speaker: "A", text: "Got it. Can you tell me when it's done?" },
    { speaker: "B", text: "Sure. I'll message you before three." },
  ],
  questions: [
    {
      question: "Mereka sedang membicarakan apa?",
      options: [
        "Rencana rapat hari ini",
        "Laporan yang belum selesai",
        "Jadwal perjalanan dinas",
        "Liburan kantor",
      ],
      answerIndex: 1,
      explanationId: 'Rina bertanya "Did you finish the report?".',
    },
    {
      question: "Kapan Dan akan mengirim laporan?",
      options: ["Pagi ini", "Sore ini", "Besok", "Minggu depan"],
      answerIndex: 1,
      explanationId: 'Dan bilang "this afternoon".',
    },
    {
      question: "Dan masih menunggu apa?",
      options: [
        "Angka penjualan dari Maya",
        "Persetujuan dari Rina",
        "Laptop pengganti",
        "Email dari klien",
      ],
      answerIndex: 0,
      explanationId: 'Ia "waiting for the sales numbers from Maya".',
    },
  ],
  wordCount: 70,
  createdBy: "Admin",
  publishedAt: new Date(now()).toISOString(),
  createdAt: new Date(now()).toISOString(),
  updatedAt: new Date(now()).toISOString(),
  ...o,
});

/** A learner who may also use "Main peran" (needs Skenario too). */
export const roleplaySession: SessionData = {
  ...fullSession,
  menus: [...ALL_MENUS, "roleplay"],
};

/** A learner who may also use Ngobrol Live. */
export const ngobrolSession: SessionData = {
  ...fullSession,
  menus: [...ALL_MENUS, "ngobrol"],
};

/** Admin › Token akses: a free trial that is over. */
const TRIAL_TOKEN = {
  id: "t-coba",
  label: "Rani Putri",
  tokenPrefix: "ge_cb0",
  role: "learner",
  menus: [...ALL_MENUS, "roleplay"],
  levels: ["beginner", "pre", "inter", "upper", "adv"],
  maxDevices: 2,
  aiDailyLimit: 5,
  roleplayDailyLimit: 1,
  activeDevices: 1,
  status: "expired",
  expiresAt: "2026-12-28T17:00:00.000Z",
  revokedAt: null,
  lastUsedAt: null,
  createdAt: "2026-12-26T03:00:00.000Z",
  googleEmail: "rani@example.com",
  trial: true,
};

const ADMIN_TOKENS = (["active", "revoked", "expired"] as const).map(
  (status, i) => ({
    id: "t" + i,
    label: ["Budi", "Sari", "Kelas Sabtu"][i],
    tokenPrefix: "ge_ab" + i,
    role: "learner",
    menus: ALL_MENUS,
    levels: ["beginner", "pre"],
    maxDevices: 2,
    aiDailyLimit: 20,
    roleplayDailyLimit: 3,
    activeDevices: i === 0 ? 1 : 0,
    status,
    expiresAt: null,
    revokedAt: status === "revoked" ? new Date(now()).toISOString() : null,
    lastUsedAt: new Date(now()).toISOString(),
    createdAt: new Date(now()).toISOString(),
    googleEmail: i === 1 ? "sari@gmail.com" : null,
  }),
);

export interface MockOptions {
  session?: SessionData | null;
  progress?: Record<string, unknown>;
  aiUsage?: { used: number; limit: number | null };
  aiReply?: string;
  /** Sent after the reply as `event: check` (a checked sentence). */
  aiCheck?: Record<string, unknown>;
  roleplayUsage?: { used: number; limit: number | null };
  ngobrolUsage?: { used: number; limit: number | null; maxSec: number };
  /** What the STT "hears" from a recording ("" = 422 stt_no_speech). */
  roleplayTranscript?: string;
  /** Ucapkan: what is heard in each recording, in order: "pas" (default),
   * "ketukar" (the other word), "samar" (neither), or an error code. */
  ucapan?: string[];
  /** How many "Main peran" turns fail (502) before they work. */
  roleplayFailTurns?: number;
  /** Published Menyimak audio the learner gets (default: today's and yesterday's). */
  listeningItems?: unknown[];
  /** Published Bacaan texts the learner gets (default: today's and yesterday's). */
  readingTexts?: unknown[];
  /** "Dari bacaan": words admins added for a level (GET /vocab/shared-words). */
  sharedWords?: { level: string; [k: string]: unknown }[];
  /** The admin's message waiting for this learner (default: none). */
  kabar?: { id: string; title: string; body: string; target: string };
  /**
   * Behave like the real progress API: documents have versions, saves
   * update them (a reload sees them) and a save from an outdated version
   * gets 409 progress_conflict. Off: a fixed snapshot without versions.
   */
  versionedProgress?: boolean;
  /** GET /auth/providers says "Masuk dengan Google" is on. */
  google?: boolean;
  /** Admin › Token akses also lists a free trial. */
  trialToken?: boolean;
  /** GET /auth/trial: the receipt of a "Coba gratis". */
  trial?: TrialSummary;
  /** Answer /auth/me with this status instead (e.g. 503 = server down). */
  sessionStatus?: number;
  /** Activity reports already on the server (Rencana). */
  laporan?: Record<string, unknown>[];
  /** Admin week map rows (Rencana). */
  petaMinggu?: Record<string, unknown>[];
}

export interface MockApi {
  /** The admin changed this token: later answers use this session. */
  setSession: (session: SessionData) => void;
  /** Every accepted PUT /me/progress/:key body, in order. */
  puts: { key: string; data: unknown }[];
  /** Saves refused with 409 (versionedProgress). */
  conflicts: string[];
  /** Activity reports sent by the app (POST /me/laporan). */
  laporan: Record<string, unknown>[];
  /** POST /ai/check-sentences bodies. */
  checks: unknown[];
  /** PUT /admin/rencana/minggu bodies. */
  peta: unknown[];
  /** The documents the server holds now (versionedProgress). */
  server: Record<string, { data: unknown; version: number }>;
  /** Every POST /ai/chat body. */
  chats: unknown[];
  /** Google unlinks sent by the account menu. */
  google: string[];
  /** "Pengingat belajar": each saved body, or "DELETE". */
  pengingat: unknown[];
  /** The pairs sent to POST /stt/compare: [word asked for, the other]. */
  compared: [string, string][];
  /** "Kirim pesan": each message sent, each bubble mark or removal. */
  kabar: { call: string; body?: unknown }[];
  /** Every token action, "METHOD /admin/tokens/…". */
  admin: string[];
  /** Body of every PATCH /admin/tokens/:id. */
  tokenPatch: unknown[];
  /** Every "Main peran" call, "METHOD /roleplay/…" with its body. */
  roleplay: { path: string; body: unknown }[];
  /** Every admin Menyimak call, "METHOD /admin/listening/…" with its body. */
  listening: { call: string; body: unknown }[];
  /** Every Bacaan call (learner lookups and admin), with its body. */
  reading: { call: string; body: unknown }[];
  lastPut: (key: string) => unknown;
}

const json = (route: Route, data: unknown, status = 200) =>
  route.fulfill({
    status,
    contentType: "application/json",
    body: JSON.stringify(status < 400 ? { data } : data),
  });

const sse = (reply: string, check?: Record<string, unknown>) =>
  [
    `event: meta\ndata: ${JSON.stringify({ conversationId: "c-new" })}\n\n`,
    ...reply
      .split(/(?<= )/)
      .map((t) => `data: ${JSON.stringify({ text: t })}\n\n`),
    ...(check ? [`event: check\ndata: ${JSON.stringify(check)}\n\n`] : []),
    "event: done\ndata: {}\n\n",
  ].join("");

const CONVERSATIONS = [
  {
    id: "c1",
    title: "run out of vs run out",
    updatedAt: new Date(now()).toISOString(),
    messageCount: 4,
  },
];

export const installMockApi = async (
  context: BrowserContext,
  baseURL: string,
  opts: MockOptions = {},
): Promise<MockApi> => {
  let session = opts.session === undefined ? fullSession : opts.session;
  // "Kirim pesan", kept in memory: one learner allows notifications, one doesn't.
  const kabarAdmin = {
    people: [
      { id: "t0", label: "Budi", admin: false, devices: 2 },
      { id: "t1", label: "Sari", admin: false, devices: 0 },
      { id: "t9", label: "Ilham", admin: true, devices: 1 },
    ],
    sent: [
      {
        id: "k1",
        title: "Ngobrol Live sudah dibuka",
        body: "Coba ngobrol 5 menit dengan Gegi.",
        target: "ngobrol",
        toLabel: null as string | null,
        createdAt: "2026-12-30T09:05:00.000Z",
        pushSent: 2,
        pushFailed: 1,
        recipients: 5,
        seen: 4,
        removed: false,
      },
    ],
  };

  const api: MockApi = {
    setSession: (s) => (session = s),
    puts: [],
    conflicts: [],
    laporan: [],
    checks: [],
    peta: [],
    server: {},
    chats: [],
    compared: [],
    admin: [],
    tokenPatch: [],
    google: [],
    pengingat: [],
    kabar: [],
    roleplay: [],
    listening: [],
    reading: [],
    lastPut: (key) =>
      [...api.puts].reverse().find((p) => p.key === key)?.data ?? undefined,
  };

  // Admin Menyimak bank for this test (starts with one draft).
  const bank: (ReturnType<typeof listenItem> & Record<string, unknown>)[] = [
    listenItem("bank1", { status: "draft", title: "Station draft" }),
  ];

  // Admin Bacaan texts (start with one draft that misses the rules).
  const texts: (ReturnType<typeof readingText> & Record<string, unknown>)[] = [
    readingText("rd1", {
      status: "draft",
      title: "Warned draft",
      publishedAt: null,
      warnings: [{ code: "find_word_not_in_text", word: "puddles" }],
    }),
  ];

  // Meanings the AI gave for tapped words (Admin › Bacaan › Arti kata).
  const meanings = [
    {
      id: "wm1",
      word: "went",
      level: "pre",
      sentence: "The light went out.",
      lemma: "go",
      meaningId: "pergi",
      pron: "went",
      v2: "went",
      v3: "gone",
      createdAt: new Date(now()).toISOString(),
      updatedAt: new Date(now()).toISOString(),
    },
  ];

  // Explanations the AI wrote for saved words (Admin › Bacaan › Penjelasan kata).
  const wordNotes = [
    {
      id: "wn1",
      lemma: "lift",
      meaningId: "elevator",
      level: "pre",
      needsNote: true,
      note: {
        core: "Lift artinya elevator (bahasa Inggris Amerika).",
        forms: [["take the lift", "naik lift"]],
        use: [["We took the lift.", "Kami naik lift."]],
        traps: [],
      },
      createdAt: new Date(now()).toISOString(),
      updatedAt: new Date(now()).toISOString(),
    },
  ];

  // Like the backend: `akses` (lib/akses.ts) comes with the session, and again
  // with every /auth/me.
  const setAkses = (s: SessionData) =>
    context.addCookies([
      {
        name: "akses",
        value: encodeURIComponent(
          JSON.stringify({
            role: s.role,
            menus: s.menus,
            trialEnd: s.trial ? s.expiresAt : null,
          }),
        ),
        url: baseURL,
      },
    ]);
  if (session) {
    await context.addCookies([{ name: "session", value: "e2e", url: baseURL }]);
    await setAkses(session);
  }

  let clock = 1000;
  if (opts.versionedProgress) {
    for (const [k, data] of Object.entries(opts.progress ?? { level: "pre" }))
      api.server[k] = { data, version: clock };
  }

  await context.route(`**${API}/**`, async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname.slice(API.length);
    const method = req.method();

    if (path === "/auth/me") {
      if (opts.sessionStatus)
        return json(
          route,
          { errors: [{ message: "unavailable" }] },
          opts.sessionStatus,
        );
      if (session) await setAkses(session);
      return session
        ? json(route, session)
        : json(route, { errors: [{ message: "session_invalid" }] }, 401);
    }
    if (path === "/me/pengingat") {
      api.pengingat.push(method === "PUT" ? req.postDataJSON() : method);
      return json(route, null);
    }
    // The admin's message: the learner's bubble, and "Kirim pesan".
    if (path === "/me/kabar") return json(route, opts.kabar ?? null);
    if (path.startsWith("/me/kabar/") || path.startsWith("/admin/kabar")) {
      if (path === "/admin/kabar" && method === "GET")
        return json(route, kabarAdmin);
      const body = method === "DELETE" ? undefined : req.postDataJSON();
      api.kabar.push({ call: `${method} ${path}`, body });
      if (method === "POST")
        kabarAdmin.sent.unshift({
          id: "k2",
          ...(body as { title: string; body: string; target: string }),
          toLabel:
            kabarAdmin.people.find((p) => p.id === (body as { to: string }).to)
              ?.label ?? null,
          createdAt: new Date(now()).toISOString(),
          pushSent: 2,
          pushFailed: 0,
          recipients: 2,
          seen: 0,
          removed: false,
        });
      if (method === "DELETE")
        kabarAdmin.sent.find((k) => path.endsWith(`/${k.id}`))!.removed = true;
      return json(route, null);
    }
    // Like the backend: once a trial is over, nothing but these answers.
    if (path === "/auth/trial")
      return json(route, opts.trial ?? { words: 0, talks: 0, corrections: 0 });
    if (session?.trial?.ended && !path.startsWith("/auth/"))
      return json(route, { errors: [{ message: "token_expired" }] }, 401);
    if (path === "/auth/providers")
      return json(route, { google: opts.google ?? false });
    if (path === "/auth/redeem" && method === "POST") {
      const { token } = req.postDataJSON() as { token: string };
      // One token per backend refusal, to check every error message.
      const refusal: Record<string, [number, string]> = {
        ge_revoked: [403, "token_revoked"],
        ge_expired: [410, "token_expired"],
        ge_devices: [429, "device_limit"],
      };
      if (refusal[token]) {
        const [status, code] = refusal[token];
        return json(route, { errors: [{ message: code }] }, status);
      }
      if (token !== "ge_e2e") {
        return json(route, { errors: [{ message: "invalid_token" }] }, 401);
      }
      await context.addCookies([
        { name: "session", value: "e2e", url: baseURL },
      ]);
      await setAkses(fullSession);
      return json(route, fullSession);
    }
    if (path === "/auth/logout") return json(route, null);
    if (path === "/auth/google" && method === "DELETE") {
      api.google.push("unlink");
      return json(route, null);
    }

    // Rencana: activity log, week map, sentence check.
    if (path === "/me/laporan") {
      if (method === "POST") {
        const { items } = req.postDataJSON() as {
          items: Record<string, unknown>[];
        };
        api.laporan.push(...items);
        return json(route, { saved: items.length });
      }
      return json(route, [...(opts.laporan ?? []), ...api.laporan]);
    }
    if (path === "/rencana/minggu" || path === "/admin/rencana/minggu") {
      const level = new URL(req.url()).searchParams.get("level");
      if (method === "PUT") {
        const body = req.postDataJSON() as Record<string, unknown>;
        api.peta.push(body);
        const rows = (opts.petaMinggu ??= []);
        const at = rows.findIndex(
          (r) => r.level === body.level && r.week === body.week,
        );
        const row = { ...(at >= 0 ? rows[at] : {}), ...body };
        if (at >= 0) rows[at] = row;
        else rows.push(row);
        return json(route, row);
      }
      return json(
        route,
        (opts.petaMinggu ?? []).filter((r) => !level || r.level === level),
      );
    }
    if (path === "/ai/check-sentences" && method === "POST") {
      const body = req.postDataJSON() as { sentences: string[] };
      api.checks.push(body);
      // "goed" is the one mistake the mock knows.
      return json(route, {
        checks: body.sentences.map((s) => ({
          original: s,
          isCorrect: !/goed/.test(s),
          corrected: s.replace(/goed/g, "went"),
          explanationId: "Lampau dari go adalah went.",
          category: "tense",
        })),
      });
    }

    if (opts.versionedProgress && path.startsWith("/me/progress")) {
      const key = path.split("/")[3];
      if (!key && method === "GET") {
        const docs: Record<string, unknown> = {};
        const versions: Record<string, number> = {};
        for (const [k, d] of Object.entries(api.server)) {
          docs[k] = d.data;
          versions[k] = d.version;
        }
        const withVersions =
          new URL(req.url()).searchParams.get("withVersions") === "1";
        return json(route, withVersions ? { docs, versions } : docs);
      }
      if (key && method === "GET") {
        const d = api.server[key];
        return json(route, d ?? { data: null, version: null });
      }
      if (key && method === "PUT") {
        const { data, baseVersion } = req.postDataJSON() as {
          data: unknown;
          baseVersion?: number | null;
        };
        const now = api.server[key]?.version ?? null;
        if (baseVersion !== undefined && baseVersion !== now) {
          api.conflicts.push(key);
          return json(
            route,
            {
              errors: [{ field: "baseVersion", message: "progress_conflict" }],
            },
            409,
          );
        }
        const version = ++clock;
        api.server[key] = { data, version };
        api.puts.push({ key, data });
        return json(route, { version });
      }
    }
    if (path === "/me/progress" && method === "GET") {
      return json(route, opts.progress ?? { level: "pre" });
    }
    if (path.startsWith("/me/progress/") && method === "PUT") {
      const key = path.split("/").pop()!;
      const { data } = req.postDataJSON() as { data: unknown };
      api.puts.push({ key, data });
      return json(route, null);
    }

    if (path === "/ai/usage") {
      return json(route, opts.aiUsage ?? { used: 2, limit: 20 });
    }
    if (path === "/ai/conversations") return json(route, CONVERSATIONS);
    if (path.startsWith("/ai/conversations/")) {
      if (method === "DELETE") return json(route, null);
      return json(route, {
        ...CONVERSATIONS[0],
        hasMore: false,
        messages: [
          {
            id: "m1",
            role: "user",
            text: "bedanya run out of sama run out apa?",
            createdAt: CONVERSATIONS[0].updatedAt,
          },
          {
            id: "m2",
            role: "model",
            text: "**run out of** + benda: kamu yang kehabisan sesuatu.",
            createdAt: CONVERSATIONS[0].updatedAt,
          },
        ],
      });
    }
    if (path === "/ai/chat" && method === "POST") {
      api.chats.push(req.postDataJSON());
      if (opts.aiUsage && opts.aiUsage.limit !== null) {
        if (opts.aiUsage.used >= opts.aiUsage.limit) {
          return json(
            route,
            { errors: [{ message: "ai_quota_exceeded" }] },
            429,
          );
        }
      }
      return route.fulfill({
        status: 200,
        contentType: "text/event-stream",
        body: sse(
          opts.aiReply ?? "Run out of dipakai dengan benda.",
          opts.aiCheck,
        ),
      });
    }

    // "Main peran": 2 learner turns finish the mission (order: 3 steps).
    if (path === "/ngobrol/sessions" && method === "GET")
      return json(route, []);
    if (path === "/ngobrol/usage") {
      return json(
        route,
        opts.ngobrolUsage ?? { used: 0, limit: 2, maxSec: 300 },
      );
    }
    if (path === "/roleplay/usage") {
      return json(route, opts.roleplayUsage ?? { used: 0, limit: 3 });
    }
    if (path.startsWith("/roleplay/sessions")) {
      // The mic upload is multipart; everything else is JSON.
      if (path.endsWith("/transcribe")) {
        const raw = req.postDataBuffer() ?? Buffer.alloc(0);
        const text = raw.toString("latin1");
        const language = /name="language"\r\n\r\n(\w+)/.exec(text)?.[1];
        const file =
          /name="audio"; filename="([^"]+)"\r\nContent-Type: ([^\r]+)/.exec(
            text,
          );
        api.roleplay.push({
          path,
          body: {
            contentType: req.headers()["content-type"] ?? "",
            language,
            fileName: file?.[1],
            fileType: file?.[2],
            bytes: raw.length,
          },
        });
        const said =
          opts.roleplayTranscript ??
          (language === "id" ? "Saya mau dua kopi" : "I go to event yesterday");
        if (!said) {
          return json(route, { errors: [{ message: "stt_no_speech" }] }, 422);
        }
        return json(route, {
          text: said,
          language,
          durationSec: 1.2,
          transcribeLeft: 29,
        });
      }
      const body = method === "POST" ? req.postDataJSON() : null;
      api.roleplay.push({ path, body });
      if (path === "/roleplay/sessions") {
        const mode = (body as { mode?: string }).mode ?? "penuh";
        return json(route, {
          id: "rp1",
          reply: "Hi! What can I get for you?",
          remaining: 2,
          mode,
          maxTurns: mode === "pendek" ? 6 : 12,
        });
      }
      const transcript = (body as { transcript: { role: string }[] })
        .transcript;
      const userTurns = transcript.filter((l) => l.role === "user").length;
      if (path.endsWith("/turn")) {
        if ((opts.roleplayFailTurns ?? 0) > 0) {
          opts.roleplayFailTurns!--;
          return json(route, { errors: [{ message: "ai_failed" }] }, 502);
        }
        const done = userTurns >= 2;
        return json(route, {
          reply: done
            ? "That's 65,000. Have a nice day!"
            : "Sure. Anything else?",
          stepsDone: done ? [0, 1, 2] : [0],
          missionComplete: done,
          userTurns,
          turnsLeft: 12 - userTurns,
        });
      }
      if (path.endsWith("/help")) {
        return json(route, {
          suggestions: [
            { en: "Can I have a latte, please?", id: "Boleh minta latte?" },
            { en: "How much is it?", id: "Berapa harganya?" },
          ],
          helpLeft: 5,
        });
      }
      if (path.endsWith("/finish")) {
        return json(route, {
          missionComplete: userTurns >= 2,
          summary: "Bagus! Kamu berhasil memesan dengan jelas.",
          corrections: [
            {
              original: "I want two latte",
              corrected: "I want two lattes",
              explanation: "Benda jamak pakai -s: two lattes.",
              category: "kesalahan",
            },
          ],
          moreNatural: [
            {
              original: "I want two lattes",
              natural: "Can I have two lattes, please?",
            },
          ],
          keyPhrasesUsed: ["Anything else?"],
          durationSec: 125,
          userTurns,
          stepsDone: userTurns >= 2 ? [0, 1, 2] : [0],
        });
      }
    }

    // "Menyimak": learner items and the admin bank (kept in memory).
    if (path === "/listening/items") {
      return json(
        route,
        opts.listeningItems ?? [
          listenItem("li1"),
          listenItem("li2", { type: "monolog", day: wibDay(1) }),
        ],
      );
    }
    if (path.startsWith("/admin/listening")) {
      const body =
        method === "POST" || method === "PATCH"
          ? (req.postDataJSON() as Record<string, unknown> | null)
          : null;
      api.listening.push({ call: `${method} ${path}`, body });
      const id = path.split("/")[3];
      const found = bank.find((i) => i.id === id);
      if (path === "/admin/listening" && method === "GET") {
        return json(route, bank);
      }
      if (!found)
        return json(
          route,
          { errors: [{ message: "listening_not_found" }] },
          404,
        );
      if (method === "PATCH") {
        Object.assign(found, body);
        return json(route, found);
      }
      if (path.endsWith("/publish")) {
        found.status = "published";
        return json(route, found);
      }
      if (path.endsWith("/unpublish")) {
        found.status = "draft";
        return json(route, found);
      }
      if (method === "DELETE") {
        bank.splice(bank.indexOf(found), 1);
        return json(route, null);
      }
    }

    // "Bacaan": learner texts + lookups, and the admin texts (in memory).
    if (path === "/reading/texts") {
      return json(
        route,
        opts.readingTexts ?? [
          readingText("rt1"),
          readingText("rt2", { day: wibDay(1), title: "Second text" }),
        ],
      );
    }
    if (path === "/reading/lookup") {
      const body = req.postDataJSON() as { word: string };
      api.reading.push({ call: `${method} ${path}`, body });
      const w = body.word.toLowerCase();
      return json(route, {
        word: w,
        lemma: w,
        meaningId: `arti-${w}`,
        pron: "KWOK-a",
        // A verb in the sentence gets its forms; anything else none.
        v2: w === "jump" ? "jumped" : "",
        v3: w === "jump" ? "jumped" : "",
        cached: false,
      });
    }
    // Admin, from Bacaan: "Tambahkan untuk semua pelajar" (in memory).
    if (path === "/admin/shared-words" && method === "POST") {
      const body = req.postDataJSON() as { level: string };
      api.reading.push({ call: `${method} ${path}`, body });
      const w = { id: `s${Date.now()}`, note: null, ...body };
      (opts.sharedWords ??= []).push(w);
      return json(route, w);
    }
    if (path.startsWith("/admin/shared-words")) {
      const body = req.postData() ? req.postDataJSON() : null;
      api.reading.push({ call: `${method} ${path}`, body });
      const list = (opts.sharedWords ??= []);
      const id = path.split("/")[3];
      if (!id && method === "GET") {
        const level = new URL(req.url()).searchParams.get("level");
        return json(
          route,
          list.filter((w) => !level || w.level === level),
        );
      }
      const w = list.find((x) => x.id === id);
      if (!w)
        return json(
          route,
          { errors: [{ message: "shared_word_not_found" }] },
          404,
        );
      if (method === "PATCH") {
        Object.assign(w, body);
        return json(route, w);
      }
      if (method === "DELETE") {
        list.splice(list.indexOf(w), 1);
        return json(route, null);
      }
    }
    if (path === "/vocab/shared-words") {
      const level = new URL(req.url()).searchParams.get("level");
      return json(
        route,
        (opts.sharedWords ?? []).filter((w) => w.level === level),
      );
    }
    if (path === "/reading/word-note") {
      const body = req.postDataJSON() as { lemma: string };
      api.reading.push({ call: `${method} ${path}`, body });
      // A verb gets an explanation; a plain noun needs none.
      return json(
        route,
        body.lemma === "jump"
          ? {
              needsNote: true,
              note: {
                core: "Jump artinya melompat.",
                forms: [["jumped", "bentuk lampau"]],
                use: [
                  [
                    "The cat jumped onto the table.",
                    "Kucing itu melompat ke meja.",
                  ],
                ],
                traps: [],
              },
              cached: false,
            }
          : { needsNote: false, note: null, cached: true },
      );
    }
    // Admin › Bacaan › Penjelasan kata (in memory).
    if (path.startsWith("/admin/word-notes")) {
      const body = req.postData() ? req.postDataJSON() : null;
      api.reading.push({ call: `${method} ${path}`, body });
      const id = path.split("/")[3];
      if (!id && method === "GET") return json(route, wordNotes);
      const n = wordNotes.find((x) => x.id === id);
      if (!n)
        return json(
          route,
          { errors: [{ message: "word_note_not_found" }] },
          404,
        );
      if (method === "PATCH") {
        Object.assign(n, body);
        return json(route, n);
      }
      if (method === "DELETE") {
        wordNotes.splice(wordNotes.indexOf(n), 1);
        return json(route, null);
      }
    }
    // Admin › Bacaan › Arti kata (in memory).
    if (path.startsWith("/admin/word-meanings")) {
      const body = req.postData() ? req.postDataJSON() : null;
      api.reading.push({ call: `${method} ${path}`, body });
      const id = path.split("/")[3];
      if (!id && method === "GET") return json(route, meanings);
      const m = meanings.find((x) => x.id === id);
      if (!m)
        return json(
          route,
          { errors: [{ message: "word_meaning_not_found" }] },
          404,
        );
      if (method === "PATCH") {
        Object.assign(m, body);
        return json(route, m);
      }
      if (method === "DELETE") {
        meanings.splice(meanings.indexOf(m), 1);
        return json(route, null);
      }
    }
    if (path.startsWith("/admin/reading")) {
      const body =
        method === "POST" || method === "PATCH"
          ? (req.postDataJSON() as Record<string, unknown> | null)
          : null;
      api.reading.push({ call: `${method} ${path}`, body });
      const id = path.split("/")[3];
      const found = texts.find((t) => t.id === id);
      if (path === "/admin/reading" && method === "GET") {
        return json(route, texts);
      }
      if (!found)
        return json(route, { errors: [{ message: "reading_not_found" }] }, 404);
      if (method === "PATCH") {
        Object.assign(found, body, { warnings: [] });
        return json(route, found);
      }
      if (path.endsWith("/publish")) {
        found.status = "published";
        return json(route, found);
      }
      if (path.endsWith("/unpublish")) {
        found.status = "draft";
        return json(route, found);
      }
      if (method === "DELETE") {
        texts.splice(texts.indexOf(found), 1);
        return json(route, null);
      }
    }

    // No server voice in tests: speaking is checked through window.__spoken
    // (spyOnSpeech).
    if (path === "/tts")
      return json(route, { errors: [{ message: "tts_unavailable" }] }, 503);

    if (path === "/stt/transcribe" && method === "POST") {
      return json(route, {
        text: "She goes to school.",
        language: "en",
        durationSec: 2,
      });
    }

    // Pelafalan › Ucapkan: the next of `ucapan`, or the word asked for.
    if (path === "/stt/compare" && method === "POST") {
      const isi = req.postDataBuffer()?.toString("latin1") ?? "";
      const kata = (nama: string) =>
        isi.match(new RegExp(`name="${nama}"\\s+([a-z]+)`))?.[1] ?? "";
      const [word, other] = [kata("word"), kata("other")];
      api.compared.push([word, other]);
      const u = opts.ucapan?.[api.compared.length - 1] ?? "pas";
      if (u.startsWith("stt_"))
        return json(route, { errors: [{ message: u }] }, 422);
      return json(route, {
        heard: u === "pas" ? word : u === "ketukar" ? other : "",
      });
    }

    if (path === "/admin/tokens" && method === "GET") {
      return json(
        route,
        opts.trialToken ? [TRIAL_TOKEN, ...ADMIN_TOKENS] : ADMIN_TOKENS,
      );
    }
    // Token actions: record them and answer with a plausible item.
    if (path.startsWith("/admin/tokens") && method !== "GET") {
      api.admin.push(`${method} ${path}`);
      if (method === "PATCH") api.tokenPatch.push(req.postDataJSON());
      const id = path.split("/")[3] ?? "t9";
      const item = { ...ADMIN_TOKENS[0], id, label: "Baru" };
      if (method === "DELETE" && path.split("/").length === 4)
        return json(route, null);
      if (path === "/admin/tokens" || path.endsWith("/regenerate"))
        return json(route, { token: "ge_e2e_baru_123456", item });
      return json(route, item);
    }
    if (path.startsWith("/admin/tokens/") && path.endsWith("/progress")) {
      return json(route, progressDocs());
    }
    if (path === "/admin/landing") {
      const total = (
        event: string,
        week = 0,
        weekInApp = 0,
        weekBefore = 0,
      ) => ({
        event,
        week,
        weekInApp,
        weekBefore,
      });
      return json(route, {
        events: [
          total("visit", 120, 90, 80),
          total("demo", 40, 25, 31),
          total("price", 66, 41, 20),
          total("trial_google", 9, 0, 4),
          total("trial_wa", 5, 5, 1),
          total("buy_basic"),
          total("buy_premium", 2, 1, 1),
        ],
        trials: { week: 7, weekBefore: 3 },
      });
    }
    if (path === "/admin/learners/overview" && method === "GET") {
      const ago = (days: number) =>
        new Date(now() - days * 86400000).toISOString();
      const base = {
        status: "active",
        levels: ["pre"],
        menus: [...ALL_MENUS, "progress"],
        reviews28d: 0,
      };
      return json(route, [
        {
          ...base,
          id: "t0",
          label: "Budi",
          level: "pre",
          lastActiveAt: ago(0),
          streak: 4,
          minutes7d: 95,
          wordsThisWeek: 12,
          retention: 81,
          reviews28d: 40,
        },
        {
          ...base,
          id: "t1",
          label: "Sari",
          level: "beginner",
          lastActiveAt: ago(5),
          streak: 0,
          minutes7d: 0,
          wordsThisWeek: 0,
          retention: null,
        },
        {
          ...base,
          id: "t2",
          label: "Andi",
          level: null,
          lastActiveAt: ago(1),
          streak: 1,
          minutes7d: 20,
          wordsThisWeek: 3,
          retention: 64,
          reviews28d: 11,
        },
      ]);
    }
    if (path.startsWith("/admin/tokens/") && path.endsWith("/summary")) {
      return json(route, {
        knownCount: 86,
        srsCount: 80,
        ownSentenceCount: 4,
        customWordCount: 1,
        lastProgressAt: new Date(now()).toISOString(),
        sessions: [],
        roleplayWeeks: [
          { weekStart: "2026-11-16", sessions: 2, minutes: 13 },
          { weekStart: "2026-11-09", sessions: 0, minutes: 0 },
        ],
        placement: {
          status: "done",
          date: "2026-11-15T03:00:00.000Z",
          level: "inter",
          week: 5,
        },
        examAttempts: [
          {
            level: "pre",
            date: "2026-11-17T03:00:00.000Z",
            pct: 82,
            passed: true,
            sections: [
              { section: "vocab", right: 13, total: 15 },
              { section: "grammar", right: 12, total: 15 },
              { section: "listening", right: 8, total: 10 },
            ],
          },
        ],
      });
    }

    return json(route, { errors: [{ message: "not_mocked" }] }, 404);
  });

  return api;
};

/** Same "random" quiz questions and option order on every run, so axe
 * counts and screenshots of shuffled screens are comparable. */
export const seedRandom = (page: Page) =>
  page.addInitScript(() => {
    let a = 0x9e3779b9;
    Math.random = () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  });

/** Records every text the app asks to read aloud (speech.helper pushes to
 * window.__spoken when it exists; headless runs make no sound). */
export const spyOnSpeech = (page: Page) =>
  page.addInitScript(() => {
    (window as unknown as { __spoken: string[] }).__spoken = [];
  });

/** A browser voice that takes 1 s per line, so "Putar semua" can be
 * stopped midway (the real one is off in tests). The third line plays until
 * it is stopped, so a slow machine can't miss it. Returns what it started. */
export const slowVoice = async (page: Page) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
    const w = window as unknown as { __said: string[] };
    w.__said = [];
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cur: SpeechSynthesisUtterance | null = null;
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        getVoices: () => [],
        cancel: () => {
          clearTimeout(timer);
          const c = cur;
          cur = null;
          c?.onerror?.({} as SpeechSynthesisErrorEvent);
        },
        speak: (u: SpeechSynthesisUtterance) => {
          cur = u;
          w.__said.push(u.text);
          setTimeout(() => u.onstart?.({} as SpeechSynthesisEvent), 10);
          if (w.__said.length === 3) return;
          timer = setTimeout(() => {
            cur = null;
            u.onend?.({} as SpeechSynthesisEvent);
          }, 1000);
        },
      },
    });
  });
  return () =>
    page.evaluate(() => (window as unknown as { __said: string[] }).__said);
};

export const spoken = (page: Page) =>
  page.evaluate(
    () => (window as unknown as { __spoken: string[] }).__spoken ?? [],
  );

let laporanSeq = 0;
/** One activity report as the server stores it (Rencana). */
export const lapor = (
  jenis: string,
  day: number,
  data: Record<string, unknown> = {},
  o: Record<string, unknown> = {},
) => ({
  id: `seed-${++laporanSeq}-${jenis}`,
  jenis,
  menu: "plan",
  level: "pre",
  week: 1,
  day,
  data,
  ...o,
});

/** Everything the weekly checkpoint of pre week 1 needs (Kosakata,
 * Menyimak, Tugas nyata). */
export const checkpointLulus = (sat: number) => [
  lapor("tes_cepat_selesai", sat, { lingkup: "week" }, { skor: 18, total: 20 }),
  lapor("dikte_selesai", sat - 3, { tahap: 1 }, { skor: 90, total: 100 }),
  lapor("main_peran_selesai", sat - 1, {
    mode: "penuh",
    misi: true,
    scenarioId: "standup",
    giliran: 10,
  }),
];

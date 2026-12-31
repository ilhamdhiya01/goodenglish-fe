// Application paths (client-side navigation).
export const ROUTES = {
  ROOT: "/",
  ACCESS: "/access",
  // "Coba gratis": pick a package, and the welcome page of a new trial.
  COBA: "/coba",
  COBA_MULAI: "/coba/mulai",
  PRIVASI: "/privasi",
  // The public level test, without a token.
  TES_LEVEL: "/tes-level",
  // The landing page's prices (only without a session).
  HARGA: "/#harga",
  PLAN: "/plan",
  VOCAB: "/vocab",
  REVIEW: "/review",
  SCENARIO: "/scenario",
  ERRORS: "/errors",
  GRAMMAR: "/grammar",
  PRONUNCIATION: "/pronunciation",
  CHEATSHEET: "/cheatsheet",
  ROLEPLAY_HISTORY: "/scenario/history",
  LISTENING: "/listening",
  ADMIN_LISTENING: "/admin/listening",
  READING: "/reading",
  PROGRESS: "/progress",
  SIMULASI: "/simulasi",
  NGOBROL: "/ngobrol",
  ADMIN_LEARNERS: "/admin/learners",
  ADMIN_READING: "/admin/reading",
  ADMIN_RENCANA: "/admin/rencana",
  ADMIN_PESAN: "/admin/pesan",
  ADMIN_TOKENS: "/admin/tokens",
  ADMIN_AI: "/admin/ai",
  grammarSub: (sub: string) => `/grammar/${sub}`,
  roleplay: (scenarioId: string) => `/scenario/roleplay/${scenarioId}`,
  listeningAudio: (id: string) => `/listening/${id}`,
  readingText: (id: string) => `/reading/${id}`,
  simulasiTes: (alamat: string) => `/simulasi/${alamat}`,
} as const;

// API endpoints (consumed by services/*.service.ts)
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

// Auth (access token → device session)
export const API_AUTH = `${API_BASE_URL}/auth`;
export const API_AUTH_REDEEM = `${API_AUTH}/redeem`;
export const API_AUTH_LOGOUT = `${API_AUTH}/logout`;
export const API_AUTH_ME = `${API_AUTH}/me`;
export const API_AUTH_PROVIDERS = `${API_AUTH}/providers`;
export const API_AUTH_TRIAL = `${API_AUTH}/trial`;
// Full-page navigations (not XHR): the backend redirects to Google and back.
export const API_AUTH_GOOGLE_START = `${API_AUTH}/google/start`;
// An account without a token starts a free trial.
export const API_AUTH_GOOGLE_TRIAL = `${API_AUTH_GOOGLE_START}?coba=1`;
export const API_AUTH_GOOGLE_LINK = `${API_AUTH}/google/link`;
// DELETE: unlink the signed-in token's Google account.
export const API_AUTH_GOOGLE = `${API_AUTH}/google`;

// Learning progress (one document per former localStorage key)
export const API_PROGRESS = `${API_BASE_URL}/me/progress`;
export const API_PROGRESS_KEY = (key: string) => `${API_PROGRESS}/${key}`;
export const API_LAPORAN = `${API_BASE_URL}/me/laporan`;
// "Pengingat belajar" of this device (PUT, DELETE).
export const API_PENGINGAT = `${API_BASE_URL}/me/pengingat`;
// "Kirim pesan": Gegi's bubble for the learner, and the admin's side.
export const API_KABAR = `${API_BASE_URL}/me/kabar`;
export const API_KABAR_ONE = (id: string) => `${API_KABAR}/${id}`;
export const API_ADMIN_KABAR = `${API_BASE_URL}/admin/kabar`;
export const API_ADMIN_KABAR_ONE = (id: string) => `${API_ADMIN_KABAR}/${id}`;
export const API_RENCANA_MINGGU = `${API_BASE_URL}/rencana/minggu`;
export const API_ADMIN_RENCANA_MINGGU = `${API_BASE_URL}/admin/rencana/minggu`;
export const API_AI_CHECK_SENTENCES = `${API_BASE_URL}/ai/check-sentences`;

// "Tanya AI" (Gemini, proxied by the backend)
export const API_AI_CHAT = `${API_BASE_URL}/ai/chat`;
export const API_TTS = `${API_BASE_URL}/tts`;
export const API_AI_USAGE = `${API_BASE_URL}/ai/usage`;
export const API_AI_CONVERSATIONS = `${API_BASE_URL}/ai/conversations`;
export const API_AI_CONVERSATION = (id: string) =>
  `${API_AI_CONVERSATIONS}/${id}`;

// "Main peran" (voice roleplay with the AI inside Skenario)
export const API_ROLEPLAY_USAGE = `${API_BASE_URL}/roleplay/usage`;
export const API_ROLEPLAY_SESSIONS = `${API_BASE_URL}/roleplay/sessions`;
export const API_ROLEPLAY_TURN = (id: string) =>
  `${API_ROLEPLAY_SESSIONS}/${id}/turn`;
export const API_ROLEPLAY_HELP = (id: string) =>
  `${API_ROLEPLAY_SESSIONS}/${id}/help`;
export const API_ROLEPLAY_TRANSCRIBE = (id: string) =>
  `${API_ROLEPLAY_SESSIONS}/${id}/transcribe`;
export const API_ROLEPLAY_FINISH = (id: string) =>
  `${API_ROLEPLAY_SESSIONS}/${id}/finish`;

// "Ngobrol Live" (live voice chat with the AI)
export const API_NGOBROL_USAGE = `${API_BASE_URL}/ngobrol/usage`;
export const API_NGOBROL_SESSIONS = `${API_BASE_URL}/ngobrol/sessions`;
export const API_NGOBROL_SESSION = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}`;
export const API_NGOBROL_NOTES = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/notes`;
export const API_NGOBROL_REMOVED = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/removed`;
export const API_NGOBROL_MISTAKES = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/mistakes`;
export const API_NGOBROL_HELP = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/help`;
export const API_NGOBROL_TRANSCRIBE = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/transcribe`;
export const API_NGOBROL_PAUSE = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/pause`;
export const API_NGOBROL_RESUME = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/resume`;
export const API_NGOBROL_END = (id: string) =>
  `${API_NGOBROL_SESSIONS}/${id}/end`;

// "Menyimak": published Dengar & jawab items (learners) and the admin bank
export const API_LISTENING_ITEMS = `${API_BASE_URL}/listening/items`;
export const API_ADMIN_LISTENING = `${API_BASE_URL}/admin/listening`;
export const API_ADMIN_LISTENING_ITEM = (id: string) =>
  `${API_ADMIN_LISTENING}/${id}`;
export const API_ADMIN_LISTENING_PUBLISH = (id: string) =>
  `${API_ADMIN_LISTENING_ITEM(id)}/publish`;
export const API_ADMIN_LISTENING_UNPUBLISH = (id: string) =>
  `${API_ADMIN_LISTENING_ITEM(id)}/unpublish`;

// "Bacaan": published texts + tap-a-word meanings (learners), admin texts
export const API_READING_TEXTS = `${API_BASE_URL}/reading/texts`;
export const API_READING_LOOKUP = `${API_BASE_URL}/reading/lookup`;
export const API_READING_WORD_NOTE = `${API_BASE_URL}/reading/word-note`;
export const API_VOCAB_SHARED_WORDS = `${API_BASE_URL}/vocab/shared-words`;
export const API_ADMIN_SHARED_WORDS = `${API_BASE_URL}/admin/shared-words`;
export const API_ADMIN_SHARED_WORD = (id: string) =>
  `${API_ADMIN_SHARED_WORDS}/${id}`;
export const API_ADMIN_READING = `${API_BASE_URL}/admin/reading`;
export const API_ADMIN_READING_TEXT = (id: string) =>
  `${API_ADMIN_READING}/${id}`;
export const API_ADMIN_READING_PUBLISH = (id: string) =>
  `${API_ADMIN_READING_TEXT(id)}/publish`;
export const API_ADMIN_READING_UNPUBLISH = (id: string) =>
  `${API_ADMIN_READING_TEXT(id)}/unpublish`;
// Simulasi IELTS: penilaian Writing dan Speaking
export const API_SIMULASI_WRITING = `${API_BASE_URL}/simulasi/ielts/writing`;
export const API_SIMULASI_SPEAKING = `${API_BASE_URL}/simulasi/ielts/speaking`;
// Simulasi TOEFL iBT: penilaian Writing dan Speaking
export const API_SIMULASI_IBT_WRITING = `${API_BASE_URL}/simulasi/ibt/writing`;
export const API_SIMULASI_IBT_SPEAKING = `${API_BASE_URL}/simulasi/ibt/speaking`;
export const API_ADMIN_WORD_MEANINGS = `${API_BASE_URL}/admin/word-meanings`;
export const API_ADMIN_WORD_MEANING = (id: string) =>
  `${API_ADMIN_WORD_MEANINGS}/${id}`;
export const API_ADMIN_WORD_NOTES = `${API_BASE_URL}/admin/word-notes`;
export const API_ADMIN_WORD_NOTE = (id: string) =>
  `${API_ADMIN_WORD_NOTES}/${id}`;

// Speech-to-text for "Betulkan kalimat" cards in Ulang
export const API_STT_TRANSCRIBE = `${API_BASE_URL}/stt/transcribe`;
export const API_STT_COMPARE = `${API_BASE_URL}/stt/compare`;

// Landing page: daily totals, open to visitors without a session. Admins read
// them in Ringkasan pelajar.
export const API_LANDING_EVENTS = `${API_BASE_URL}/landing/events`;
export const API_ADMIN_LANDING = `${API_BASE_URL}/admin/landing`;

// Page speed measured in the browser (Core Web Vitals), one page view a call.
export const API_VITALS = `${API_BASE_URL}/vitals`;

// "Progres" for admins: one learner's progress docs, and all learners
export const API_ADMIN_TOKEN_PROGRESS = (id: string) =>
  `${API_BASE_URL}/admin/tokens/${id}/progress`;
export const API_ADMIN_LEARNERS = `${API_BASE_URL}/admin/learners/overview`;

// Admin: Gemini key + model behind Tanya AI
export const API_ADMIN_AI_SETTINGS = `${API_BASE_URL}/admin/ai-settings`;
export const API_ADMIN_AI_KEY = `${API_ADMIN_AI_SETTINGS}/key`;
export const API_ADMIN_AI_MODELS = `${API_ADMIN_AI_SETTINGS}/models`;
export const API_ADMIN_AI_MODELS_PREVIEW = `${API_ADMIN_AI_MODELS}/preview`;

// Admin: access tokens
export const API_ADMIN_TOKENS = `${API_BASE_URL}/admin/tokens`;
export const API_ADMIN_TOKEN = (id: string) => `${API_ADMIN_TOKENS}/${id}`;
export const API_ADMIN_TOKEN_REVOKE = (id: string) =>
  `${API_ADMIN_TOKEN(id)}/revoke`;
export const API_ADMIN_TOKEN_ACTIVATE = (id: string) =>
  `${API_ADMIN_TOKEN(id)}/activate`;
export const API_ADMIN_TOKEN_REGENERATE = (id: string) =>
  `${API_ADMIN_TOKEN(id)}/regenerate`;
export const API_ADMIN_TOKEN_SESSIONS = (id: string) =>
  `${API_ADMIN_TOKEN(id)}/sessions`;
export const API_ADMIN_TOKEN_GOOGLE = (id: string) =>
  `${API_ADMIN_TOKEN(id)}/google`;
export const API_ADMIN_TOKEN_SUMMARY = (id: string) =>
  `${API_ADMIN_TOKEN(id)}/summary`;

// Consumed by proxy.ts. Everything is private (needs a `session` cookie)
// unless listed here, so a forgotten page fails safe.
export const publicRoutes = [
  ROUTES.ROOT,
  ROUTES.ACCESS,
  ROUTES.PRIVASI,
  ROUTES.TES_LEVEL,
] as const;

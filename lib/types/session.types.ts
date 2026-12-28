export type MenuId =
  | "plan"
  | "vocab"
  | "review"
  | "scenario"
  | "errors"
  | "grammar"
  | "pronunciation"
  | "cheatsheet"
  // Not a tab: the floating "Tanya AI" chat.
  | "ai"
  // Not a tab either: "Main peran" (voice roleplay) inside Skenario. Needs
  // "scenario" too.
  | "roleplay"
  // "Menyimak": listening practice (a tab).
  | "listening"
  // "Bacaan": graded reading texts (a tab).
  | "reading"
  // "Progres": the learner's progress charts (a tab).
  | "progress"
  // "Simulasi tes": full practice exams (a tab).
  | "simulasi"
  // "Ngobrol Live": live voice chat with the AI (a tab).
  | "ngobrol";

export type LevelId = "beginner" | "pre" | "inter" | "upper" | "adv";

export type RoleId = "admin" | "learner";

export interface TrialInfo {
  startedAt: string;
  /** Over: only /coba is left. */
  ended: boolean;
  /** Progress is kept at least until then. */
  keptUntil: string;
}

/** GET /auth/trial: what was learned during the trial. */
export interface TrialSummary {
  words: number;
  talks: number;
  corrections: number;
}

// GET /auth/me and POST /auth/redeem
export interface SessionData {
  /** Access token id: owner of progress saves left on this device.
   * Optional: older backends. */
  tokenId?: string;
  label: string;
  role: RoleId;
  menus: MenuId[];
  levels: LevelId[];
  expiresAt: string | null;
  /** "Wajib lulus ujian untuk naik level". Optional: older backends. */
  requireExam?: boolean;
  /** Learning-day time zone (IANA). Optional: older backends → Asia/Jakarta. */
  timeZone?: string;
  /** Google account linked for "Masuk dengan Google". Optional: older backends. */
  googleEmail?: string | null;
  /** Its profile photo URL: the avatar; null/absent = the initial. */
  googlePicture?: string | null;
  /** "Coba gratis"; null/absent = not on trial. */
  trial?: TrialInfo | null;
  /** Google is the only way in (a token made by "Coba gratis"), so it can't
   * be unlinked here. */
  googleOnly?: boolean;
  /** Key for "Pengingat belajar" push; ""/absent = the backend has it off. */
  pushKey?: string;
  /** The voice GET /tts speaks with now (lib/tts/audio). Optional: older
   * backends. */
  ttsVersion?: string;
}

export interface RedeemPayload {
  token: string;
}

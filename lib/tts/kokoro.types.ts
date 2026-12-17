// Messages between the page and lib/tts/kokoro.worker.ts.
export type KokoroDevice = "webgpu" | "wasm";

export type KokoroIn =
  | { type: "load"; device: KokoroDevice }
  | { type: "speak"; id: number; text: string; voice: string; speed: number };

export type KokoroOut =
  | { type: "progress"; pct: number }
  | { type: "ready"; device: KokoroDevice }
  | { type: "audio"; id: number; rate: number; data: Float32Array }
  | { type: "error"; id?: number; message: string };

// The better-graded voices (kokoro-js grades A … F), US and UK.
export const KOKORO_VOICES = [
  ["af_heart", "Heart · wanita · US"],
  ["af_bella", "Bella · wanita · US"],
  ["af_nicole", "Nicole · wanita · US (lembut)"],
  ["am_michael", "Michael · pria · US"],
  ["am_fenrir", "Fenrir · pria · US"],
  ["am_puck", "Puck · pria · US"],
  ["bf_emma", "Emma · wanita · UK"],
  ["bm_george", "George · pria · UK"],
] as const;

// Slowest pace Kokoro speaks cleanly (tested: at 0.6 and 0.7 it adds a
// sound before the first word, which Whisper hears as "It" / "And"; at 0.8
// none). Slower lines are made at this pace and stretched (lib/tts/stretch).
export const CLEAN_SPEED = 0.8;

// Speaking speeds offered to learners; Kokoro's natural pace is 1. Steps
// are wide on purpose: 0.85 vs 0.95 is only ~8% longer audio, too close to
// hear. Measured on "Hello! I usually take the bus to the office.":
// 0.6 → 5.3s, 0.78 → ~4.2s, 0.95 → 3.3s, 1.2 → ~2.7s.
export const KOKORO_SPEEDS = [
  [0.6, "Pelan"],
  [0.78, "Agak pelan"],
  [0.95, "Normal"],
  [1.2, "Cepat"],
] as const;

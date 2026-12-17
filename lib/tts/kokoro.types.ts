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

// The app's two voices (US English): everything is read by the woman's;
// a dialogue's man speaks with the man's. One voice per gender, so every
// learner hears, and the server shares, the same audio.
export const VOICE_F = "af_heart";
export const VOICE_M = "am_michael";

// Slowest pace Kokoro speaks cleanly (tested: at 0.6 and 0.7 it adds a
// sound before the first word, which Whisper hears as "It" / "And"; at 0.8
// none). Slower lines are made at this pace and stretched (lib/tts/stretch).
export const CLEAN_SPEED = 0.8;

// Speaking speeds offered to learners; Kokoro's natural pace is 1.
// Measured on "Hello! I usually take the bus to the office.": 0.95 → 3.3s,
// 0.6 → 5.3s.
export const KOKORO_SPEEDS = [
  [0.95, "Normal"],
  [0.6, "Pelan"],
] as const;

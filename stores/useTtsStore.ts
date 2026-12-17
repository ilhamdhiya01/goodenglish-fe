import { create } from "zustand";

// The speaking speed of the Kokoro voice (lib/tts) and its loading state.
// The speed is per device, so it lives in localStorage only.

export type KokoroStatus = "idle" | "loading" | "ready" | "error";

const KEY = "vocab-tts-v1";
export const DEFAULT_SPEED = 0.95;
const SLOW_SPEED = 0.6;

type Saved = { speed?: number };

const readSaved = (): Saved => {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Saved;
  } catch {
    return {};
  }
};

const save = (s: Saved) => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readSaved(), ...s }));
  } catch {
    /* private mode: keep it for this visit */
  }
};

/** A saved speed as one of the two offered now: the old "Pelan" and "Agak
 * pelan" are slow, "Normal" and "Cepat" normal. */
export const speedFrom = (saved?: number): number =>
  saved !== undefined && saved < 0.9 ? SLOW_SPEED : DEFAULT_SPEED;

const saved = readSaved();

interface TtsState {
  /** Kokoro speed: 1 is its natural pace, lower is slower. */
  speed: number;
  status: KokoroStatus;
  /** Model download progress, 0–100, while loading. */
  progress: number;
  device: "webgpu" | "wasm" | null;
  error: string;
  setSpeed: (s: number) => void;
}

export const useTtsStore = create<TtsState>((set) => ({
  speed: speedFrom(saved.speed),
  status: "idle",
  progress: 0,
  device: null,
  error: "",
  setSpeed: (speed) => {
    set({ speed });
    save({ speed });
  },
}));

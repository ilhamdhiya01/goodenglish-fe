import { create } from "zustand";

import { useLevelStore } from "@/stores/useLevelStore";

// The speaking speed of the app's voice (lib/tts).
// The speed is per device, so it lives in localStorage only. Until the
// learner picks one, it follows the level: Pelan at A1 (beginner), whose
// CEFR listening descriptor asks for very slow, carefully articulated
// speech; Normal from A2 up.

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

/** The speed of a learner who hasn't picked one, by level. */
export const levelSpeed = (level: string): number =>
  level === "beginner" ? SLOW_SPEED : DEFAULT_SPEED;

const saved = readSaved();

interface TtsState {
  /** 1 is the voice's natural pace, lower is slower. */
  speed: number;
  /** The learner picked the speed (else it follows the level). */
  chosen: boolean;
  setSpeed: (s: number) => void;
}

export const useTtsStore = create<TtsState>((set) => ({
  speed:
    saved.speed !== undefined
      ? speedFrom(saved.speed)
      : levelSpeed(useLevelStore.getState().level),
  chosen: saved.speed !== undefined,
  setSpeed: (speed) => {
    set({ speed, chosen: true });
    save({ speed });
  },
}));

useLevelStore.subscribe((s, prev) => {
  if (s.level !== prev.level && !useTtsStore.getState().chosen)
    useTtsStore.setState({ speed: levelSpeed(s.level) });
});

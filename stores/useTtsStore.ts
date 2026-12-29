import { create } from "zustand";

import { aturPengaturan, pengaturan } from "@/lib/helpers/pengaturan.helper";
import { useLevelStore } from "@/stores/useLevelStore";

// The speaking speed of the app's voice (lib/tts), kept with the token. Until
// the learner picks one, it follows the level: Pelan at A1 (beginner), whose
// CEFR listening descriptor asks for very slow, carefully articulated
// speech; Normal from A2 up.

export const DEFAULT_SPEED = 0.95;
const SLOW_SPEED = 0.6;

/** A saved speed as one of the two offered now: the old "Pelan" and "Agak
 * pelan" are slow, "Normal" and "Cepat" normal. */
export const speedFrom = (saved?: number): number =>
  saved !== undefined && saved < 0.9 ? SLOW_SPEED : DEFAULT_SPEED;

/** The speed of a learner who hasn't picked one, by level. */
export const levelSpeed = (level: string): number =>
  level === "beginner" ? SLOW_SPEED : DEFAULT_SPEED;

const baca = () => {
  const { suara } = pengaturan();
  return suara !== undefined
    ? { speed: speedFrom(suara), chosen: true }
    : { speed: levelSpeed(useLevelStore.getState().level), chosen: false };
};

interface TtsState {
  /** 1 is the voice's natural pace, lower is slower. */
  speed: number;
  /** The learner picked the speed (else it follows the level). */
  chosen: boolean;
  setSpeed: (s: number) => void;
  hydrate: () => void;
}

export const useTtsStore = create<TtsState>((set) => ({
  ...baca(),
  setSpeed: (speed) => {
    set({ speed, chosen: true });
    aturPengaturan({ suara: speed });
  },
  hydrate: () => set(baca()),
}));

useLevelStore.subscribe((s, prev) => {
  if (s.level !== prev.level && !useTtsStore.getState().chosen)
    useTtsStore.setState({ speed: levelSpeed(s.level) });
});

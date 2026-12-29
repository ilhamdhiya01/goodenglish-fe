import { load, save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import type { SttLanguage } from "@/lib/hooks/useSttLanguage";
import type { Pengaturan as PengaturanNgobrol } from "@/lib/ngobrol/ngobrol.types";

// Settings that follow the token to every device (progress doc `pengaturan`).
// Only what belongs to the look or to one device stays in localStorage: the
// theme, the open panels, the install offer, the reminder.

export interface Pengaturan {
  /** Voice speed; none = follows the level. */
  suara?: number;
  /** Main peran: the language spoken into the microphone. */
  mikrofon?: SttLanguage;
  /** Expressions: answered by voice or typed. */
  jawab?: "voice" | "type";
  ngobrol?: Partial<PengaturanNgobrol>;
  /** Ngobrol Live: "cara ngobrol" was read. */
  ngobrolCara?: true;
}

const json = (k: string) => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
};
const teks = (k: string) => {
  try {
    return localStorage.getItem(k) ?? undefined;
  } catch {
    return undefined;
  }
};

/** Where this browser kept them until 2026-12-29. Read only: used until the
 * token has its own, and sent along with the first change. */
const lama = (): Pengaturan => ({
  suara: json("vocab-tts-v1")?.speed,
  mikrofon: teks("ge-stt-lang-v1") === "id" ? "id" : undefined,
  jawab: teks("ge-proof-input") === "type" ? "type" : undefined,
  ngobrol: json("ge-ngobrol-v1"),
  ngobrolCara: teks("ge-ngobrol-cara-v1") ? true : undefined,
});

export const pengaturan = (): Pengaturan => ({
  ...lama(),
  ...load<Pengaturan>(STORAGE_KEYS.pengaturan, {}),
});

export const aturPengaturan = (ubah: Pengaturan) =>
  save(STORAGE_KEYS.pengaturan, { ...pengaturan(), ...ubah });

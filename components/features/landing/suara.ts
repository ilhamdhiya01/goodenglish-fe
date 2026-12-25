import { useSyncExternalStore } from "react";
import { create } from "zustand";

// Suara browser. Suara aplikasi (/tts) butuh sesi, jadi tidak bisa dipakai di
// halaman yang terbuka untuk semua orang.

const useMenyala = create<{ kunci: string | null }>(() => ({ kunci: null }));
let giliran = 0;

const adaSuara = () =>
  "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

const tidakBerubah = () => () => {};

/** Apakah browsernya bisa bersuara. Kalau tidak, tombol suara tidak tampil. */
export const useAdaSuara = () =>
  useSyncExternalStore(tidakBerubah, adaSuara, () => true);

/** Apakah suara dengan `kunci` ini sedang diputar. */
export const useSedangBunyi = (kunci: string) =>
  useMenyala((s) => s.kunci === kunci);

export const hentikanSuara = () => {
  giliran++;
  if (adaSuara()) window.speechSynthesis.cancel();
  useMenyala.setState({ kunci: null });
};

/** Mengucapkan `teks`; `kunci` menandai tombol mana yang menyala. `selesai`
 * tidak dipanggil kalau dipotong suara lain. */
export const ucap = (teks: string, kunci: string, selesai?: () => void) => {
  hentikanSuara();
  if (!adaSuara()) return;
  const no = giliran;
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = "en-US";
  u.rate = 0.92;
  const suara = window.speechSynthesis
    .getVoices()
    .find((v) => /^en[-_]US/i.test(v.lang));
  if (suara) u.voice = suara;
  const usai = () => {
    if (no !== giliran) return;
    giliran++;
    useMenyala.setState({ kunci: null });
    selesai?.();
  };
  u.onend = usai;
  u.onerror = usai;
  // Sebagian browser tidak pernah memberi tahu bahwa suaranya selesai.
  setTimeout(usai, 1200 + teks.length * 110);
  useMenyala.setState({ kunci });
  window.speechSynthesis.speak(u);
};

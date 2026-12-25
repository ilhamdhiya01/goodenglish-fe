import { useSyncExternalStore } from "react";
import { create } from "zustand";

import { alamatRekaman, type Suara } from "./rekaman";

// Suara di landing page: rekaman dari model aplikasi (rekaman.ts). Kalimat yang
// tidak direkam, atau rekaman yang gagal dimuat, dibacakan suara browser.

const useMenyala = create<{ kunci: string | null }>(() => ({ kunci: null }));
let giliran = 0;
// Satu untuk semua: di Safari hanya elemen yang pernah diputar lewat ketukan
// yang boleh memutar baris percakapan berikutnya sendiri.
let pemutar: HTMLAudioElement | null = null;

const adaSuaraBrowser = () =>
  "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

const tidakBerubah = () => () => {};

/** Apakah teks ini bisa dibacakan. Kalau tidak, tombol suaranya tidak tampil. */
export const useAdaSuara = (teks: string) =>
  useSyncExternalStore(
    tidakBerubah,
    () => !!alamatRekaman(teks, "af_heart") || adaSuaraBrowser(),
    () => true,
  );

/** Apakah suara dengan `kunci` ini sedang diputar. */
export const useSedangBunyi = (kunci: string) =>
  useMenyala((s) => s.kunci === kunci);

export const hentikanSuara = () => {
  giliran++;
  pemutar?.pause();
  if (adaSuaraBrowser()) window.speechSynthesis.cancel();
  useMenyala.setState({ kunci: null });
};

const ucapBrowser = (teks: string, usai: () => void) => {
  if (!adaSuaraBrowser()) return usai();
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = "en-US";
  u.rate = 0.92;
  const suara = window.speechSynthesis
    .getVoices()
    .find((v) => /^en[-_]US/i.test(v.lang));
  if (suara) u.voice = suara;
  u.onend = usai;
  u.onerror = usai;
  // Sebagian browser tidak pernah memberi tahu bahwa suaranya selesai.
  setTimeout(usai, 1200 + teks.length * 110);
  window.speechSynthesis.speak(u);
};

interface PilihanUcap {
  /** Tidak dipanggil kalau dipotong suara lain. */
  selesai?: () => void;
  suara?: Suara;
}

/** Mengucapkan `teks`; `kunci` menandai tombol mana yang menyala. */
export const ucap = (
  teks: string,
  kunci: string,
  { selesai, suara = "af_heart" }: PilihanUcap = {},
) => {
  hentikanSuara();
  const no = giliran;
  const usai = () => {
    if (no !== giliran) return;
    giliran++;
    useMenyala.setState({ kunci: null });
    selesai?.();
  };
  useMenyala.setState({ kunci });
  const alamat = alamatRekaman(teks, suara);
  if (!alamat) return ucapBrowser(teks, usai);
  pemutar ??= new Audio();
  pemutar.onended = usai;
  pemutar.src = alamat;
  pemutar.play().catch(() => no === giliran && ucapBrowser(teks, usai));
};

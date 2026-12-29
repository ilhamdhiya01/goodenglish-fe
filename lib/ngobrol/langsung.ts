import { sambungGoogle } from "./google";
import { keBase64, LAJU_KIRIM } from "./suara";

// Teks ucapan pelajar yang muncul selagi ia bicara, dari model tulis Google.
// Tiap giliran memakai sambungan baru: di sambungan yang sama, ucapan dari
// giliran sebelumnya bisa tertulis lagi (HP, Des 2026). Sambungan berikutnya
// dibuka selagi AI menjawab, supaya sudah siap saat pelajar bicara.

/** Setelah gilirannya selesai, teks pastinya ditunggu paling lama sekian. */
const TUNGGU_MS = 1_500;
/** Sudah ada yang pasti: ditunggu sebentar, mungkin masih ada potongan lagi. */
const SUSULAN_MS = 500;
/** Satu detik sunyi sebelum ucapannya. Tanpa ini kata pertamanya bisa hilang
 * (diuji Des 2026). */
const SUNYI = new Int16Array(LAJU_KIRIM);

export interface GiliranLangsung {
  suara: (pcm: Int16Array) => void;
  /** Teksnya sampai sekarang; kosong kalau tidak ada, atau sambungannya mati. */
  teks: () => string;
  /** Teksnya sudah pasti, dan diucapkan tanpa jeda. */
  utuh: () => boolean;
  selesai: () => Promise<void>;
}

export interface Langsung {
  mulai: (id: string, awal: Int16Array[]) => GiliranLangsung;
  tutup: () => void;
}

type Izin = { token: string; model: string };

const sambung = (izin: Izin, onTeks: (id: string, teks: string) => void) => {
  let id = "";
  let pasti = "";
  let sementara = "";
  let potong = 0;
  let dapat: (() => void) | undefined;
  let mati = false;
  /** Yang diucapkan sebelum tersambung. */
  let antre: object[] | null = [];
  const isi = () => `${pasti} ${sementara}`.trim();

  const ws = sambungGoogle(
    izin,
    (m) => {
      if (m.setupComplete) {
        const lama = antre ?? [];
        antre = null;
        lama.forEach(kirim);
      }
      const baru = m.serverContent?.inputTranscription?.text;
      const kira = m.serverContent?.interimInputTranscription?.text;
      if ((baru ?? kira) === undefined) return;
      const lama = isi();
      if (baru === undefined) sementara = kira!.trim();
      else {
        pasti = `${pasti} ${baru.trim()}`.trim();
        sementara = "";
        if (baru.trim()) potong++;
      }
      if (isi() !== lama) onTeks(id, isi());
      if (baru !== undefined) dapat?.();
    },
    (e) => {
      console.warn("[ngobrol] teks langsung", e.code, e.reason);
      mati = true;
      dapat?.();
    },
  );
  const kirim = (realtimeInput: object) => {
    if (mati) return;
    if (antre) antre.push(realtimeInput);
    else ws.send(JSON.stringify({ realtimeInput }));
  };
  const suara = (pcm: Int16Array) =>
    kirim({ audio: { data: keBase64(pcm), mimeType: "audio/pcm;rate=16000" } });
  const tutup = () => {
    ws.onclose = ws.onmessage = null;
    ws.close();
  };

  return {
    mati: () => mati,
    tutup,
    mulai: (idUcapan: string, awal: Int16Array[]): GiliranLangsung => {
      id = idUcapan;
      [SUNYI, ...awal].forEach(suara);
      return {
        suara,
        teks: () => (mati ? "" : isi()),
        utuh: () => !mati && potong === 1 && !sementara,
        selesai: async () => {
          kirim({ audioStreamEnd: true });
          if (!mati)
            await new Promise<void>((ya) => {
              dapat = ya;
              setTimeout(ya, pasti && !sementara ? SUSULAN_MS : TUNGGU_MS);
            });
          tutup();
        },
      };
    },
  };
};

export const buatLangsung = (
  izin: Izin,
  onTeks: (id: string, teks: string) => void,
): Langsung => {
  const buka = () => sambung(izin, onTeks);
  let berikut: ReturnType<typeof buka> | null = buka();
  /** Giliran yang sambungannya masih terbuka. */
  let terbuka = 0;
  return {
    mulai: (id, awal) => {
      // Yang lama menganggur bisa sudah diputus Google.
      const s = berikut && !berikut.mati() ? berikut : buka();
      berikut = null;
      terbuka++;
      const g = s.mulai(id, awal);
      return {
        ...g,
        // Yang lama ditutup dulu: jatah gratis Google sekitar 6 sambungan
        // bersamaan untuk semua orang (diuji Des 2026).
        selesai: async () => {
          await g.selesai();
          if (!--terbuka) berikut ??= buka();
        },
      };
    },
    tutup: () => berikut?.tutup(),
  };
};

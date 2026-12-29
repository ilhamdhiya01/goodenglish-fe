import { sambungGoogle } from "./google";
import { keBase64, LAJU_KIRIM } from "./suara";

// Teks ucapan pelajar yang muncul selagi ia bicara, dari model tulis Google
// lewat sambungan kedua. Hanya giliran pelajar yang dikirim ke sini, supaya
// suara AI dari pengeras suara tidak ikut tertulis.

/** Setelah gilirannya selesai, teks pastinya ditunggu paling lama sekian. */
const TUNGGU_MS = 1_500;
/** Satu detik sunyi sebelum tiap giliran. Tanpa ini kata pertamanya bisa hilang,
 * dan sisa giliran sebelumnya ikut tertulis (diuji Des 2026). */
const SUNYI = new Int16Array(LAJU_KIRIM);

const kunci = (kata: string) =>
  kata.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");
/** Akhir giliran sebelumnya kadang tertulis lagi di awal giliran ini: dibuang.
 * Kalau memang hanya itu yang diucapkan, tampil setelah teksnya pasti. */
const tanpaSisa = (teks: string, sebelumnya: string, pasti: boolean) => {
  const a = sebelumnya.split(" ").map(kunci);
  const b = teks.split(" ");
  for (let n = Math.min(a.length, b.length - (pasti ? 1 : 0)); n > 0; n--)
    if (a.slice(-n).join(" ") === b.slice(0, n).map(kunci).join(" "))
      return b.slice(n).join(" ");
  return teks;
};

interface Giliran {
  id: string;
  /** Teks giliran sebelumnya. */
  sebelumnya: string;
  pasti: string;
  sementara: string;
  /** Berapa potongan yang sudah pasti. */
  potong: number;
  dapat?: () => void;
}
const mentah = (x: Giliran) => `${x.pasti} ${x.sementara}`.trim();
const isi = (x: Giliran) => tanpaSisa(mentah(x), x.sebelumnya, !!x.pasti);

export interface GiliranLangsung {
  suara: (pcm: Int16Array) => void;
  /** Teksnya sampai sekarang; kosong kalau tidak ada, atau sambungannya mati. */
  teks: () => string;
  /** Teksnya sudah pasti: diucapkan tanpa jeda dan tidak ada yang dibuang. */
  utuh: () => boolean;
  selesai: () => Promise<void>;
}

export interface Langsung {
  /** `null` = belum atau tidak lagi tersambung. */
  mulai: (id: string, awal: Int16Array[]) => GiliranLangsung | null;
  tutup: () => void;
}

export const buatLangsung = (
  izin: { token: string; model: string },
  onTeks: (id: string, teks: string) => void,
): Langsung => {
  let siap = false;
  let g: Giliran | null = null;

  const ws = sambungGoogle(
    izin,
    (m) => {
      if (m.setupComplete) siap = true;
      const pasti = m.serverContent?.inputTranscription?.text;
      const sementara = m.serverContent?.interimInputTranscription?.text;
      if (!g || (pasti ?? sementara) === undefined) return;
      const lama = isi(g);
      if (pasti === undefined) g.sementara = sementara!.trim();
      else {
        g.pasti = `${g.pasti} ${pasti.trim()}`.trim();
        g.sementara = "";
        if (pasti.trim()) g.potong++;
      }
      if (isi(g) !== lama) onTeks(g.id, isi(g));
      if (pasti !== undefined) g.dapat?.();
    },
    (e) => {
      console.warn("[ngobrol] teks langsung", e.code, e.reason);
      siap = false;
      g?.dapat?.();
    },
  );
  const kirim = (realtimeInput: object) =>
    siap && ws.send(JSON.stringify({ realtimeInput }));
  const suara = (pcm: Int16Array) =>
    kirim({ audio: { data: keBase64(pcm), mimeType: "audio/pcm;rate=16000" } });

  return {
    mulai: (id, awal) => {
      if (!siap) return null;
      const x: Giliran = {
        id,
        sebelumnya: g ? isi(g) || g.sebelumnya : "",
        pasti: "",
        sementara: "",
        potong: 0,
      };
      g = x;
      [SUNYI, ...awal].forEach(suara);
      return {
        suara,
        teks: () => (siap ? isi(x) : ""),
        utuh: () =>
          siap && x.potong === 1 && !x.sementara && isi(x) === mentah(x),
        selesai: async () => {
          kirim({ audioStreamEnd: true });
          if (!siap || (x.pasti && !x.sementara)) return;
          await new Promise<void>((ya) => {
            x.dapat = ya;
            setTimeout(ya, TUNGGU_MS);
          });
        },
      };
    },
    tutup: () => {
      siap = false;
      ws.onclose = ws.onmessage = null;
      ws.close();
    },
  };
};

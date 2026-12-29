import { LAJU_KIRIM, wav } from "./suara";

// Teks ucapan pelajar, ditulis Gemini dari rekaman gilirannya, atau Whisper
// milik sendiri kalau Gemini gagal. Dikirim di tiap jeda supaya teksnya cepat
// muncul; setelah gilirannya selesai dikirim sekali lagi, kalau ada tambahan
// atau yang tadi baru teks cepat dari Whisper.

/** Ucapan sebelum "mulai" terdeteksi ikut disimpan, paling lama sekian. */
const EKOR_MS = 1500;
/** Server menerima paling lama 60 detik.
 * shortcut: sisa ucapan yang lebih panjang tidak tertulis; potong jadi beberapa
 * rekaman kalau ada pelajar yang bicara selama itu tanpa berhenti. */
const MAKS_MS = 59_000;

const panjang = (ms: number) => (ms * LAJU_KIRIM) / 1000;

/** `final` = sudah ditulis dengan teliti, tidak perlu dikirim lagi. */
type Tulis = (
  audio: Blob,
  draf: boolean,
) => Promise<{ text: string; final: boolean }>;

interface Giliran {
  id: string;
  pcm: Int16Array[];
  n: number;
  /** Sedang ditulis server. */
  jalan: boolean;
  /** Ada jeda baru selama itu. */
  lagi: boolean;
  /** Bicara lagi sejak rekamannya dikirim. */
  tambah: boolean;
  /** Semua yang diucapkan sudah ditulis dengan teliti. */
  beres: boolean;
  /** Gilirannya selesai. */
  tutup: boolean;
}

export const buatTulisan = (
  tulis: Tulis,
  onTeks: (id: string, teks: string) => void,
) => {
  let ekor: Int16Array[] = [];
  let g: Giliran | null = null;
  let semua: Promise<unknown> = Promise.resolve();

  const kirim = async (x: Giliran, draf: boolean) => {
    if (x.jalan) {
      x.lagi = true;
      return;
    }
    x.jalan = true;
    x.lagi = x.tambah = x.beres = false;
    try {
      const r = await tulis(wav(x.pcm), draf);
      x.beres = r.final && !x.tambah;
      onTeks(x.id, r.text);
    } catch (e) {
      console.warn("[ngobrol] teks", e instanceof Error ? e.message : e);
    }
    x.jalan = false;
    // Yang teliti sudah dicoba: selesai, berhasil atau tidak.
    if (!draf) return;
    if (x.tutup) {
      if (x.lagi || !x.beres) await kirim(x, false);
    } else if (x.lagi) await kirim(x, true);
  };
  const antre = (x: Giliran, draf: boolean) => {
    semua = Promise.all([semua, kirim(x, draf)]);
  };

  return {
    /** Tiap potongan suara mikrofon. */
    suara: (pcm: Int16Array) => {
      if (g) {
        if (g.n >= panjang(MAKS_MS)) return;
        g.pcm.push(pcm);
        g.n += pcm.length;
        return;
      }
      ekor.push(pcm);
      let n = ekor.reduce((a, p) => a + p.length, 0);
      while (n - ekor[0].length >= panjang(EKOR_MS)) n -= ekor.shift()!.length;
    },
    /** Giliran baru, mulai `ms` milidetik yang lalu. */
    mulai: (id: string, ms: number) => {
      const pcm: Int16Array[] = [];
      let n = 0;
      while (ekor.length && n < panjang(ms)) {
        const p = ekor.pop()!;
        pcm.unshift(p);
        n += p.length;
      }
      ekor = [];
      g = {
        id,
        pcm,
        n,
        jalan: false,
        lagi: false,
        tambah: false,
        beres: false,
        tutup: false,
      };
    },
    /** Jeda pendek: teks sementara. */
    jeda: () => {
      if (g) antre(g, true);
    },
    /** Bicara lagi setelah jeda: yang sudah ditulis belum lengkap. */
    lanjut: () => {
      if (!g) return;
      g.tambah = true;
      g.beres = false;
    },
    /** AI mulai menjawab. */
    selesai: () => {
      if (!g) return;
      const x = g;
      g = null;
      x.tutup = true;
      if (!x.jalan && !x.beres) antre(x, false);
    },
    /** Selesai setelah semua yang dikirim sudah ditulis. */
    tuntas: () => semua,
  };
};

import type { GiliranLangsung, Langsung } from "./langsung";
import { LAJU_KIRIM, wav } from "./suara";

// Teks ucapan pelajar. Biasanya muncul selagi ia bicara (`langsung.ts`). Yang
// terpotong jeda ditulis per potongan, tanpa tahu kalimat lengkapnya, dan yang
// menyela AI bisa kehilangan awalnya, jadi setelah gilirannya selesai keduanya
// dirapikan server dari rekaman utuhnya. Kalau tidak ada teks langsung,
// rekamannya dikirim di tiap jeda, dan setelah gilirannya selesai sekali lagi
// kalau ada tambahan atau yang tadi baru teks cepat dari Whisper.

/** Ucapan sebelum "mulai" terdeteksi ikut disimpan, paling lama sekian. */
const EKOR_MS = 4000;
/** Server menerima paling lama 60 detik.
 * shortcut: tanpa teks langsung, sisa ucapan yang lebih panjang tidak tertulis;
 * potong jadi beberapa rekaman kalau ada yang bicara selama itu tanpa berhenti. */
const MAKS_MS = 59_000;

/** Tulisan dari rekaman kadang kehilangan kalimat yang lebih pelan: yang jauh
 * lebih pendek dari teks langsungnya tidak dipakai. */
const LENGKAP = 0.75;

const kata = (teks: string) => teks.split(/\s+/).filter(Boolean).length;
const utuh = (x: Giliran) => !x.sela && !!x.langsung?.utuh();
const panjang = (ms: number) => (ms * LAJU_KIRIM) / 1000;

/** `final` = sudah ditulis dengan teliti, tidak perlu dikirim lagi. `sure` =
 * ditulis Gemini; tulisan Whisper tidak menggantikan teks langsung. */
type Tulis = (
  audio: Blob,
  draf: boolean,
) => Promise<{ text: string; final: boolean; sure: boolean }>;

interface Giliran {
  id: string;
  pcm: Int16Array[];
  n: number;
  langsung?: GiliranLangsung;
  /** Menyela AI. */
  sela: boolean;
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
  let langsung: Langsung | null = null;

  /** Giliran yang sudah ditulis lengkap dari rekamannya: teks langsung yang
   * datang terlambat tidak menimpanya. */
  const rapi = new Set<string>();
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
      const ada = x.langsung?.teks();
      if (!ada || (!draf && r.sure && kata(r.text) >= kata(ada) * LENGKAP)) {
        if (x.beres && r.sure && r.text) rapi.add(x.id);
        onTeks(x.id, r.text);
      }
    } catch (e) {
      console.warn("[ngobrol] teks", e instanceof Error ? e.message : e);
    }
    x.jalan = false;
    // Yang teliti sudah dicoba: selesai, berhasil atau tidak.
    if (!draf || utuh(x)) return;
    if (x.tutup) {
      if (x.lagi || !x.beres) await kirim(x, false);
    } else if (x.lagi) await kirim(x, true);
  };
  const antre = (p: Promise<unknown>) => {
    semua = Promise.all([semua, p]);
  };
  const tutup = async (x: Giliran) => {
    if (x.langsung) await x.langsung.selesai();
    x.tutup = true;
    if (!x.jalan && !x.beres && !utuh(x)) await kirim(x, false);
  };

  return {
    /** Sambungan teks langsung yang baru, atau `null`. Yang lama ditutup setelah
     * teks terakhirnya datang. */
    pakai: (baru: Langsung | null) => {
      const lama = langsung;
      langsung = baru;
      if (lama) void semua.then(lama.tutup);
    },
    /** Teks dari sambungan langsung. */
    langsung: (id: string, teks: string) => {
      if (!rapi.has(id)) onTeks(id, teks);
    },
    /** Tiap potongan suara mikrofon. */
    suara: (pcm: Int16Array) => {
      if (g) {
        g.langsung?.suara(pcm);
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
    mulai: (id: string, ms: number, sela = false) => {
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
        sela,
        langsung: langsung?.mulai(id, pcm),
      };
    },
    /** Jeda pendek: teks sementara. */
    jeda: () => {
      if (g && !g.langsung?.teks()) antre(kirim(g, true));
    },
    /** Bicara lagi setelah jeda: yang sudah ditulis belum lengkap. */
    lanjut: () => {
      if (!g) return;
      g.tambah = true;
      g.beres = false;
      rapi.delete(g.id);
    },
    /** AI mulai menjawab. */
    selesai: () => {
      if (!g) return;
      const x = g;
      g = null;
      // AI bisa mulai menjawab saat ia baru lanjut bicara: awal katanya ada di
      // sini, sisanya di giliran berikutnya.
      ekor = [...x.pcm];
      antre(tutup(x));
    },
    /** Selesai setelah semua yang dikirim sudah ditulis. */
    tuntas: () => semua,
  };
};

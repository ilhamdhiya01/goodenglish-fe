// Pemutar Listening: satu elemen audio yang selalu mengikuti jadwal. Kalau
// tertinggal atau berhenti (tab tidur, telepon masuk), posisinya disamakan
// lagi; jadwalnya tidak pernah menunggu.

/** Selisih yang dibiarkan, dalam detik. Mulai memutar selalu terlambat
 * sedikit; mengejarnya memotong kata, dan jeda antar soal menutup selisihnya. */
export const TOLERANSI = 1;

/** Yang seharusnya terdengar; `audio` null saat jeda. */
export interface Seharusnya {
  audio: string | null;
  detik: number;
}

export interface KeadaanPemutar {
  /** Berkas yang sedang dimuat. */
  audio: string | null;
  detik: number;
  /** Lama berkasnya; NaN selama belum diketahui. */
  lama: number;
  jalan: boolean;
  /** Sudah diputar sampai akhir. */
  tamat: boolean;
}

export type Tindakan =
  | { jenis: "biarkan" }
  | { jenis: "hentikan" }
  | { jenis: "putar"; muat: string | null; detik: number };

export const selaraskan = (harus: Seharusnya, p: KeadaanPemutar): Tindakan => {
  if (harus.audio === null || harus.audio !== p.audio) {
    // Sisa kecil dari berkas sebelumnya diselesaikan dulu.
    if (p.jalan && p.lama - p.detik <= TOLERANSI) return { jenis: "biarkan" };
    if (harus.audio === null)
      return { jenis: p.jalan ? "hentikan" : "biarkan" };
    const detik = harus.detik <= TOLERANSI ? 0 : harus.detik;
    return { jenis: "putar", muat: harus.audio, detik };
  }
  const selisih = harus.detik - p.detik;
  // Berkas yang sudah tamat tidak diputar lagi, kecuali jadwalnya mundur.
  if (p.tamat && selisih >= -TOLERANSI) return { jenis: "biarkan" };
  if (Math.abs(selisih) > TOLERANSI)
    return { jenis: "putar", muat: null, detik: harus.detik };
  return p.jalan
    ? { jenis: "biarkan" }
    : { jenis: "putar", muat: null, detik: p.detik };
};

/** Suara kosong yang sangat pendek, untuk membuka pemutar saat jeda. */
const HENING =
  "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";

/**
 * `alamat` = nama berkas → URL-nya. `ditolak` dipanggil kalau browser meminta
 * ketukan dulu sebelum bersuara.
 */
export const buatPemutar = (
  alamat: (berkas: string) => string,
  ditolak: () => void,
) => {
  // iPhone mengizinkan elemen yang pernah diputar lewat ketukan, jadi satu
  // elemen ini dipakai sampai bagiannya selesai.
  const el = new Audio();
  let audio: string | null = null;

  const putar = () => {
    // Selain izin, penolakannya sementara (pemuatan diganti): sinkron()
    // berikutnya mencoba lagi.
    el.play()?.catch((e: unknown) => {
      if (e instanceof DOMException && e.name === "NotAllowedError") ditolak();
    });
  };
  const muat = (src: string, berkas: string | null) => {
    audio = berkas;
    el.src = src;
  };

  /** Samakan dengan jadwal; dipanggil berkala. */
  const sinkron = (harus: Seharusnya) => {
    const t = selaraskan(harus, {
      audio,
      detik: el.currentTime,
      lama: el.duration,
      jalan: !el.paused && !el.ended,
      tamat: el.ended,
    });
    if (t.jenis === "hentikan") el.pause();
    if (t.jenis !== "putar") return;
    if (t.muat) muat(alamat(t.muat), t.muat);
    if (Math.abs(el.currentTime - t.detik) > 0.01) el.currentTime = t.detik;
    putar();
  };

  return {
    el,
    sinkron,
    /** Harus dipanggil langsung di dalam ketukan. */
    buka: (harus: Seharusnya) => {
      if (harus.audio !== null) return sinkron(harus);
      muat(HENING, null);
      putar();
    },
    /** Satu berkas di luar jadwal: contoh suara. */
    contoh: (berkas: string) => {
      muat(alamat(berkas), null);
      putar();
    },
    /** Lanjut setelah dihentikan sistem, misalnya karena telepon masuk. */
    lanjut: putar,
    tutup: () => {
      el.pause();
      audio = null;
    },
  };
};

export type Pemutar = ReturnType<typeof buatPemutar>;

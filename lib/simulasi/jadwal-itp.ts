import type {
  BagianItp,
  LamaAudio,
  Rekaman,
  SetItp,
} from "@/lib/simulasi/simulasi.types";
import type { Jawaban } from "@/lib/simulasi/ujian";

// Jadwal Listening ITP: petunjuk part → rekaman → (pertanyaan → jeda) tiap
// soal. Semua jeda sama panjang dan dihitung supaya bagian ini selesai tepat
// pada waktunya. Waktu di jadwal = milidetik sejak bagian dimulai.

/** Waktu asli tiap bagian, dalam detik. */
export const WAKTU_ITP: Record<BagianItp, number> = {
  listening: 35 * 60,
  structure: 25 * 60,
  reading: 55 * 60,
};

/** Lama satu bagian dalam milidetik. */
export const waktuBagian = (set: SetItp, bagian: BagianItp): number =>
  (set.waktu ?? WAKTU_ITP)[bagian] * 1000;

/** File audio petunjuk tiap part, di folder audio setnya. */
export const PETUNJUK_ITP: Record<Rekaman["part"], string> = {
  A: "petunjuk-a.mp3",
  B: "petunjuk-b.mp3",
  C: "petunjuk-c.mp3",
};

export interface Langkah {
  jenis: "petunjuk" | "rekaman" | "tanya" | "jeda";
  part: Rekaman["part"];
  /** Indeks di `set.listening`; null saat petunjuk. */
  rekaman: number | null;
  /**
   * Soal yang sedang dijawab. Null saat petunjuk, dan saat rekaman Part B
   * dan C karena belum ada yang ditanyakan.
   */
  no: number | null;
  /** Null saat jeda. */
  audio: string | null;
  mulai: number;
  selesai: number;
}

export interface JadwalListening {
  langkah: Langkah[];
  /** Nomor soal → kapan jawabannya boleh diisi dan diubah. */
  jendela: Partial<Record<number, { mulai: number; selesai: number }>>;
}

const susun = (set: SetItp) => {
  const hasil: Omit<Langkah, "mulai" | "selesai">[] = [];
  set.listening.forEach(({ part, audio, soal }, rekaman) => {
    if (part !== set.listening[rekaman - 1]?.part)
      hasil.push({
        jenis: "petunjuk",
        part,
        rekaman: null,
        no: null,
        audio: PETUNJUK_ITP[part],
      });
    const no = part === "A" ? soal[0].no : null;
    hasil.push({ jenis: "rekaman", part, rekaman, no, audio });
    soal.forEach((s) =>
      hasil.push(
        { jenis: "tanya", part, rekaman, no: s.no, audio: s.audio },
        { jenis: "jeda", part, rekaman, no: s.no, audio: null },
      ),
    );
  });
  return hasil;
};

/** Masalah pada lama audio satu set; kosong berarti jadwalnya bisa dibuat. */
export const periksaAudioItp = (set: SetItp, lama: LamaAudio): string[] => {
  const audio = susun(set).flatMap((l) => l.audio ?? []);
  const masalah = audio
    .filter((a) => !(Number.isFinite(lama[a]) && lama[a] > 0))
    .map((a) => `Audio ${a}: lamanya tidak ada`);
  if (masalah.length) return masalah;
  const total = audio.reduce((n, a) => n + lama[a], 0);
  const waktu = waktuBagian(set, "listening") / 1000;
  return total < waktu
    ? []
    : [
        `Audio: totalnya ${Math.round(total)} detik, harus kurang dari ${waktu}`,
      ];
};

/** Error kalau lama audionya bermasalah (lihat periksaAudioItp). */
export const buatJadwal = (set: SetItp, lama: LamaAudio): JadwalListening => {
  const masalah = periksaAudioItp(set, lama);
  if (masalah.length) throw new Error(`Set ${set.id}: ${masalah.join("; ")}`);

  const urutan = susun(set);
  const ms = (audio: string) => Math.round(lama[audio] * 1000);
  const totalAudio = urutan.reduce(
    (n, l) => n + (l.audio ? ms(l.audio) : 0),
    0,
  );
  const sisa = waktuBagian(set, "listening") - totalAudio;
  const jumlahJeda = urutan.filter((l) => l.jenis === "jeda").length;

  // Posisi dihitung dari awal, bukan menambah jeda yang sudah dibulatkan,
  // supaya akhirnya tepat.
  let audio = 0;
  let jeda = 0;
  const posisi = () => audio + Math.round((jeda * sisa) / jumlahJeda);
  const langkah = urutan.map((l): Langkah => {
    const mulai = posisi();
    if (l.audio) audio += ms(l.audio);
    else jeda++;
    return { ...l, mulai, selesai: posisi() };
  });

  // Terbuka sejak pilihannya tampil (awal rekaman) sampai jedanya habis.
  const jendela: JadwalListening["jendela"] = {};
  langkah.forEach((l) => {
    if (l.jenis !== "jeda") return;
    const { mulai } = langkah.find(
      (r) => r.jenis === "rekaman" && r.rekaman === l.rekaman,
    )!;
    jendela[l.no!] = { mulai, selesai: l.selesai };
  });
  return { langkah, jendela };
};

/**
 * Yang sedang berjalan `lewat` milidetik setelah bagian dimulai, dan sudah
 * berapa detik; null kalau jadwalnya sudah habis.
 */
export const posisiListening = (
  jadwal: JadwalListening,
  lewat: number,
): { langkah: Langkah; detik: number } | null => {
  const t = Math.max(0, lewat);
  const langkah = jadwal.langkah.find((l) => t < l.selesai);
  return langkah ? { langkah, detik: (t - langkah.mulai) / 1000 } : null;
};

export const bolehJawab = (
  jadwal: JadwalListening,
  no: number,
  lewat: number,
): boolean => {
  const j = jadwal.jendela[no];
  return !!j && lewat >= j.mulai && lewat < j.selesai;
};

/** Soal yang habis waktunya di antara dua saat tanpa sempat dijawab. */
export const soalTerlewat = (
  jadwal: JadwalListening,
  jawaban: Jawaban,
  dari: number,
  sampai: number,
): number[] =>
  Object.entries(jadwal.jendela)
    .filter(([no, j]) => {
      const { selesai } = j!;
      return selesai > dari && selesai <= sampai && jawaban[+no] === undefined;
    })
    .map(([no]) => +no);

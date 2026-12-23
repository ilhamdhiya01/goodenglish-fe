import {
  type Jadwal,
  jendelaDari,
  type LangkahDengar,
  periksaLama,
} from "@/lib/simulasi/jadwal";
import type {
  BagianItp,
  LamaAudio,
  Rekaman,
  SetItp,
} from "@/lib/simulasi/simulasi.types";

export {
  bolehJawab,
  posisiListening,
  soalTerlewat,
} from "@/lib/simulasi/jadwal";

// Jadwal Listening ITP: petunjuk part → rekaman → (pertanyaan → jeda) tiap
// soal. Semua jeda sama panjang dan dihitung supaya bagian ini selesai tepat
// pada waktunya.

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

export type Langkah = LangkahDengar<Rekaman["part"]>;
export type JadwalListening = Jadwal<Rekaman["part"]>;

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
  const masalah = periksaLama(audio, lama);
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
  return { langkah, jendela: jendelaDari(langkah) };
};

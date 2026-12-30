// Naskah tetap contoh Ngobrol Live. Kalimatnya dari isi contoh /dev/ngobrol.

export interface Ucapan {
  siapa: "AI" | "Kamu";
  en: string;
  /** Hanya ucapan AI. */
  id?: string;
}

export const UCAPAN: Ucapan[] = [
  {
    siapa: "AI",
    en: "Hi! Let’s talk about your morning. What time do you wake up?",
    id: "Hai! Yuk bahas pagimu. Kamu bangun jam berapa?",
  },
  { siapa: "Kamu", en: "I am usually wake up at six." },
  {
    siapa: "AI",
    en: "You usually wake up at six? That’s early! What do you usually have for breakfast?",
    id: "Kamu biasanya bangun jam enam? Pagi sekali! Biasanya sarapan apa?",
  },
  {
    siapa: "Kamu",
    en: "I usually have rice and eggs. Then I go to office.",
  },
];

/** Awalan jawaban untuk tiap ucapan AI. */
export const AWALAN: Record<number, string[]> = {
  0: ["I usually wake up at …", "I don’t wake up early, but …"],
  2: ["I usually have …", "I don’t have breakfast, but …"],
};

export type Keadaan = "siap" | "ai" | "aku" | "pikir" | "lama";

/** Jalannya contoh: ucapan ke berapa, dan keadaannya. */
export const JALAN: { ucapan: number; keadaan: Keadaan; ms?: number }[] = [
  { ucapan: 0, keadaan: "ai" },
  { ucapan: 1, keadaan: "aku" },
  { ucapan: 1, keadaan: "pikir", ms: 1000 },
  { ucapan: 2, keadaan: "ai" },
  { ucapan: 2, keadaan: "lama", ms: 4500 },
  { ucapan: 3, keadaan: "aku" },
];

/** Teksnya sama dengan aplikasi (lib/ngobrol/tampilan.ts). */
export const TAMPILAN: Record<
  Keadaan | "jeda",
  { status: string; petunjuk: string }
> = {
  siap: {
    status: "Contoh obrolan",
    petunjuk: "",
  },
  ai: {
    status: "AI bicara",
    petunjuk: "Mau menyela? Bicara saja, atau tekan bolanya.",
  },
  aku: { status: "Giliranmu", petunjuk: "Bicara saja, AI mendengarkan." },
  pikir: {
    status: "AI berpikir",
    petunjuk: "Belum selesai? Lanjut bicara saja.",
  },
  lama: {
    status: "Giliranmu",
    petunjuk: "Santai saja. Masih bingung? Tekan Bantu aku.",
  },
  jeda: { status: "Dijeda", petunjuk: "Mikrofon mati dan waktu berhenti." },
};

/** Potongan kalimat; `beda` = yang salah atau yang dibetulkan. */
type Potongan = [teks: string, beda?: true];

export const KOREKSI: {
  salah: Potongan[];
  benar: Potongan[];
  alasan: string;
}[] = [
  {
    salah: [["I"], ["am", true], ["usually wake up at six."]],
    benar: [["I usually wake up at six."]],
    alasan: "“Wake up” sudah kata kerja, jadi tidak perlu “am”.",
  },
  {
    salah: [["I go to"], ["", true], ["office."]],
    benar: [["I go to"], ["the", true], ["office."]],
    alasan: "“Office” di sini perlu “the”.",
  },
];

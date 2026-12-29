import type {
  Bantuan,
  Catatan,
  Obrolan,
  Ucapan,
} from "@/lib/ngobrol/ngobrol.types";

// Isi contoh Ngobrol Live, sama dengan mock-nya.

const ai = (id: string, teks: string, arti: string): Ucapan => ({
  id,
  dari: "ai",
  teks,
  arti,
});
const aku = (id: string, teks: string): Ucapan => ({ id, dari: "aku", teks });

const SAPA = ai(
  "1",
  "Hi Dina! Let’s talk about your morning. What time do you wake up?",
  "Hai Dina! Mari bahas pagimu. Kamu bangun jam berapa?",
);
const BANGUN = aku("2", "I am usually wake up at six.");
const LALU = ai(
  "3",
  "You usually wake up at six. That’s early! What do you do after that?",
  "Kamu biasanya bangun jam enam. Pagi sekali! Setelah itu kamu ngapain?",
);
const KOPI = aku("4", "Then I make coffee, and I prepare my son go to school.");
const SARAPAN = ai(
  "5",
  "Nice, you get your son ready for school. What do you usually have for breakfast?",
  "Bagus, kamu menyiapkan anakmu ke sekolah. Kamu biasanya sarapan apa?",
);
const NASI = aku("6", "I usually have rice and egg.");
const KERJA = ai(
  "7",
  "Rice and eggs, delicious! Do you go to work after that?",
  "Nasi dan telur, enak! Setelah itu kamu berangkat kerja?",
);
const MOTOR = aku("8", "Yes, I go to office by motorcycle.");
const TERAKHIR = ai(
  "9",
  "I really enjoyed this! One last question: what will you do tomorrow morning?",
  "Obrolannya seru! Satu pertanyaan terakhir: besok pagi kamu mau ngapain?",
);

export const TEKS = {
  ai: [SAPA, BANGUN, LALU],
  aku: [SAPA, BANGUN, LALU, aku("4", "Then I make coffee, and I")],
  pikir: [SAPA, BANGUN, LALU, KOPI],
  tanya: [KOPI, SARAPAN],
  putus: [KOPI, SARAPAN, NASI],
  panjang: [SAPA, BANGUN, LALU, KOPI, SARAPAN, NASI, KERJA],
  akhir: [KERJA, MOTOR, TERAKHIR],
  semua: [
    SAPA,
    BANGUN,
    LALU,
    KOPI,
    SARAPAN,
    NASI,
    KERJA,
    MOTOR,
    TERAKHIR,
    aku("10", "I take a bath in the morning."),
  ],
};

export const AWALAN = ["I usually have …", "I don’t have breakfast, but …"];

export const BANTUAN: Bantuan = {
  arti: SARAPAN.arti!,
  tanya: {
    en: "What do you usually have for breakfast?",
    id: "Kamu biasanya sarapan apa?",
  },
  mulai: [
    { en: AWALAN[0], id: "Saya biasanya makan …" },
    { en: AWALAN[1], id: "Saya tidak sarapan, tapi …" },
  ],
};

export const CATATAN: Catatan = {
  ringkas:
    "Kamu sudah bisa menceritakan pagimu, dari bangun sampai berangkat kerja.",
  koreksi: [
    {
      id: "b",
      salah: "I prepare my son go to school.",
      benar: "I get my son ready for school.",
      alasan: "Untuk menyiapkan orang, pakai “get … ready”.",
      fatal: true,
      kali: 1,
    },
    {
      id: "a",
      salah: "I am usually wake up at six.",
      benar: "I usually wake up at six.",
      alasan: "“Wake up” sudah kata kerja, jadi tidak perlu “am”.",
      kali: 2,
    },
    {
      id: "c",
      salah: "I go to office by motorcycle.",
      benar: "I go to the office by motorcycle.",
      alasan: "“Office” di sini perlu “the”.",
      kali: 1,
    },
  ],
  natural: {
    dari: "I take a bath in the morning.",
    jadi: "I take a shower in the morning.",
    alasan:
      "“Take a bath” artinya berendam. Untuk mandi biasa, pakai “take a shower”.",
  },
};

const HARI_MS = 86_400_000;
/** Terbaru dulu; tanggalnya mengikuti hari ini. */
export const riwayatContoh = (): Obrolan[] =>
  (
    [
      ["rutinitas", 0, 260, 9, 3],
      ["makanan", 1, 300, 11, 0],
      ["kenalan", 4, 185, 6, null],
      ["akhir-pekan", 9, 300, 10, 5],
    ] as const
  ).map(([topik, hari, detik, giliran, koreksi]) => ({
    id: topik,
    topik,
    level: "pre",
    mulai: new Date(Date.now() - hari * HARI_MS).toISOString(),
    detik,
    giliran,
    koreksi,
  }));

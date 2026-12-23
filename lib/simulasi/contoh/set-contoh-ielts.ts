import type {
  BatasKata,
  Denah,
  Grafik,
  KelompokBenar,
  KelompokCocok,
  KelompokDenah,
  KelompokDua,
  KelompokIelts,
  KelompokIsian,
  KelompokPilihan,
  PotonganDengar,
  SetIelts,
  TeksBaca,
  TugasEsai,
  TugasGrafik,
} from "@/lib/simulasi/ielts.types";
import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import type { BarisToeic, Blok } from "@/lib/simulasi/toeic.types";

// BUKAN SOAL RILIS. Set IELTS kecil berwaktu pendek yang memuat semua bentuk
// soal di kedua versi, untuk mencoba mesin ujian dan layarnya; sengaja tidak
// lulus periksaSetIelts. Isinya mengikuti contoh di mock. Audionya meminjam
// milik contoh-itp (tautan di public/simulasi/contoh-ielts/), jadi tidak sama
// dengan naskahnya.

const bahas = "Contoh pembahasan.";
const alasan = "Contoh alasan salah.";
/** Alasan di semua pilihan selain kuncinya. */
const selain = (jumlah: number, ...kunci: number[]) =>
  Array.from({ length: jumlah }, (_, i) => (kunci.includes(i) ? "" : alasan));
const paragraf = (teks: string): Blok => ({ tipe: "paragraf", teks });
const cocok = (no: number, tanya: string, kunci: number, bukti: string) => ({
  no,
  tanya,
  kunci,
  bukti,
  bahas,
});
const ketik = (no: number, bukti: string, ...jawaban: string[]) => ({
  no,
  jawaban,
  bukti,
  bahas,
});
const SATU_KATA: BatasKata = { kata: 1, angka: false };

/** Kelompok yang sama dengan nomor soal urut mulai `awal`. */
export const nomori = (
  kelompok: KelompokIelts[],
  awal = 1,
): KelompokIelts[] => {
  let no = awal;
  return kelompok.map((k): KelompokIelts => {
    if (k.bentuk === "dua") return { ...k, no: [no++, no++] };
    return {
      ...k,
      soal: k.soal.map((s) => ({ ...s, no: no++ })),
    } as KelompokIelts;
  });
};

// ── Listening ────────────────────────────────────────────────────────────────

export const FORMULIR: KelompokIsian = {
  bentuk: "isian",
  jenis: "Formulir",
  perintah: "Complete the form.",
  batas: { kata: 1, angka: true },
  isi: [
    { tipe: "judul", teks: "Riverside Community Centre: room booking" },
    {
      tipe: "isian",
      isi: [
        ["Name", "Helen Marsh"],
        ["Room", "the ___ Room"],
        ["Date", "___"],
        ["Number of people", "about ___"],
        ["Equipment", "a projector and a ___"],
        ["Total cost", "£ ___"],
      ],
    },
  ],
  soal: [
    ketik(1, "The Garden Room is free, and it opens onto the lawn.", "Garden"),
    ketik(
      2,
      "It's for 14 June, a Saturday.",
      "14 June",
      "14th June",
      "June 14",
      "June 14th",
    ),
    ketik(3, "There will be about 45 of us.", "45", "forty-five"),
    ketik(
      4,
      "We need a projector, and a microphone if you have one.",
      "microphone",
    ),
    {
      ...ketik(5, "For the whole weekend that comes to £1,200.", "1,200"),
      tercetak: { sebelum: "£" },
    },
  ],
};

export const PILIHAN_DENGAR: KelompokPilihan = {
  bentuk: "pilihan",
  perintah: "Choose the correct letter, A, B or C.",
  soal: [
    {
      no: 6,
      tanya: "How will Helen pay the deposit?",
      pilihan: ["by card", "in cash", "by bank transfer"],
      kunci: 0,
      kenapaSalah: ["", alasan, alasan],
      bukti: "I'll pay the deposit by card today.",
      bahas,
    },
    {
      no: 7,
      tanya: "Where should guests park?",
      pilihan: ["on the street", "behind the centre", "at the station"],
      kunci: 1,
      kenapaSalah: [alasan, "", alasan],
      bukti: "Guests can park behind the centre.",
      bahas,
    },
  ],
};

const pohon = (x: number, y: number, r: number): Denah["bentuk"][number] => ({
  jenis: "bulat",
  x,
  y,
  rx: r,
  ry: r,
  warna: "pohon",
});

/** Sama dengan IeltsDenah di mock. */
export const DENAH: Denah = {
  lebar: 560,
  tinggi: 400,
  latar: "taman",
  alt: "Map of a park with a lake in the middle, the entrance in the south, and seven places marked A to G",
  utara: "atas",
  bentuk: [
    {
      jenis: "jalan",
      d: "M280 400V330C280 250 130 270 110 200S190 90 280 90s190 40 170 120S280 250 280 330",
    },
    {
      jenis: "bulat",
      x: 282,
      y: 178,
      rx: 104,
      ry: 52,
      warna: "air",
      label: "Lake",
    },
    pohon(40, 150, 20),
    pohon(66, 182, 16),
    pohon(520, 190, 20),
    pohon(500, 352, 18),
    pohon(60, 360, 20),
    {
      jenis: "kotak",
      x: 232,
      y: 374,
      lebar: 96,
      tinggi: 26,
      warna: "gelap",
      label: "Entrance",
    },
  ],
  huruf: [
    [96, 84],
    [214, 58],
    [356, 70],
    [470, 112],
    [452, 268],
    [300, 322],
    [116, 290],
  ],
};

export const KELOMPOK_DENAH: KelompokDenah = {
  bentuk: "denah",
  perintah: "Label the map. Choose the correct letter, A–G.",
  denah: DENAH,
  kenapaSalah: selain(7, 1, 2, 4, 5),
  soal: [
    cocok(
      8,
      "boat hire",
      2,
      "Boat hire is on the north side of the lake, a little to the east.",
    ),
    cocok(
      9,
      "café",
      5,
      "The café is the first building you see after the entrance.",
    ),
    cocok(10, "bird hide", 1, "The bird hide is north-west of the lake."),
    cocok(
      11,
      "picnic area",
      4,
      "You can picnic to the south-east of the lake.",
    ),
  ],
};

export const DUA_DENGAR: KelompokDua = {
  bentuk: "dua",
  perintah: "Choose TWO letters, A–E.",
  no: [12, 13],
  tanya: "Which TWO activities are free this month?",
  pilihan: ["guided walks", "fishing", "cycling", "drawing", "sailing"],
  kunci: [0, 3],
  kenapaSalah: ["", alasan, alasan, "", alasan],
  bukti: [
    "This month our guided walks cost nothing.",
    "The drawing class is free as well.",
  ],
  bahas,
};

export const PERNYATAAN: KelompokCocok = {
  bentuk: "cocok",
  jenis: "Pernyataan",
  perintah:
    "What do the students say about each source? Choose the correct letter, A–D.",
  pilihan: ["too old", "well illustrated", "hard to find", "full of errors"],
  bolehUlang: false,
  kenapaSalah: selain(4, 1, 2),
  soal: [
    cocok(
      14,
      "the harbour guide",
      1,
      "The harbour guide has wonderful drawings.",
    ),
    cocok(
      15,
      "the port records",
      2,
      "It took me a week to track down the port records.",
    ),
  ],
};

export const CATATAN: KelompokIsian = {
  bentuk: "isian",
  jenis: "Catatan",
  perintah: "Complete the notes.",
  batas: SATU_KATA,
  isi: [
    { tipe: "judul", teks: "Harbour signals" },
    {
      tipe: "daftar",
      isi: [
        "ships set their ___ by the signal",
        "the signal was hidden by ___",
      ],
    },
  ],
  soal: [
    ketik(17, "Ships in the harbour set their clocks by the signal.", "clocks"),
    ketik(18, "In winter, fog often hid the signal completely.", "fog"),
  ],
};

const potongan = (
  part: number,
  ke: number,
  nomor: [number, number],
  naskah: [BarisToeic["oleh"], string][],
): PotonganDengar => ({
  pengantar: {
    audio: `pengantar-${part}-${ke}.mp3`,
    teks: `Part ${part}. You have some time to look at questions ${nomor[0]} to ${nomor[1]}.`,
  },
  nomor,
  audio: `p${part}-${ke}.mp3`,
  naskah: naskah.map(([oleh, teks]) => ({ oleh, teks })),
});

// ── Reading ──────────────────────────────────────────────────────────────────

/** Bacaan di IeltsReading dan IeltsJudul. */
export const BOLA_WAKTU: TeksBaca = {
  judul: "The ball that told the time",
  berhuruf: true,
  isi: [
    "For most of the nineteenth century, a sailor who wished to know the exact time had to be able to see the shore. In busy ports a large ball, painted red or black, was raised to the top of a mast shortly before one o’clock and dropped at the hour. Captains waiting in the harbour watched for the moment it began to fall and set their clocks by it.",
    "The reason was navigation rather than punctuality. A ship’s position east or west could be worked out by comparing local time with the time at a fixed place, so a clock that ran even a few seconds wrong could put a vessel kilometres off course. Time balls were not the only signal in use. Some ports fired a gun, but sound travels slowly, and a crew far out in the bay heard it late.",
    "The system had its own weaknesses. Fog hid the ball, and strong wind sometimes prevented it from being raised at all. Once radio signals could carry the hour across an ocean, the balls lost their purpose. A few are still dropped each day, mainly for visitors.",
  ],
};

const TERLAMBAT = "a crew far out in the bay heard it late";
const ANGIN = "strong wind sometimes prevented it from being raised at all";
const RADIO =
  "Once radio signals could carry the hour across an ocean, the balls lost their purpose.";
const MELENCENG =
  "a clock that ran even a few seconds wrong could put a vessel kilometres off course";
const TIANG = "raised to the top of a mast";
const JAM = "set their clocks by it";
const KABUT = "Fog hid the ball";

export const JUDUL: KelompokCocok = {
  bentuk: "cocok",
  jenis: "Judul",
  perintah: "Choose the correct heading for each paragraph.",
  pilihan: [
    "A signal visible from the water",
    "Why seconds mattered at sea",
    "The cost of building towers",
    "The decline of a public signal",
    "A dispute between ports",
  ],
  bolehUlang: false,
  kenapaSalah: selain(5, 0, 1, 3),
  soal: [
    cocok(1, "Paragraph A", 0, "had to be able to see the shore"),
    cocok(2, "Paragraph B", 1, MELENCENG),
    cocok(3, "Paragraph C", 3, RADIO),
  ],
};

export const BENAR: KelompokBenar = {
  bentuk: "benar",
  jenis: "True/False",
  perintah:
    "Choose True if the statement agrees with the text, False if it contradicts the text, or Not given if the text does not say.",
  soal: [
    {
      no: 4,
      tanya: "Time balls were dropped at the same hour in every port.",
      kunci: 2,
      bukti: "",
      bahas,
    },
    {
      no: 5,
      tanya: "A gun was less accurate than a ball for ships far from land.",
      kunci: 0,
      bukti: TERLAMBAT,
      bahas,
    },
    {
      no: 6,
      tanya: "Bad weather could stop a time ball from being used.",
      kunci: 0,
      bukti: ANGIN,
      bahas,
    },
    {
      no: 7,
      tanya: "All time balls have been removed.",
      kunci: 1,
      bukti: "A few are still dropped each day",
      bahas,
    },
  ],
};

export const INFORMASI: KelompokCocok = {
  bentuk: "cocok",
  jenis: "Informasi",
  perintah:
    "Which paragraph contains the following information? You may use any letter more than once.",
  pilihan: "paragraf",
  bolehUlang: true,
  kenapaSalah: selain(3, 1, 2),
  soal: [
    cocok(8, "a warning that arrived too slowly", 1, TERLAMBAT),
    cocok(9, "an invention that replaced the balls", 2, RADIO),
    cocok(10, "the effect of a small mistake", 1, MELENCENG),
  ],
};

export const KALIMAT: KelompokIsian = {
  bentuk: "isian",
  jenis: "Kalimat",
  perintah: "Complete the sentences.",
  batas: { kata: 2, angka: false },
  isi: [
    paragraf("The balls were usually painted red or ___."),
    paragraf("Some ports used a gun, although ___ is slow."),
  ],
  soal: [
    ketik(11, "painted red or black", "black"),
    ketik(12, "sound travels slowly", "sound"),
  ],
};

export const RINGKASAN: KelompokIsian = {
  bentuk: "isian",
  jenis: "Ringkasan",
  perintah: "Complete the summary.",
  batas: SATU_KATA,
  isi: [
    paragraf(
      "The ball was raised to the top of a ___ before one o’clock. It could not be seen in ___, and it was no longer needed once ___ signals were common.",
    ),
  ],
  soal: [
    ketik(13, TIANG, "mast"),
    ketik(14, KABUT, "fog"),
    ketik(15, RADIO, "radio"),
  ],
};

/** Bentuk yang belum ada di atas, masing-masing sedikit. */
const LAINNYA: KelompokIelts[] = [
  {
    bentuk: "pilihan",
    perintah: "Choose the correct letter, A, B, C or D.",
    soal: [
      {
        no: 1,
        tanya: "Why did captains watch the ball?",
        pilihan: [
          "to set their clocks",
          "to find the harbour",
          "to measure the wind",
          "to greet the port",
        ],
        kunci: 0,
        kenapaSalah: ["", alasan, alasan, alasan],
        bukti: JAM,
        bahas,
      },
    ],
  },
  {
    bentuk: "dua",
    perintah: "Choose TWO letters, A–E.",
    no: [2, 3],
    tanya: "Which TWO problems with time balls are mentioned?",
    pilihan: ["fog", "cost", "strong wind", "theft", "noise"],
    kunci: [0, 2],
    kenapaSalah: ["", alasan, "", alasan, alasan],
    bukti: [KABUT, ANGIN],
    bahas,
  },
  {
    bentuk: "cocok",
    jenis: "Nama",
    perintah: "Match each action with the people who did it, A–C.",
    pilihan: ["captains", "a distant crew", "visitors"],
    bolehUlang: true,
    kenapaSalah: selain(3, 0, 1),
    soal: [
      cocok(
        4,
        "watched the ball fall",
        0,
        "watched for the moment it began to fall",
      ),
      cocok(5, "heard a gun late", 1, TERLAMBAT),
    ],
  },
  {
    bentuk: "cocok",
    jenis: "Akhir kalimat",
    perintah: "Complete each sentence with the correct ending, A–D.",
    pilihan: [
      "at one o’clock.",
      "at midnight.",
      "because of radio.",
      "because of fire.",
    ],
    bolehUlang: false,
    kenapaSalah: selain(4, 0, 2),
    soal: [
      cocok(
        6,
        "The ball was dropped",
        0,
        "shortly before one o’clock and dropped at the hour",
      ),
      cocok(7, "The balls lost their purpose", 2, RADIO),
    ],
  },
  {
    bentuk: "cocok",
    jenis: "Kotak kata",
    perintah: "Complete the summary using the list of words, A–E.",
    pilihan: ["position", "speed", "cargo", "clock", "crew"],
    bolehUlang: false,
    kenapaSalah: selain(5, 0, 3),
    isi: [
      paragraf(
        "Sailors needed the time to find their ___. An inaccurate ___ was dangerous.",
      ),
    ],
    soal: [
      cocok(8, "", 0, "A ship’s position east or west could be worked out"),
      cocok(9, "", 3, MELENCENG),
    ],
  },
  {
    bentuk: "benar",
    jenis: "Yes/No",
    perintah:
      "Choose Yes if the statement agrees with the views of the writer, No if it contradicts them, or Not given if it is impossible to say.",
    soal: [
      {
        no: 10,
        tanya: "Navigation mattered more than being on time.",
        kunci: 0,
        bukti: "The reason was navigation rather than punctuality.",
        bahas,
      },
      {
        no: 11,
        tanya: "The system worked perfectly.",
        kunci: 1,
        bukti: "The system had its own weaknesses.",
        bahas,
      },
      {
        no: 12,
        tanya: "Visitors should pay to see the balls.",
        kunci: 2,
        bukti: "",
        bahas,
      },
    ],
  },
  {
    bentuk: "isian",
    jenis: "Bagan",
    perintah: "Complete the flow chart.",
    batas: SATU_KATA,
    isi: [
      paragraf("The ball is raised to the top of a ___."),
      paragraf("The ball is dropped."),
      paragraf("Captains set their ___."),
    ],
    soal: [ketik(13, TIANG, "mast"), ketik(14, JAM, "clocks")],
  },
  {
    bentuk: "isian",
    jenis: "Tabel",
    perintah: "Complete the table.",
    batas: SATU_KATA,
    isi: [
      {
        tipe: "tabel",
        kolom: ["Signal", "Problem"],
        baris: [
          ["ball", "hidden by ___"],
          ["___", "heard late"],
        ],
      },
    ],
    soal: [ketik(15, KABUT, "fog"), ketik(16, "Some ports fired a gun", "gun")],
  },
  {
    bentuk: "isian",
    jenis: "Catatan",
    perintah: "Complete the notes.",
    batas: SATU_KATA,
    isi: [{ tipe: "daftar", isi: ["still dropped today, mainly for ___"] }],
    soal: [ketik(17, "mainly for visitors", "visitors")],
  },
  {
    bentuk: "isian",
    jenis: "Formulir",
    perintah: "Complete the form.",
    batas: SATU_KATA,
    isi: [{ tipe: "isian", isi: [["Colours used", "red and ___"]] }],
    soal: [ketik(18, "painted red or black", "black")],
  },
  {
    bentuk: "isian",
    jenis: "Jawaban singkat",
    perintah: "Answer the questions.",
    batas: { kata: 3, angka: true },
    isi: [paragraf("What carried the hour across an ocean? ___")],
    soal: [ketik(19, RADIO, "radio signals")],
  },
];

/** General Training Part 1 di mock (IeltsUmum). */
export const PENGUMUMAN: TeksBaca = {
  judul: "Hartley House: notices for residents",
  berhuruf: true,
  isi: [
    [
      { tipe: "judul", teks: "Bike store" },
      paragraf(
        "Residents may keep one bicycle in the store free of charge. Ask at the front desk for a numbered tag. Bicycles without a tag are removed at the end of each month.",
      ),
    ],
    [
      { tipe: "judul", teks: "Laundry room" },
      paragraf(
        "Machines take cards only. The room is locked at 10 p.m., so please collect your clothes before then.",
      ),
    ],
    [
      { tipe: "judul", teks: "Parcels" },
      paragraf(
        "Deliveries are held at the front desk for five days. Bring photo identification when you collect them. A neighbour may collect for you with a signed note.",
      ),
    ],
  ],
};

export const JADWAL_BUS: TeksBaca = {
  judul: "Hartley Lane bus times",
  isi: [
    [
      {
        tipe: "tabel",
        kolom: ["Bus", "First", "Last"],
        baris: [
          ["12", "6:10", "22:40"],
          ["31", "7:00", "19:30"],
        ],
      },
    ],
    "Buy your ticket before you board. Drivers cannot give change.",
  ],
};

export const TANYA_PENGUMUMAN: KelompokCocok = {
  bentuk: "cocok",
  jenis: "Informasi",
  perintah: "Which notice mentions the following?",
  teks: 0,
  pilihan: "paragraf",
  bolehUlang: false,
  kenapaSalah: ["", "", ""],
  soal: [
    cocok(
      1,
      "a time after which you cannot get in",
      1,
      "The room is locked at 10 p.m.",
    ),
    cocok(
      2,
      "sending another person in your place",
      2,
      "A neighbour may collect for you with a signed note.",
    ),
    cocok(
      3,
      "something you must request before using a service",
      0,
      "Ask at the front desk for a numbered tag.",
    ),
  ],
};

export const TANYA_BUS: KelompokIsian = {
  bentuk: "isian",
  jenis: "Jawaban singkat",
  perintah: "Answer the questions.",
  teks: 1,
  batas: { kata: 1, angka: true },
  isi: [
    paragraf("When does the first number 31 leave? ___"),
    paragraf("What must you buy before boarding? ___"),
  ],
  soal: [
    ketik(4, "31 7:00 19:30", "7:00", "7.00"),
    ketik(5, "Buy your ticket before you board.", "ticket"),
  ],
};

const BOLA: KelompokIelts[] = [JUDUL, BENAR, INFORMASI, KALIMAT, RINGKASAN];

// ── Writing dan Speaking ─────────────────────────────────────────────────────

const ESAI: TugasEsai = {
  pernyataan:
    "Some people believe that public libraries are no longer needed because information is available online.",
  tanya: "To what extent do you agree or disagree?",
};

/** Grafik di mock. */
const GARIS: TugasGrafik = {
  soal: "The chart shows the share of commuters in one city who travelled by train and by bus between 1995 and 2025.",
  grafik: {
    jenis: "garis",
    satuan: "%",
    namaKategori: "Year",
    kategori: ["1995", "2005", "2015", "2025"],
    seri: [
      { nama: "Train", nilai: [22, 31, 46, 64] },
      { nama: "Bus", nilai: [58, 51, 40, 33] },
    ],
  },
};

/** Jenis grafik lain, untuk melihat gambarnya di /dev/simulasi?tes=ielts. */
export const GRAFIK_CONTOH = {
  garis: {
    soal: "The chart shows the average amount of water used per person in four towns between 1990 and 2020.",
    grafik: {
      jenis: "garis",
      satuan: "litres per person per day",
      namaKategori: "Year",
      kategori: ["1990", "2000", "2010", "2020"],
      seri: [
        { nama: "Ashford", nilai: [180, 172, 150, 131] },
        { nama: "Brinley", nilai: [120, 135, 148, 160] },
        { nama: "Colby", nilai: [95, 92, 97, 90] },
        { nama: "Dunmore", nilai: [60, 74, 110, 125] },
      ],
    },
  },
  batang: {
    soal: "The chart shows the number of visitors to three museums in 2005, 2015 and 2025.",
    grafik: {
      jenis: "batang",
      satuan: "thousand visitors",
      namaKategori: "Museum",
      kategori: ["Science Museum", "Art Gallery", "Maritime Museum"],
      seri: [
        { nama: "2005", nilai: [410, 365, 120] },
        { nama: "2015", nilai: [520, 340, 185] },
        { nama: "2025", nilai: [655, 390, 178] },
      ],
    },
  },
  lingkaran: {
    soal: "The charts show how households in one region spent their income in 1990 and 2020.",
    grafik: {
      jenis: "lingkaran",
      satuan: "%",
      namaKategori: "Spending",
      kategori: ["Housing", "Food", "Transport", "Leisure", "Clothes", "Other"],
      seri: [
        { nama: "1990", nilai: [24, 31, 14, 9, 12, 10] },
        { nama: "2020", nilai: [36, 19, 17, 14, 5, 9] },
      ],
    },
  },
  tabel: {
    soal: "The table gives information about four railway lines.",
    grafik: {
      jenis: "tabel",
      satuan: "",
      namaKategori: "Line",
      kategori: ["Northern", "Coastal", "Central", "Airport"],
      seri: [
        { nama: "Opened", nilai: [1904, 1932, 1968, 2009] },
        { nama: "Length (km)", nilai: [42, 118, 27, 15.5] },
        { nama: "Passengers per year (million)", nilai: [21, 8.4, 64, 12] },
      ],
    },
  },
} satisfies Record<Grafik["jenis"], TugasGrafik>;

const ucapan = (audio: string, teks: string) => ({ audio, teks });

export const TULIS_BICARA: Pick<
  SetIelts,
  "writingAcademic" | "writingUmum" | "speaking"
> = {
  writingAcademic: { task1: GARIS, task2: ESAI },
  writingUmum: {
    task1: {
      situasi:
        "You recently stayed at a guest house and left something in your room.",
      perintah: "Write a letter to the owner. In your letter:",
      poin: [
        "describe the item",
        "explain where you think you left it",
        "say how you would like to get it back",
      ],
      sapaan: "Dear Mr. Hollis,",
    },
    task2: ESAI,
  },
  speaking: {
    part1: [
      {
        topik: "Your town",
        soal: [
          ucapan(
            "s1-1.mp3",
            "Let's talk about your town. Where do you live now?",
          ),
          ucapan("s1-2.mp3", "What do you like about living there?"),
          ucapan("s1-3.mp3", "Has your town changed much in recent years?"),
        ],
      },
      {
        topik: "Music",
        soal: [
          ucapan(
            "s1-4.mp3",
            "Let's move on to music. What kind of music do you enjoy?",
          ),
          ucapan("s1-5.mp3", "Did you learn to play an instrument at school?"),
          ucapan("s1-6.mp3", "Do you prefer live or recorded music? Why?"),
        ],
      },
      {
        topik: "Mornings",
        soal: [
          ucapan(
            "s1-7.mp3",
            "Now let's talk about mornings. What do you usually do in the morning?",
          ),
          ucapan("s1-8.mp3", "Do you like getting up early?"),
          ucapan("s1-9.mp3", "Is your weekend morning different? How?"),
        ],
      },
    ],
    part2: {
      pengantar: ucapan(
        "s2.mp3",
        "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you have one minute to think about what you're going to say. You can make some notes if you wish.",
      ),
      kartu: {
        judul:
          "Describe a place in your town that you would show to a visitor.",
        poin: ["where it is", "what people do there", "how often you go"],
        akhir: "and explain why you would choose this place.",
      },
    },
    part3: [
      ucapan(
        "s3-1.mp3",
        "We've been talking about a place in your town, and I'd like to ask you some more general questions. Why do some towns attract more visitors than others?",
      ),
      ucapan("s3-2.mp3", "How can tourism change the life of local people?"),
      ucapan("s3-3.mp3", "Should governments pay to protect old buildings?"),
      ucapan("s3-4.mp3", "How might people travel differently in the future?"),
    ],
  },
};

export const SET_KECIL_IELTS: SetIelts = {
  id: "contoh-ielts",
  waktu: {
    reading: 180,
    writing: 180,
    baca: 5,
    periksa: 5,
    akhir: 20,
    bicara: { siap: 10, jawab: 10 },
  },
  ...TULIS_BICARA,
  listening: [
    {
      rekaman: [
        potongan(
          1,
          1,
          [1, 5],
          [
            [
              "Woman",
              "Hello, I'd like to book a room. My name is Helen Marsh.",
            ],
            ["Man", "The Garden Room is free, and it opens onto the lawn."],
            ["Woman", "It's for 14 June, a Saturday."],
            ["Man", "How many people are coming?"],
            ["Woman", "There will be about 45 of us."],
            ["Woman", "We need a projector, and a microphone if you have one."],
            ["Man", "For the whole weekend that comes to £1,200."],
          ],
        ),
        potongan(
          1,
          2,
          [6, 7],
          [
            ["Woman", "I'll pay the deposit by card today."],
            ["Man", "Thank you. Guests can park behind the centre."],
          ],
        ),
      ],
      kelompok: [FORMULIR, PILIHAN_DENGAR],
    },
    {
      rekaman: [
        potongan(
          2,
          1,
          [8, 11],
          KELOMPOK_DENAH.soal.map((s) => ["Man", s.bukti]),
        ),
        potongan(
          2,
          2,
          [12, 13],
          DUA_DENGAR.bukti.map((b) => ["Man", b]),
        ),
      ],
      kelompok: [KELOMPOK_DENAH, DUA_DENGAR],
    },
    {
      rekaman: [
        potongan(
          3,
          1,
          [14, 15],
          [
            ["Woman", "The harbour guide has wonderful drawings."],
            ["Man", "It took me a week to track down the port records."],
          ],
        ),
        potongan(
          3,
          2,
          [16, 16],
          [["Woman", "Let's write the plan before we see anyone."]],
        ),
      ],
      kelompok: [
        PERNYATAAN,
        {
          bentuk: "pilihan",
          perintah: "Choose the correct letter, A, B or C.",
          soal: [
            {
              no: 16,
              tanya: "What will the students do next?",
              pilihan: ["visit a museum", "write the plan", "meet their tutor"],
              kunci: 1,
              kenapaSalah: [alasan, "", alasan],
              bukti: "Let's write the plan before we see anyone.",
              bahas,
            },
          ],
        },
      ],
    },
    {
      rekaman: [
        potongan(
          4,
          1,
          [17, 18],
          CATATAN.soal.map((s) => ["Woman", s.bukti]),
        ),
      ],
      kelompok: [CATATAN],
    },
  ],
  readingAcademic: [
    { teks: [BOLA_WAKTU], kelompok: BOLA },
    { teks: [BOLA_WAKTU], kelompok: nomori(LAINNYA, 16) },
  ],
  readingUmum: [
    {
      teks: [PENGUMUMAN, JADWAL_BUS],
      kelompok: [TANYA_PENGUMUMAN, TANYA_BUS],
    },
    { teks: [BOLA_WAKTU], kelompok: nomori(BOLA, 6) },
    { teks: [BOLA_WAKTU], kelompok: nomori(LAINNYA, 21) },
  ],
};

/** Lama tiap tautan, sama dengan berkas aslinya di contoh-itp. */
export const LAMA_CONTOH_IELTS: LamaAudio = {
  "pengantar-1-1.mp3": 2,
  "pengantar-1-2.mp3": 2,
  "pengantar-2-1.mp3": 2,
  "pengantar-2-2.mp3": 2,
  "pengantar-3-1.mp3": 2,
  "pengantar-3-2.mp3": 2,
  "pengantar-4-1.mp3": 2,
  "p1-1.mp3": 6,
  "p1-2.mp3": 3,
  "p2-1.mp3": 5,
  "p2-2.mp3": 3,
  "p3-1.mp3": 5,
  "p3-2.mp3": 3,
  "p4-1.mp3": 6,
  ...Object.fromEntries(
    [
      ...Array.from({ length: 9 }, (_, i) => `s1-${i + 1}`),
      "s2",
      ...Array.from({ length: 4 }, (_, i) => `s3-${i + 1}`),
    ].map((n) => [`${n}.mp3`, 2]),
  ),
};

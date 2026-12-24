import type {
  KelompokAkademik,
  KelompokHarian,
  KelompokIbt,
  KelompokKata,
  KelompokRekaman,
  KelompokRespons,
  SetIbt,
  SoalTanya,
} from "@/lib/simulasi/ibt.types";
import type { EmpatPilihan, LamaAudio } from "@/lib/simulasi/simulasi.types";

// BUKAN SOAL RILIS. Set iBT kecil berwaktu pendek yang memuat semua jenis tugas
// di kedua jalur, untuk mencoba mesin ujian dan layarnya; sengaja tidak lulus
// periksaSetIbt. Isinya mengikuti contoh di mock. Audionya meminjam milik
// contoh-itp (tautan di public/simulasi/contoh-ibt/), jadi tidak sama dengan
// naskahnya.

const bahas = "Contoh pembahasan.";
const alasan = (kunci: number) =>
  [0, 1, 2, 3].map((i) =>
    i === kunci ? "" : "Contoh alasan salah.",
  ) as EmpatPilihan;

/** Nomornya diisi nomori(). */
const tanya = (
  isi: string,
  pilihan: EmpatPilihan,
  kunci: 0 | 1 | 2 | 3,
  bukti: string,
): SoalTanya => ({
  no: 0,
  tanya: isi,
  pilihan,
  kunci,
  kenapaSalah: alasan(kunci),
  bukti,
  bahas,
});

/** Kelompok yang sama dengan nomor soal urut mulai `awal`. */
export const nomori = <K extends KelompokIbt>(kelompok: K[], awal = 1): K[] => {
  let no = awal;
  return kelompok.map((k) => ({
    ...k,
    soal: k.soal.map((s) => ({ ...s, no: no++ })),
  }));
};

// ── Reading ──────────────────────────────────────────────────────────────────

const kata = (paragraf: string): KelompokKata => ({
  tugas: "kata",
  paragraf,
  soal: Array.from({ length: 10 }, () => ({ no: 0, bahas })),
});

export const KACA = kata(
  "Most people think of glass as fragile, yet it can last for thousands of years. Archaeologists [have] found [small] beads [that] still [shine] after [centuries] under [the] ground. [Glass] does [not] rust, [and] water [hardly] changes its color. Thin layers may form on the surface, however, and these can split the light into bright bands. Museums often leave such layers in place, because removing them would take away part of the object’s history.",
);
export const PASAR = kata(
  "Our town has a market every Saturday morning. Farmers [bring] fresh [fruit] and [bread] to [the] main [square]. The [first] customers [come] very [early], because [the] best [food] sells quickly. Some people stay for coffee and talk with their friends. By noon most of the tables are empty, and the farmers start to pack their trucks. In winter the market moves inside the old train station, where it is warm and dry.",
);
export const RAWA = kata(
  "Wetlands were once regarded as wasted land that ought to be drained. Researchers [now] recognize [their] value [for] nearby [cities], since [they] absorb [excess] rainfall [and] release [it] gradually. [Without] this [buffer], rivers rise faster after storms and damage more property. Wetlands also trap sediment and filter pollutants before the water reaches the sea. Several governments therefore pay landowners to restore marshes that earlier generations worked hard to remove, although recovery may take decades.",
);

export const PENGUMUMAN_AIR: KelompokHarian = {
  tugas: "harian",
  teks: [
    { tipe: "judul", teks: "Riverside Apartments" },
    { tipe: "judul", teks: "Water shut-off, Tuesday, October 14" },
    {
      tipe: "paragraf",
      teks: "Water will be turned off in Buildings 2 and 3 from 9:00 a.m. to 1:00 p.m. while a pipe is replaced. Building 1 is not affected.",
    },
    {
      tipe: "paragraf",
      teks: "Please fill a container before 9:00 if you will be at home. When the water returns, it may look cloudy. Let it run for two minutes before using it.",
    },
  ],
  soal: [
    tanya(
      "Why will the water be turned off?",
      [
        "The bill was not paid",
        "The water looks cloudy",
        "A pipe is being replaced",
        "Building 1 is closing",
      ],
      2,
      "while a pipe is replaced",
    ),
    tanya(
      "What should residents do after 1:00 p.m.?",
      [
        "Run the water for a short time",
        "Call the building office",
        "Fill a container",
        "Move to Building 1",
      ],
      0,
      "Let it run for two minutes before using it.",
    ),
  ],
};
export const TAGIHAN: KelompokHarian = {
  tugas: "harian",
  teks: [
    { tipe: "judul", teks: "Northside Bikes" },
    {
      tipe: "isian",
      isi: [
        ["Customer", "Dana Reyes"],
        ["Pick-up", "Friday, after 3:00 p.m."],
      ],
    },
    {
      tipe: "tabel",
      kolom: ["Item", "Price"],
      baris: [
        ["New brake cable", "$12"],
        ["Labor", "$25"],
      ],
    },
    {
      tipe: "paragraf",
      teks: "Please bring this receipt when you collect your bike. We keep finished bikes for two weeks.",
    },
  ],
  soal: [
    tanya(
      "What was replaced on the bike?",
      ["A tire", "A cable", "A seat", "A light"],
      1,
      "New brake cable $12",
    ),
    tanya(
      "What must the customer bring?",
      ["A deposit", "A photo", "A lock", "A receipt"],
      3,
      "Please bring this receipt when you collect your bike.",
    ),
  ],
};

export const KOTA: KelompokAkademik = {
  tugas: "akademik",
  judul: "Cities That Stay Warm",
  paragraf: [
    "In many cities, buildings stay warm long after sunset. Brick, concrete, and asphalt absorb heat through the day and release it slowly at night, so the center of a city can be several degrees warmer than the countryside around it. Researchers call this the urban heat island effect.",
    "The difference is not only a matter of comfort. Warmer nights increase the demand for air conditioning, and the machines themselves push more heat into the streets. Trees interrupt this cycle in two ways: they shade hard surfaces, and they cool the air as water evaporates from their leaves.",
    "Some cities now paint roofs white to reflect sunlight. The method is cheap, yet its effect depends on how clean the surface stays.",
  ],
  soal: [
    tanya(
      "Why does the author mention air conditioning?",
      [
        "To show how the effect feeds itself",
        "To suggest a way to cool cities",
        "To compare two kinds of buildings",
        "To explain why roofs are painted",
      ],
      0,
      "the machines themselves push more heat into the streets",
    ),
    tanya(
      "What limits the effect of white roofs?",
      [
        "Their price",
        "The shade of nearby trees",
        "The height of the building",
        "Dirt on the surface",
      ],
      3,
      "its effect depends on how clean the surface stays",
    ),
  ],
};

// ── Listening ────────────────────────────────────────────────────────────────

/** Audionya diisi dengan(). */
const respons = (
  oleh: "Man" | "Woman",
  teks: string,
  pilihan: EmpatPilihan,
  kunci: 0 | 1 | 2 | 3,
): KelompokRespons => ({
  tugas: "respons",
  audio: "",
  naskah: [{ oleh, teks }],
  soal: [
    { no: 0, pilihan, kunci, kenapaSalah: alasan(kunci), bukti: teks, bahas },
  ],
});
export const LAPORAN = respons(
  "Woman",
  "Did you finish the lab report for Professor Lin?",
  [
    "Yes, I left it on your desk.",
    "It starts at nine, I think.",
    "No, the printer is upstairs.",
    "She teaches chemistry.",
  ],
  0,
);
export const KURSI = respons(
  "Man",
  "Is anyone sitting here?",
  [
    "I bought it last week.",
    "No, go ahead.",
    "It’s near the window.",
    "They sat down early.",
  ],
  1,
);

export const KAMERA: KelompokRekaman = {
  tugas: "percakapan",
  audio: "",
  naskah: [
    { oleh: "Woman", teks: "Hi, I need to return this camera a day late." },
    {
      oleh: "Man",
      teks: "That’s fine, but the battery cover is missing. Did you see it?",
    },
    { oleh: "Woman", teks: "No. I’ll look in the classroom after lunch." },
  ],
  soal: [
    tanya(
      "What is the problem?",
      [
        "The camera is too old",
        "A part is missing",
        "The office is closed",
        "The class was canceled",
      ],
      1,
      "the battery cover is missing",
    ),
    tanya(
      "What will the woman do after lunch?",
      ["Buy a battery", "Call a friend", "Search a classroom", "Pay a fee"],
      2,
      "I’ll look in the classroom after lunch.",
    ),
  ],
};
export const PERPUSTAKAAN: KelompokRekaman = {
  tugas: "pengumuman",
  audio: "",
  naskah: [
    {
      oleh: "Woman",
      teks: "The library will close at six tonight for a staff meeting. Group rooms open again tomorrow at eight, and you can reserve one online.",
    },
  ],
  soal: [
    tanya(
      "Why is the library closing early?",
      ["For repairs", "For a holiday", "For an exam", "For a meeting"],
      3,
      "The library will close at six tonight for a staff meeting.",
    ),
    tanya(
      "What can students do online?",
      ["Reserve a room", "Renew a book", "Join a class", "Print a paper"],
      0,
      "you can reserve one online",
    ),
  ],
};
export const PETA: KelompokRekaman = {
  tugas: "kuliah",
  audio: "",
  naskah: [
    {
      oleh: "Man",
      teks: "Early maps were often drawn from memory. A traveler came home, sat down, and sketched the coast as he remembered it. That is why distances on these maps are rarely correct, while the order of the towns usually is.",
    },
  ],
  soal: [
    tanya(
      "What does the speaker say about early maps?",
      [
        "They were often drawn from memory",
        "They were sold to travelers",
        "They used a single scale",
        "They were kept secret",
      ],
      0,
      "Early maps were often drawn from memory.",
    ),
    tanya(
      "What was usually correct on these maps?",
      [
        "The distances",
        "The size of the towns",
        "The order of the towns",
        "The shape of the coast",
      ],
      2,
      "the order of the towns usually is",
    ),
  ],
};

export const dengan = <K extends KelompokRespons | KelompokRekaman>(
  k: K,
  audio: string,
): K => ({ ...k, audio });

/** Modul 1: 14 soal Reading (12 berskor) dan 8 soal Listening (7 berskor), jadi
 * jalur sulit mulai dari 8 dan 5 benar. */
export const SET_KECIL_IBT: SetIbt = {
  id: "contoh-ibt",
  waktu: { reading: [120, 60], jawab: 10 },
  reading: {
    modul1: nomori([KACA, PENGUMUMAN_AIR, { ...KOTA, tanpaSkor: true }]),
    mudah: nomori([PASAR, TAGIHAN], 15),
    sulit: nomori([RAWA, KOTA], 15),
  },
  listening: {
    modul1: nomori([
      dengan(LAPORAN, "r1.mp3"),
      { ...dengan(KURSI, "r2.mp3"), tanpaSkor: true },
      dengan(KAMERA, "c1.mp3"),
      dengan(PERPUSTAKAAN, "a1.mp3"),
      dengan(PETA, "t1.mp3"),
    ]),
    mudah: nomori(
      [
        dengan(KURSI, "r3.mp3"),
        dengan(KAMERA, "c2.mp3"),
        dengan(PERPUSTAKAAN, "a2.mp3"),
      ],
      9,
    ),
    sulit: nomori(
      [
        dengan(LAPORAN, "r4.mp3"),
        dengan(KAMERA, "c3.mp3"),
        dengan(PETA, "t2.mp3"),
      ],
      9,
    ),
  },
};

/** Lama tiap tautan, sama dengan berkas aslinya di contoh-itp. */
export const LAMA_CONTOH_IBT: LamaAudio = {
  "r1.mp3": 2,
  "r2.mp3": 2,
  "r3.mp3": 2,
  "r4.mp3": 2,
  "c1.mp3": 3,
  "c2.mp3": 3,
  "c3.mp3": 3,
  "a1.mp3": 5,
  "a2.mp3": 5,
  "t1.mp3": 6,
  "t2.mp3": 6,
};

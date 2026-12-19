// Latihan soal per sub-tab Panduan grammar. Bank soal tiap topik ada di data/practice/<topik>.json
// dan baru dimuat saat sub-tabnya dibuka. Id set dipakai sebagai kunci progres (ask-practice store),
// jadi jangan diganti setelah dirilis.

export type PracticeTopic =
  | "whb"
  | "irr"
  | "prep"
  | "bedo"
  | "tense"
  | "conj"
  | "thit"
  | "pron"
  | "art"
  | "modal"
  | "comp"
  | "pasif"
  | "ving"
  | "cond"
  | "rel"
  | "rep"
  | "emph"
  | "tag";

/** [id set, nomor, judul, keterangan] */
export type PracticeSet = [string, string, string, string];

export interface PracticeTopicDef {
  intro: string;
  sets: PracticeSet[];
}

export const PRACTICE: Record<PracticeTopic, PracticeTopicDef> = {
  whb: {
    intro:
      "Isi bagian kosong sesuai konteks dan arti Indonesianya. Mulai dari Set 1, lalu naik. Set 8 mencampur semua bentuk.",
    sets: [
      [
        "whb1",
        "SET 1",
        "Was / were",
        "Sekarang (am / is / are) atau lampau (was / were), dan was vs were sesuai subjek.",
      ],
      [
        "whb2",
        "SET 2",
        "Have = punya",
        "Have vs has, dan negatif/tanya pakai do / does: I don't have, Does she have …?",
      ],
      [
        "whb3",
        "SET 3",
        "Have + V3",
        '"Sudah" yang hasilnya terasa sekarang vs kejadian lampau yang waktunya jelas.',
      ],
      [
        "whb4",
        "SET 4",
        "Have been",
        "Dari dulu sampai sekarang (for / since), pernah ke (been to), vs was dan am / is.",
      ],
      [
        "whb5",
        "SET 5",
        "Have been + -ing",
        "Kegiatan yang sudah lama dan masih berlangsung.",
      ],
      [
        "whb6",
        "SET 6",
        "Had + V3 / had been",
        "Sudah terjadi sebelum kejadian lampau lain.",
      ],
      // Shown before the mixed set; ids stay as released.
      [
        "whb8",
        "SET 7",
        "Had been + -ing",
        "Kegiatan yang sudah berlangsung lama sebelum kejadian lampau lain: She had been waiting for an hour when the bus came.",
      ],
      [
        "whb7",
        "SET 8",
        "Campuran",
        "Semua bentuk dicampur. Tentukan sendiri dari konteksnya.",
      ],
    ],
  },
  irr: {
    intro:
      "Isi bagian kosong dengan bentuk kata kerja yang tepat. Lihat dulu strukturnya: berdiri sendiri (V2), setelah did (V1), atau setelah have / has / had (V3).",
    sets: [
      [
        "irr1",
        "SET 1",
        "V2 untuk lampau",
        "Kalimat lampau positif: went, bought, wrote. Bukan goed, bukan gone.",
      ],
      [
        "irr2",
        "SET 2",
        "V3 setelah have / had",
        "Have / has / had + V3, dan bentuk pasif (was written).",
      ],
      [
        "irr3",
        "SET 3",
        "V1, V2, atau V3?",
        "did + V1, V2 sendiri, atau have + V3. Strukturnya yang menentukan.",
      ],
      [
        "irr4",
        "SET 4",
        "Pola yang menjebak",
        "Tiga bentuk sama (cut, put, hit) dan V1 = V3 (come, become, run).",
      ],
      ["irr5", "SET 5", "Campuran", "Semua pola dan struktur dicampur."],
    ],
  },
  prep: {
    intro:
      "Pilih in, on, at, atau tanpa preposisi (—). Ingat urutannya: in (luas) → on (permukaan / hari) → at (titik / jam).",
    sets: [
      [
        "prep1",
        "SET 1",
        "Waktu",
        "in July · on Monday · on May 5th · at 8 o'clock · at night · in the morning.",
      ],
      [
        "prep2",
        "SET 2",
        "Tempat",
        "in Surabaya · on the wall · at the bus stop, dan in vs at untuk gedung yang sama.",
      ],
      [
        "prep3",
        "SET 3",
        "Kendaraan & ungkapan tetap",
        "in a taxi · on foot · on time vs in time · at first · at least.",
      ],
      [
        "prep4",
        "SET 4",
        "Tanpa preposisi & campuran",
        "next week, last year, tomorrow, get home: tanpa in / on / at.",
      ],
    ],
  },
  bedo: {
    intro:
      "Tentukan sendiri: pakai be (am / is / are) atau do (do / does), lihat kata setelah subjek.",
    sets: [
      [
        "bedo1",
        "SET 1",
        "Kalimat positif",
        "Be + sifat / benda / tempat vs kata kerja biasa: I agree, bukan I am agree.",
      ],
      [
        "bedo2",
        "SET 2",
        "Kalimat negatif",
        "I'm not busy vs I don't like: negatif ikut kata bantunya.",
      ],
      [
        "bedo3",
        "SET 3",
        "Kalimat tanya",
        "Are you …? vs Do you …? Is she …? vs Does she …?",
      ],
      [
        "bedo4",
        "SET 4",
        "Sedang vs kebiasaan",
        "Be + -ing untuk yang sedang terjadi, tanpa be untuk kebiasaan, dan campuran.",
      ],
      [
        "bedo5",
        "SET 5",
        "There is / there are vs have",
        '"Ada" untuk keberadaan (there is / are) vs punya (have / has).',
      ],
    ],
  },
  tense: {
    intro:
      "Isi bagian kosong dengan tense yang tepat. Cari penanda waktunya dulu: every day, now, yesterday, tomorrow.",
    sets: [
      [
        "tense1",
        "SET 1",
        "Kebiasaan vs sedang",
        "Present simple (every day) vs present continuous (now).",
      ],
      [
        "tense2",
        "SET 2",
        "Lampau vs sekarang",
        "Past simple (yesterday, ago) vs present.",
      ],
      [
        "tense3",
        "SET 3",
        "Will vs going to",
        "Keputusan spontan (will) vs rencana / bukti yang terlihat (going to).",
      ],
      // Shown before the mixed set; ids stay as released.
      [
        "tense5",
        "SET 4",
        "Sedang (lampau) vs lampau",
        "Past continuous (was / were + -ing) vs past simple: I was cooking when he called.",
      ],
      [
        "tense6",
        "SET 5",
        "Will be + -ing / will have + V3",
        "Sedang berlangsung di waktu nanti (this time tomorrow) vs sudah selesai sebelum waktu nanti (by Friday).",
      ],
      [
        "tense4",
        "SET 6",
        "Campuran",
        "Semua tense inti dicampur. Tentukan dari penanda waktunya.",
      ],
      [
        "tense7",
        "SET 7",
        "Narasi lengkap termasuk pasif",
        "Past perfect continuous, had been + V3, was being + V3, would untuk masa depan dari masa lampau, dan was about to dalam satu cerita.",
      ],
    ],
  },
  thit: {
    intro:
      "Pilih bentuk yang tepat: this is untuk menunjuk / memperkenalkan, it is untuk membicarakan lagi atau cuaca / waktu / jarak, dan Is it …? untuk bertanya.",
    sets: [
      [
        "thit1",
        "SET 1",
        "This / that / these / those",
        "Menunjuk dan memperkenalkan: dekat vs jauh, satu vs banyak.",
      ],
      [
        "thit2",
        "SET 2",
        "It is",
        "Membicarakan lagi benda yang sudah disebut, dan it untuk cuaca, waktu, jarak.",
      ],
      [
        "thit3",
        "SET 3",
        "Tanya & jawaban pendek",
        "Is it …? / Is this …? dan Yes, it is. / No, it isn't.",
      ],
      [
        "thit4",
        "SET 4",
        "Campuran",
        "Semua bentuk dicampur. Tentukan dari konteksnya.",
      ],
    ],
  },
  conj: {
    intro:
      "Pilih kata sambung yang cocok dengan polanya: diikuti kalimat lengkap (S + V) atau kata benda / -ing.",
    sets: [
      [
        "conj1",
        "SET 1",
        "Because / because of / so",
        "because + kalimat, because of + kata benda, so untuk akibat.",
      ],
      [
        "conj2",
        "SET 2",
        "Although / despite / however",
        'although + kalimat, despite + kata benda / -ing, tanpa "but" ganda.',
      ],
      [
        "conj3",
        "SET 3",
        "While / during, so that / to",
        "while + kalimat, during + kata benda; so that + kalimat, to + kata kerja.",
      ],
      [
        "conj4",
        "SET 4",
        "Campuran",
        "Ditambah if / unless / as soon as / before / after.",
      ],
    ],
  },
  pron: {
    intro:
      "Pilih kata ganti yang tepat. Lihat dulu posisinya: subjek (he), objek (him), sebelum kata benda (his), atau berdiri sendiri (his / mine).",
    sets: [
      [
        "pron1",
        "SET 1",
        "He / she / it / they",
        "Kata ganti subjek: he vs she, it untuk benda, they untuk jamak.",
      ],
      [
        "pron2",
        "SET 2",
        "Me / him / her / them",
        "Kata ganti objek, setelah kata kerja dan preposisi: call me, for her.",
      ],
      [
        "pron3",
        "SET 3",
        "My / your / his / her / their",
        "Kata milik sebelum kata benda: my name, her bag, their house.",
      ],
      [
        "pron4",
        "SET 4",
        "Mine / yours & campuran",
        "Milik tanpa kata benda (It's mine), lalu semua bentuk dicampur.",
      ],
    ],
  },
  art: {
    intro:
      "Pilih a, an, the, atau tanpa artikel (—), dan bentuk jamak yang tepat. Tanya dulu: satu atau banyak, bisa dihitung atau tidak, sudah jelas yang mana atau belum.",
    sets: [
      [
        "art1",
        "SET 1",
        "A atau an",
        "Satu benda yang bisa dihitung wajib a / an: a nurse, an hour. Bunyi awal yang menentukan.",
      ],
      [
        "art2",
        "SET 2",
        "A / an atau the",
        "Pertama disebut → a / an. Sudah jelas yang mana, atau hanya satu → the.",
      ],
      // art4 was written as the plural set and is shown third.
      [
        "art4",
        "SET 3",
        "Jamak & tak terhitung",
        "two children, many people, some information (tanpa -s), much vs many.",
      ],
      [
        "art3",
        "SET 4",
        "Tanpa artikel",
        "Hal umum tanpa the: I like music. Juga have breakfast, by bus, at home.",
      ],
    ],
  },
  modal: {
    intro:
      "Pilih modal yang cocok dengan artinya, lalu ingat bentuknya: modal + kata kerja dasar, tanpa to dan tanpa -s.",
    sets: [
      [
        "modal1",
        "SET 1",
        "Can / could",
        "Bisa, boleh, dan minta tolong: She can swim. Can I …? Could you …?",
      ],
      [
        "modal2",
        "SET 2",
        "Must / have to",
        "Harus, tidak boleh (mustn't), tidak perlu (don't have to), dan lampau (had to).",
      ],
      [
        "modal3",
        "SET 3",
        "Should / might / may",
        "Sebaiknya (should) dan mungkin (might / may): He might be late, bukan He maybe late.",
      ],
      [
        "modal4",
        "SET 4",
        "Campuran & menebak",
        "Semua modal dicampur, ditambah must be (pasti) dan can't be (tidak mungkin).",
      ],
      [
        "modal5",
        "SET 5",
        "Should have / could have / must have",
        "Modal + have + V3 untuk masa lampau: I should have called you.",
      ],
      [
        "modal6",
        "SET 6",
        "Can't have / might have / needn't have",
        "Menebak masa lampau (can't have, might have) dan sudah dilakukan tapi ternyata tidak perlu (needn't have).",
      ],
      [
        "modal7",
        "SET 7",
        "Modal lampau lanjutan",
        "Would have had to, might well have, may as well have, could hardly have, should have been + -ing, needn't have vs didn't need to, dan was to have + V3.",
      ],
    ],
  },
  comp: {
    intro:
      "Isi bagian kosong dengan bentuk perbandingan yang tepat. Kata pendek → -er / -est, kata panjang → more / most, dan jangan pakai keduanya sekaligus.",
    sets: [
      [
        "comp1",
        "SET 1",
        "-er / more … than",
        "Lebih … daripada: cheaper than, more expensive than. Bukan more cheap, bukan from.",
      ],
      [
        "comp2",
        "SET 2",
        "The -est / the most",
        "Paling: the cheapest, the most expensive. Selalu pakai the.",
      ],
      [
        "comp3",
        "SET 3",
        "Tak beraturan & as … as",
        "better, worse, the best, the worst, dan as tall as (sama tingginya).",
      ],
      [
        "comp4",
        "SET 4",
        "Campuran",
        "Semua bentuk dicampur, ditambah much cheaper, the same as, one of the best.",
      ],
    ],
  },
  pasif: {
    intro:
      "Isi bagian kosong dengan bentuk pasif (be + V3) atau aktif. Tanya dulu: subjeknya melakukan, atau dikenai tindakan?",
    sets: [
      [
        "pasif1",
        "SET 1",
        "Is / are + V3",
        "Pasif untuk fakta dan kebiasaan: Rice is grown here. English is spoken.",
      ],
      [
        "pasif2",
        "SET 2",
        "Was / were + V3",
        "Pasif lampau: It was built in 1990. Bukan was build, bukan builded.",
      ],
      [
        "pasif3",
        "SET 3",
        "Aktif atau pasif?",
        'Tidak semua "di-" jadi pasif: It happened, bukan It was happened.',
      ],
      [
        "pasif4",
        "SET 4",
        "Tense lain & campuran",
        "will be sent, has been fixed, is being repaired, must be finished.",
      ],
      [
        "pasif5",
        "SET 5",
        "Semua bentuk pasif & have something done",
        "Pasif perfek, progresif, modal dan kausatif: will have been sent, should have been told, being treated, had the roof repaired.",
      ],
      [
        "pasif6",
        "SET 6",
        "Pasif pelaporan",
        "It is said that …, He is said to have left, There are thought to be …",
      ],
    ],
  },
  ving: {
    intro:
      "Isi bagian kosong dengan to + kata kerja dasar, bentuk -ing, atau kata kerja dasar saja. Kata sebelum bagian kosong yang menentukan.",
    sets: [
      [
        "ving1",
        "SET 1",
        "To + V1",
        "want to go, decide to stay, happy to help, dan to untuk tujuan (to buy milk).",
      ],
      [
        "ving2",
        "SET 2",
        "V-ing",
        "enjoy swimming, finish working, dan setelah preposisi: before leaving, good at cooking.",
      ],
      [
        "ving3",
        "SET 3",
        "Jebakan",
        "look forward to meeting, used to vs be used to, let / make tanpa to, stop to vs stop -ing.",
      ],
      ["ving4", "SET 4", "Campuran", "Semua pola dicampur, konteks kerja."],
    ],
  },
  cond: {
    intro:
      "Isi bagian kosong dengan bentuk kata kerja yang tepat. Tanya dulu: mungkin terjadi, hanya khayalan sekarang, atau sudah lewat?",
    sets: [
      [
        "cond1",
        "SET 1",
        "If + present, will",
        "Mungkin terjadi: If it rains, I will stay home. Tanpa will setelah if.",
      ],
      [
        "cond2",
        "SET 2",
        "If + V2, would",
        "Khayalan sekarang: If I had more time, I would learn Japanese. If I were you …",
      ],
      [
        "cond3",
        "SET 3",
        "If + had V3, would have",
        "Andai dulu: If I had known, I would have come.",
      ],
      // Shown before the mixed set; ids stay as released.
      [
        "cond5",
        "SET 4",
        "Mixed conditionals",
        "Syarat lampau, akibat sekarang (If I had taken that job, I would live there now) dan sebaliknya.",
      ],
      [
        "cond4",
        "SET 5",
        "Wish & campuran",
        "I wish I had a car, I wish I had studied, lalu semua tipe dicampur.",
      ],
      [
        "cond6",
        "SET 6",
        "Pengandaian lanjutan",
        "Akibat di masa depan (If she hadn't resigned, she would be leading …), but for / without, Had I known, Were it not for, Should you need, dan wish untuk penyesalan.",
      ],
    ],
  },

  rel: {
    intro:
      "Isi bagian kosong dengan kata penghubung yang tepat. Tanya dulu: kata bendanya orang, benda, atau tempat? Lalu apakah keterangannya wajib, atau hanya tambahan dengan koma?",
    sets: [
      [
        "rel1",
        "SET 1",
        "Who / which / that / where",
        "Orang → who, benda → which, keduanya boleh that; tempat terjadinya sesuatu → where: the café where we met.",
      ],
      [
        "rel2",
        "SET 2",
        "Whose, tanpa kata penghubung, dan koma",
        "The man whose car broke down, the book I bought, dan keterangan tambahan dengan koma: My mother, who lives in Medan, …",
      ],
    ],
  },

  rep: {
    intro:
      "Isi bagian kosong untuk menyampaikan lagi ucapan orang lain. Tanya dulu: pernyataan, pertanyaan, atau perintah? Lalu mundurkan tense-nya satu langkah.",
    sets: [
      [
        "rep1",
        "SET 1",
        "Said / told + tense mundur",
        "Pernyataan: She said she was tired. Tell butuh orang (told me), lalu am → was, will → would.",
      ],
      [
        "rep2",
        "SET 2",
        "Asked if / asked where",
        "Pertanyaan: He asked if I was free, She asked where I lived. Urutan kata kembali normal.",
      ],
      [
        "rep3",
        "SET 3",
        "Told / asked + to",
        "Perintah dan permintaan: The doctor told me to rest, She asked us not to be late.",
      ],
    ],
  },

  emph: {
    intro:
      "Isi bagian kosong dengan bentuk yang tepat. Tanya dulu: bagian mana yang ditekankan, dan apakah kata bantunya harus pindah ke depan subjek?",
    sets: [
      [
        "emph1",
        "SET 1",
        "Cleft: what … is / it was … that",
        "Menonjolkan satu bagian: What we need is a clear plan. It was Budi that fixed it. The thing I like is … That tidak boleh hilang.",
      ],
      [
        "emph2",
        "SET 2",
        "Inversi: never, rarely, only then",
        "Kata negatif di depan + kata bantu + subjek: Never have I seen …, Rarely do we …, Only then did I …, Not only is it …",
      ],
      [
        "emph3",
        "SET 3",
        "Inversi lanjutan",
        "No sooner had … than, Hardly … when, Under no circumstances, At no time, Not until … did, Only by … can, So … was … that.",
      ],
    ],
  },

  tag: {
    intro:
      "Isi bagian kosong dengan tag atau jawaban pendek yang tepat. Tanya dulu: kalimatnya positif atau negatif, dan kata bantunya apa?",
    sets: [
      [
        "tag1",
        "SET 1",
        "Question tags",
        "Positif → tag negatif, negatif → tag positif: You've met Dani, haven't you? I'm … aren't I, let's … shall we.",
      ],
      [
        "tag2",
        "SET 2",
        "Jawaban pendek & ellipsis",
        "So do I, Neither can I, So did Dewi, I think so, I hope not, I'm afraid not, dan Sounds good.",
      ],
    ],
  },
};

/**
 * Level of each practice set, for the placement test and end-of-level exams
 * (the banks themselves carry no level). Based on what each set practises,
 * placed by the British Council/EAQUALS Core Inventory for the level's CEFR
 * target (beginner A1, pre A2, inter B1, upper B2; docs/cefr-audit).
 */
export const SET_LEVEL: Record<
  string,
  "beginner" | "pre" | "inter" | "upper" | "adv"
> = {
  bedo1: "beginner",
  bedo2: "beginner",
  bedo3: "beginner",
  thit1: "beginner",
  thit2: "beginner",
  thit3: "beginner",
  whb1: "beginner",
  whb2: "beginner",
  prep1: "beginner",
  prep2: "beginner",
  tense1: "beginner",
  tense2: "beginner",
  irr1: "beginner",
  bedo5: "beginner",
  pron1: "beginner",
  pron2: "beginner",
  pron3: "beginner",
  art1: "beginner",
  modal1: "beginner",
  bedo4: "pre",
  thit4: "pre",
  whb3: "pre",
  whb4: "pre",
  prep3: "pre",
  tense3: "pre",
  irr2: "pre",
  conj1: "pre",
  tense5: "pre",
  pron4: "pre",
  art2: "pre",
  art4: "pre",
  modal2: "pre",
  modal3: "pre",
  comp1: "pre",
  comp2: "pre",
  pasif1: "pre",
  pasif2: "pre",
  ving1: "pre",
  cond1: "pre",
  whb5: "inter",
  prep4: "inter",
  tense4: "inter",
  irr3: "inter",
  irr4: "inter",
  conj2: "inter",
  conj3: "inter",
  art3: "inter",
  modal4: "inter",
  comp3: "inter",
  comp4: "inter",
  pasif3: "inter",
  pasif4: "inter",
  ving2: "inter",
  ving3: "inter",
  cond2: "inter",
  whb6: "inter",
  modal5: "inter",
  cond3: "inter",
  whb7: "upper",
  whb8: "upper",
  tense6: "upper",
  irr5: "upper",
  conj4: "upper",
  modal6: "upper",
  ving4: "upper",
  cond4: "upper",
  cond5: "upper",
  pasif5: "adv",
  pasif6: "adv",
  cond6: "adv",
  emph3: "adv",
  modal7: "adv",
  tense7: "adv",
  rel1: "inter",
  rel2: "upper",
  rep1: "inter",
  rep2: "inter",
  rep3: "inter",
  emph1: "upper",
  emph2: "upper",
  tag1: "upper",
  tag2: "upper",
};

/** [topic, set id] of every practice set tagged with this level. */
export const setsForLevel = (level: string): [PracticeTopic, string][] =>
  (Object.keys(PRACTICE) as PracticeTopic[]).flatMap((t) =>
    PRACTICE[t].sets
      .filter(([id]) => SET_LEVEL[id] === level)
      .map(([id]) => [t, id] as [PracticeTopic, string]),
  );

// Banks per topic load on demand (a separate chunk each), not in the
// first bundle. Shared by the practice tabs and the tests.
export const loadBank = (topic: PracticeTopic): Promise<{ default: unknown }> =>
  BANK_LOAD[topic]();

const BANK_LOAD: Record<PracticeTopic, () => Promise<{ default: unknown }>> = {
  whb: () => import("@/lib/content/practice/whb.json"),
  irr: () => import("@/lib/content/practice/irr.json"),
  prep: () => import("@/lib/content/practice/prep.json"),
  bedo: () => import("@/lib/content/practice/bedo.json"),
  tense: () => import("@/lib/content/practice/tense.json"),
  conj: () => import("@/lib/content/practice/conj.json"),
  thit: () => import("@/lib/content/practice/thit.json"),
  pron: () => import("@/lib/content/practice/pron.json"),
  art: () => import("@/lib/content/practice/art.json"),
  modal: () => import("@/lib/content/practice/modal.json"),
  comp: () => import("@/lib/content/practice/comp.json"),
  pasif: () => import("@/lib/content/practice/pasif.json"),
  ving: () => import("@/lib/content/practice/ving.json"),
  cond: () => import("@/lib/content/practice/cond.json"),
  rel: () => import("@/lib/content/practice/rel.json"),
  rep: () => import("@/lib/content/practice/rep.json"),
  emph: () => import("@/lib/content/practice/emph.json"),
  tag: () => import("@/lib/content/practice/tag.json"),
};

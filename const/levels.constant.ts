// Each level aims at one CEFR level: beginner A1, pre A2, inter B1, upper B2,
// adv C1.
// The material is designed with reference to the CEFR; it is not a CEFR
// certificate (docs/cefr-audit). The ids stay as released (progress keys).
export const LEVEL_CEFR: Record<string, string> = {
  beginner: "A1",
  pre: "A2",
  inter: "B1",
  upper: "B2",
  adv: "C1",
};

const PLAIN: Record<string, string> = {
  beginner: "Beginner",
  pre: "Pre-intermediate",
  inter: "Intermediate",
  upper: "Upper-intermediate",
  adv: "Advanced",
};

const name = (id: string) => `${LEVEL_CEFR[id]} · ${PLAIN[id]}`;

// [id, nama tampil, deskripsi] — urutan = urutan kartu di pemilih level.
// Deskripsi: apa yang bisa dilakukan di level itu (CEFR), lalu isinya.
export const LEVELS: [string, string, string][] = [
  [
    "beginner",
    name("beginner"),
    "Bisa kenalan dan pakai ungkapan sehari-hari yang sangat dasar, asal lawan bicara pelan. Angka, benda, keluarga, tense dasar.",
  ],
  [
    "pre",
    name("pre"),
    "Bisa urusan rutin sehari-hari dengan kalimat pendek. Rutinitas, kerja, travel, present perfect, first conditional.",
  ],
  [
    "inter",
    name("inter"),
    "Bisa ngobrol tanpa persiapan soal topik yang akrab dan memberi pendapat. Collocation, nuansa kata, tense lanjutan.",
  ],
  [
    "upper",
    name("upper"),
    "Bisa ngobrol lancar tanpa bikin lawan bicara repot, juga soal topik abstrak. Idiom, register formal vs santai, hedging.",
  ],
  [
    "adv",
    name("adv"),
    "Bisa berargumen, bernegosiasi, dan menangkap makna tersirat dengan fasih dan spontan. Bahasa formal, kiasan, pasif lanjutan, inversi.",
  ],
];

export const LV_SHORT: Record<string, string> = LEVEL_CEFR;

/** "A2 · Pre-intermediate"; an unknown id reads as pre. */
export const levelName = (id: string): string =>
  (LEVELS.find((l) => l[0] === id) || LEVELS[1])[1];

/** "A2": for tight spots (sidebar, phone top bar). */
export const levelShort = (id: string): string =>
  LEVEL_CEFR[id] ?? LEVEL_CEFR.pre;

/** "Pre-intermediate", without the CEFR code (the certificate). */
export const levelPlain = (id: string): string => PLAIN[id] ?? PLAIN.pre;

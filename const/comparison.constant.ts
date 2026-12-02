import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Perbandingan": comparatives, superlatives, as … as.
export const COMP_TABLE: LookupTable = {
  title: "Tabel ringkas · lebih dan paling",
  note: "Panjang katanya yang menentukan: kata pendek ditambah akhiran, kata panjang ditambah more / most.",
  cols: ["Dasar", "Lebih (+ than)", "Paling (+ the)"],
  rows: [
    [
      "Pendek",
      "cheap · tall",
      "cheaper · taller",
      "the cheapest · the tallest",
    ],
    [
      "Akhiran -y",
      "easy · busy",
      "easier · busier",
      "the easiest · the busiest",
    ],
    [
      "Huruf ganda",
      "big · hot",
      "bigger · hotter",
      "the biggest · the hottest",
    ],
    [
      "Panjang",
      "expensive · important",
      "more expensive · more important",
      "the most expensive · the most important",
    ],
    [
      "Tak beraturan",
      "good · bad · far",
      "better · worse · farther",
      "the best · the worst · the farthest",
    ],
  ],
};

export const COMP_DETAIL: Detail = {
  label: "PERBANDINGAN",
  title: "Kata pendek pakai -er, kata panjang pakai more",
  idea: 'Bahasa Indonesia cukup menambah "lebih" dan "paling" di depan kata sifat apa pun. Bahasa Inggris punya dua cara dan hanya boleh memakai salah satunya: akhiran -er / -est untuk kata pendek, atau more / most untuk kata panjang.',
  steps: [
    {
      t: "Kata pendek → -er + than",
      b: "Kata sifat satu suku kata ditambah -er. Akhiran -y berubah jadi -ier (easy → easier). Kata pendek berpola konsonan-vokal-konsonan menggandakan huruf terakhirnya (big → bigger, hot → hotter). Daripada diterjemahkan than.",
      ex: [
        [
          "This phone is cheaper than that one.",
          "HP ini lebih murah daripada yang itu.",
        ],
        [
          "Today is hotter than yesterday.",
          "Hari ini lebih panas daripada kemarin.",
        ],
        [
          "English is easier than I thought.",
          "Bahasa Inggris lebih mudah daripada yang kukira.",
        ],
      ],
    },
    {
      t: "Kata panjang → more + than",
      b: "Kata sifat dua suku kata atau lebih (selain yang berakhiran -y) memakai more di depannya, dan katanya sendiri tidak berubah.",
      ex: [
        [
          "This hotel is more expensive than the other one.",
          "Hotel ini lebih mahal daripada yang satunya.",
        ],
        ["The second book is more interesting.", "Buku kedua lebih menarik."],
      ],
    },
    {
      t: "Paling → the + -est / the most",
      b: "Aturan panjang katanya sama: kata pendek + -est, kata panjang + most. Selalu didahului the. Kelompoknya disebut dengan in (tempat atau kelompok) atau of (jumlah).",
      ex: [
        [
          "He is the tallest in my class.",
          "Dia (lk) yang paling tinggi di kelasku.",
        ],
        [
          "This is the most expensive restaurant in town.",
          "Ini restoran paling mahal di kota ini.",
        ],
        [
          "It was the happiest day of my life.",
          "Itu hari paling bahagia dalam hidupku.",
        ],
      ],
    },
    {
      t: "Tak beraturan: good → better → the best",
      b: "Beberapa kata punya bentuk sendiri dan harus dihafal: good / well → better → the best, bad → worse → the worst, far → farther → the farthest, much / many → more → the most, little → less → the least.",
      ex: [
        [
          "Your English is better than mine.",
          "Bahasa Inggrismu lebih bagus daripada punyaku.",
        ],
        ["The traffic is worse today.", "Macetnya lebih parah hari ini."],
        [
          "This is the best coffee in Bandung.",
          "Ini kopi paling enak di Bandung.",
        ],
      ],
    },
    {
      t: "Sama → as … as. Tidak se- → not as … as",
      b: "Untuk dua hal yang setara, kata sifatnya tetap bentuk dasar dan diapit as … as. Jangan dicampur dengan -er atau than.",
      ex: [
        ["She is as tall as her mother.", "Dia (pr) setinggi ibunya."],
        ["Bogor is not as hot as Jakarta.", "Bogor tidak sepanas Jakarta."],
      ],
    },
  ],
  traps: [
    [
      "This one is more cheap.",
      "This one is cheaper.",
      "kata pendek → -er, bukan more",
    ],
    [
      "This one is more cheaper.",
      "This one is cheaper.",
      "pilih satu: -er atau more, jangan keduanya",
    ],
    [
      "Jakarta is bigger from Bandung.",
      "Jakarta is bigger than Bandung.",
      "daripada → than",
    ],
    [
      "He is tallest in my class.",
      "He is the tallest in my class.",
      "paling → selalu pakai the",
    ],
    [
      "This is more better.",
      "This is better.",
      "better sudah berarti lebih baik",
    ],
    [
      "She is as taller as me.",
      "She is as tall as me.",
      "as … as memakai bentuk dasar",
    ],
    ["It is biger.", "It is bigger.", "big → huruf g digandakan"],
  ],
  summary:
    "Lebih → kata pendek + -er, kata panjang pakai more, lalu than. Paling → the + -est / the most. Good dan bad punya bentuk sendiri: better, worse, the best, the worst. Sama → as … as.",
  drill: [
    [
      "Kereta lebih cepat daripada bus.",
      "The train is faster than the bus.",
      "kata pendek → -er + than",
    ],
    [
      "Tas ini lebih mahal daripada yang itu.",
      "This bag is more expensive than that one.",
      "kata panjang → more",
    ],
    [
      "Hari ini lebih sibuk daripada kemarin.",
      "Today is busier than yesterday.",
      "-y → -ier",
    ],
    [
      "Dia (pr) murid paling pintar di kelas.",
      "She is the smartest student in the class.",
      "paling → the + -est",
    ],
    [
      "Ini film paling menarik tahun ini.",
      "This is the most interesting movie of the year.",
      "kata panjang → the most",
    ],
    [
      "Kopi ini lebih enak daripada yang kemarin.",
      "This coffee is better than yesterday's.",
      "good → better",
    ],
    [
      "Rumahku tidak sebesar rumahmu.",
      "My house is not as big as yours.",
      "tidak se- → not as … as",
    ],
  ],
  advanced: {
    title: "penguat dan pola lain",
    steps: [
      {
        t: "Jauh lebih / sedikit lebih → much / a bit + bentuk lebih",
        b: "Untuk menguatkan perbandingan pakai much, a lot, atau far. Untuk melemahkannya pakai a bit atau slightly. Very tidak bisa dipakai di depan bentuk lebih.",
        ex: [
          ["This route is much faster.", "Rute ini jauh lebih cepat."],
          ["It's a bit colder today.", "Hari ini sedikit lebih dingin."],
        ],
      },
      {
        t: "The same as, less … than, one of the + paling",
        b: "Sama dengan → the same as. Kurang … daripada → less + kata sifat + than. Setelah one of the + bentuk paling, kata bendanya jamak.",
        ex: [
          ["My phone is the same as yours.", "HP-ku sama dengan punyamu."],
          [
            "This task is less difficult than the last one.",
            "Tugas ini tidak sesulit yang terakhir.",
          ],
          [
            "Jakarta is one of the biggest cities in Asia.",
            "Jakarta salah satu kota terbesar di Asia.",
          ],
        ],
      },
    ],
    traps: [
      [
        "It is very cheaper.",
        "It is much cheaper.",
        "very tidak dipakai di depan -er",
      ],
      [
        "It is the same with mine.",
        "It is the same as mine.",
        "sama dengan → the same as",
      ],
      [
        "one of the best city",
        "one of the best cities",
        "one of the … + kata benda jamak",
      ],
    ],
  },
};

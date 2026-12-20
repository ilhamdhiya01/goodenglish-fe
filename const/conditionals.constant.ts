import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Pengandaian (if)": conditionals dan wish.
export const COND_TABLE: LookupTable = {
  title: "Tabel ringkas · tiga jenis pengandaian",
  note: "Tentukan dulu: mungkin terjadi, hanya khayalan sekarang, atau sudah lewat. Makin jauh dari kenyataan, kata kerjanya mundur satu langkah.",
  cols: ["Bagian if", "Bagian akibat", "Contoh"],
  rows: [
    [
      "Mungkin terjadi",
      "present simple",
      "will + V1",
      "If it rains, I will stay home.",
    ],
    [
      "Khayalan sekarang",
      "V2 (be → were)",
      "would + V1",
      "If I had time, I would help.",
    ],
    [
      "Andai dulu",
      "had + V3",
      "would have + V3",
      "If I had known, I would have come.",
    ],
  ],
};

export const COND_DETAIL: Detail = {
  label: "PENGANDAIAN",
  title: "Mungkin terjadi, atau hanya khayalan?",
  idea: 'Dalam bahasa Indonesia, "kalau" tidak mengubah kata kerjanya; beda nyata dan khayalan hanya terasa dari konteks atau kata "seandainya". Bahasa Inggris menunjukkannya lewat bentuk kata kerja: makin jauh dari kenyataan, kata kerjanya mundur satu langkah ke belakang.',
  steps: [
    {
      t: "Mungkin terjadi → if + present, will + V1",
      b: "Untuk sesuatu yang benar-benar mungkin terjadi nanti. Bagian if memakai present simple walaupun artinya masa depan; will hanya ada di bagian akibat. Urutan kedua bagian boleh dibalik; koma hanya dipakai kalau if di depan.",
      ex: [
        ["If it rains, I will stay home.", "Kalau hujan, aku di rumah saja."],
        ["If she comes, we will start.", "Kalau dia (pr) datang, kita mulai."],
        [
          "I will call you if I am late.",
          "Aku akan meneleponmu kalau aku terlambat.",
        ],
      ],
    },
    {
      t: "When, as soon as, before, after, unless → juga tanpa will",
      b: "Aturan yang sama berlaku setelah kata penghubung waktu: kata kerjanya present walaupun artinya nanti. Unless berarti kalau tidak (= if … not).",
      ex: [
        [
          "I will call you when I arrive.",
          "Aku akan meneleponmu saat aku tiba.",
        ],
        [
          "We will be late unless we leave now.",
          "Kita akan terlambat kalau tidak berangkat sekarang.",
        ],
      ],
    },
    {
      t: "Khayalan sekarang → if + V2, would + V1",
      b: "Untuk sesuatu yang tidak nyata atau hampir tidak mungkin saat ini. Bagian if memakai V2 walaupun bukan tentang masa lampau, dan bagian akibat memakai would + V1. Untuk be, pakai were di semua subjek.",
      ex: [
        [
          "If I had more time, I would learn Japanese.",
          "Seandainya aku punya lebih banyak waktu, aku akan belajar bahasa Jepang.",
        ],
        [
          "If I were you, I would take the job.",
          "Kalau aku jadi kamu, aku akan ambil pekerjaan itu.",
        ],
        [
          "What would you do if you won the lottery?",
          "Apa yang akan kamu lakukan kalau menang lotre?",
        ],
      ],
    },
    {
      t: "Nyata atau khayalan? Bandingkan",
      b: "Kalimat Indonesianya bisa sama persis; yang membedakan adalah seberapa mungkin hal itu menurut pembicaranya.",
      ex: [
        [
          "If I have time, I will help you.",
          "Kalau aku ada waktu, aku akan bantu (mungkin ada).",
        ],
        [
          "If I had time, I would help you.",
          "Seandainya aku ada waktu, aku akan bantu (tapi tidak ada).",
        ],
      ],
    },
  ],
  traps: [
    [
      "If it will rain, I will stay home.",
      "If it rains, I will stay home.",
      "setelah if tanpa will",
    ],
    [
      "I will call you when I will arrive.",
      "I will call you when I arrive.",
      "setelah when tanpa will",
    ],
    [
      "If she come, we will start.",
      "If she comes, we will start.",
      "she → comes",
    ],
    [
      "If I have a car, I would drive to work.",
      "If I had a car, I would drive to work.",
      "khayalan → V2 di bagian if",
    ],
    [
      "If I would have money, I would buy it.",
      "If I had money, I would buy it.",
      "would tidak dipakai di bagian if",
    ],
    [
      "If I am you, I would go.",
      "If I were you, I would go.",
      "khayalan → were",
    ],
  ],
  summary:
    "Mungkin terjadi → if + present, will + V1. Khayalan sekarang → if + V2, would + V1 (If I were you). Setelah if, when, dan unless tidak pernah ada will.",
  drill: [
    [
      "Kalau besok hujan, aku naik taksi.",
      "If it rains tomorrow, I will take a taxi.",
      "mungkin → present, will",
    ],
    [
      "Kalau kamu belajar, kamu akan lulus.",
      "If you study, you will pass.",
      "mungkin → present, will",
    ],
    [
      "Aku akan kabari kamu begitu aku sampai.",
      "I will let you know as soon as I arrive.",
      "as soon as → tanpa will",
    ],
    [
      "Seandainya aku punya mobil, aku akan menjemputmu.",
      "If I had a car, I would pick you up.",
      "khayalan → V2, would",
    ],
    [
      "Kalau aku jadi kamu, aku akan minta maaf.",
      "If I were you, I would apologize.",
      "If I were you",
    ],
    [
      "Seandainya dia (lk) tinggal lebih dekat, kami akan lebih sering bertemu.",
      "If he lived closer, we would meet more often.",
      "khayalan → V2, would",
    ],
  ],
  advanced: {
    title: "andai dulu, campuran, wish, dan bentuk formal",
    steps: [
      {
        t: "Andai dulu → if + had + V3, would have + V3",
        b: "Untuk membayangkan masa lalu yang berbeda dari kenyataan, biasanya penyesalan. Bagian if memakai had + V3, bagian akibat memakai would have + V3. Would have tidak pernah ada di bagian if.",
        ex: [
          [
            "If I had known, I would have come.",
            "Seandainya aku tahu, aku pasti datang (tapi aku tidak tahu).",
          ],
          [
            "If we had left earlier, we wouldn't have missed the train.",
            "Seandainya kami berangkat lebih awal, kami tidak akan ketinggalan kereta.",
          ],
        ],
      },
      {
        t: "Campuran: sebab dulu, akibat sekarang",
        b: "Kalau sebabnya di masa lalu tapi akibatnya terasa sekarang, bagian if memakai had + V3 dan bagian akibat memakai would + V1.",
        ex: [
          [
            "If I had studied medicine, I would be a doctor now.",
            "Seandainya dulu aku kuliah kedokteran, sekarang aku sudah jadi dokter.",
          ],
        ],
      },
      {
        t: "Wish → mundur satu langkah juga",
        b: "Wish dipakai untuk hal yang tidak sesuai kenyataan. Tentang sekarang: wish + V2 / were / could. Tentang masa lalu: wish + had + V3. Kesal pada kebiasaan orang lain: wish + would.",
        ex: [
          ["I wish I had a car.", "Andai aku punya mobil."],
          ["I wish I could speak Japanese.", "Andai aku bisa bahasa Jepang."],
          [
            "I wish I had studied harder.",
            "Andai dulu aku belajar lebih giat.",
          ],
        ],
      },
      {
        t: "Akibat nanti, dan tanpa if: but for, had I known, should you",
        b: "Campuran juga bisa: sebab dulu, akibat nanti (If she hadn't resigned, she would be leading the project next year). Dalam bahasa formal, if bisa diganti: but for + kata benda (kalau bukan karena), Had I known (= If I had known), dan Should you need (= If you need).",
        ex: [
          [
            "But for your help, we would have failed.",
            "Kalau bukan karena bantuanmu, kami pasti gagal.",
          ],
          [
            "Should you need anything, please call me.",
            "Kalau Anda butuh sesuatu, silakan hubungi saya.",
          ],
        ],
      },
      {
        t: "Without / Had it not been for / Were it not for → kalau bukan karena",
        b: "Without + kata benda bisa menggantikan bagian if, untuk akibat sekarang (would + V1) maupun dulu (would have + V3). Had it not been for = if it hadn't been for, tentang masa lalu. Were it not for = if it weren't for, tentang sekarang.",
        ex: [
          [
            "Without your recommendation, I would not have gotten the job.",
            "Tanpa rekomendasimu, aku tidak akan mendapat pekerjaan itu.",
          ],
          [
            "Had it not been for the volunteers, the festival would have been a disaster.",
            "Kalau bukan karena para relawan, festival itu pasti kacau.",
          ],
          [
            "Were it not for her experience, the board would not approve this plan.",
            "Kalau bukan karena pengalamannya, direksi tidak akan menyetujui rencana ini.",
          ],
        ],
      },
      {
        t: "Were … to + V1 / If … were to → seandainya (kecil kemungkinannya)",
        b: "Untuk kemungkinan nanti yang kecil atau sekadar dibayangkan, terutama dalam bahasa formal. Polanya were + subjek + to + V1, atau if + subjek + were to + V1. Bagian akibatnya memakai would + V1.",
        ex: [
          [
            "Were the government to raise fuel prices, fares would rise sharply.",
            "Seandainya pemerintah menaikkan harga BBM, tarif angkutan akan naik tajam.",
          ],
          [
            "If the company were to close, hundreds of people would lose their jobs.",
            "Seandainya perusahaan itu tutup, ratusan orang akan kehilangan pekerjaan.",
          ],
        ],
      },
      {
        t: "If only → andai saja",
        b: "Lebih kuat daripada wish, dan polanya sama. Tentang sekarang: if only + V2 / were. Penyesalan tentang masa lalu: if only + had + V3. Kesal dan ingin sesuatu berubah: if only + would.",
        ex: [
          [
            "If only I had more time.",
            "Andai saja aku punya lebih banyak waktu.",
          ],
          [
            "If only we had invested in security before the data breach.",
            "Andai saja dulu kami berinvestasi di keamanan sebelum datanya bocor.",
          ],
          ["If only it would stop raining.", "Andai saja hujannya berhenti."],
        ],
      },
    ],
    traps: [
      [
        "If I would have known, I would have come.",
        "If I had known, I would have come.",
        "bagian if → had + V3",
      ],
      [
        "If I had knew, I would have come.",
        "If I had known, I would have come.",
        "setelah had → V3 (known)",
      ],
      ["I wish I can go.", "I wish I could go.", "wish → mundur: could"],
      ["I wish I have a car.", "I wish I had a car.", "wish → mundur: had"],
      [
        "Were the government raise prices, fares would rise.",
        "Were the government to raise prices, fares would rise.",
        "were + subjek + to + V1",
      ],
      [
        "Had it not for the volunteers, it would have failed.",
        "Had it not been for the volunteers, it would have failed.",
        "had it not been for",
      ],
    ],
  },
};

import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Kalimat tidak langsung": reported speech.
export const REP_TABLE: LookupTable = {
  title: "Tabel ringkas · tense mundur satu langkah",
  note: "Kata ganti ikut sudut pandang pelapor (I → he / she, my → his / her), dan keterangan waktu serta tempat ikut bergeser: now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there.",
  cols: ["Dilaporkan jadi", "Contoh"],
  rows: [
    ["am / is", "was", '"I am tired." → She said she was tired.'],
    ["are", "were", '"We are ready." → They said they were ready.'],
    ["will", "would", '"I will call you." → He said he would call me.'],
    ["can", "could", '"I can help." → She said she could help.'],
    [
      "present simple",
      "past simple",
      '"I work here." → He said he worked there.',
    ],
    [
      "present perfect",
      "past perfect",
      '"I have finished." → She said she had finished.',
    ],
    [
      "past simple",
      "past perfect",
      '"I saw Dina." → He said he had seen Dina.',
    ],
  ],
};

export const REP_DETAIL: Detail = {
  label: "KALIMAT TIDAK LANGSUNG",
  title: "Menyampaikan lagi ucapan orang lain",
  idea: 'Dalam bahasa Indonesia, cukup tambahkan "katanya" atau "dia bilang"; kata kerjanya tidak berubah. Bahasa Inggris menandainya lewat bentuk kata kerja: kalau kata kerja pelapornya lampau (said, told, asked), kata kerja dalam laporan biasanya mundur satu langkah, dan kata ganti ikut sudut pandang orang yang melapor.',
  steps: [
    {
      t: "Say atau tell → tell selalu butuh orang",
      b: "Say tidak langsung diikuti orang; tell selalu diikuti orang (tell me, told Budi). Kalau ingin menyebut orang setelah say, pakai said to me. That boleh dipakai atau dihilangkan.",
      ex: [
        ["She said (that) she was busy.", "Dia (pr) bilang dia sedang sibuk."],
        [
          "She told me (that) she was busy.",
          "Dia (pr) bilang ke aku bahwa dia sedang sibuk.",
        ],
        [
          "He told us the meeting was cancelled.",
          "Dia (lk) memberi tahu kami rapatnya dibatalkan.",
        ],
      ],
    },
    {
      t: "Tense mundur satu langkah",
      b: "Setelah said atau told, kata kerja dalam laporan mundur satu langkah: am / is → was, will → would, can → could, have done → had done. Kata ganti dan keterangan waktu ikut menyesuaikan.",
      ex: [
        [
          "Rina said she was tired.",
          'Rina bilang dia capek. (asli: "I am tired.")',
        ],
        [
          "Budi said he would call me the next day.",
          'Budi bilang dia akan meneleponku besoknya. (asli: "I will call you tomorrow.")',
        ],
        [
          "Dewi told me she had finished the report.",
          'Dewi bilang ke aku dia sudah menyelesaikan laporannya. (asli: "I have finished the report.")',
        ],
      ],
    },
    {
      t: "Pertanyaan → asked if / whether, atau asked + kata tanya, urutan normal",
      b: "Pertanyaan Yes/No disambung dengan if (atau whether, lebih formal). Pertanyaan WH memakai kata tanyanya. Setelah itu urutan kata kembali seperti kalimat biasa: kata bantu kembali ke setelah subjek, dan do / does / did hilang. Kalimatnya diakhiri titik, bukan tanda tanya.",
      ex: [
        [
          "She asked if I was free.",
          'Dia (pr) bertanya apakah aku ada waktu. (asli: "Are you free?")',
        ],
        [
          "He asked me where the station was.",
          'Dia (lk) bertanya di mana stasiunnya. (asli: "Where is the station?")',
        ],
        [
          "They asked what time the class started.",
          'Mereka bertanya jam berapa kelasnya mulai. (asli: "What time does the class start?")',
        ],
      ],
    },
    {
      t: "Perintah dan permintaan → told / asked + orang + to V1",
      b: "Perintah memakai told, permintaan sopan memakai asked, lalu orangnya, lalu to + V1. Untuk larangan (Don't …), pakai not to + V1.",
      ex: [
        [
          "The doctor told me to rest.",
          'Dokter menyuruhku istirahat. (asli: "Rest.")',
        ],
        [
          "She asked me to close the window.",
          'Dia (pr) memintaku menutup jendela. (asli: "Could you close the window?")',
        ],
        [
          "My boss told us not to be late.",
          'Bosku melarang kami terlambat. (asli: "Don\'t be late.")',
        ],
      ],
    },
  ],
  traps: [
    [
      "She said me she was busy.",
      "She told me she was busy.",
      "tell butuh objek (tell me), say tidak",
    ],
    [
      "He told that he was hungry.",
      "He said that he was hungry.",
      "tanpa orang → said",
    ],
    [
      "She told me she is busy that day.",
      "She told me she was busy that day.",
      "am / is mundur → was",
    ],
    [
      "He asked me where was the station.",
      "He asked me where the station was.",
      "urutan kembali normal",
    ],
    [
      "She asked me did I like it.",
      "She asked me if I liked it.",
      "Yes/No → if, did hilang",
    ],
    [
      "My boss told us don't be late.",
      "My boss told us not to be late.",
      "larangan → not to + V1",
    ],
  ],
  summary:
    "Said / told + tense mundur satu langkah (am → was, will → would). Tell selalu butuh orang. Pertanyaan: asked if / asked where + urutan biasa. Perintah: told / asked + orang + (not) to V1.",
  drill: [
    [
      'Rina bilang, "Saya capek." → laporkan dengan said',
      "Rina said she was tired.",
      "am → was",
    ],
    [
      'Budi bilang ke saya, "Saya akan meneleponmu." → laporkan dengan told',
      "Budi told me he would call me.",
      "tell + orang, will → would",
    ],
    [
      'Dina bilang, "Saya sudah menyelesaikan laporannya." → laporkan',
      "Dina said she had finished the report.",
      "have finished → had finished",
    ],
    [
      'Dia (lk) bertanya, "Kamu sibuk?" → laporkan',
      "He asked if I was busy.",
      "Yes/No → if",
    ],
    [
      'Dia (pr) bertanya, "Kamu tinggal di mana?" → laporkan',
      "She asked where I lived.",
      "urutan normal, do hilang",
    ],
    [
      'Dokter bilang ke saya, "Jangan makan pedas." → laporkan',
      "The doctor told me not to eat spicy food.",
      "larangan → not to",
    ],
  ],
  advanced: {
    title: "kata kerja pelapor dan tanpa tense mundur",
    steps: [
      {
        t: "Kata kerja pelapor selain say dan tell",
        b: "Tiap kata kerja punya pola sendiri. Promise, agree, refuse + to V1. Advise, remind, warn + orang + to V1. Explain (that) …, atau explain sesuatu to + orang. Suggest + V-ing atau suggest (that) + subjek + V1; suggest tidak pernah diikuti orang + to.",
        ex: [
          [
            "He promised to call me back.",
            "Dia (lk) berjanji akan meneleponku balik.",
          ],
          ["The doctor advised me to rest.", "Dokter menyarankanku istirahat."],
          [
            "She explained that the train was late.",
            "Dia (pr) menjelaskan bahwa keretanya terlambat.",
          ],
          [
            "Andi suggested going to Bandung.",
            "Andi mengusulkan pergi ke Bandung.",
          ],
        ],
      },
      {
        t: "Tidak perlu mundur kalau masih benar atau baru saja diucapkan",
        b: "Kalau isinya masih benar sekarang (fakta, keadaan yang belum berubah), tense boleh tetap. Kalau kata kerja pelapornya present (says, has said), misalnya saat menyampaikan ucapan yang baru saja didengar, tense juga tidak mundur.",
        ex: [
          [
            "She said she works in Surabaya.",
            "Dia (pr) bilang dia bekerja di Surabaya (sampai sekarang).",
          ],
          ["Tono says he is on his way.", "Kata Tono, dia sedang di jalan."],
          [
            "The teacher said the sun rises in the east.",
            "Guru bilang matahari terbit di timur.",
          ],
        ],
      },
    ],
    traps: [
      [
        "He suggested me to take a taxi.",
        "He suggested taking a taxi.",
        "suggest tanpa orang + to",
      ],
      [
        "She explained me the problem.",
        "She explained the problem to me.",
        "explain sesuatu to + orang",
      ],
      [
        "He promised calling me back.",
        "He promised to call me back.",
        "promise + to V1",
      ],
      [
        "The doctor advised me rest.",
        "The doctor advised me to rest.",
        "advise + orang + to V1",
      ],
    ],
  },
};

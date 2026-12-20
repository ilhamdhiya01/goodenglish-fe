import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Modal": can, could, must, have to, should, might.
export const MODAL_TABLE: LookupTable = {
  title: "Tabel ringkas · dari arti ke modal",
  note: "Cari artinya dulu di kiri. Setelah modal, kata kerjanya selalu bentuk dasar.",
  cols: ["Modal", "Contoh"],
  rows: [
    ["bisa", "can · could (dulu)", "I can drive. · I could swim at five."],
    ["boleh", "can · may", "Can I sit here? · May I come in?"],
    ["minta tolong", "can · could (sopan)", "Could you help me?"],
    ["harus", "must · have to", "I must go. · She has to work."],
    ["tidak boleh", "mustn't · can't", "You mustn't park here."],
    ["tidak perlu", "don't have to", "You don't have to come."],
    ["sebaiknya", "should", "You should rest."],
    ["mungkin", "might · may", "It might rain."],
  ],
};

export const MODAL_DETAIL: Detail = {
  label: "MODAL",
  title: "Modal + kata kerja dasar, tanpa to dan tanpa -s",
  idea: "Bisa, boleh, harus, sebaiknya, dan mungkin diterjemahkan dengan modal: can, must, should, might. Artinya mudah, tapi bentuknya sering salah karena diperlakukan seperti kata kerja biasa. Modal tidak pernah berubah bentuk, dan kata kerja sesudahnya selalu bentuk dasar.",
  steps: [
    {
      t: "Bentuknya selalu sama: modal + V1",
      b: "Tidak ada -s untuk he / she / it, tidak ada to sesudahnya, dan tidak ada be di depannya. Negatif cukup tambah not (can't, shouldn't). Untuk bertanya, modalnya pindah ke depan subjek, tanpa do / does.",
      ex: [
        ["She can speak English.", "Dia (pr) bisa berbahasa Inggris."],
        ["He can't come today.", "Dia (lk) tidak bisa datang hari ini."],
        ["Can you help me?", "Bisa bantu aku?"],
      ],
    },
    {
      t: "Can / could → bisa, boleh, minta tolong",
      b: "Can untuk kemampuan dan izin sekarang. Could untuk kemampuan di masa lalu, dan untuk meminta dengan lebih sopan (Could you …?).",
      ex: [
        [
          "I can cook, but I can't bake.",
          "Aku bisa masak, tapi tidak bisa bikin kue.",
        ],
        ["Can I use your phone?", "Boleh aku pakai HP-mu?"],
        ["Could you repeat that, please?", "Bisa tolong diulang?"],
        [
          "I could swim when I was five.",
          "Aku sudah bisa berenang waktu umur lima tahun.",
        ],
      ],
    },
    {
      t: "Must / have to → harus",
      b: "Keduanya berarti harus. Have to berubah mengikuti subjek dan waktu: has to untuk he / she / it, had to untuk lampau (must tidak punya bentuk lampau). Tanya dan negatifnya memakai do / does.",
      ex: [
        ["I must finish this today.", "Aku harus menyelesaikan ini hari ini."],
        ["She has to work on Saturday.", "Dia (pr) harus kerja hari Sabtu."],
        ["We had to wait for two hours.", "Kami harus menunggu dua jam."],
        ["Do I have to pay now?", "Apa aku harus bayar sekarang?"],
      ],
    },
    {
      t: "Mustn't vs don't have to: dilarang vs tidak perlu",
      b: "Bentuk negatifnya punya arti yang sangat berbeda. Mustn't berarti tidak boleh (dilarang). Don't have to berarti tidak perlu: boleh dilakukan, boleh tidak.",
      ex: [
        ["You mustn't smoke here.", "Kamu tidak boleh merokok di sini."],
        ["You don't have to come tomorrow.", "Kamu tidak perlu datang besok."],
      ],
    },
    {
      t: "Should → sebaiknya. Might / may → mungkin",
      b: "Should untuk saran. Might dan may untuk kemungkinan, dan keduanya tetap diikuti kata kerja dasar. Kalau sesudahnya kata sifat atau kata benda, tambahkan be: might be. Jangan memakai maybe sebagai kata kerja; maybe hanya ditaruh di awal kalimat.",
      ex: [
        ["You should see a doctor.", "Sebaiknya kamu ke dokter."],
        ["It might rain this afternoon.", "Mungkin hujan nanti sore."],
        ["He might be late.", "Dia (lk) mungkin terlambat."],
        ["Maybe he is busy.", "Mungkin dia (lk) sibuk."],
      ],
    },
  ],
  traps: [
    ["She cans swim.", "She can swim.", "modal tidak pernah ditambah -s"],
    ["I can to drive.", "I can drive.", "setelah modal tanpa to"],
    ["I must to go now.", "I must go now.", "setelah must tanpa to"],
    [
      "Do you can help me?",
      "Can you help me?",
      "tanya: modal pindah ke depan, tanpa do",
    ],
    [
      "He maybe late.",
      "He might be late.",
      "maybe bukan kata kerja → might be",
    ],
    [
      "You don't must pay.",
      "You don't have to pay.",
      "tidak perlu → don't have to",
    ],
    [
      "I must work yesterday.",
      "I had to work yesterday.",
      "harus di masa lampau → had to",
    ],
  ],
  summary:
    "Modal + kata kerja dasar: tanpa to, tanpa -s, tanpa do. Bisa → can. Harus → must / have to. Tidak perlu → don't have to. Tidak boleh → mustn't. Sebaiknya → should. Mungkin → might.",
  drill: [
    ["Dia (pr) bisa menyetir.", "She can drive.", "can + V1, tanpa -s"],
    ["Boleh aku duduk di sini?", "Can I sit here?", "izin → Can I …?"],
    [
      "Bisa tolong bukakan jendelanya?",
      "Could you open the window, please?",
      "minta tolong, sopan → Could you …?",
    ],
    [
      "Aku harus bangun pagi besok.",
      "I have to get up early tomorrow.",
      "harus → have to / must",
    ],
    [
      "Kamu tidak perlu membawa apa-apa.",
      "You don't have to bring anything.",
      "tidak perlu → don't have to",
    ],
    [
      "Kamu tidak boleh parkir di sini.",
      "You mustn't park here.",
      "dilarang → mustn't",
    ],
    ["Sebaiknya kamu istirahat.", "You should take a rest.", "saran → should"],
    [
      "Mungkin dia (pr) masih di kantor.",
      "She might still be at the office.",
      "mungkin + tempat → might be",
    ],
  ],
  advanced: {
    title: "menebak, modal untuk masa lampau, dan bentuk lanjutan",
    steps: [
      {
        t: "Menebak: must be, might be, can't be",
        b: "Modal juga dipakai untuk menyimpulkan sesuatu dari bukti. Must be berarti pasti (bukan harus), might be berarti mungkin, dan can't be berarti tidak mungkin.",
        ex: [
          [
            "He has worked all day. He must be tired.",
            "Dia (lk) kerja seharian. Pasti capek.",
          ],
          [
            "She isn't answering. She might be in a meeting.",
            "Dia (pr) tidak menjawab. Mungkin sedang rapat.",
          ],
          ["That can't be true.", "Itu tidak mungkin benar."],
        ],
      },
      {
        t: "Modal + have + V3 → tentang masa lampau",
        b: "Should have berarti seharusnya tadi (tapi tidak dilakukan). Could have berarti sebenarnya bisa (tapi tidak terjadi). Must have berarti pasti sudah, might have berarti mungkin sudah. Setelah have selalu V3.",
        ex: [
          [
            "I should have called you.",
            "Seharusnya aku meneleponmu (tapi tidak).",
          ],
          ["We could have taken a taxi.", "Sebenarnya kita bisa naik taksi."],
          ["She must have forgotten.", "Dia (pr) pasti lupa."],
        ],
      },
      {
        t: "Bentuk lanjutan: would have had to, might well have, needn't have",
        b: "Would have had to berarti terpaksa harus (seandainya). Might well have berarti sangat mungkin sudah. Needn't have + V3 berarti sudah dilakukan tapi ternyata tidak perlu, berbeda dengan didn't need to yang berarti tidak perlu dan memang tidak dilakukan.",
        ex: [
          [
            "Without the extension, we would have had to cancel the event.",
            "Tanpa perpanjangan, kami terpaksa membatalkan acaranya.",
          ],
          [
            "You needn't have brought a gift, but thank you.",
            "Kamu sebenarnya tidak perlu membawa hadiah, tapi terima kasih.",
          ],
        ],
      },
      {
        t: "May / might as well have + V3 → lebih baik tadi … saja",
        b: "Untuk mengomentari sesuatu yang ternyata sia-sia: pilihan lain tadi sama saja, atau lebih baik. Bentuk negatifnya may as well not have + V3.",
        ex: [
          [
            "The meeting achieved nothing. We may as well have stayed at our desks.",
            "Rapatnya tidak menghasilkan apa-apa. Lebih baik tadi kami tetap di meja saja.",
          ],
          [
            "The train was so late that we might as well have driven.",
            "Keretanya telat sekali, lebih baik tadi kami menyetir saja.",
          ],
          [
            "Nobody read the report, so I may as well not have written it.",
            "Tidak ada yang membaca laporannya, jadi lebih baik tadi aku tidak usah menulisnya.",
          ],
        ],
      },
      {
        t: "Could hardly have + V3 → hampir tidak mungkin (sudah) …",
        b: "Untuk mengatakan sesuatu di masa lalu hampir mustahil terjadi atau dilakukan. Sering dipakai dengan been better / been worse untuk berarti sangat baik atau sangat buruk.",
        ex: [
          [
            "The auditors could hardly have ignored such an obvious gap.",
            "Para auditor hampir tidak mungkin mengabaikan celah sejelas itu.",
          ],
          [
            "The timing could hardly have been worse.",
            "Waktunya tidak mungkin lebih buruk lagi.",
          ],
        ],
      },
      {
        t: "Should have been + -ing / was to have + V3 → seharusnya sedang … / sudah dijadwalkan (tapi batal)",
        b: "Should have been + -ing berarti seharusnya sedang melakukan sesuatu saat itu, tapi tidak; negatifnya shouldn't have been + -ing, dan ought to have been + -ing artinya sama. Was / were to have + V3 berarti sudah direncanakan atau dijadwalkan, tapi akhirnya tidak terjadi.",
        ex: [
          [
            "Rizal was scrolling through his phone when he should have been listening.",
            "Rizal sedang main HP padahal seharusnya dia mendengarkan.",
          ],
          [
            "You shouldn't have been driving so fast.",
            "Seharusnya kamu tidak ngebut seperti itu.",
          ],
          [
            "Bu Wulan was to have chaired the summit, but she fell ill.",
            "Bu Wulan dijadwalkan memimpin pertemuan itu, tapi dia jatuh sakit.",
          ],
        ],
      },
    ],
    traps: [
      [
        "I should went earlier.",
        "I should have gone earlier.",
        "lampau → should have + V3",
      ],
      [
        "She must have forget.",
        "She must have forgotten.",
        "setelah have → V3",
      ],
      [
        "You should of told me.",
        "You should have told me.",
        "ditulis have, bukan of",
      ],
      [
        "We may as well stayed at our desks.",
        "We may as well have stayed at our desks.",
        "lampau → may as well have + V3",
      ],
      [
        "He should have been listen.",
        "He should have been listening.",
        "setelah have been → -ing",
      ],
    ],
  },
};

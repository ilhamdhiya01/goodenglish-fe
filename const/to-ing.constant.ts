import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "To + V1 / V-ing": bentuk kata kerja kedua.
export const VING_TABLE: LookupTable = {
  title: "Tabel ringkas · bentuk kata kerja kedua",
  note: "Kata sebelum kata kerja kedua yang menentukan bentuknya. Hafalkan sepaket dengan kata di depannya.",
  cols: ["Setelah", "Contoh"],
  rows: [
    [
      "to + V1",
      "want · need · decide · plan · hope · would like · promise · learn",
      "I want to go.",
    ],
    [
      "V-ing",
      "enjoy · finish · mind · avoid · keep · suggest · practice",
      "I enjoy cooking.",
    ],
    [
      "V-ing",
      "preposisi: in · at · of · for · about · before · after · without",
      "before leaving",
    ],
    ["V1 saja", "can · must · should · will · let · make", "Let me help."],
    [
      "Dua-duanya",
      "like · love · hate · start · begin",
      "I like to read. · I like reading.",
    ],
  ],
};

export const VING_DETAIL: Detail = {
  label: "TO + V1 · V-ING",
  title: "Kata kerja kedua: to, -ing, atau polos?",
  idea: 'Bahasa Indonesia menaruh dua kata kerja begitu saja: "saya mau pergi", "saya suka berenang". Dalam bahasa Inggris, kata kerja kedua harus berbentuk to + V1, V-ing, atau V1 saja, dan yang menentukan adalah kata di depannya.',
  steps: [
    {
      t: "Rencana, keinginan, keputusan → to + V1",
      b: "Kata kerja yang mengarah ke sesuatu yang belum terjadi diikuti to + V1: want, need, decide, plan, hope, would like, promise, learn, agree, forget, try.",
      ex: [
        ["I want to go home.", "Aku mau pulang."],
        ["We decided to stay.", "Kami memutuskan untuk tinggal."],
        ["She is learning to drive.", "Dia (pr) sedang belajar menyetir."],
      ],
    },
    {
      t: 'Tujuan ("untuk") → to + V1, bukan for',
      b: 'Untuk menyebut tujuan sebuah tindakan, pakai to + V1. "For" hanya diikuti kata benda (for lunch, for you). Kata sifat juga diikuti to + V1: happy to, easy to, ready to.',
      ex: [
        ["I went to the shop to buy milk.", "Aku ke toko untuk beli susu."],
        [
          "I'm calling to ask about the price.",
          "Aku menelepon untuk tanya harganya.",
        ],
        ["Nice to meet you.", "Senang bertemu denganmu."],
      ],
    },
    {
      t: "Kegiatan yang dinikmati, diselesaikan, dihindari → V-ing",
      b: "Beberapa kata kerja selalu diikuti V-ing: enjoy, finish, mind, avoid, keep, suggest, practice, consider, miss, give up. V-ing juga dipakai sebagai subjek kalimat dan setelah go untuk kegiatan (go shopping).",
      ex: [
        ["I enjoy cooking.", "Aku suka memasak."],
        ["Have you finished eating?", "Kamu sudah selesai makan?"],
        ["Swimming is good for you.", "Berenang itu baik untukmu."],
      ],
    },
    {
      t: "Setelah preposisi → selalu V-ing",
      b: "Setelah in, at, of, for, about, before, after, without, dan instead of, kata kerjanya selalu V-ing. Ini termasuk pasangan seperti good at, interested in, dan thank you for.",
      ex: [
        [
          "I brush my teeth before going to bed.",
          "Aku gosok gigi sebelum tidur.",
        ],
        ["She is good at cooking.", "Dia (pr) pandai memasak."],
        ["Thank you for helping me.", "Terima kasih sudah membantuku."],
      ],
    },
    {
      t: "Setelah modal, let, dan make → V1 saja",
      b: "Setelah can, must, should, will, dan might tidak ada to. Begitu juga setelah let + orang (membiarkan / mengizinkan) dan make + orang (membuat / menyuruh).",
      ex: [
        ["You should go now.", "Sebaiknya kamu pergi sekarang."],
        ["Let me help you.", "Biar kubantu."],
        ["The movie made me cry.", "Film itu membuatku menangis."],
      ],
    },
  ],
  traps: [
    ["I want go home.", "I want to go home.", "want → to + V1"],
    ["I enjoy to cook.", "I enjoy cooking.", "enjoy → V-ing"],
    [
      "I went there for buy milk.",
      "I went there to buy milk.",
      "tujuan → to + V1, bukan for",
    ],
    [
      "I brush my teeth before go to bed.",
      "I brush my teeth before going to bed.",
      "setelah preposisi → V-ing",
    ],
    ["She is good at cook.", "She is good at cooking.", "good at → V-ing"],
    ["Let me to help you.", "Let me help you.", "let + orang + V1, tanpa to"],
    ["I want that you come.", "I want you to come.", "want + orang + to + V1"],
  ],
  summary:
    "Want, need, decide, plan, hope → to + V1. Enjoy, finish, mind, avoid, dan semua preposisi → V-ing. Modal, let, make → V1 saja. Tujuan → to + V1, bukan for.",
  drill: [
    [
      "Aku mau belajar bahasa Jepang.",
      "I want to learn Japanese.",
      "want → to + V1",
    ],
    [
      "Kami berencana pindah tahun depan.",
      "We plan to move next year.",
      "plan → to + V1",
    ],
    [
      "Aku menabung untuk beli laptop.",
      "I'm saving money to buy a laptop.",
      "tujuan → to + V1",
    ],
    [
      "Dia (lk) suka main gitar.",
      "He enjoys playing the guitar.",
      "enjoy → V-ing",
    ],
    [
      "Aku sudah selesai membaca buku itu.",
      "I've finished reading the book.",
      "finish → V-ing",
    ],
    [
      "Terima kasih sudah datang.",
      "Thank you for coming.",
      "setelah for → V-ing",
    ],
    [
      "Aku tertarik belajar desain.",
      "I'm interested in learning design.",
      "interested in → V-ing",
    ],
    ["Biar aku yang bayar.", "Let me pay.", "let + orang + V1"],
  ],
  advanced: {
    title: "jebakan to, dan arti yang berubah",
    steps: [
      {
        t: '"To" yang preposisi → diikuti V-ing',
        b: "Di look forward to dan be used to (terbiasa), to adalah preposisi, jadi diikuti V-ing. Bedakan dengan used to + V1, yang artinya dulu biasa melakukan (sekarang tidak lagi).",
        ex: [
          [
            "I look forward to meeting you.",
            "Aku menantikan bertemu denganmu.",
          ],
          ["I'm used to getting up early.", "Aku sudah terbiasa bangun pagi."],
          ["I used to get up late.", "Dulu aku biasa bangun siang."],
        ],
      },
      {
        t: "Stop, remember, forget, try: beda bentuk, beda arti",
        b: "Stop + V-ing berarti berhenti melakukan; stop to + V1 berarti berhenti untuk melakukan hal lain. Remember / forget to + V1 tentang hal yang harus dilakukan; remember + V-ing tentang kenangan. Try to berarti berusaha; try + V-ing berarti mencoba sebuah cara.",
        ex: [
          ["He stopped smoking.", "Dia (lk) berhenti merokok."],
          ["He stopped to smoke.", "Dia (lk) berhenti dulu untuk merokok."],
          ["Remember to lock the door.", "Ingat kunci pintunya."],
          [
            "I remember locking the door.",
            "Aku ingat sudah mengunci pintunya.",
          ],
        ],
      },
    ],
    traps: [
      [
        "I look forward to meet you.",
        "I look forward to meeting you.",
        "look forward to → V-ing",
      ],
      [
        "I'm used to get up early.",
        "I'm used to getting up early.",
        "terbiasa → be used to + V-ing",
      ],
      [
        "I forgot locking the door, so I went back.",
        "I forgot to lock the door, so I went back.",
        "lupa melakukan → forget to + V1",
      ],
    ],
  },
};

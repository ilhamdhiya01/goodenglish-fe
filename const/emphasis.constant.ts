import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Penekanan": cleft sentences dan inversi.
export const EMPH_TABLE: LookupTable = {
  title: "Tabel ringkas · pola penekanan",
  note: "Cleft memindahkan bagian yang penting ke posisi yang menonjol. Inversi menaruh kata negatif atau pembatas di depan, lalu kata bantu pindah ke depan subjek seperti kalimat tanya.",
  cols: ["Fungsi", "Contoh"],
  rows: [
    [
      "What … is …",
      "Menonjolkan hal yang dibutuhkan, disukai, atau dilakukan",
      "What we need is a clear plan.",
    ],
    [
      "It is / was … that …",
      "Menonjolkan satu orang, benda, waktu, atau tempat",
      "It was Budi that fixed the server.",
    ],
    [
      "The thing … is …",
      "Sama seperti what, terasa lebih santai",
      "The thing I like most is the team.",
    ],
    [
      "Never / Rarely + kata bantu + subjek",
      "Formal atau dramatis: belum pernah, jarang",
      "Never have I seen such a mess.",
    ],
    [
      "Not only … but also",
      "Menekankan dua hal sekaligus",
      "Not only is it fast, but it is also cheap.",
    ],
    [
      "Only then …",
      "Baru saat itu, baru setelah itu",
      "Only then did I understand.",
    ],
  ],
};

export const EMPH_DETAIL: Detail = {
  label: "PENEKANAN",
  title: "Bagian mana yang ingin kamu tonjolkan?",
  idea: 'Dalam bahasa Indonesia, kita menekankan sesuatu dengan "-lah", "yang … adalah", atau "belum pernah". Bahasa Inggris tidak punya akhiran -lah; penekanannya dibuat lewat susunan kalimat: memindahkan bagian penting ke depan (cleft) atau membalik urutan kata bantu dan subjek (inversi).',
  steps: [
    {
      t: "What-cleft → What + subjek + kata kerja + is + bagian yang ditekankan",
      b: 'Sama dengan "yang … adalah …". Setelah what, urutannya biasa (subjek lalu kata kerja), bukan urutan tanya. Kata kerja be-nya mengikuti bagian what, jadi biasanya is atau was. The thing … is … dipakai dengan cara yang sama, terasa lebih santai.',
      ex: [
        [
          "What we need is a clear schedule.",
          "Yang kita butuhkan adalah jadwal yang jelas.",
        ],
        [
          "What Sari did was call the client.",
          "Yang Sari lakukan adalah menelepon klien.",
        ],
        [
          "The thing I appreciate most is your honesty.",
          "Hal yang paling aku hargai adalah kejujuranmu.",
        ],
      ],
    },
    {
      t: "It-cleft → It is / was + bagian yang ditekankan + that …",
      b: 'Sama dengan akhiran "-lah": "Budi-lah yang memperbaikinya." Bagian yang ditekankan bisa orang, benda, waktu, atau tempat. That tidak boleh dihilangkan, terutama kalau yang ditekankan adalah pelakunya. Untuk orang, who juga boleh.',
      ex: [
        [
          "It was the cache that caused the bug.",
          "Cache-lah yang menyebabkan bug itu.",
        ],
        [
          "It was Pak Hendra who approved the budget.",
          "Pak Hendra-lah yang menyetujui anggaran itu.",
        ],
        [
          "It's the process that's broken, not the people.",
          "Yang rusak itu prosesnya, bukan orangnya.",
        ],
      ],
    },
    {
      t: "Kata negatif atau pembatas di depan → kata bantu + subjek",
      b: "Kalau never, rarely, seldom, little, not once, atau only then diletakkan di depan kalimat, urutannya menjadi seperti kalimat tanya: kata bantu dulu, baru subjek. Kalau kalimatnya tidak punya kata bantu, tambahkan do / does / did, dan kata kerjanya kembali ke V1.",
      ex: [
        [
          "Never have I seen such a mess.",
          "Belum pernah aku melihat kekacauan seperti ini.",
        ],
        [
          "Rarely do we get such useful feedback.",
          "Jarang sekali kami mendapat masukan seberguna itu.",
        ],
        [
          "Only then did I understand the problem.",
          "Baru saat itu aku memahami masalahnya.",
        ],
      ],
    },
    {
      t: "Not only … but (also) → inversi hanya di bagian pertama",
      b: "Not only di depan kalimat membuat bagian pertama terbalik (kata bantu + subjek). Bagian kedua setelah but memakai urutan biasa; also boleh ada atau tidak.",
      ex: [
        [
          "Not only is the service fast, but it is also cheap.",
          "Layanannya tidak hanya cepat, tapi juga murah.",
        ],
        [
          "Not only did Rina finish early, but she also helped the others.",
          "Rina tidak hanya selesai lebih awal, tapi juga membantu yang lain.",
        ],
      ],
    },
  ],
  traps: [
    [
      "It was the cache caused the bug.",
      "It was the cache that caused the bug.",
      "that tidak boleh dihilangkan",
    ],
    [
      "What do we need is a clear plan.",
      "What we need is a clear plan.",
      "setelah what → urutan biasa",
    ],
    [
      "What I need it is more time.",
      "What I need is more time.",
      "tanpa it setelah bagian what",
    ],
    [
      "Never I have seen such a mess.",
      "Never have I seen such a mess.",
      "kata bantu sebelum subjek",
    ],
    [
      "Rarely we get such feedback.",
      "Rarely do we get such feedback.",
      "tanpa kata bantu → tambah do",
    ],
    [
      "Only then did I understood.",
      "Only then did I understand.",
      "setelah did → V1",
    ],
  ],
  summary:
    "Cleft: What we need is … / It was Budi that … (that wajib). Inversi: kata negatif di depan + kata bantu + subjek (Never have I …, Rarely do we …, Only then did I …).",
  drill: [
    [
      "Yang kami butuhkan adalah lebih banyak waktu.",
      "What we need is more time.",
      "what + urutan biasa + is",
    ],
    [
      "Dewi-lah yang memimpin rapat kemarin.",
      "It was Dewi who led the meeting yesterday.",
      "it was … who / that",
    ],
    [
      "Hal yang paling aku suka dari kantor ini adalah suasananya.",
      "The thing I like most about this office is the atmosphere.",
      "the thing … is",
    ],
    [
      "Belum pernah aku sesibuk ini.",
      "Never have I been this busy.",
      "never + have + I",
    ],
    [
      "Jarang sekali Pak Joko datang terlambat.",
      "Seldom does Pak Joko arrive late.",
      "seldom + does + V1",
    ],
    [
      "Baru setelah itu kami sadar ada kesalahan.",
      "Only then did we realize there was a mistake.",
      "only then + did + V1",
    ],
  ],
  advanced: {
    title: "inversi lanjutan",
    steps: [
      {
        t: "No sooner … than / Hardly … when → baru saja … langsung …",
        b: "Untuk dua kejadian yang berurutan sangat cepat di masa lalu. Bagian pertama memakai inversi dengan had + V3. Pasangannya tetap: no sooner dengan than, hardly dengan when.",
        ex: [
          [
            "No sooner had I arrived than the meeting started.",
            "Baru saja aku tiba, rapatnya langsung dimulai.",
          ],
          [
            "Hardly had we sat down when the fire alarm went off.",
            "Baru saja kami duduk, alarm kebakaran langsung berbunyi.",
          ],
        ],
      },
      {
        t: "Under no circumstances / At no time → sama sekali tidak",
        b: "Larangan atau penegasan yang sangat kuat, sering dipakai di aturan dan surat resmi. Kalimatnya sudah negatif, jadi tidak perlu not lagi.",
        ex: [
          [
            "Under no circumstances should you share your password.",
            "Dalam keadaan apa pun, jangan bagikan kata sandimu.",
          ],
          [
            "At no time did we receive a warning.",
            "Tidak sekali pun kami menerima peringatan.",
          ],
        ],
      },
      {
        t: "Had I known / Were it not for → pengandaian formal tanpa if",
        b: "If boleh dihilangkan dengan membalik kata bantunya ke depan: had untuk andai dulu, were untuk khayalan sekarang, should untuk kemungkinan kecil.",
        ex: [
          [
            "Had I known, I would have come.",
            "Seandainya aku tahu, aku pasti datang.",
          ],
          [
            "Were it not for your help, we would be lost.",
            "Kalau bukan karena bantuanmu, kami pasti kebingungan.",
          ],
          [
            "Should you need anything, please call me.",
            "Kalau kamu butuh sesuatu, silakan telepon aku.",
          ],
        ],
      },
      {
        t: "Scarcely … when / Little did → baru saja … / sama sekali tidak",
        b: "Scarcely sama dengan hardly: had + subjek + V3, lalu when. Little did + subjek + V1 berarti sama sekali tidak tahu atau sadar, biasanya dengan know, realize, atau expect.",
        ex: [
          [
            "Scarcely had the policy taken effect when complaints began to arrive.",
            "Baru saja aturan itu berlaku, keluhan langsung berdatangan.",
          ],
          [
            "Little did we know that the shop would close a week later.",
            "Kami sama sekali tidak tahu tokonya akan tutup seminggu kemudian.",
          ],
        ],
      },
      {
        t: "Not until / Only by / Only when / Only after → baru … / hanya dengan …",
        b: "Bagian setelah not until atau only memakai urutan biasa. Inversinya ada di klausa utama: kata bantu (did, can, could, will) + subjek + V1.",
        ex: [
          [
            "Not until the audit was finished did we realize how much money was missing.",
            "Baru setelah audit selesai kami sadar berapa banyak uang yang hilang.",
          ],
          [
            "Only by working together can we meet the deadline.",
            "Hanya dengan bekerja sama kita bisa memenuhi tenggatnya.",
          ],
          [
            "Only after the CEO apologized did the workers return.",
            "Baru setelah direkturnya minta maaf, para pekerja kembali.",
          ],
        ],
      },
      {
        t: "So … that / Such was … that → begitu … sampai …",
        b: "Untuk menekankan seberapa kuat sesuatu dan akibatnya. So + kata sifat + was / were + subjek + that. Dengan kata kerja biasa: so + kata sifat atau adverbia + did + subjek + V1. Such was + kata benda + that berarti begitu besar … sampai.",
        ex: [
          [
            "So serious was the flooding that the airport was closed.",
            "Banjirnya begitu parah sampai bandaranya ditutup.",
          ],
          [
            "So quickly did the news spread that the minister had to respond that night.",
            "Beritanya menyebar begitu cepat sampai menterinya harus menanggapi malam itu.",
          ],
          [
            "Such was the demand that the tickets sold out in an hour.",
            "Peminatnya begitu banyak sampai tiketnya habis dalam satu jam.",
          ],
        ],
      },
    ],
    traps: [
      [
        "No sooner I had arrived than it started.",
        "No sooner had I arrived than it started.",
        "had sebelum subjek",
      ],
      [
        "Hardly had we sat down than the alarm rang.",
        "Hardly had we sat down when the alarm rang.",
        "hardly berpasangan dengan when",
      ],
      [
        "Under no circumstances you should not share it.",
        "Under no circumstances should you share it.",
        "should sebelum subjek, tanpa not",
      ],
      [
        "If had I known, I would have come.",
        "Had I known, I would have come.",
        "inversi → if dihilangkan",
      ],
      [
        "Not until the audit was finished we realized the loss.",
        "Not until the audit was finished did we realize the loss.",
        "inversi di klausa utama: did + subjek + V1",
      ],
      [
        "So serious the flooding was that the airport closed.",
        "So serious was the flooding that the airport closed.",
        "was sebelum subjek",
      ],
    ],
  },
};

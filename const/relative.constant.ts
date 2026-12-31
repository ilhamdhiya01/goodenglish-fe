import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Klausa relatif": who, which, that, where, whose.
export const REL_TABLE: LookupTable = {
  title: "Tabel ringkas · kata penghubung klausa relatif",
  note: 'Semuanya berarti "yang" (atau "tempat") dalam bahasa Indonesia. Pilih menurut kata benda yang dijelaskan: orang, benda, atau tempat.',
  cols: ["Untuk", "Contoh"],
  rows: [
    ["who", "orang", "The man who called you is my boss."],
    ["which", "benda, hewan", "The laptop which I bought is fast."],
    [
      "that",
      "orang atau benda (tanpa koma)",
      "The bus that goes to Bogor is full.",
    ],
    [
      "where",
      "tempat (di mana sesuatu terjadi)",
      "This is the café where we met.",
    ],
    ["whose", "milik orang/benda itu", "She is the girl whose bag was stolen."],
  ],
};

export const REL_DETAIL: Detail = {
  label: "KLAUSA RELATIF",
  title: 'Satu kata "yang", beberapa pilihan',
  idea: 'Bahasa Indonesia cukup memakai "yang" untuk orang, benda, maupun hal apa pun. Bahasa Inggris memilih katanya menurut kata benda yang dijelaskan: who untuk orang, which untuk benda, where untuk tempat. That bisa menggantikan who dan which, dan kalau kata benda itu objek, kata "yang"-nya boleh dihilangkan sama sekali.',
  steps: [
    {
      t: "Orang → who",
      b: 'Taruh who tepat setelah kata benda orang yang dijelaskan. Kata kerja sesudahnya mengikuti kata benda itu: the man who works, the people who work. Jangan pakai what untuk "yang".',
      ex: [
        [
          "The woman who lives next door is a nurse.",
          "Perempuan yang tinggal di sebelah adalah perawat.",
        ],
        [
          "I have a friend who works in Surabaya.",
          "Aku punya teman yang bekerja di Surabaya.",
        ],
        [
          "The students who passed the test got a certificate.",
          "Siswa yang lulus tes mendapat sertifikat.",
        ],
      ],
    },
    {
      t: "Benda dan hewan → which atau that",
      b: "Untuk benda dan hewan pakai which atau that; keduanya benar dan that lebih sering dipakai dalam percakapan. That juga boleh untuk orang (the man that called), tapi who untuk benda selalu salah.",
      ex: [
        [
          "The phone which I bought last week is broken.",
          "HP yang kubeli minggu lalu rusak.",
        ],
        [
          "This is the bus that goes to the airport.",
          "Ini bus yang pergi ke bandara.",
        ],
        [
          "We have a cat which sleeps all day.",
          "Kami punya kucing yang tidur seharian.",
        ],
      ],
    },
    {
      t: "Tempat → where (= di tempat itu)",
      b: 'Where dipakai kalau artinya "tempat ... terjadi": setelah where ada subjek dan kata kerja lengkap (where we met). Kalau tempat itu sendiri yang melakukan sesuatu, pakai which/that: the mall which opened last week.',
      ex: [
        [
          "This is the restaurant where we had lunch.",
          "Ini restoran tempat kami makan siang.",
        ],
        [
          "Bandung is the city where I grew up.",
          "Bandung adalah kota tempat aku dibesarkan.",
        ],
        [
          "The mall which opened last week is always crowded.",
          "Mal yang buka minggu lalu selalu ramai.",
        ],
      ],
    },
    {
      t: "Kata benda sebagai objek → that/who/which boleh hilang",
      b: "Kalau setelah kata penghubung langsung ada subjek baru (I, she, we, ...), kata benda tadi adalah objek, dan who/which/that boleh dihilangkan: the book I read. Kalau langsung ada kata kerja, kata penghubungnya wajib ada. Jangan menambah it/him di ujung klausa.",
      ex: [
        [
          "The book I read was very good.",
          "Buku yang kubaca sangat bagus (= the book that I read).",
        ],
        [
          "The man we met yesterday is Dina's uncle.",
          "Laki-laki yang kami temui kemarin adalah paman Dina.",
        ],
        [
          "The man who helped us is Dina's uncle.",
          "Laki-laki yang menolong kami adalah paman Dina (who wajib ada).",
        ],
      ],
    },
  ],
  traps: [
    [
      "The man what called you is my boss.",
      "The man who called you is my boss.",
      '"yang" untuk orang → who, bukan what',
    ],
    [
      "The laptop who I bought is fast.",
      "The laptop which I bought is fast.",
      "benda → which/that, bukan who",
    ],
    [
      "This is the café which we met.",
      "This is the café where we met.",
      "tempat terjadinya sesuatu → where",
    ],
    [
      "The book that I read it was good.",
      "The book that I read was good.",
      "jangan ulangi objek dengan it",
    ],
    [
      "The man helped us is Dina's uncle.",
      "The man who helped us is Dina's uncle.",
      "langsung kata kerja → who wajib ada",
    ],
    [
      "The people who lives here are friendly.",
      "The people who live here are friendly.",
      "kata kerja ikut kata bendanya: people → live",
    ],
  ],
  summary:
    "Orang → who, benda → which, keduanya boleh that; tempat terjadinya sesuatu → where. Kalau setelahnya ada subjek baru, kata penghubungnya boleh hilang (the book I read).",
  drill: [
    [
      "Perempuan yang bekerja di bank itu tetanggaku.",
      "The woman who works at the bank is my neighbor.",
      "orang → who",
    ],
    [
      "Ini kunci yang membuka pintu depan.",
      "This is the key which opens the front door.",
      "benda → which/that",
    ],
    [
      "Itu hotel tempat kami menginap tahun lalu.",
      "That is the hotel where we stayed last year.",
      "tempat → where",
    ],
    [
      "Film yang kami tonton semalam membosankan.",
      "The film we watched last night was boring.",
      "objek → that boleh hilang",
    ],
    [
      "Aku kenal orang yang bisa memperbaiki AC-mu.",
      "I know someone who can fix your air conditioner.",
      "orang → who",
    ],
    [
      "Kafe yang baru buka di dekat kantor itu enak.",
      "The café that just opened near the office is good.",
      "tempat sebagai pelaku → which/that",
    ],
  ],
  advanced: {
    title: "whose dan klausa dengan koma",
    steps: [
      {
        t: "Milik → whose + kata benda",
        b: 'Whose berarti "yang ... -nya": the man whose car (laki-laki yang mobilnya). Setelah whose selalu ada kata benda. Jangan tulis who\'s, karena itu berarti who is.',
        ex: [
          [
            "She is the colleague whose laptop was stolen.",
            "Dia rekan kerja yang laptopnya dicuri.",
          ],
          [
            "I met a man whose son studies in Yogyakarta.",
            "Aku bertemu laki-laki yang anaknya kuliah di Yogyakarta.",
          ],
        ],
      },
      {
        t: "Keterangan tambahan → pakai koma, tanpa that",
        b: 'Kalau kata bendanya sudah jelas (nama orang, kota, "ibuku") dan keterangannya hanya tambahan, apit klausanya dengan koma. Di sini hanya who/whom dan which yang boleh; that tidak pernah dipakai setelah koma, dan kata penghubungnya tidak boleh dihilangkan.',
        ex: [
          [
            "My mother, who lives in Medan, calls me every day.",
            "Ibuku, yang tinggal di Medan, meneleponku setiap hari.",
          ],
          [
            "Bali, which is famous for its beaches, gets many tourists.",
            "Bali, yang terkenal dengan pantainya, didatangi banyak turis.",
          ],
        ],
      },
      {
        t: "Which untuk seluruh kalimat sebelumnya",
        b: 'Setelah koma, which bisa menunjuk seluruh kejadian sebelumnya, bukan satu kata benda. Artinya "dan hal itu ...". Jangan pakai what atau that di posisi ini.',
        ex: [
          [
            "He arrived late again, which made the manager angry.",
            "Dia terlambat lagi, dan itu membuat manajernya marah.",
          ],
          [
            "The meeting was cancelled, which gave us more time.",
            "Rapatnya dibatalkan, sehingga kami punya lebih banyak waktu.",
          ],
        ],
      },
    ],
    traps: [
      [
        "The man who's car was stolen called the police.",
        "The man whose car was stolen called the police.",
        "milik → whose (who's = who is)",
      ],
      [
        "My father, that works in Jakarta, is coming home.",
        "My father, who works in Jakarta, is coming home.",
        "setelah koma → who/which, bukan that",
      ],
      [
        "Surabaya, I visited last month, is very hot.",
        "Surabaya, which I visited last month, is very hot.",
        "setelah koma → kata penghubung tidak boleh hilang",
      ],
      [
        "She passed the exam, what surprised everyone.",
        "She passed the exam, which surprised everyone.",
        "menunjuk seluruh kalimat → which",
      ],
    ],
  },
};

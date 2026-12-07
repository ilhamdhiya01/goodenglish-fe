import type { TenseCard } from "@/lib/types/grammar.types";

// Halaman Tense: delapan tense, satu struktur. Empat pertama = "Mulai dari sini".
export const CORE_COUNT = 4;

export const TENSES: TenseCard[] = [
  {
    name: "Present Simple",
    k: "Biasanya …, memang begitu",
    inti: '"Biasanya …" atau "memang begitu". Hal yang berulang atau selalu benar, bukan yang lagi terjadi sekarang.',
    uses: [
      [
        "Kebiasaan",
        "every day, usually, always, never",
        "I usually take the bus to work.",
        "Aku biasanya naik bus ke kantor.",
      ],
      [
        "Fakta, memang begitu",
        "",
        "She lives in Bandung.",
        "Dia (pr) tinggal di Bandung.",
      ],
      [
        "Jadwal tetap",
        "at nine, on Friday",
        "The train leaves at nine.",
        "Keretanya berangkat jam sembilan.",
      ],
    ],
    forms: [
      ["S + V1 (he / she / it: V1 + s)", "She works on Saturdays."],
      ["S + don't / doesn't + V1", "She doesn't work on Sundays."],
      ["Do / Does + S + V1?", "Does she work here?"],
    ],
    note: "he / she / it → V1 + s, doesn't, Does. Setelah doesn't dan does, kata kerja kembali ke bentuk dasar.",
    cmp: [
      "I work from home.",
      "Aku (biasanya) kerja dari rumah.",
      "I'm working from home.",
      "Aku lagi kerja dari rumah (sekarang).",
    ],
    traps: [
      ["She work here.", "She works here.", "he / she / it → kata kerja + s"],
      [
        "She doesn't works.",
        "She doesn't work.",
        "setelah doesn't → bentuk dasar",
      ],
    ],
  },
  {
    name: "Present Continuous",
    k: "Lagi …",
    inti: '"Lagi …". Sedang berjalan sekarang, atau cuma sementara di periode ini.',
    uses: [
      [
        "Lagi terjadi sekarang",
        "now, right now, at the moment",
        "I'm cooking right now.",
        "Aku sedang masak sekarang.",
      ],
      [
        "Sementara, periode ini saja",
        "this week, these days",
        "I'm working from home this week.",
        "Aku kerja dari rumah minggu ini.",
      ],
      [
        "Sudah janjian",
        "tomorrow, tonight",
        "I'm meeting him tomorrow.",
        "Aku ketemu dia (lk) besok (sudah janjian).",
      ],
    ],
    forms: [
      ["S + am / is / are + V-ing", "She is cooking."],
      ["S + am / is / are + not + V-ing", "She isn't cooking."],
      ["Am / Is / Are + S + V-ing?", "Is she cooking?"],
    ],
    note: "I → am · he / she / it → is · you / we / they → are.",
    cmp: [
      "She cooks every day.",
      "Dia (pr) masak tiap hari.",
      "She's cooking.",
      "Dia (pr) lagi masak.",
    ],
    traps: [
      ["I cooking now.", "I'm cooking now.", "wajib ada am / is / are"],
      [
        "I'm wanting a coffee.",
        "I want a coffee.",
        "want, like, know, need tidak dipakai dalam bentuk -ing",
      ],
    ],
  },
  {
    name: "Past Simple",
    k: "Tadi …, kemarin …, dulu …",
    inti: '"Tadi …", "kemarin …", "dulu …". Sudah selesai, dan kapan terjadinya jelas.',
    uses: [
      [
        "Kejadian yang sudah selesai",
        "yesterday, last night, two days ago",
        "I met her two days ago.",
        "Aku bertemu dia (pr) dua hari lalu.",
      ],
      [
        "Keadaan dulu",
        "in 2019, when I was a kid",
        "We lived in Bandung when I was a kid.",
        "Kami tinggal di Bandung waktu aku kecil.",
      ],
      [
        "Cerita berurutan",
        "then, after that",
        "I got up, had breakfast, then left.",
        "Aku bangun, sarapan, lalu berangkat.",
      ],
    ],
    forms: [
      ["S + V2", "She called me last night."],
      ["S + didn't + V1", "She didn't call me."],
      ["Did + S + V1?", "Did she call you?"],
    ],
    note: "V2 = kata kerja + ed, atau bentuk tak beraturan (go → went). Dengan be: was / were, tanpa did.",
    cmp: [
      "I lived in Bandung for two years.",
      "Dulu dua tahun di Bandung (sekarang tidak).",
      "I've lived in Bandung for two years.",
      "Sudah dua tahun di Bandung (masih).",
    ],
    traps: [
      ["I didn't went.", "I didn't go.", "setelah didn't → bentuk dasar"],
      [
        "I go to Bali last year.",
        "I went to Bali last year.",
        "last year → V2",
      ],
    ],
  },
  {
    name: "Future: will & going to",
    k: "Mau …, nanti …",
    inti: '"Mau …" atau "nanti …". Going to kalau sudah direncanakan, will kalau baru diputuskan saat itu.',
    uses: [
      [
        "Sudah direncanakan → going to",
        "tomorrow, next week",
        "I'm going to visit my parents next week.",
        "Aku mau mengunjungi orang tuaku minggu depan.",
      ],
      [
        "Baru diputuskan, janji → will",
        "later, soon",
        "I'll help you.",
        "Aku bantu (diputuskan sekarang).",
      ],
      [
        "Menebak → will",
        "I think, probably",
        "I think it will rain.",
        "Kayaknya bakal hujan.",
      ],
    ],
    forms: [
      [
        "S + will + V1 · S + am / is / are + going to + V1",
        "I'll call you. · I'm going to call you.",
      ],
      [
        "S + won't + V1 · S + am / is / are + not + going to + V1",
        "I won't be late. · I'm not going to wait.",
      ],
      [
        "Will + S + V1? · Am / Is / Are + S + going to + V1?",
        "Will you come? · Are you going to come?",
      ],
    ],
    note: "will tidak berubah untuk semua subjek. Setelah will dan going to selalu bentuk dasar.",
    cmp: [
      "I'm going to call her.",
      "Aku memang mau telepon dia (sudah niat).",
      "I'll call her.",
      "Oke, nanti kutelepon (baru diputuskan).",
    ],
    traps: [
      [
        "I going to call you.",
        "I'm going to call you.",
        "going to wajib didahului am / is / are",
      ],
      ["I will to call you.", "I will call you.", "setelah will tanpa to"],
    ],
  },
  {
    name: "Present Perfect",
    k: "Sudah …, pernah … (tanpa bilang kapan)",
    inti: '"Sudah …" atau "pernah …", tanpa bilang kapan. Yang penting akibatnya sekarang.',
    uses: [
      [
        "Pernah / belum pernah",
        "ever, never",
        "Have you ever been to Bali?",
        "Kamu pernah ke Bali?",
      ],
      [
        "Baru saja, sudah, belum",
        "just, already, yet",
        "I've already eaten.",
        "Aku sudah makan (sekarang kenyang).",
      ],
      [
        "Dari dulu sampai sekarang",
        "for, since",
        "I've worked here since 2020.",
        "Aku kerja di sini sejak 2020 (sampai sekarang).",
      ],
    ],
    forms: [
      ["S + have / has + V3", "She has finished her homework."],
      ["S + haven't / hasn't + V3", "She hasn't finished yet."],
      ["Have / Has + S + V3?", "Has she finished?"],
    ],
    note: "I / you / we / they → have · he / she / it → has. for + lamanya (for two years) · since + titik mulainya (since 2020).",
    cmp: [
      "I've lost my keys.",
      "Kunciku hilang (sampai sekarang belum ketemu).",
      "I lost my keys yesterday.",
      "Kunciku hilang kemarin (cerita kemarin).",
    ],
    traps: [
      ["She have finished.", "She has finished.", "he / she / it → has"],
      [
        "I work here since 2020.",
        "I've worked here since 2020.",
        "since sampai sekarang → have + V3",
      ],
    ],
  },
  {
    name: "Past Continuous",
    k: "Waktu itu lagi …",
    inti: '"Waktu itu lagi …". Kegiatan yang sedang berjalan di masa lalu, sering terpotong kejadian lain.',
    uses: [
      [
        "Lagi …, tiba-tiba …",
        "when, while",
        "I was cooking when she called.",
        "Aku sedang masak waktu dia (pr) menelepon.",
      ],
      [
        "Jam segitu lagi …",
        "at eight, at that time",
        "At eight I was still working.",
        "Jam delapan aku masih kerja.",
      ],
      [
        "Dua kegiatan barengan",
        "while",
        "While I was reading, he was watching TV.",
        "Sementara aku membaca, dia (lk) menonton TV.",
      ],
    ],
    forms: [
      ["S + was / were + V-ing", "They were waiting outside."],
      ["S + wasn't / weren't + V-ing", "They weren't waiting."],
      ["Was / Were + S + V-ing?", "Were they waiting?"],
    ],
    note: "I / he / she / it → was · you / we / they → were. Kejadian yang memotong pakai past simple.",
    cmp: [
      "I cooked.",
      "Aku masak (selesai).",
      "I was cooking.",
      "Waktu itu aku lagi masak.",
    ],
    traps: [
      [
        "While I was cook, he arrived.",
        "While I was cooking, he arrived.",
        "was / were + V-ing",
      ],
      [
        "I was knowing the answer.",
        "I knew the answer.",
        "know tidak dipakai dalam bentuk -ing",
      ],
    ],
  },
  {
    name: "Present Perfect Continuous",
    k: "Sudah … dari tadi, sudah … selama …",
    inti: '"Sudah … dari tadi". Mulai dulu, sekarang masih jalan; yang ditekankan lamanya.',
    uses: [
      [
        "Sudah berapa lama",
        "for, since, how long",
        "I've been waiting for 30 minutes.",
        "Aku sudah menunggu 30 menit (masih menunggu).",
      ],
      [
        "Akhir-akhir ini",
        "lately, recently, all day",
        "She's been working a lot lately.",
        "Dia (pr) banyak kerja akhir-akhir ini.",
      ],
      [
        "Baru berhenti, bekasnya kelihatan",
        "",
        "I'm tired. I've been running.",
        "Aku capek. Tadi habis lari.",
      ],
    ],
    forms: [
      ["S + have / has + been + V-ing", "He has been studying all day."],
      ["S + haven't / hasn't + been + V-ing", "He hasn't been sleeping well."],
      ["Have / Has + S + been + V-ing?", "Have you been waiting long?"],
    ],
    note: "Menekankan hasil → present perfect (I've read the book). Menekankan lamanya → continuous (I've been reading for two hours).",
    cmp: [
      "I've read the book.",
      "Bukunya sudah kubaca (selesai).",
      "I've been reading the book.",
      "Aku baca buku itu dari tadi (belum selesai).",
    ],
    traps: [
      [
        "I've been knowing him for years.",
        "I've known him for years.",
        "know tidak dipakai dalam bentuk -ing",
      ],
      [
        "I've been waiting since two hours.",
        "I've been waiting for two hours.",
        "lamanya → for · titik mulainya → since",
      ],
    ],
  },
  {
    name: "Past Perfect",
    k: "Sudah … duluan",
    inti: '"Sudah … duluan". Dari dua kejadian di masa lalu, ini yang terjadi lebih dulu.',
    uses: [
      [
        "Sudah terjadi sebelum kejadian lain",
        "when, by the time, already",
        "When I arrived, the movie had already started.",
        "Waktu aku sampai, filmnya sudah mulai.",
      ],
      [
        "Alasan dari kejadian lampau",
        "because",
        "I was tired because I hadn't slept well.",
        "Aku capek karena tidurku kurang nyenyak.",
      ],
      [
        "Sebelum itu belum pernah",
        "before, never",
        "I had never seen snow before that trip.",
        "Aku belum pernah lihat salju sebelum perjalanan itu.",
      ],
    ],
    forms: [
      ["S + had + V3", "She had left before I called."],
      ["S + hadn't + V3", "She hadn't left yet."],
      ["Had + S + V3?", "Had she left?"],
    ],
    note: "had sama untuk semua subjek. Kalau urutannya sudah jelas dari before / after, past simple saja juga boleh.",
    cmp: [
      "When I arrived, she left.",
      "Aku sampai, lalu dia (pr) pergi.",
      "When I arrived, she had left.",
      "Waktu aku sampai, dia (pr) sudah pergi duluan.",
    ],
    traps: [
      [
        "The meeting already started when I arrived.",
        "The meeting had already started when I arrived.",
        "lebih dulu dari arrived → had + V3",
      ],
      ["I had went home.", "I had gone home.", "setelah had → V3"],
    ],
  },
];

import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Question tag": question tags, ellipsis, dan jawaban pendek.
export const TAG_TABLE: LookupTable = {
  title: "Tabel ringkas · kalimat dan tagnya",
  note: "Kalimat positif → tag negatif, kalimat negatif → tag positif. Tag memakai kata bantu kalimatnya dan kata ganti subjeknya.",
  cols: ["Kalimat", "Tag", "Contoh"],
  rows: [
    ["Be", "It is …", "isn't it?", "It's hot today, isn't it?"],
    [
      "Tanpa kata bantu",
      "She works … / You went …",
      "doesn't she? / didn't you?",
      "You went to Bali, didn't you?",
    ],
    [
      "Have (perfect)",
      "You've …",
      "haven't you?",
      "You've met Dani, haven't you?",
    ],
    ["Modal, negatif", "He can't …", "can he?", "He can't swim, can he?"],
    ["I'm", "I'm …", "aren't I?", "I'm late, aren't I?"],
    ["Ajakan", "Let's …", "shall we?", "Let's go, shall we?"],
    ["Perintah", "Close …", "will you?", "Close the door, will you?"],
    [
      "There is",
      "There's …",
      "isn't there?",
      "There's a problem, isn't there?",
    ],
  ],
};

export const TAG_DETAIL: Detail = {
  label: "QUESTION TAG",
  title: "Kan? yang mengikuti kalimatnya",
  idea: 'Bahasa Indonesia cukup menempelkan "kan?" atau "ya?" di kalimat apa saja. Bahasa Inggris punya ekor pertanyaan (question tag) yang ikut berubah: memakai kata bantu dan subjek kalimatnya, dengan arah positif-negatif yang dibalik. Isn\'t it? bukan "kan?" untuk semua kalimat.',
  steps: [
    {
      t: "Positif → tag negatif, negatif → tag positif",
      b: "Tag selalu membalik arah kalimatnya. Kalimat positif diberi tag negatif (singkatan n't), kalimat negatif diberi tag positif. Subjek di tag selalu kata ganti: Rina jadi she, the meeting jadi it.",
      ex: [
        ["It's really hot today, isn't it?", "Hari ini panas sekali, ya?"],
        ["You don't eat pork, do you?", "Kamu tidak makan babi, kan?"],
        ["Rina is from Bandung, isn't she?", "Rina dari Bandung, kan?"],
      ],
    },
    {
      t: "Kata bantu yang sama; tanpa kata bantu → do / does / did",
      b: "Kalau kalimatnya punya be, have, atau modal (can, will, should), kata itulah yang dipakai di tag. Kalau tidak ada kata bantu, pakai do, does, atau did sesuai subjek dan waktunya.",
      ex: [
        ["You've met Dani, haven't you?", "Kamu sudah kenal Dani, kan?"],
        ["Sari can drive, can't she?", "Sari bisa menyetir, kan?"],
        ["Budi works from home, doesn't he?", "Budi kerja dari rumah, kan?"],
        [
          "You went to the meeting, didn't you?",
          "Kamu datang ke rapat itu, kan?",
        ],
      ],
    },
    {
      t: "Bentuk khusus: I'm, let's, perintah, never",
      b: "I'm … memakai aren't I?, bukan amn't I. Ajakan let's memakai shall we?. Kalimat perintah memakai will you? (lebih halus: would you? atau could you?). Never, nothing, dan nobody sudah negatif, jadi tagnya positif; nobody dan everyone memakai they.",
      ex: [
        ["I'm next, aren't I?", "Giliranku berikutnya, kan?"],
        ["Let's order some martabak, shall we?", "Kita pesan martabak, yuk?"],
        ["Close the window, will you?", "Tolong tutup jendelanya, ya?"],
        [
          "He never drinks coffee, does he?",
          "Dia (lk) tidak pernah minum kopi, kan?",
        ],
      ],
    },
    {
      t: "Nada: turun minta setuju, naik benar-benar bertanya",
      b: "Kalimatnya bisa sama persis; artinya ditentukan oleh nada di tag. Nada turun berarti kamu sudah yakin dan hanya minta persetujuan. Nada naik berarti kamu benar-benar tidak tahu jawabannya.",
      ex: [
        [
          "It's Friday, isn't it? ↘",
          "Hari ini Jumat, ya (aku yakin, minta setuju).",
        ],
        [
          "The meeting is at two, isn't it? ↗",
          "Rapatnya jam dua, kan? (aku tidak yakin)",
        ],
      ],
    },
  ],
  traps: [
    [
      "You like it, isn't it?",
      "You like it, don't you?",
      "tag ikut subjek dan kata bantu",
    ],
    [
      "You didn't forget, didn't you?",
      "You didn't forget, did you?",
      "kalimat negatif → tag positif",
    ],
    [
      "She works here, isn't she?",
      "She works here, doesn't she?",
      "tanpa kata bantu → does",
    ],
    ["I'm late, amn't I?", "I'm late, aren't I?", "I'm → aren't I"],
    ["Let's go, don't we?", "Let's go, shall we?", "let's → shall we"],
    [
      "He never calls, doesn't he?",
      "He never calls, does he?",
      "never sudah negatif → tag positif",
    ],
  ],
  summary:
    "Positif → tag negatif, negatif → tag positif, dengan kata bantu dan kata ganti subjek kalimatnya (tanpa kata bantu → do / does / did). I'm → aren't I, let's → shall we, perintah → will you.",
  drill: [
    [
      "Kamu sudah pernah ke Jogja, kan?",
      "You've been to Jogja, haven't you?",
      "have → haven't",
    ],
    [
      "Dia (pr) kerja di bank, kan?",
      "She works at a bank, doesn't she?",
      "tanpa kata bantu → does",
    ],
    [
      "Kamu tidak marah, kan?",
      "You aren't angry, are you?",
      "negatif → tag positif",
    ],
    [
      "Budi tidak datang kemarin, kan?",
      "Budi didn't come yesterday, did he?",
      "didn't → did",
    ],
    ["Aku benar, kan?", "I'm right, aren't I?", "I'm → aren't I"],
    [
      "Kita makan siang dulu, yuk?",
      "Let's have lunch first, shall we?",
      "let's → shall we",
    ],
  ],
  advanced: {
    title: "ellipsis dan jawaban pendek",
    steps: [
      {
        t: "Ellipsis: buang kata yang sudah jelas",
        b: "Dalam obrolan santai, subjek dan kata bantu di awal sering dibuang kalau sudah jelas dari konteks. Bentuk kata kerjanya tetap seperti kalimat lengkapnya: That sounds good → Sounds good (tetap -s). Pakai hanya di situasi santai, bukan di email resmi.",
        ex: [
          ["Want some? (= Do you want some?)", "Mau?"],
          ["Sounds good. (= That sounds good.)", "Oke, boleh."],
          ["Almost done. (= I'm almost done.)", "Hampir selesai."],
        ],
      },
      {
        t: "Aku juga: So do I / Neither do I",
        b: "Untuk setuju dengan kalimat positif, pakai so + kata bantu + subjek; untuk kalimat negatif, pakai neither + kata bantu + subjek. Kata bantunya mengikuti kalimat lawan bicara (am, do, did, have, can). Versi santainya Me too dan Me neither.",
        ex: [
          ["A: I love durian. B: So do I.", "A: Aku suka durian. B: Aku juga."],
          ["A: I'm tired. B: So am I.", "A: Aku capek. B: Aku juga."],
          [
            "A: I can't swim. B: Neither can I.",
            "A: Aku tidak bisa berenang. B: Aku juga tidak.",
          ],
          [
            "A: Rina went to Bali. B: So did Dewi.",
            "A: Rina pergi ke Bali. B: Dewi juga.",
          ],
        ],
      },
      {
        t: "Jawaban pendek: I think so, I hope not, I'm afraid not",
        b: "So dan not menggantikan seluruh jawaban, jadi kalimatnya tidak perlu diulang. I think so / I don't think so untuk dugaan, I hope so / I hope not untuk harapan, I'm afraid so / I'm afraid not untuk kabar buruk yang disampaikan dengan sopan.",
        ex: [
          [
            "A: Will it rain? B: I hope not.",
            "A: Bakal hujan? B: Mudah-mudahan tidak.",
          ],
          [
            "A: Is Pak Hadi coming? B: I don't think so.",
            "A: Pak Hadi datang? B: Kayaknya tidak.",
          ],
          [
            "A: Did we get the contract? B: I'm afraid not.",
            "A: Kita dapat kontraknya? B: Sayangnya tidak.",
          ],
        ],
      },
    ],
    traps: [
      [
        "A: I'm tired. B: So do I.",
        "A: I'm tired. B: So am I.",
        "ikut kata bantu: am",
      ],
      [
        "A: I can't come. B: Neither can't I.",
        "A: I can't come. B: Neither can I.",
        "neither sudah negatif",
      ],
      ["I think yes.", "I think so.", "jawaban pendek → so"],
      ["I hope no.", "I hope not.", "jawaban pendek negatif → not"],
    ],
  },
};

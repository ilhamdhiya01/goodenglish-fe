import type { WritingIbt } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 2, Writing: no. 1–10 Build a Sentence, 11 email, 12 diskusi.

export const W: WritingIbt = {
  susun: [
    {
      no: 1,
      tanya: "Where did you get that ladder?",
      potongan: [
        "I",
        "borrowed it",
        "from a woman",
        "who",
        "lives across",
        "the hall",
      ],
      acak: [3, 5, 1, 4, 0, 2],
      akhir: ".",
      bahas:
        "“Who lives across the hall” menerangkan “a woman”, jadi letaknya tepat sesudahnya. Di sini “who” tidak boleh dihilangkan, karena menjadi subjek dari “lives”.",
    },
    {
      no: 2,
      tanya: "I'll never finish this grant report by Wednesday.",
      potongan: [
        "the deadline",
        "has just",
        "been",
        "pushed back",
        "to Friday",
      ],
      acak: [3, 1, 4, 0, 2],
      akhir: ".",
      bahas:
        "Batas waktunya diundur orang, jadi kalimatnya pasif: “has been + bentuk ketiga”. “Just” ada sesudah “has” dan berarti baru saja.",
    },
    {
      no: 3,
      tanya: "New employee orientation is in the Fulton Building on Monday.",
      potongan: ["did they", "say which", "entrance", "we", "should use"],
      acak: [2, 4, 1, 3, 0],
      akhir: "?",
      bahas:
        "Ini pertanyaan tidak langsung. Sesudah “say which entrance”, urutannya seperti kalimat biasa: “we should use”, bukan “should we use”.",
    },
    {
      no: 4,
      tanya: "You look exhausted. Didn't you sleep on the overnight train?",
      potongan: [
        "I",
        "should have",
        "booked a seat",
        "farther",
        "away from",
        "the doors",
      ],
      acak: [4, 1, 3, 5, 0, 2],
      akhir: ".",
      bahas:
        "“Should have + bentuk ketiga” dipakai untuk menyesali hal yang sudah lewat: “should have booked” = seharusnya aku memesan, tetapi kenyataannya tidak. “Farther away from the doors” menerangkan “a seat”, jadi letaknya tepat sesudahnya.",
    },
    {
      no: 5,
      tanya: "Why hasn't Marcus left the lab yet?",
      potongan: [
        "he",
        "has to",
        "wait for",
        "the last sample",
        "to cool",
        "down",
      ],
      acak: [1, 4, 2, 0, 5, 3],
      akhir: ".",
      bahas:
        "Polanya “wait for + benda + to + kata kerja”: menunggu sampai benda itu melakukan sesuatu. Yang mendingin (“cool down”) adalah sampelnya, bukan Marcus.",
    },
    {
      no: 6,
      tanya: "I finally sent in my application for the design internship.",
      potongan: [
        "how long",
        "does it usually",
        "take them",
        "to make",
        "a decision",
      ],
      acak: [3, 0, 4, 2, 1],
      akhir: "?",
      bahas:
        "Untuk menanyakan lama waktu, polanya “how long does it take + orang + to + kata kerja”. “Usually” ada sesudah “it” dan sebelum “take”.",
    },
    {
      no: 7,
      tanya: "Do you want to try that noodle place by the station?",
      potongan: ["I", "have been", "wanting to", "go there since", "it opened"],
      acak: [2, 4, 0, 3, 1],
      akhir: ".",
      bahas:
        "“Have been + -ing” dipakai untuk hal yang mulai dulu dan masih berlangsung. “Since it opened” menyebut kapan mulainya, jadi kata kerjanya bentuk lampau.",
    },
    {
      no: 8,
      tanya: "The staff meeting should be over by four thirty.",
      potongan: [
        "would it",
        "be",
        "okay if",
        "I left",
        "a few",
        "minutes early",
      ],
      acak: [4, 2, 5, 1, 3, 0],
      akhir: "?",
      bahas:
        "“Would it be okay if I + bentuk lampau” adalah cara sopan untuk meminta izin. “Left” di sini tidak berarti sudah terjadi; bentuk lampau hanya membuatnya lebih halus.",
    },
    {
      no: 9,
      tanya: "Did you manage to get tickets for the comedy show?",
      potongan: [
        "they",
        "had already",
        "sold out by",
        "the time",
        "I reached",
        "the front",
        "of the line",
      ],
      acak: [5, 2, 6, 0, 4, 1, 3],
      akhir: ".",
      bahas:
        "Tiketnya habis lebih dulu, jadi dipakai “had + bentuk ketiga”. Kejadian sesudahnya memakai bentuk lampau biasa: “by the time I reached” berarti ketika aku sampai.",
    },
    {
      no: 10,
      tanya: "How did the training on the new software go?",
      potongan: [
        "what surprised",
        "me most",
        "was how quickly",
        "everyone",
        "learned",
        "to use it",
      ],
      acak: [3, 5, 0, 2, 4, 1],
      akhir: ".",
      bahas:
        "“What surprised me most” (hal yang paling mengejutkanku) menjadi subjek, lalu “was” menghubungkannya dengan isinya. Sesudah “how quickly”, urutannya seperti kalimat biasa: “everyone learned”.",
    },
  ],
  email: {
    situasi:
      "Last Saturday you went on a day trip with the campus hiking club. After you got home, you realized that you had left your jacket on the club's bus. You enjoyed the trip, and you want to join the next one.",
    perintah:
      "Write an email to Ms. Whitlock, who organizes trips for the club. In your email, do the following:",
    poin: [
      "Describe the jacket and explain where you left it",
      "Suggest a way for you to get it back",
      "Ask for a place on the next trip",
    ],
    kepada: "Ms. Whitlock",
    subjek: "Jacket left on the bus",
  },
  diskusi: {
    kelas: "business",
    dosen: {
      nama: "Dr. Halvorsen",
      teks: "Today I want to talk about how small stores compete with large chains. Once rent and wages are paid, most owners have little money left, so they must choose carefully. Should a small store spend more of that money on customer service or on advertising? What is your view, and why?",
    },
    siswa: [
      {
        nama: "Camille",
        teks: "I would put the money into service. My favorite shoe store never advertises, but the staff remember my size and tell me when something will not last. I have sent at least five friends there, and that cost the owner nothing.",
      },
      {
        nama: "Andre",
        teks: "Good service only helps people who have already walked in. A new store on a quiet street could have the kindest staff and still be empty. I think owners need advertising first, because nobody can recommend a place they have never heard of.",
      },
    ],
  },
};

import type { WritingIbt } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 1, Writing: no. 1–10 Build a Sentence, 11 email, 12 diskusi.

export const W: WritingIbt = {
  susun: [
    {
      no: 1,
      tanya: "Can we move this table into the back room?",
      potongan: ["it is", "too wide", "to fit", "through", "the door"],
      acak: [3, 1, 4, 0, 2],
      akhir: ".",
      bahas:
        "Polanya “too + kata sifat + to + kata kerja”: “too wide to fit” berarti terlalu lebar sehingga tidak muat. “Through the door” menjelaskan muat lewat mana.",
    },
    {
      no: 2,
      tanya: "How are you liking the new office?",
      potongan: ["it gets", "a lot more", "sunlight than", "our old", "one"],
      acak: [2, 4, 0, 3, 1],
      akhir: ".",
      bahas:
        "Perbandingan jumlah memakai “more + kata benda + than”: “more sunlight than our old one”. “A lot” di depan “more” berarti jauh lebih banyak.",
    },
    {
      no: 3,
      tanya: "I need to pick up a package from the mail room.",
      potongan: ["do you have", "any", "idea", "what time", "it", "opens"],
      acak: [4, 1, 3, 5, 0, 2],
      akhir: "?",
      bahas:
        "Ini pertanyaan tidak langsung. Sesudah “do you have any idea”, urutannya seperti kalimat biasa: “what time it opens”, bukan “what time does it open”.",
    },
    {
      no: 4,
      tanya: "When are we getting the new staff handbook?",
      potongan: [
        "the last",
        "chapter",
        "is still being",
        "checked for",
        "mistakes",
      ],
      acak: [1, 3, 0, 4, 2],
      akhir: ".",
      bahas:
        "Babnya diperiksa orang, jadi kalimatnya pasif. Untuk pekerjaan yang sedang berjalan, polanya “is being + bentuk ketiga”: “is still being checked” = masih diperiksa. “For mistakes” menjelaskan apa yang dicari.",
    },
    {
      no: 5,
      tanya: "These boxes are a lot heavier than I expected.",
      potongan: ["would you", "like me", "to carry", "one", "of them"],
      acak: [4, 2, 0, 3, 1],
      akhir: "?",
      bahas:
        "Untuk menawarkan bantuan, polanya “would you like me to + kata kerja”: “like me to carry” = mau aku bawakan. “One of them” berarti salah satu kotaknya.",
    },
    {
      no: 6,
      tanya: "Could we start band practice at four on Thursdays?",
      potongan: ["I", "don't usually", "get", "out of", "class until", "five"],
      acak: [2, 5, 3, 0, 4, 1],
      akhir: ".",
      bahas:
        "“Usually” ada di antara “don't” dan kata kerja “get”, dan keterangan jamnya di akhir. “Don't … until five” berarti baru selesai pukul lima.",
    },
    {
      no: 7,
      tanya: "Who's the man sitting at the front desk?",
      potongan: [
        "he is",
        "the person",
        "you",
        "should ask",
        "about parking",
        "permits",
      ],
      acak: [3, 1, 5, 2, 0, 4],
      akhir: ".",
      bahas:
        "“You should ask” menerangkan “the person”, jadi letaknya tepat sesudahnya. Kata “who” atau “that” di antaranya boleh dihilangkan: “the person (that) you should ask”.",
    },
    {
      no: 8,
      tanya: "I spend almost two hours a day driving to the office.",
      potongan: ["have you", "ever thought", "about", "working from", "home"],
      acak: [2, 0, 4, 1, 3],
      akhir: "?",
      bahas:
        "“Have you ever + bentuk ketiga” menanyakan pengalaman sampai sekarang: “have you ever thought”. Sesudah “about”, kata kerjanya memakai -ing: “about working from home”.",
    },
    {
      no: 9,
      tanya: "What did the landlord say about our broken heater?",
      potongan: ["he", "promised", "to have it", "fixed before", "the weekend"],
      acak: [3, 0, 2, 4, 1],
      akhir: ".",
      bahas:
        "Sesudah “promised” dipakai “to + kata kerja”. “Have it fixed” (have + benda + bentuk ketiga) berarti menyuruh orang lain memperbaikinya, bukan memperbaikinya sendiri.",
    },
    {
      no: 10,
      tanya: "We missed you at Keiko's farewell party.",
      potongan: [
        "I would",
        "have",
        "come if",
        "someone",
        "had",
        "told me",
        "about it",
      ],
      acak: [4, 6, 1, 3, 0, 5, 2],
      akhir: ".",
      bahas:
        "Ini pengandaian tentang hal yang sudah lewat: “would have + bentuk ketiga” untuk akibatnya, dan “if … had + bentuk ketiga” untuk syaratnya. Kenyataannya, tidak ada yang memberi tahu, jadi ia tidak datang.",
    },
  ],
  email: {
    situasi:
      "You ordered a birthday cake for a coworker from a small bakery near your office. When you opened the box at the party, everyone saw that the name on the cake was wrong, although you had written it clearly on the order form.",
    perintah:
      "Write an email to Mr. Delaney, who owns the bakery. In your email, do the following:",
    poin: [
      "Explain what happened with the cake",
      "Ask the bakery to do something about the mistake",
      "Suggest how the bakery could avoid this problem in the future",
    ],
    kepada: "Mr. Delaney",
    subjek: "Wrong name on a birthday cake",
  },
  diskusi: {
    kelas: "education",
    dosen: {
      nama: "Dr. Amsel",
      teks: "We have been discussing what exams should measure. In some courses, students may bring their own notes into the exam room. In others, they must rely on memory alone. Should university students be allowed to use their own notes during exams? Why or why not?",
    },
    siswa: [
      {
        nama: "Ines",
        teks: "I think notes should be allowed. When I prepare them, I have to decide which ideas matter most and how they fit together. That is already a good way to study, and I learn more from it than from memorizing lists.",
      },
      {
        nama: "Rohan",
        teks: "I see it differently. Some students take excellent notes, and others miss classes because they have jobs, so the exam would partly test whose notes are better. Without notes, everyone walks into the room with the same tools.",
      },
    ],
  },
};

import type { WritingIbt } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 3, Writing: no. 1–10 Build a Sentence, 11 email, 12 diskusi.

export const W: WritingIbt = {
  susun: [
    {
      no: 1,
      tanya: "Are you going to the food fair this weekend?",
      potongan: [
        "we",
        "used to",
        "go every",
        "year until they",
        "moved it to",
        "the stadium",
      ],
      acak: [3, 5, 1, 0, 4, 2],
      akhir: ".",
      bahas:
        "“Used to + kata kerja dasar” dipakai untuk kebiasaan dulu yang sekarang sudah berhenti: “we used to go every year”. Sesudah “until” disebut kejadian yang menghentikannya, yaitu acaranya dipindahkan ke stadion.",
    },
    {
      no: 2,
      tanya: "Good morning. What can I help you with today?",
      potongan: [
        "could you",
        "tell me",
        "where",
        "I should",
        "turn in",
        "this form",
      ],
      acak: [4, 1, 5, 3, 0, 2],
      akhir: "?",
      bahas:
        "Ini pertanyaan tidak langsung. Sesudah “could you tell me”, urutannya seperti kalimat biasa: “where I should turn in”, bukan “where should I turn in”.",
    },
    {
      no: 3,
      tanya: "Why does everybody here wear a name tag?",
      potongan: [
        "it is",
        "hard for",
        "new employees",
        "to learn",
        "everyone's name",
      ],
      acak: [3, 1, 4, 0, 2],
      akhir: ".",
      bahas:
        "Polanya “it is + kata sifat + for + orang + to + kata kerja”. “For new employees” menunjukkan siapa yang kesulitan, dan “to learn” menunjukkan apa yang sulit.",
    },
    {
      no: 4,
      tanya: "You always get so much done in the morning.",
      potongan: [
        "I",
        "almost",
        "never",
        "check my",
        "messages before",
        "lunch",
      ],
      acak: [4, 2, 5, 0, 3, 1],
      akhir: ".",
      bahas:
        "“Almost never” (hampir tidak pernah) ada di antara subjek dan kata kerja: “I almost never check”. Keterangan waktunya, “before lunch”, ada di akhir.",
    },
    {
      no: 5,
      tanya: "I'm not going on the ski trip after all.",
      potongan: ["what", "made you", "change", "your mind about", "going"],
      acak: [1, 4, 2, 0, 3],
      akhir: "?",
      bahas:
        "Polanya “make + orang + kata kerja dasar”: “made you change”, tanpa “to”. “What” menjadi subjek, jadi tidak perlu “did”. Sesudah “about”, kata kerjanya memakai -ing.",
    },
    {
      no: 6,
      tanya: "How is the new coffee machine in the break room?",
      potongan: [
        "nobody here",
        "has figured",
        "out how",
        "to turn",
        "it on yet",
      ],
      acak: [4, 2, 0, 3, 1],
      akhir: ".",
      bahas:
        "“Has + bentuk ketiga” dengan “yet” berarti belum terjadi sampai sekarang. “Figure out how to” berarti menemukan caranya, dan “it” diletakkan di antara “turn” dan “on”.",
    },
    {
      no: 7,
      tanya: "I have a job interview in Denver next week.",
      potongan: [
        "would you",
        "move",
        "there if",
        "they",
        "offered",
        "you the job",
      ],
      acak: [5, 2, 0, 4, 1, 3],
      akhir: "?",
      bahas:
        "Ini pengandaian tentang hal yang belum terjadi: “would” untuk akibatnya, dan bentuk lampau “offered” sesudah “if”. Orangnya disebut sebelum bendanya: “offered you the job”.",
    },
    {
      no: 8,
      tanya: "Why don't you just get new batteries for that old camera?",
      potongan: [
        "the only",
        "store that",
        "sells them",
        "has gone",
        "out of",
        "business",
      ],
      acak: [3, 5, 1, 4, 0, 2],
      akhir: ".",
      bahas:
        "“That sells them” menerangkan “the only store”, jadi letaknya tepat sesudahnya. Kata kerja utamanya “has gone”, dan “go out of business” berarti tutup karena bangkrut atau berhenti berjualan.",
    },
    {
      no: 9,
      tanya: "Did you get into the pottery class?",
      potongan: [
        "I was",
        "told that",
        "every",
        "spot",
        "had already",
        "been taken",
      ],
      acak: [2, 4, 0, 5, 3, 1],
      akhir: ".",
      bahas:
        "Ada dua bentuk pasif: “I was told” (aku diberi tahu) dan “had been taken” (sudah diambil orang). “Had” dipakai karena tempatnya habis lebih dulu, sebelum ia diberi tahu.",
    },
    {
      no: 10,
      tanya: "Do you like living outside the city?",
      potongan: [
        "what",
        "I like",
        "most about",
        "it is",
        "how quiet",
        "it gets after",
        "dark",
      ],
      acak: [5, 1, 3, 6, 0, 4, 2],
      akhir: ".",
      bahas:
        "Subjeknya “what I like most about it” (hal yang paling kusukai dari situ), lalu “is”. Sesudahnya “how quiet it gets” memakai urutan kalimat biasa, karena ini bukan pertanyaan.",
    },
  ],
  email: {
    situasi:
      "Your brother is getting married in another city on the last Friday of the month. You have just found out that your final research presentation has been scheduled for the same afternoon, and your academic advisor will be one of the people grading it.",
    perintah:
      "Write an email to Dr. Lindqvist, who is your academic advisor. In your email, do the following:",
    poin: [
      "Explain why you cannot present on the scheduled day",
      "Suggest another time or another way to give your presentation",
      "Ask what you need to do to get the change approved",
    ],
    kepada: "Dr. Lindqvist",
    subjek: "My final research presentation",
  },
  diskusi: {
    kelas: "sociology",
    dosen: {
      nama: "Dr. Castellan",
      teks: "This week we are looking at how neighbors get to know one another. In some new apartment buildings, the private kitchens are tiny, but there is one large kitchen that all the residents share. The designers hope that people who cook side by side will become friends. Is a shared kitchen a good way to bring neighbors closer together? What do you think, and why?",
    },
    siswa: [
      {
        nama: "Nadia",
        teks: "I think it can work. In my first year here, eight of us shared a kitchen. Nobody was trying to make friends, but waiting for the oven gave us a reason to talk. By winter, we were having dinner together every Sunday.",
      },
      {
        nama: "Caleb",
        teks: "I have my doubts. People who share a kitchen also share dirty dishes and arguments about whose turn it is to clean. My cousin lived in a building like that, and she started eating out just to avoid her neighbors. Friendships grow more easily when people can choose when to meet.",
      },
    ],
  },
};

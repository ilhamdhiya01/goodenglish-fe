import type { KelompokBaca } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 2, Reading modul 2 mudah: no. 36–50.

export const RM: KelompokBaca[] = [
  {
    tugas: "kata",
    paragraf:
      "Vegetable soup is one of the easiest meals to make at home. First, [cut] an [onion] and a [few] carrots [into] small [pieces]. Cook [everything] slowly [in] a little [oil] until [it] is [soft]. Next, add water, salt, and any other vegetables you have, such as beans or potatoes. When the water starts to boil, turn down the heat and let the pot cook gently for about thirty minutes. Taste the soup before you serve it, because it may need more salt. If you make too much, freeze the rest for another day.",
    soal: [
      {
        no: 36,
        bahas:
          "Kalimat ini memberi perintah, jadi perlu kata kerja dasar. Sayur dibuat menjadi potongan kecil (“into small …”) dengan cara dipotong: “cut”.",
      },
      {
        no: 37,
        bahas:
          "Sesudah “an” perlu kata benda tunggal yang dimulai bunyi vokal. Bahan sup yang mulai dengan on- adalah “onion” (bawang bombai).",
      },
      {
        no: 38,
        bahas:
          "Di antara “a” dan kata benda jamak “carrots” dipakai “few”: “a few carrots” = beberapa wortel.",
      },
      {
        no: 39,
        bahas:
          "Sayur utuh berubah menjadi potongan kecil. Kata depan untuk perubahan ini adalah “into”: “cut … into” = memotong menjadi.",
      },
      {
        no: 40,
        bahas:
          "Hasil memotong adalah potongan: “small pieces”. Bentuknya jamak karena sayurnya dipotong menjadi banyak bagian.",
      },
      {
        no: 41,
        bahas:
          "Yang dimasak adalah semua sayur yang sudah dipotong. Kata yang mulai dengan every- dan berarti semuanya adalah “everything”; “everyone” dan “everybody” berarti semua orang.",
      },
      {
        no: 42,
        bahas:
          "Kata depan dua huruf sebelum “a little …” adalah “in”: sayurnya dimasak di dalam sedikit minyak.",
      },
      {
        no: 43,
        bahas:
          "Sesudah “a little” perlu kata benda yang tidak bisa dihitung. Yang dipakai untuk menumis dan mulai dengan o adalah “oil” (minyak).",
      },
      {
        no: 44,
        bahas:
          "Sebelum “is” perlu subjek tunggal. Kata ganti dua huruf untuk “everything” adalah “it”.",
      },
      {
        no: 45,
        bahas:
          "Sesudah “is” perlu kata sifat. Sayur yang dimasak pelan-pelan menjadi lunak: “soft”.",
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      {
        tipe: "pesan",
        oleh: "Junie",
        jam: "3:02 p.m.",
        teks: "Dinner at my place on Friday? I'll make chicken curry.",
      },
      {
        tipe: "pesan",
        oleh: "Kellan",
        jam: "3:05 p.m.",
        teks: "I'm in! But your roommate has a big exam on Saturday, and we're always so loud. How about my place? It's a longer walk from campus, but nobody else will be home.",
      },
      {
        tipe: "pesan",
        oleh: "Junie",
        jam: "3:08 p.m.",
        teks: "Good point. Your kitchen is tiny, but I'll manage. Lottie, can you come?",
      },
      {
        tipe: "pesan",
        oleh: "Lottie",
        jam: "3:20 p.m.",
        teks: "Yes, after my class. Should I bring a chair again? I could pick up some ice cream, too.",
      },
      {
        tipe: "pesan",
        oleh: "Kellan",
        jam: "3:22 p.m.",
        teks: "You don't need to bring either one. I'll borrow a chair from next door, and my sister just gave me a huge chocolate cake.",
      },
      {
        tipe: "pesan",
        oleh: "Junie",
        jam: "3:24 p.m.",
        teks: "We still need rice, though. Lottie, isn't there a store near your class?",
      },
      {
        tipe: "pesan",
        oleh: "Lottie",
        jam: "3:25 p.m.",
        teks: "Yes, there is. I'll stop there on my way over.",
      },
    ],
    soal: [
      {
        no: 46,
        kunci: 0,
        tanya: "Why will the friends eat at Kellan's place?",
        pilihan: [
          "To let a roommate study",
          "To have enough chairs",
          "To be closer to campus",
          "To cook in a better kitchen",
        ],
        bukti:
          "But your roommate has a big exam on Saturday, and we're always so loud.",
        bahas:
          "Teman sekamar Junie “has a big exam on Saturday”, sedangkan mereka “always so loud”. Karena itu Kellan menawarkan tempatnya, supaya teman sekamar itu bisa belajar.",
        kenapaSalah: [
          "",
          "Kursi di tempat Kellan justru kurang, jadi ia harus meminjam satu.",
          "Tempat Kellan justru lebih jauh dari kampus: “a longer walk from campus”.",
          "Dapur Kellan justru sangat kecil (“tiny”); Junie tetap setuju karena alasan lain, yaitu ujian teman sekamarnya.",
        ],
      },
      {
        no: 47,
        kunci: 1,
        tanya: "What will Lottie bring on Friday?",
        pilihan: ["A chair", "Some rice", "Ice cream", "A cake"],
        bukti:
          "We still need rice, though. Lottie, isn't there a store near your class?",
        bahas:
          "Junie menulis “We still need rice” lalu bertanya tentang toko di dekat kelas Lottie. Lottie menjawab “I'll stop there on my way over”, jadi ia akan membeli “rice” di toko itu dan membawanya.",
        kenapaSalah: [
          "Lottie menawarkannya, tetapi Kellan akan meminjam kursi dari tetangga.",
          "",
          "Lottie menawarkannya, tetapi Kellan bilang tidak perlu karena sudah ada kue.",
          "Kuenya sudah ada di Kellan, pemberian saudara perempuannya.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "You're Invited!" },
      {
        tipe: "judul",
        teks: "While Ferncliff Sleeps: Photographs by Our Students",
      },
      {
        tipe: "isian",
        isi: [
          ["Opening night", "Thursday, October 16, 6:00–8:00 p.m."],
          ["Place", "Hadlow Library, ground floor"],
        ],
      },
      {
        tipe: "paragraf",
        teks: "Last spring, twenty students walked around Ferncliff with cameras between midnight and sunrise. Some photographed nurses and bus drivers at work. Others found only empty streets. Only a few of the pictures are in black and white, and just one was taken on campus.",
      },
      {
        tipe: "paragraf",
        teks: "Please vote for your favorite picture before you leave, because we will announce the winner at 8:00. There is hot chocolate, and music starts at 7:00. The library locks its front doors at 6:30. After that, the only way in is through the café next door. The garden gate is for staff, and nobody will be free to answer the bell or the phone at the front desk.",
      },
      {
        tipe: "paragraf",
        teks: "Can't come that night? The show stays up until November 7. Some photographers will be there every Friday at noon, and the front desk has free postcards all month. Copies of the pictures go on sale in December.",
      },
    ],
    soal: [
      {
        no: 48,
        kunci: 3,
        tanya: "What do all of the photographs have in common?",
        pilihan: [
          "They show people at work",
          "They were taken on campus",
          "They are in black and white",
          "They were taken at night",
        ],
        bukti:
          "twenty students walked around Ferncliff with cameras between midnight and sunrise",
        bahas:
          "Semua fotonya diambil “between midnight and sunrise”, yaitu antara tengah malam dan matahari terbit. Jadi semuanya foto malam hari.",
        kenapaSalah: [
          "Hanya sebagian yang memotret orang bekerja; yang lain memotret jalan kosong.",
          "Hanya satu foto yang diambil di kampus: “just one was taken on campus”.",
          "Foto hitam putihnya hanya sedikit: “Only a few”.",
          "",
        ],
      },
      {
        no: 49,
        kunci: 2,
        tanya: "What can visitors do only on October 16?",
        pilihan: [
          "Meet the photographers",
          "Get a free postcard",
          "Vote for a picture",
          "Buy a photograph",
        ],
        bukti:
          "Please vote for your favorite picture before you leave, because we will announce the winner at 8:00.",
        bahas:
          "Pemenangnya diumumkan “at 8:00” pada malam pembukaan, 16 Oktober. Jadi sesudah malam itu pengunjung tidak bisa memilih foto lagi.",
        kenapaSalah: [
          "Beberapa fotografernya juga ada di sana setiap hari Jumat.",
          "Kartu posnya tersedia di meja depan sepanjang bulan: “all month”.",
          "",
          "Salinan fotonya baru dijual bulan Desember.",
        ],
      },
      {
        no: 50,
        kunci: 1,
        tanya: "What should guests do if they arrive at 7:00 p.m.?",
        pilihan: [
          "Ring the front bell",
          "Go through the café",
          "Call the front desk",
          "Use the garden gate",
        ],
        bukti:
          "The library locks its front doors at 6:30. After that, the only way in is through the café next door.",
        bahas:
          "Pintu depannya dikunci pukul 6.30, jadi pukul 7.00 tamu tidak bisa masuk dari sana. Satu-satunya jalan masuk sesudah itu adalah “through the café next door”.",
        kenapaSalah: [
          "Tidak ada petugas yang sempat menjawab bel: “nobody will be free to answer the bell”.",
          "",
          "Telepon di meja depan juga tidak akan dijawab malam itu.",
          "Gerbang taman hanya untuk petugas: “for staff”.",
        ],
      },
    ],
  },
];

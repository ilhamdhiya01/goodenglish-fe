import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const DM: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "mr1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "How did you get that refrigerator up to the third floor?",
      },
    ],
    soal: [
      {
        no: 33,
        pilihan: [
          "I got it online for sixty dollars.",
          "I've lived here for two years.",
          "Two of my friends carried it.",
          "It's a little noisy at night.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini tentang tempat membeli dan harganya, bukan cara membawanya ke atas.",
          "Ini menjawab berapa lama ia tinggal di sana, bukan cara membawa kulkasnya.",
          "",
          "Ini tentang suara kulkasnya, bukan cara membawanya ke atas.",
        ],
        bukti: "How did you get that refrigerator up to the third floor?",
        bahas:
          "“How did you get that refrigerator up” menanyakan cara membawa kulkas itu ke lantai tiga. “Two of my friends carried it” menjawabnya: dua temannya yang mengangkat.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Could you water my plants while I'm away next week?",
      },
    ],
    soal: [
      {
        no: 34,
        pilihan: [
          "Yes, the plants look much healthier.",
          "I had a glass with my lunch.",
          "I'll be out of town then, too.",
          "It rained there all week.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini menilai keadaan tanamannya, bukan menjawab permintaan tolong.",
          "Ini tentang air untuk diminum, padahal “water” di sini berarti menyiram.",
          "",
          "Ini tentang cuaca di minggu yang sudah lewat, padahal pria itu bicara soal minggu depan.",
        ],
        bukti: "Could you water my plants while I'm away next week?",
        bahas:
          "Pria itu minta tolong menyiram tanamannya minggu depan (“Could you water my plants”). “I'll be out of town then, too” menolak secara tidak langsung, karena orang itu juga sedang pergi.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr3.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "This soup is so salty that I can hardly eat it.",
      },
    ],
    soal: [
      {
        no: 35,
        pilihan: [
          "You can have some of my pizza.",
          "Sure, I'll pass you the salt.",
          "I could hardly hear the music, either.",
          "We usually eat around seven.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Supnya sudah terlalu asin, jadi wanita itu tidak perlu garam.",
          "“Hardly” dipakai lagi, tetapi ini tentang musik, bukan makanan.",
          "Ini menjawab jam makan, padahal wanita itu mengeluh soal rasa supnya.",
        ],
        bukti: "This soup is so salty that I can hardly eat it.",
        bahas:
          "Wanita itu mengeluh supnya terlalu asin sampai hampir tidak bisa dimakan (“I can hardly eat it”). “You can have some of my pizza” menawarkan makanan lain sebagai gantinya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr4.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "There's a street fair downtown on Saturday. Do you want to go?",
      },
    ],
    soal: [
      {
        no: 36,
        pilihan: [
          "It was more crowded than last year.",
          "I don't think that's fair to him.",
          "As long as we're back by five.",
          "The downtown bus was late again.",
        ],
        kunci: 2,
        kenapaSalah: [
          "“Was” dipakai untuk acara yang sudah lewat, padahal acaranya baru hari Sabtu nanti.",
          "“Fair” di sini berarti adil, bukan pasar atau festival.",
          "",
          "Ini mengeluhkan bus yang terlambat, bukan menjawab ajakan.",
        ],
        bukti: "Do you want to go?",
        bahas:
          "Pria itu mengajak pergi ke “street fair” hari Sabtu. “As long as we're back by five” berarti mau, asal mereka sudah pulang jam lima.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr5.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "It's getting pretty cold in here with that window open.",
      },
    ],
    soal: [
      {
        no: 37,
        pilihan: [
          "Do you want to borrow my sweater?",
          "Sorry, we're closed on Sundays.",
          "Thanks, I'm feeling much better now.",
          "Can you see the lake from your room?",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "“Closed” di sini tentang toko atau kantor yang tutup, padahal “open” di kalimat wanita itu tentang jendela.",
          "Ini jawaban untuk orang yang menanyakan kabar setelah sakit, padahal “cold” di sini berarti dingin, bukan pilek.",
          "Ini menanyakan pemandangan dari kamar, bukan menanggapi udara yang dingin.",
        ],
        bukti: "It's getting pretty cold in here with that window open.",
        bahas:
          "Wanita itu mengeluh ruangannya makin dingin (“It's getting pretty cold in here”). “Do you want to borrow my sweater?” menanggapinya dengan menawarkan baju hangat.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr6.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Which of these shirts should I wear to my brother's wedding?",
      },
    ],
    soal: [
      {
        no: 38,
        pilihan: [
          "They got married last summer.",
          "Yes, I wear it all the time.",
          "It's at four in the afternoon.",
          "I like the blue one better.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Pernikahannya belum berlangsung, dan yang ditanyakan adalah kemejanya.",
          "“Which” tidak dijawab dengan “yes”, dan ini tentang baju milik penjawab sendiri.",
          "Ini menjawab jam acaranya, bukan kemeja mana yang sebaiknya dipakai.",
          "",
        ],
        bukti: "Which of these shirts should I wear",
        bahas:
          "“Which of these shirts” meminta temannya memilih satu kemeja. “I like the blue one better” memilih yang biru; “one” menggantikan kata “shirt”.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr7.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "My flight home was just canceled because of the storm.",
      },
    ],
    soal: [
      {
        no: 39,
        pilihan: [
          "Can you get on another one tomorrow?",
          "Welcome back! How was your trip?",
          "What time does the store close tonight?",
          "No, I walked home after dinner.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ini untuk orang yang baru pulang, padahal wanita itu belum bisa pulang.",
          "“Store” (toko) hanya mirip bunyinya dengan “storm” (badai).",
          "Ini tentang cara penjawab sendiri pulang, bukan tentang penerbangan yang batal.",
        ],
        bukti: "My flight home was just canceled because of the storm.",
        bahas:
          "Wanita itu memberi kabar bahwa penerbangannya batal karena badai (“canceled because of the storm”). “Can you get on another one tomorrow?” menanyakan apakah ia bisa naik penerbangan lain besok; “one” menggantikan kata “flight”.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "mc1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I've read this page four times. Is it always this loud in here?",
      },
      {
        oleh: "Man",
        teks: "Only on Tuesdays. The drama club meets in the next room. And this place closes in an hour, anyway.",
      },
      {
        oleh: "Woman",
        teks: "Then let's go somewhere else. I have a history test tomorrow, and I can't think. How about the library?",
      },
      {
        oleh: "Man",
        teks: "I was just there. The heat's stuck on high, and people were sitting around in T-shirts.",
      },
      {
        oleh: "Woman",
        teks: "Wow. Well, what about the lounge in your dorm?",
      },
      {
        oleh: "Man",
        teks: "It's nice, but it's a long walk, and it's raining. Hey, the art building is next door. The classrooms are empty in the evening. You just have to ask for one at the front desk.",
      },
      {
        oleh: "Woman",
        teks: "Perfect. I'll go and do that now.",
      },
      {
        oleh: "Man",
        teks: "Great. I'll get us some coffee and meet you there.",
      },
    ],
    soal: [
      {
        no: 40,
        tanya: "Why don't the speakers go to the library?",
        pilihan: [
          "It is too noisy",
          "It is too warm",
          "It is too far away",
          "It closes too early",
        ],
        kunci: 1,
        kenapaSalah: [
          "Yang berisik adalah tempat mereka sekarang, karena klub drama di ruang sebelah.",
          "",
          "Yang jauh adalah asrama pria itu (“a long walk”).",
          "Yang tutup satu jam lagi adalah tempat mereka sekarang.",
        ],
        bukti:
          "The heat's stuck on high, and people were sitting around in T-shirts.",
        bahas:
          "Pria itu baru dari perpustakaan. Pemanas di sana macet di suhu tinggi (“The heat's stuck on high”), sampai orang-orang hanya memakai kaus. Jadi perpustakaannya terlalu panas untuk belajar.",
      },
      {
        no: 41,
        tanya: "Where will the woman go next?",
        pilihan: [
          "To a coffee shop",
          "To the drama club's room",
          "To the man's dorm",
          "To the art building",
        ],
        kunci: 3,
        kenapaSalah: [
          "Yang akan membeli kopi adalah pria itu.",
          "Ruang klub drama ada di sebelah dan berisik; mereka justru ingin menjauh dari sana.",
          "Asrama pria itu jauh dan sedang hujan, jadi mereka tidak ke sana.",
          "",
        ],
        bukti: "Perfect. I'll go and do that now.",
        bahas:
          "Pria itu mengusulkan ruang kelas di “the art building”, yang harus diminta dulu di meja depannya. Wanita itu menjawab “I'll go and do that now”, jadi ia akan pergi ke gedung seni itu.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "mc2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Hi. I'd like to borrow a projector, please.",
      },
      {
        oleh: "Woman",
        teks: "Sure. Is it for a class?",
      },
      {
        oleh: "Man",
        teks: "No, the hiking club is meeting tonight. I want to show everyone the pictures from our trip.",
      },
      {
        oleh: "Woman",
        teks: "That sounds fun. The small ones are all out, but I have this big one.",
      },
      {
        oleh: "Man",
        teks: "That's fine. My car is right outside. Does it come with a cable?",
      },
      {
        oleh: "Woman",
        teks: "Yes, but it won't fit every computer. What kind do you have?",
      },
      {
        oleh: "Man",
        teks: "I'm not sure. I'm using a friend's laptop.",
      },
      {
        oleh: "Woman",
        teks: "Then bring it by this afternoon, and we'll try it. We're here until five.",
      },
      {
        oleh: "Man",
        teks: "Good idea. And when do I have to return the projector?",
      },
      {
        oleh: "Woman",
        teks: "By noon tomorrow. A class needs it at one.",
      },
    ],
    soal: [
      {
        no: 42,
        tanya: "Why does the man need a projector?",
        pilihan: [
          "To give a talk in class",
          "To help plan a hiking trip",
          "To show photos to a club",
          "To test his friend's laptop",
        ],
        kunci: 2,
        kenapaSalah: [
          "Saat ditanya apakah untuk kelas, ia menjawab “No”.",
          "Perjalanannya sudah selesai; ia hanya ingin menunjukkan fotonya.",
          "",
          "Laptop temannya hanya alat yang akan dipakai bersama proyektor itu.",
        ],
        bukti: "I want to show everyone the pictures from our trip.",
        bahas:
          "Klub mendakinya bertemu malam ini, dan ia ingin “show everyone the pictures from our trip”. Jadi proyektornya untuk menunjukkan foto kepada anggota klub.",
      },
      {
        no: 43,
        tanya: "What does the woman ask the man to do today?",
        pilihan: [
          "Take a smaller projector",
          "Come back with a computer",
          "Buy a different cable",
          "Return the projector by five",
        ],
        kunci: 1,
        kenapaSalah: [
          "Proyektor yang kecil sedang dipinjam semua (“all out”).",
          "",
          "Kabelnya baru akan dicoba dulu; ia tidak disuruh membeli yang lain.",
          "Jam lima adalah jam tutup kantornya; proyektornya dikembalikan besok sebelum tengah hari.",
        ],
        bukti: "Then bring it by this afternoon, and we'll try it.",
        bahas:
          "Pria itu memakai laptop temannya, dan kabelnya belum tentu cocok. Karena itu wanita itu berkata “bring it by this afternoon”; “it” adalah laptop itu.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "ma1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi, everyone. Sorry to interrupt your lunch. Final exams start on Monday, and many of our student workers need time to study, too. So all next week, the dining hall will close at seven instead of nine. Breakfast and lunch won't change. I know a lot of you like to eat late, so we'll have free sandwiches and fruit by the exit every evening. Just take a bag on your way out. And please don't take our cups and plates back to your rooms. We're running out. If you have some, bring them back this week. Thank you, and good luck on your exams.",
      },
    ],
    soal: [
      {
        no: 44,
        tanya: "Why will the dining hall close earlier next week?",
        pilihan: [
          "Fewer students will be on campus",
          "The kitchen is running out of food",
          "Not many students eat dinner late",
          "Some workers need time to study",
        ],
        kunci: 3,
        kenapaSalah: [
          "Minggu depan ada ujian akhir, dan tidak disebut bahwa mahasiswanya berkurang.",
          "Yang hampir habis (“running out”) adalah gelas dan piring, bukan makanan.",
          "Pembicara justru berkata banyak mahasiswa suka makan malam-malam (“a lot of you like to eat late”).",
          "",
        ],
        bukti: "many of our student workers need time to study, too",
        bahas:
          "Ujian akhir mulai hari Senin, dan “many of our student workers need time to study, too”. Kata “So” sesudahnya menunjukkan akibatnya: ruang makan tutup jam tujuh, bukan jam sembilan.",
      },
      {
        no: 45,
        tanya: "What are some students asked to do this week?",
        pilihan: [
          "Bring back some dishes",
          "Come to breakfast early",
          "Bring their own plates",
          "Pay for their sandwiches",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Sarapan tidak berubah, dan mahasiswa tidak diminta datang lebih awal.",
          "Piring yang diminta adalah milik ruang makan, bukan piring mahasiswa sendiri.",
          "Roti lapisnya gratis (“free sandwiches”).",
        ],
        bukti: "If you have some, bring them back this week.",
        bahas:
          "Ruang makan kehabisan “cups and plates” karena ada yang dibawa ke kamar. Mahasiswa yang menyimpannya diminta “bring them back this week”; “dishes” mencakup gelas dan piring.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "ma2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good afternoon, everyone. I'm from the student activities office, and I have some news about tonight's outdoor movie. The soccer team needs the field for a game at seven. But don't worry, we're still showing the film. We'll just be inside, in the big lecture hall in the science building. The front doors are locked in the evening, so please use the back door, next to the bike racks. The movie still begins at eight, but try to come at half past seven. We'll be giving away hot chocolate by the door. Just finish it before you go in, because drinks aren't allowed in the lecture hall. See you tonight!",
      },
    ],
    soal: [
      {
        no: 46,
        tanya: "Why is the speaker making the announcement?",
        pilihan: [
          "To say that an event is canceled",
          "To give the new place for an event",
          "To change the start time of an event",
          "To invite students to a soccer game",
        ],
        kunci: 1,
        kenapaSalah: [
          "Filmnya tetap diputar (“we're still showing the film”).",
          "",
          "Jam mulainya tidak berubah: “The movie still begins at eight”.",
          "Pertandingan itu hanya alasan lapangannya tidak bisa dipakai.",
        ],
        bukti:
          "We'll just be inside, in the big lecture hall in the science building.",
        bahas:
          "Lapangannya dipakai tim sepak bola, jadi filmnya diputar “inside, in the big lecture hall”. Pengumuman ini memberi tahu tempat yang baru.",
      },
      {
        no: 47,
        tanya: "What will happen at half past seven?",
        pilihan: [
          "The movie will start",
          "A soccer game will begin",
          "The front doors will open",
          "Hot drinks will be served",
        ],
        kunci: 3,
        kenapaSalah: [
          "Filmnya baru mulai jam delapan.",
          "Pertandingannya mulai jam tujuh.",
          "Pintu depan terkunci di malam hari; yang dipakai pintu belakang.",
          "",
        ],
        bukti:
          "try to come at half past seven. We'll be giving away hot chocolate by the door.",
        bahas:
          "Pembicara menyarankan datang “at half past seven” karena mereka akan “giving away hot chocolate”. Cokelat panas adalah minuman hangat, jadi jawabannya pembagian minuman.",
      },
    ],
  },
];

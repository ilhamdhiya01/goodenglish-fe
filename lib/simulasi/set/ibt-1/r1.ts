import type { KelompokBaca } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 1, Reading modul 1: no. 1–35. Tanpa skor: 11–20 dan 26–30.

export const R1: KelompokBaca[] = [
  {
    tugas: "kata",
    paragraf:
      "Bread dough rises because it contains yeast, a living organism too small to see without a microscope. As [it] breaks [down] the [sugar] in [flour], the [yeast] releases [carbon] dioxide, a [gas] that [forms] small [bubbles] inside [the] dough. A protein network called gluten, which develops while the baker kneads, stretches around these bubbles and keeps them from escaping. The dough slowly grows until it is about twice its original size. In the oven, heat makes the gas expand even more before the yeast dies and the loaf becomes firm.",
    soal: [
      {
        no: 1,
        bahas:
          "Sesudah “As” dan sebelum kata kerja “breaks” perlu subjek tunggal dua huruf yang mulai dengan i, yaitu “it” (= ragi).",
      },
      {
        no: 2,
        bahas:
          "“Break down” berarti menguraikan. Hanya “down” yang cocok dengan “breaks” dan huruf awal do-.",
      },
      {
        no: 3,
        bahas:
          "Yang diuraikan ragi dan ada di dalam tepung adalah gula: “sugar”.",
      },
      {
        no: 4,
        bahas:
          "Kalimatnya tentang bahan adonan roti, jadi gula itu ada di dalam “flour” (tepung).",
      },
      {
        no: 5,
        bahas:
          "Kalimat pertama sudah menyebut “yeast”, dan ragilah yang mengeluarkan (“releases”) gas di adonan.",
      },
      {
        no: 6,
        bahas:
          "Kata sebelum “dioxide” yang mulai dengan car- adalah “carbon”: “carbon dioxide” = karbon dioksida.",
      },
      {
        no: 7,
        bahas:
          "Frasa sesudah koma menjelaskan “carbon dioxide”, yaitu sebuah “gas”. Kata “the gas” juga muncul di kalimat terakhir.",
      },
      {
        no: 8,
        bahas:
          "Sesudah “a gas that” perlu kata kerja tunggal bentuk sekarang, sama seperti “breaks” dan “releases”: “forms” (membentuk).",
      },
      {
        no: 9,
        bahas:
          "Gas di dalam adonan membentuk gelembung kecil. Kalimat berikutnya menyebutnya lagi: “these bubbles”.",
      },
      {
        no: 10,
        bahas:
          "Adonannya sudah disebut di kalimat pertama, jadi kata tiga huruf sebelum “dough” adalah “the”.",
      },
    ],
  },
  {
    tugas: "kata",
    tanpaSkor: true,
    paragraf:
      "The first traffic light was set up outside the British Parliament in London in 1868. A police [officer] stood [beside] it [and] moved [its] arms [by] hand. [At] night, [red] and [green] gas [lamps] were [used] instead. That design did not last long, because a gas leak caused an explosion within weeks. Electric lights appeared in American cities in the 1910s, when cars were filling the streets. Most of these signals had only two colors. A third, yellow, was soon added to warn drivers that the light was about to change.",
    soal: [
      {
        no: 11,
        bahas:
          "Orang yang berdiri di dekat lampu dan menggerakkannya adalah polisi: “police officer”.",
      },
      {
        no: 12,
        bahas:
          "Sesudah “stood” dan sebelum “it” perlu kata depan tempat. Yang mulai dengan bes- adalah “beside” (di samping).",
      },
      {
        no: 13,
        bahas:
          "“Stood” dan “moved” adalah dua kegiatan orang yang sama, jadi dihubungkan dengan “and”.",
      },
      {
        no: 14,
        bahas:
          "Lengan yang digerakkan adalah milik lampu itu, jadi kata sebelum “arms” adalah kata milik “its”.",
      },
      {
        no: 15,
        bahas:
          "“By hand” adalah ungkapan tetap yang berarti dengan tangan, bukan dengan mesin.",
      },
      {
        no: 16,
        bahas:
          "Kata depan untuk “night” adalah “at”: “at night” = pada malam hari. Karena di awal kalimat, hurufnya besar.",
      },
      {
        no: 17,
        bahas:
          "Kata ini sejajar dengan warna lain di “… and green”, dan warna tiga huruf yang mulai dengan r adalah “red”.",
      },
      {
        no: 18,
        bahas:
          "Kata ini berpasangan dengan “red” dan menerangkan warna lampunya. Warna yang mulai dengan gr- dan lima hurufnya adalah “green”.",
      },
      {
        no: 19,
        bahas:
          "Pada malam hari yang dipakai adalah lampu gas: “gas lamps”. Bentuknya jamak karena kata kerjanya “were”.",
      },
      {
        no: 20,
        bahas:
          "Sesudah “were” perlu bentuk ketiga: “were used instead” = dipakai sebagai gantinya.",
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      {
        tipe: "pesan",
        oleh: "Corinne",
        jam: "4:12 p.m.",
        teks: "Hey, Wes. The spare key isn't under the blue flowerpot. Do you know where it is?",
      },
      {
        tipe: "pesan",
        oleh: "Wes",
        jam: "4:15 p.m.",
        teks: "My cousin has it. I gave it to her last week so she could feed the cat while we were away. Why, did you lose yours?",
      },
      {
        tipe: "pesan",
        oleh: "Corinne",
        jam: "4:16 p.m.",
        teks: "No, mine's right here. My sister is driving up tomorrow and should arrive around noon. I told her she could let herself in with the spare, because I'll be in class until 3:00.",
      },
      {
        tipe: "pesan",
        oleh: "Wes",
        jam: "4:19 p.m.",
        teks: "Sorry, I can't get it back that soon. But I don't start work until 2:00 tomorrow, so I'll be here when she comes.",
      },
      {
        tipe: "pesan",
        oleh: "Corinne",
        jam: "4:20 p.m.",
        teks: "Perfect. I'll tell her to ring the bell. Thanks!",
      },
    ],
    soal: [
      {
        no: 21,
        kunci: 2,
        tanya: "Why does Corinne want the spare key?",
        pilihan: [
          "She lost her own key",
          "She cannot get into the house",
          "She promised it to a guest",
          "She has to feed the cat",
        ],
        bukti: "I told her she could let herself in with the spare",
        bahas:
          "Kakak atau adik Corinne akan datang, dan Corinne sudah bilang “she could let herself in with the spare”. Jadi kunci itu sudah dijanjikan kepada tamunya.",
        kenapaSalah: [
          "Kuncinya sendiri tidak hilang: “mine's right here”.",
          "Corinne memegang kuncinya sendiri, jadi ia bisa masuk.",
          "",
          "Yang memberi makan kucing adalah sepupu Wes, minggu lalu.",
        ],
      },
      {
        no: 22,
        kunci: 0,
        tanya: "Where will Wes probably be at noon tomorrow?",
        pilihan: ["At home", "In class", "At work", "At his cousin's"],
        bukti:
          "But I don't start work until 2:00 tomorrow, so I'll be here when she comes.",
        bahas:
          "Tamunya datang “around noon”, dan Wes menulis “I'll be here when she comes”. Jadi sekitar tengah hari Wes ada di rumah.",
        kenapaSalah: [
          "",
          "Yang ada di kelas besok siang adalah Corinne.",
          "Wes baru mulai bekerja pukul 2.00.",
          "Sepupunya memegang kunci, tetapi Wes tidak akan mengambilnya besok.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "Marrowstone Campus Fitness Center" },
      { tipe: "judul", teks: "Group Classes, Week of March 3" },
      {
        tipe: "tabel",
        kolom: ["Class", "Days", "Time", "Place"],
        baris: [
          ["Beginner Swim", "Mon., Wed.", "7:00–7:45 a.m.", "Pool"],
          ["Indoor Cycling", "Tue., Thu.", "12:15–1:00 p.m.", "Studio B"],
          ["Strength Basics", "Mon., Wed.", "5:30–6:15 p.m.", "Weight Room"],
          ["Evening Stretch", "Tue., Thu.", "6:30–7:15 p.m.", "Studio A"],
          ["Dance Fitness", "Fri.", "5:30–6:30 p.m.", "Studio A"],
        ],
      },
      {
        tipe: "daftar",
        isi: [
          "Classes are free for students. Staff members pay $4 per class.",
          "Dance Fitness fills up quickly, so please sign up for it online. For all other classes, including Indoor Cycling, just come.",
          "The doors close 10 minutes before a class begins, so please come early.",
          "Studio A is being painted this week. Classes planned for that room will meet in the Main Gym instead.",
        ],
      },
    ],
    soal: [
      {
        no: 23,
        kunci: 2,
        tanya: "Which class will meet in the Main Gym on Thursday?",
        pilihan: [
          "Indoor Cycling",
          "Strength Basics",
          "Evening Stretch",
          "Dance Fitness",
        ],
        bukti: "Evening Stretch Tue., Thu. 6:30–7:15 p.m. Studio A",
        bahas:
          "Yang pindah ke Main Gym adalah kelas di “Studio A”. Dari kelas di ruang itu, yang ada pada hari Kamis (“Thu.”) hanya Evening Stretch.",
        kenapaSalah: [
          "Kelas ini memang hari Kamis, tetapi di Studio B, yang tidak dicat.",
          "Kelas ini hari Senin dan Rabu, di Weight Room.",
          "",
          "Kelas ini juga pindah dari Studio A, tetapi harinya Jumat.",
        ],
      },
      {
        no: 24,
        kunci: 1,
        tanya: "In which class should students reserve a place?",
        pilihan: [
          "Beginner Swim",
          "Dance Fitness",
          "Indoor Cycling",
          "Evening Stretch",
        ],
        bukti:
          "Dance Fitness fills up quickly, so please sign up for it online.",
        bahas:
          "Dance Fitness cepat penuh, jadi mahasiswa diminta “sign up for it online”. Untuk semua kelas lain cukup datang (“just come”).",
        kenapaSalah: [
          "Kelas renang termasuk “all other classes”, jadi cukup datang.",
          "",
          "Kelas ini disebut langsung sebagai kelas yang cukup didatangi.",
          "Kelas ini memang pindah ruang, tetapi tidak perlu dipesan.",
        ],
      },
      {
        no: 25,
        kunci: 0,
        tanya:
          "What is the latest time a student can enter the room for Strength Basics?",
        pilihan: ["5:20 p.m.", "5:30 p.m.", "5:40 p.m.", "6:15 p.m."],
        bukti:
          "The doors close 10 minutes before a class begins, so please come early.",
        bahas:
          "Strength Basics mulai pukul 5.30, dan pintu ditutup “10 minutes before a class begins”. Jadi batas masuknya pukul 5.20.",
        kenapaSalah: [
          "",
          "Ini jam mulai kelasnya; pintu sudah ditutup 10 menit sebelumnya.",
          "Sepuluh menit dihitung sebelum kelas mulai, bukan sesudahnya.",
          "Ini jam selesai kelasnya.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    tanpaSkor: true,
    teks: [
      {
        tipe: "isian",
        isi: [
          ["From", "Tollgate Campus Bookstore"],
          ["To", "Zofia Karlin"],
          ["Subject", "Order 5518"],
        ],
      },
      { tipe: "paragraf", teks: "Dear Zofia," },
      {
        tipe: "paragraf",
        teks: "Thank you for ordering from us. Your lab coat and Introduction to Statistics are ready, and you can pick them up any day this week before 6:00 p.m. Unfortunately, the publisher has not sent us Modern Field Botany yet. We now expect it on September 12, about ten days after your course begins.",
      },
      {
        tipe: "paragraf",
        teks: "If you can wait, you do not need to do anything. We will text you when the book is here. If you would rather buy it somewhere else, reply to this e-mail by Friday. We will take the book off your order and return the $64 you paid for it. The science library also has a copy, which anyone can read there without a reservation.",
      },
      { tipe: "paragraf", teks: "Dale Orwin\nOrder Desk" },
    ],
    soal: [
      {
        no: 26,
        kunci: 0,
        tanya: "What is the main purpose of the e-mail?",
        pilihan: [
          "To report a delay in an order",
          "To say that an order is complete",
          "To announce a change in pickup times",
          "To explain how to return a book",
        ],
        bukti:
          "Unfortunately, the publisher has not sent us Modern Field Botany yet.",
        bahas:
          "Surel ini memberi tahu bahwa satu buku “has not sent us … yet” dan baru datang 12 September, lalu menjelaskan pilihan Zofia. Jadi tujuannya mengabarkan pesanan yang terlambat.",
        kenapaSalah: [
          "",
          "Baru dua barang yang siap; satu buku lagi belum datang.",
          "Waktu pengambilan memang disebut, tetapi tidak ada yang berubah.",
          "Yang bisa dikembalikan adalah uangnya; bukunya sendiri belum diterima Zofia.",
        ],
      },
      {
        no: 27,
        kunci: 2,
        tanya: "Why would Zofia reply to the e-mail?",
        pilihan: [
          "To set a pickup time",
          "To get a text message",
          "To get her money back",
          "To borrow a library copy",
        ],
        bukti:
          "We will take the book off your order and return the $64 you paid for it.",
        bahas:
          "Kalau Zofia membalas surel ini, toko akan “return the $64 you paid for it”. Jadi ia membalas kalau ingin uangnya kembali.",
        kenapaSalah: [
          "Barang yang sudah siap bisa diambil “any day this week” tanpa janji.",
          "Pesan singkat dikirim sendiri oleh toko kalau Zofia memilih menunggu.",
          "",
          "Buku di perpustakaan dibaca di sana dan tidak diurus lewat toko.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    tanpaSkor: true,
    teks: [
      { tipe: "judul", teks: "Help Create the Quillan Street Garden" },
      {
        tipe: "paragraf",
        teks: "The empty lot behind the old fire station is becoming a shared garden, and we need volunteers. On April 5 and 12, we will clear away stones and trash. On April 19, we will build wooden planting beds, which neighbors can begin to use in May.",
      },
      {
        tipe: "paragraf",
        teks: "Come on any of these Saturdays from 9:00 a.m. to noon. No experience is necessary. We have gloves and rakes for everyone but only a few shovels, so please bring one if you can. Fennimore Bakery is providing the snacks.",
      },
      {
        tipe: "paragraf",
        teks: "The beds will be given out on May 3. April 5 will be the hardest day, but we expect the fewest volunteers on April 12 because of the spring fair. Anyone who helps on the day of the fair may choose a bed first, even without coming again. The remaining beds will then be offered to other volunteers and to residents of Quillan Street. To join us, just show up, or call Odile Barrow at 555-0148 with questions. Children are welcome with an adult.",
      },
    ],
    soal: [
      {
        no: 28,
        kunci: 3,
        tanya: "What is planned for April 19?",
        pilihan: [
          "Clearing away stones",
          "Choosing garden beds",
          "Planting vegetables",
          "Making garden beds",
        ],
        bukti:
          "On April 19, we will build wooden planting beds, which neighbors can begin to use in May.",
        bahas:
          "Untuk 19 April tertulis “we will build wooden planting beds”. Jadi hari itu relawan membuat petak tanamnya.",
        kenapaSalah: [
          "Batu dan sampah dibersihkan pada 5 dan 12 April.",
          "Petaknya baru dibagikan pada 3 Mei.",
          "Petaknya baru bisa dipakai bulan Mei.",
          "",
        ],
      },
      {
        no: 29,
        kunci: 0,
        tanya: "What are volunteers asked to bring?",
        pilihan: ["A shovel", "A rake", "Some gloves", "Some snacks"],
        bukti:
          "We have gloves and rakes for everyone but only a few shovels, so please bring one if you can.",
        bahas:
          "Yang jumlahnya kurang adalah sekop: “only a few shovels, so please bring one”. Kata “one” menunjuk ke sekop.",
        kenapaSalah: [
          "",
          "Penggaruk sudah tersedia untuk semua orang.",
          "Sarung tangan sudah tersedia untuk semua orang.",
          "Makanan ringan disediakan Fennimore Bakery.",
        ],
      },
      {
        no: 30,
        kunci: 3,
        tanya: "Who will be able to choose a garden bed before everyone else?",
        pilihan: [
          "Residents of Quillan Street",
          "Volunteers who help on April 5",
          "Volunteers who come more than once",
          "Volunteers who help on April 12",
        ],
        bukti:
          "Anyone who helps on the day of the fair may choose a bed first, even without coming again.",
        bahas:
          "Yang boleh memilih lebih dulu adalah orang yang membantu “on the day of the fair”. Pasar musim semi itu diadakan pada 12 April, hari yang relawannya diperkirakan paling sedikit.",
        kenapaSalah: [
          "Warga jalan itu baru ditawari petak yang tersisa.",
          "Tanggal 5 April memang hari terberat, tetapi yang didahulukan relawan di hari pasar musim semi.",
          "Datang berkali-kali bukan syaratnya: “even without coming again”.",
          "",
        ],
      },
    ],
  },
  {
    tugas: "akademik",
    judul: "Waiting for Rain",
    paragraf: [
      "After a wet winter, some deserts are covered so thickly with flowers that visitors may think someone planted them. Most of these plants are annuals, which sprout, bloom, and die within a few months. What remains through the long dry period is their seeds. Buried in the soil, they can wait for years, almost completely inactive, using very little of their stored food, until conditions are right.",
      "Rain alone does not always wake these seeds. A light shower may wet only the surface, and a plant that sprouted then would soon dry out. In some species, the seed coat contains chemicals that prevent growth. Heavy rain washes them away. In experiments, such seeds grew when water was poured onto the soil. When the soil was soaked from below instead, they had plenty of water but did not grow, because the chemicals stayed in place. Temperature matters as well: many spring flowers sprout only when the soil is cool.",
      "Even after ideal rain, some seeds of the same species do not sprout. This may seem wasteful, but it works like insurance. If every seed grew at once and the following weeks were hot and dry, the whole population could be lost. Because part of the supply stays in the ground, the species survives even when a good share of the young plants die.",
    ],
    soal: [
      {
        no: 31,
        kunci: 3,
        tanya:
          "According to paragraph 1, what might visitors wrongly think about the flowers?",
        pilihan: [
          "They bloom every spring.",
          "They live for many years.",
          "The wind brought their seeds.",
          "People planted them there.",
        ],
        bukti:
          "some deserts are covered so thickly with flowers that visitors may think someone planted them",
        bahas:
          "Bunganya tumbuh begitu rapat sampai “visitors may think someone planted them”. Jadi pengunjung bisa mengira bunga itu sengaja ditanam orang, padahal tumbuh sendiri dari biji di tanah.",
        kenapaSalah: [
          "Bunganya muncul setelah musim dingin yang basah, tetapi dugaan pengunjung soal itu tidak disebut.",
          "Yang bisa bertahan bertahun-tahun adalah bijinya, dan itu bukan dugaan pengunjung.",
          "Bijinya memang disebut, tetapi terkubur di tanah; angin tidak dibahas.",
          "",
        ],
      },
      {
        no: 32,
        kunci: 0,
        tanya: 'What does "the supply" in paragraph 3 refer to?',
        pilihan: [
          "The seeds of a species",
          "The food inside a seed",
          "The water in the soil",
          "The chemicals on a seed",
        ],
        bukti:
          "Because part of the supply stays in the ground, the species survives",
        bahas:
          "Paragraf ini dimulai dengan “some seeds of the same species do not sprout”. Biji yang belum tumbuh itulah bagian yang “stays in the ground”, jadi “the supply” adalah persediaan biji spesies itu.",
        kenapaSalah: [
          "",
          "Makanan di dalam biji dibahas di paragraf pertama, bukan di sini.",
          "Yang tinggal di tanah adalah biji yang belum tumbuh; sisa air tidak disebut.",
          "Zat kimia di kulit biji dibahas di paragraf kedua, bukan di sini.",
        ],
      },
      {
        no: 33,
        kunci: 3,
        tanya: 'The word "good" in paragraph 3 is closest in meaning to',
        pilihan: ["suitable", "thorough", "usable", "large"],
        bukti: "even when a good share of the young plants die",
        bahas:
          "“A good share of the young plants” berarti bagian yang cukup besar dari tanaman muda itu. Jadi “good” di sini menunjukkan jumlah yang besar (large), bukan mutu.",
        kenapaSalah: [
          "Ini arti “good” untuk syarat yang cocok, sedangkan di sini yang dibahas banyaknya tanaman yang mati.",
          "Ini arti “good” untuk sesuatu yang dilakukan sampai tuntas, misalnya “a good soaking”.",
          "Ini arti “good” untuk barang yang masih bisa dipakai, bukan untuk jumlah.",
          "",
        ],
      },
      {
        no: 34,
        kunci: 1,
        tanya:
          "In the experiments, what was true of the soil in which the seeds did not grow?",
        pilihan: [
          "It had too little water.",
          "It was watered from below.",
          "It was kept too warm.",
          "It was wet only at the surface.",
        ],
        bukti:
          "When the soil was soaked from below instead, they had plenty of water but did not grow, because the chemicals stayed in place.",
        bahas:
          "Biji tumbuh kalau air dituang ke atas tanah, tetapi tidak tumbuh saat “the soil was soaked from below”. Air dari bawah tidak mencuci zat kimia yang menahan pertumbuhan.",
        kenapaSalah: [
          "Airnya justru banyak: “they had plenty of water”.",
          "",
          "Suhu tanah dibahas terpisah untuk bunga musim semi, bukan di percobaan ini.",
          "Ini akibat hujan ringan di alam; di percobaan, tanahnya dibasahi sampai basah kuyup dari bawah.",
        ],
      },
      {
        no: 35,
        kunci: 2,
        tanya:
          'Why does the author mention weeks that are "hot and dry" in paragraph 3?',
        pilihan: [
          "To describe the weather that seeds need",
          "To explain why desert plants die so quickly",
          "To show the danger of sprouting all together",
          "To contrast summer with spring in the desert",
        ],
        bukti:
          "If every seed grew at once and the following weeks were hot and dry, the whole population could be lost.",
        bahas:
          "Kalau “every seed grew at once” lalu cuacanya panas dan kering, “the whole population could be lost”. Contoh itu menunjukkan bahayanya kalau semua biji tumbuh bersamaan.",
        kenapaSalah: [
          "Cuaca panas dan kering justru mematikan tanaman yang baru tumbuh.",
          "Umur tanaman yang pendek dibahas di paragraf pertama, bukan di sini.",
          "",
          "Paragraf ini tidak membandingkan dua musim.",
        ],
      },
    ],
  },
];

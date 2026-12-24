import type { KelompokBaca } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 3, Reading modul 1: no. 1–35. Tanpa skor: 11–20 dan 26–30.

export const R1: KelompokBaca[] = [
  {
    tugas: "kata",
    paragraf:
      "Before rubber erasers existed, people used bread to remove pencil marks from paper. They [pressed] soft [pieces] onto [the] paper [and] rubbed [until] the [marks] disappeared. [Bread] worked [fairly] well, [but] it [soon] became dry or moldy. In the late 1700s, shops in England began to sell small cubes of natural rubber, which cleaned a page with less effort. These early erasers had problems of their own, since they smelled bad and turned sticky in hot weather. A heat treatment developed in the 1800s made rubber stronger, and erasers finally became common.",
    soal: [
      {
        no: 1,
        bahas:
          "Sesudah “They” perlu kata kerja lampau, sejajar dengan “rubbed”. Yang mulai dengan pre- dan cocok dengan “onto” adalah “pressed” (menekan).",
      },
      {
        no: 2,
        bahas:
          "Sesudah “soft” perlu kata benda jamak. Yang ditekan ke kertas adalah potongan roti: “pieces”.",
      },
      {
        no: 3,
        bahas:
          "Kertasnya sudah disebut di kalimat pertama, jadi kata tiga huruf sebelum “paper” adalah “the”.",
      },
      {
        no: 4,
        bahas:
          "Kata ini menghubungkan dua kegiatan orang yang sama, menekan dan “rubbed” (menggosok), jadi “and”.",
      },
      {
        no: 5,
        bahas:
          "Orang menggosok terus sampai goresannya hilang. Kata hubung lima huruf yang mulai dengan un- adalah “until” (sampai).",
      },
      {
        no: 6,
        bahas:
          "Yang hilang karena digosok adalah goresan pensil. Kalimat pertama sudah menyebutnya: “pencil marks”.",
      },
      {
        no: 7,
        bahas:
          "Kalimat ini menilai bahan yang dipakai sebelum penghapus karet, yaitu roti: “Bread”. Karena di awal kalimat, hurufnya besar.",
      },
      {
        no: 8,
        bahas:
          "Sebelum “well” perlu kata keterangan yang mulai dengan fai-: “fairly well” = cukup baik.",
      },
      {
        no: 9,
        bahas:
          "Bagian pertama bernilai baik (“worked … well”), bagian kedua buruk (“dry or moldy”). Pertentangan itu dihubungkan dengan “but”.",
      },
      {
        no: 10,
        bahas:
          "Kata empat huruf sebelum “became” yang menerangkan waktu adalah “soon”: “it soon became dry” = roti itu cepat menjadi kering.",
      },
    ],
  },
  {
    tugas: "kata",
    tanpaSkor: true,
    paragraf:
      "A dandelion can send its seeds a long way from the place where it grows. Each [seed] hangs [under] many [thin] hairs [and] looks [like] a small [parachute]. When [the] wind [blows], it [lifts] the [tiny] seed away from the flower. Air flowing between the hairs slows its fall, so the seed can stay up for some time. In wet weather, the hairs close, and most seeds remain on the plant. On a dry day, they open again, which gives each seed a better chance of going far.",
    soal: [
      {
        no: 11,
        bahas:
          "Kalimat pertama membahas “its seeds”. Sesudah “Each” kata bendanya tunggal, jadi “seed”.",
      },
      {
        no: 12,
        bahas:
          "Sesudah “hangs” dan sebelum “many … hairs” perlu kata depan tempat yang mulai dengan un-: “under” (di bawah).",
      },
      {
        no: 13,
        bahas:
          "Di antara “many” dan “hairs” perlu kata sifat. Yang empat huruf, mulai dengan th-, dan cocok untuk rambut adalah “thin” (tipis).",
      },
      {
        no: 14,
        bahas:
          "Kata ini menghubungkan dua kata kerja dengan subjek yang sama, “hangs” dan “looks”, jadi “and”.",
      },
      {
        no: 15,
        bahas:
          "Sesudah “looks” dan sebelum kata benda dipakai “like”: “looks like” = tampak seperti.",
      },
      {
        no: 16,
        bahas:
          "Biji yang tergantung di bawah banyak rambut dan melayang di udara tampak seperti parasut kecil: “parachute”.",
      },
      {
        no: 17,
        bahas:
          "Sebelum kata benda “wind” perlu kata tiga huruf yang mulai dengan t-, yaitu “the”.",
      },
      {
        no: 18,
        bahas:
          "Subjeknya “the wind”, jadi kata kerjanya “blows” (bertiup), dengan -s karena subjeknya tunggal.",
      },
      {
        no: 19,
        bahas:
          "Sesudah subjek “it” (= angin) perlu kata kerja berakhiran -s. Angin mengangkat biji itu dari bunganya: “lifts”.",
      },
      {
        no: 20,
        bahas:
          "Di antara “the” dan “seed” perlu kata sifat. Yang empat huruf, mulai dengan ti-, dan cocok untuk biji adalah “tiny” (sangat kecil).",
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "Brackwater Parcel Service" },
      { tipe: "judul", teks: "We Could Not Deliver Your Package" },
      {
        tipe: "isian",
        isi: [
          ["Name", "Verity Osgood"],
          ["Address", "48 Alder Court, Apartment 6"],
          ["Package", "One large box from Lumley Lamps"],
          ["Delivery attempt", "Friday, May 9, 2:40 p.m."],
          [
            "Driver's note",
            "Your son came to the door, but he is 15. The sender wants a signature from someone 21 or older.",
          ],
          [
            "Our depot",
            "700 Canner Road\nMonday–Friday, 8:00 a.m.–6:00 p.m.\nSaturday, 9:00 a.m.–1:00 p.m. (for sending packages only)",
          ],
        ],
      },
      {
        tipe: "paragraf",
        teks: "Your package will be at our depot from tomorrow morning. To pick it up, bring this notice and a photo ID. If you do not come, we will try your address again on Tuesday, May 13. After that, the package will go back to the sender.",
      },
    ],
    soal: [
      {
        no: 21,
        kunci: 2,
        tanya: "Why was the package not delivered?",
        pilihan: [
          "No one came to the door",
          "The box was too big to leave there",
          "The person at home was too young",
          "The address on it was not correct",
        ],
        bukti:
          "Your son came to the door, but he is 15. The sender wants a signature from someone 21 or older.",
        bahas:
          "Yang membuka pintu berumur 15 tahun, sedangkan tanda tangannya harus dari “someone 21 or older”. Jadi orang yang ada di rumah masih terlalu muda.",
        kenapaSalah: [
          "Ada yang membuka pintu: “Your son came to the door”.",
          "Kotaknya memang besar, tetapi masalahnya tanda tangan, bukan ukurannya.",
          "",
          "Sopir sampai di alamat yang benar dan bertemu anak Ms. Osgood.",
        ],
      },
      {
        no: 22,
        kunci: 2,
        tanya: "What is the earliest day Ms. Osgood can pick up the package?",
        pilihan: ["Friday", "Saturday", "Monday", "Tuesday"],
        bukti: "Saturday, 9:00 a.m.–1:00 p.m. (for sending packages only)",
        bahas:
          "Paketnya ada di depot mulai Sabtu pagi, tetapi hari Sabtu depot hanya melayani pengiriman (“for sending packages only”). Hari Minggu tidak ada di daftar jam buka, jadi paling cepat hari Senin.",
        kenapaSalah: [
          "Jumat adalah hari sopir datang; paketnya baru ada di depot besok paginya.",
          "Hari Sabtu depot buka, tetapi hanya untuk orang yang mengirim paket.",
          "",
          "Selasa adalah hari sopir datang lagi kalau paketnya belum diambil.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      {
        tipe: "isian",
        isi: [
          ["From", "Imogen Frayne"],
          ["To", "Evening Cooking Course"],
          ["Subject", "New location"],
        ],
      },
      { tipe: "paragraf", teks: "Hello, everyone," },
      {
        tipe: "paragraf",
        teks: "Thank you for the wonderful dumplings last week. Starting on October 8, we will meet in the kitchen at Pruett Middle School. The city is replacing the ovens at the community center, so nobody can cook there until December. The center will stay open, and our group is still small enough for its kitchen. The one at the school is a little smaller.",
      },
      {
        tipe: "paragraf",
        teks: "The school needs its own ovens on the 8th, so we will make soup that evening and save the bread for the following week. On October 22, we will end the course with fruit pies, as planned.",
      },
      {
        tipe: "paragraf",
        teks: "Please use the door behind the school. If you drive, park at the library across the street, because the spaces in front are for the basketball teams. We still start at 6:30 p.m.",
      },
      { tipe: "paragraf", teks: "Imogen Frayne\nCourse Committee" },
    ],
    soal: [
      {
        no: 23,
        kunci: 1,
        tanya: "Why is the class moving to a different place?",
        pilihan: [
          "The group has become too large",
          "New ovens are being put in",
          "The community center is closing",
          "The new kitchen has more space",
        ],
        bukti:
          "The city is replacing the ovens at the community center, so nobody can cook there until December.",
        bahas:
          "Dapur lama tidak bisa dipakai karena “the city is replacing the ovens”. Jadi kelasnya pindah karena oven baru sedang dipasang di sana.",
        kenapaSalah: [
          "Kelompoknya masih cukup kecil untuk dapur lama: “still small enough for its kitchen”.",
          "",
          "Gedungnya tetap buka: “The center will stay open”.",
          "Dapur di sekolah justru sedikit lebih kecil.",
        ],
      },
      {
        no: 24,
        kunci: 3,
        tanya: "Where should students leave their cars?",
        pilihan: [
          "In front of the school",
          "Behind the school",
          "At the community center",
          "At the library",
        ],
        bukti: "If you drive, park at the library across the street",
        bahas:
          "Untuk yang membawa mobil tertulis “park at the library across the street”. Tempat di depan sekolah dipakai tim basket.",
        kenapaSalah: [
          "Tempat di depan sekolah disediakan untuk tim basket.",
          "Di belakang sekolah ada pintu masuknya, bukan tempat parkirnya.",
          "Itu tempat kelas yang lama, bukan tempat parkir untuk kelas yang baru.",
          "",
        ],
      },
      {
        no: 25,
        kunci: 3,
        tanya: "What will the class make on October 15?",
        pilihan: ["Soup", "Fruit pies", "Dumplings", "Bread"],
        bukti:
          "we will make soup that evening and save the bread for the following week",
        bahas:
          "Pada 8 Oktober kelas membuat sup, dan rotinya disimpan “for the following week”. Seminggu setelah 8 Oktober adalah 15 Oktober.",
        kenapaSalah: [
          "Sup dibuat pada 8 Oktober, saat oven sekolah tidak bisa dipakai.",
          "Pai buah dibuat pada 22 Oktober, di pertemuan terakhir.",
          "Dumpling sudah dibuat minggu lalu.",
          "",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    tanpaSkor: true,
    teks: [
      { tipe: "judul", teks: "The Ferry House" },
      { tipe: "judul", teks: "Wickersby's Town Museum" },
      {
        tipe: "tabel",
        kolom: ["Day", "April–October", "November–March"],
        baris: [
          ["Monday", "Closed", "Closed"],
          ["Tuesday–Friday", "10:00 a.m.–4:00 p.m.", "11:00 a.m.–3:00 p.m."],
          ["Saturday", "9:00 a.m.–5:00 p.m.", "10:00 a.m.–3:00 p.m."],
          ["Sunday", "Noon–5:00 p.m.", "Closed"],
        ],
      },
      {
        tipe: "daftar",
        isi: [
          "The boat shed opens one hour after the museum.",
          "House tours begin at 2:00 p.m. on Saturdays and Sundays.",
          "Admission is $6, or $3 for students, children under 12, and visitors over 65. Show proof of a Wickersby address, and you pay nothing.",
        ],
      },
    ],
    soal: [
      {
        no: 26,
        kunci: 2,
        tanya: "When does the boat shed open on Sundays in May?",
        pilihan: ["10:00 a.m.", "Noon", "1:00 p.m.", "2:00 p.m."],
        bukti: "The boat shed opens one hour after the museum.",
        bahas:
          "Pada hari Minggu di bulan Mei museumnya buka mulai “Noon” (pukul 12 siang), dan “the boat shed opens one hour after the museum”. Jadi gudang perahunya buka pukul 1 siang.",
        kenapaSalah: [
          "Ini jam buka gudang perahu pada hari Sabtu, satu jam setelah pukul 9.",
          "Ini jam buka museumnya; gudang perahu buka satu jam kemudian.",
          "",
          "Ini jam mulai tur rumahnya, bukan jam buka gudang perahu.",
        ],
      },
      {
        no: 27,
        kunci: 0,
        tanya: "Who can visit the museum for free?",
        pilihan: [
          "Residents of the town",
          "Children under 12",
          "University students",
          "Visitors over the age of 65",
        ],
        bukti: "Show proof of a Wickersby address, and you pay nothing.",
        bahas:
          "Orang dengan “a Wickersby address” tidak membayar (“you pay nothing”). Wickersby adalah nama kotanya, seperti di judul “Wickersby's Town Museum”, jadi yang gratis adalah warga kota itu.",
        kenapaSalah: [
          "",
          "Anak di bawah 12 tahun tetap membayar $3.",
          "Mahasiswa dan pelajar tetap membayar $3.",
          "Pengunjung di atas 65 tahun tetap membayar $3.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    tanpaSkor: true,
    teks: [
      {
        tipe: "pesan",
        oleh: "Irene (landlord)",
        jam: "9:05 a.m.",
        teks: "Hi, everyone. The new windows are finally here! Workers will put them in on the second floor on Monday and on the first floor on Tuesday. They'll cover the furniture and take down any pictures, because the walls will shake. I'm having all the curtains washed, so I'll come and get those myself on Sunday. All I ask is that you move any plants away from the windows.",
      },
      {
        tipe: "pesan",
        oleh: "Lionel",
        jam: "9:20 a.m.",
        teks: "Thanks, Irene! I'm upstairs in 2B. I work nights and sleep until noon. Could they start with 2A and do mine later?",
      },
      {
        tipe: "pesan",
        oleh: "Irene (landlord)",
        jam: "9:24 a.m.",
        teks: "No problem. They'll get to you around 1:00. By the way, one of your windows was made in the wrong size, so they'll be back on Friday with the right one. Everything else will be finished the day they come. They'll even take the old windows away and paint around the new ones.",
      },
    ],
    soal: [
      {
        no: 28,
        kunci: 1,
        tanya: "What are tenants asked to do before the workers come?",
        pilihan: [
          "Remove the curtains",
          "Move the plants",
          "Cover the furniture",
          "Take down the pictures",
        ],
        bukti: "All I ask is that you move any plants away from the windows.",
        bahas:
          "Irene hanya meminta satu hal: “move any plants away from the windows”. Hal lain dikerjakan oleh para pekerja atau oleh Irene sendiri.",
        kenapaSalah: [
          "Tirainya diambil sendiri oleh Irene pada hari Minggu untuk dicuci.",
          "",
          "Perabotnya ditutupi oleh para pekerja.",
          "Gambarnya diturunkan oleh para pekerja, karena dindingnya akan bergetar.",
        ],
      },
      {
        no: 29,
        kunci: 1,
        tanya: "When will the workers start on Lionel's apartment?",
        pilihan: [
          "Monday morning",
          "Monday afternoon",
          "Tuesday morning",
          "Tuesday afternoon",
        ],
        bukti:
          "Workers will put them in on the second floor on Monday and on the first floor on Tuesday.",
        bahas:
          "Lionel tinggal “upstairs in 2B”, jadi apartemennya di lantai dua, yang dikerjakan hari Senin. Irene bilang pekerja sampai di sana “around 1:00”, yaitu siang hari.",
        kenapaSalah: [
          "Harinya benar, tetapi pagi itu Lionel masih tidur dan pekerja mulai dari 2A.",
          "",
          "Hari Selasa untuk lantai satu, sedangkan Lionel tinggal di lantai dua.",
          "Jamnya cocok, tetapi hari Selasa untuk lantai satu.",
        ],
      },
      {
        no: 30,
        kunci: 0,
        tanya: "Why will the workers come back on Friday?",
        pilihan: [
          "To put in one more window",
          "To take away the old windows",
          "To paint around the windows",
          "To repair damage to the walls",
        ],
        bukti:
          "one of your windows was made in the wrong size, so they'll be back on Friday with the right one",
        bahas:
          "Satu jendela Lionel salah ukuran, jadi pekerja kembali “with the right one”. Artinya masih ada satu jendela yang harus dipasang.",
        kenapaSalah: [
          "",
          "Jendela lama dibawa pada hari pemasangan, bukan hari Jumat.",
          "Pengecatan juga selesai pada hari pemasangan.",
          "Dinding hanya disebut akan bergetar; tidak ada kerusakan yang diperbaiki.",
        ],
      },
    ],
  },
  {
    tugas: "akademik",
    judul: "The Story of Ultramarine",
    paragraf: [
      "For centuries, the most prized blue in European painting was ultramarine, made from lapis lazuli, a stone that traders brought from what is now Afghanistan. To get the blue out of the powdered stone, workers mixed it with wax, resin, and oil and kneaded the dough in a liquid made from wood ash, where the blue grains sank. An Italian painter wrote around 1400 that young women did this better than men.",
      "Patrons worried about how the pigment was used in their paintings, and some contracts stated what each ounce should cost. A sixteenth-century writer tells of the head of a monastery who made ultramarine himself, kept the supply in his own charge, and watched his painter closely. Offended, the painter rinsed his brush in a bowl of water after every few strokes, so the man kept bringing more blue. Later, the painter took the grains from the bottom of the bowl and gave them back, telling the man to believe in honest people.",
      "An accident brought the price down. In the early 1800s, a French factory found a blue material like ultramarine inside its furnaces, and a prize was later offered for a way to make it. The French chemist who won in 1828 kept his method to himself, but that same year a German chemist published one of his own.",
    ],
    soal: [
      {
        no: 31,
        kunci: 0,
        tanya:
          "According to paragraph 1, who was said to be good at making the pigment?",
        pilihan: ["Young women", "Trained painters", "Monks", "Stone traders"],
        bukti:
          "An Italian painter wrote around 1400 that young women did this better than men.",
        bahas:
          "“Did this” berarti pekerjaan di kalimat sebelumnya, yaitu mengeluarkan warna biru dari bubuk batu. Menurut seorang pelukis Italia, perempuan muda mengerjakannya “better than men”.",
        kenapaSalah: [
          "",
          "Pelukis adalah orang yang menulis pendapat itu, bukan yang disebut pandai membuatnya.",
          "Kepala biara baru muncul di paragraf 2, dan kepandaiannya tidak dinilai.",
          "Pedagang hanya membawa batunya dari tempat yang jauh.",
        ],
      },
      {
        no: 32,
        kunci: 3,
        tanya: 'What does "them" in paragraph 2 refer to?',
        pilihan: [
          "The paintings",
          "The contracts",
          "The strokes",
          "The grains",
        ],
        bukti:
          "the painter took the grains from the bottom of the bowl and gave them back",
        bahas:
          "Pelukis itu mengambil “the grains” (butiran biru) dari dasar mangkuk, lalu mengembalikannya kepada pemiliknya. Jadi “them” adalah butiran itu.",
        kenapaSalah: [
          "Lukisan disebut di awal paragraf, tetapi bukan benda yang diambil dari mangkuk.",
          "Kontrak hanya disebut sebagai tempat menulis harga pigmennya.",
          "“Strokes” adalah sapuan kuas, yang tidak bisa dikembalikan.",
          "",
        ],
      },
      {
        no: 33,
        kunci: 1,
        tanya: 'The word "charge" in paragraph 2 is closest in meaning to',
        pilihan: ["price", "care", "order", "duty"],
        bukti: "kept the supply in his own charge",
        bahas:
          "Kepala biara itu menyimpan sendiri persediaan birunya dan harus terus membawakannya untuk si pelukis. Jadi “in his own charge” berarti dalam penjagaannya sendiri (care).",
        kenapaSalah: [
          "Ini arti “charge” untuk biaya; di sini yang dibahas siapa yang menyimpan pigmennya.",
          "",
          "“Charge” bisa berarti perintah, tetapi persediaan tidak disimpan di dalam perintah.",
          "“Charge” bisa berarti tugas, tetapi di sini maksudnya pigmen itu ia jaga sendiri.",
        ],
      },
      {
        no: 34,
        kunci: 0,
        tanya:
          "Why did the painter described in paragraph 2 rinse his brush so often?",
        pilihan: [
          "To make a point about trust",
          "To stop the colors from mixing",
          "To keep some blue for himself",
          "To make the pigment last longer",
        ],
        bukti: "gave them back, telling the man to believe in honest people",
        bahas:
          "Pelukis itu tersinggung (“Offended”) karena diawasi terus. Ia mengumpulkan biru di mangkuk, lalu mengembalikannya sambil menyuruh orang itu percaya kepada orang jujur. Jadi tujuannya memberi pelajaran tentang kepercayaan.",
        kenapaSalah: [
          "",
          "Bacaan tidak menyebut warna lain atau masalah warna yang bercampur.",
          "Biru yang terkumpul di mangkuk justru ia kembalikan.",
          "Akibatnya justru sebaliknya: pigmen harus terus dibawakan lagi.",
        ],
      },
      {
        no: 35,
        kunci: 3,
        tanya: "Why does the author mention a German chemist in paragraph 3?",
        pilihan: [
          "To suggest that the prize was unfair",
          "To explain where the idea came from",
          "To show that the first method was weak",
          "To explain how a method became public",
        ],
        bukti:
          "kept his method to himself, but that same year a German chemist published one of his own",
        bahas:
          "Pemenang hadiahnya merahasiakan caranya (“kept his method to himself”), “but” pada tahun yang sama ahli kimia Jerman menerbitkan cara lain, yaitu caranya sendiri (“published one of his own”). Jadi ia disebut untuk menjelaskan bagaimana sebuah cara membuat biru itu bisa diketahui orang banyak.",
        kenapaSalah: [
          "Bacaan hanya menyebut siapa yang menang, tanpa menilai adil atau tidaknya.",
          "Gagasannya berawal dari bahan biru di tungku pabrik Prancis.",
          "Cara yang pertama memenangkan hadiah; kelemahannya tidak disebut.",
          "",
        ],
      },
    ],
  },
];

import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const DM: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "mr1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Who left all these muffins on the kitchen table?",
      },
    ],
    soal: [
      {
        no: 33,
        pilihan: [
          "Usually around eight o'clock.",
          "It's in the drawer by the stove.",
          "My roommate made them last night.",
          "Our flight left an hour late.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini menjawab “jam berapa” sesuatu biasanya terjadi, padahal yang ditanyakan adalah orangnya.",
          "Ini menjawab “di mana” letak sebuah barang, bukan “siapa” yang menaruh muffin itu.",
          "",
          "“Left” di sini berarti berangkat, sedangkan di pertanyaannya berarti menaruh lalu meninggalkan sesuatu.",
        ],
        bukti: "Who left all these muffins on the kitchen table?",
        bahas:
          "“Who left all these muffins” menanyakan siapa yang menaruh muffin itu di meja. “My roommate made them last night” menyebut orangnya, yaitu teman sekamarnya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Could you lend me ten dollars until Friday?",
      },
    ],
    soal: [
      {
        no: 34,
        pilihan: [
          "We're usually closed on Fridays.",
          "That's cheaper than I expected.",
          "Thanks, I'll pay you back soon.",
          "I only have my card on me.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini tentang hari tutup sebuah toko atau kantor, padahal hari Jumat di sini adalah batas waktu pinjamannya.",
          "Ini menilai harga barang, padahal sepuluh dolar di sini adalah uang yang mau dipinjam.",
          "Ini ucapan orang yang meminjam uang, padahal yang meminjam adalah wanita itu.",
          "",
        ],
        bukti: "Could you lend me ten dollars until Friday?",
        bahas:
          "Wanita itu ingin meminjam uang (“Could you lend me ten dollars”). “I only have my card on me” menolak secara tidak langsung: orang itu hanya membawa kartu, jadi tidak punya uang tunai.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr3.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "My alarm didn't go off this morning, and I slept through my quiz.",
      },
    ],
    soal: [
      {
        no: 35,
        pilihan: [
          "Will the professor let you retake it?",
          "Did the noise wake you up?",
          "How many questions did you get wrong?",
          "Do you want me to turn it off?",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Alarmnya justru tidak berbunyi, jadi tidak ada suara yang membangunkannya.",
          "Pria itu tidak ikut kuisnya, jadi tidak ada jawaban yang salah.",
          "Alarmnya tidak berbunyi, jadi tidak ada yang perlu dimatikan.",
        ],
        bukti: "I slept through my quiz",
        bahas:
          "Alarmnya tidak berbunyi (“didn't go off”), jadi pria itu masih tidur saat kuisnya berlangsung (“slept through my quiz”). “Will the professor let you retake it?” menanyakan apakah ia boleh ikut kuis itu lain waktu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr4.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Let's get some ice cream before the movie starts.",
      },
    ],
    soal: [
      {
        no: 36,
        pilihan: [
          "It was better than the book.",
          "It ended around ten, I think.",
          "My sister starts there next week.",
          "We've only got five minutes.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini menilai film yang sudah ditonton, padahal filmnya belum mulai.",
          "Ini menjawab jam selesainya sebuah acara, padahal filmnya belum mulai.",
          "“Starts” di sini tentang orang yang mulai kerja atau sekolah, bukan film yang mulai.",
          "",
        ],
        bukti: "Let's get some ice cream before the movie starts.",
        bahas:
          "Wanita itu mengajak membeli es krim “before the movie starts”. “We've only got five minutes” menolak secara halus, karena waktunya tinggal lima menit sebelum film mulai.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr5.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Is anyone sitting here, or can I take this chair?",
      },
    ],
    soal: [
      {
        no: 37,
        pilihan: [
          "It takes about half an hour.",
          "My friend will be right back.",
          "We sat in the second row.",
          "He's taking it next semester.",
        ],
        kunci: 1,
        kenapaSalah: [
          "“Takes” di sini tentang lamanya waktu, padahal “take this chair” berarti mengambil kursi.",
          "",
          "Ini menjawab di mana mereka duduk di acara yang sudah lewat, bukan apakah kursi ini kosong.",
          "“Taking it” di sini berarti mengambil mata kuliah, bukan mengambil kursi.",
        ],
        bukti: "Is anyone sitting here, or can I take this chair?",
        bahas:
          "Pria itu bertanya apakah kursinya boleh diambil (“can I take this chair”). “My friend will be right back” berarti tidak, karena kursi itu dipakai temannya yang sebentar lagi kembali.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr6.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "They're giving away free T-shirts in front of the cafeteria right now.",
      },
    ],
    soal: [
      {
        no: 38,
        pilihan: [
          "I hope they have my size.",
          "I'm free after three, too.",
          "The front row is fine with me.",
          "I washed it in cold water.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "“Free” di sini berarti punya waktu luang, padahal di kalimat wanita itu berarti gratis.",
          "“Front” dipakai lagi, tetapi ini tentang memilih tempat duduk.",
          "Ini menjawab cara mencuci sebuah baju, padahal kaus gratisnya belum diambil.",
        ],
        bukti: "They're giving away free T-shirts",
        bahas:
          "Wanita itu memberi kabar bahwa ada kaus yang dibagikan gratis (“giving away free T-shirts”). “I hope they have my size” berarti orang itu mau mengambil satu dan berharap ada ukurannya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr7.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "How long does it take to walk to the post office?",
      },
    ],
    soal: [
      {
        no: 39,
        pilihan: [
          "Just a few stamps, please.",
          "I walk the dog twice a day.",
          "I've only ever driven there.",
          "About two pounds, I think.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini ucapan pembeli di kantor pos, bukan jawaban berapa lama berjalan ke sana.",
          "“Walk the dog” berarti mengajak anjing jalan-jalan, dan ini menjawab “seberapa sering”, bukan “berapa lama”.",
          "",
          "Ini menjawab berat sebuah paket, bukan lama berjalan kaki.",
        ],
        bukti: "How long does it take to walk",
        bahas:
          "“How long does it take to walk” menanyakan lama berjalan kaki. “I've only ever driven there” berarti ia tidak tahu, karena selama ini selalu naik mobil ke sana.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "mc1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Are you going somewhere? You usually do your laundry on Sundays.",
      },
      {
        oleh: "Man",
        teks: "My sister's graduating on Saturday, and I'm out of clean shirts. These will be dry in ten minutes.",
      },
      {
        oleh: "Woman",
        teks: "That's exciting. Did you get her a present?",
      },
      {
        oleh: "Man",
        teks: "Yes, last month. And my bus isn't until noon tomorrow, so I have plenty of time to pack. But she wants me to make lunch for thirty people, and all I can make is toast.",
      },
      {
        oleh: "Woman",
        teks: "Try pasta. My roommate has an easy recipe. I'll send it to you.",
      },
      {
        oleh: "Man",
        teks: "You're a lifesaver. What about you? Another soccer game?",
      },
      {
        oleh: "Woman",
        teks: "No, they moved it to next week. I was going to sleep all day Saturday, but my boss at the bookstore called. Somebody's sick, so now I'm working.",
      },
      {
        oleh: "Man",
        teks: "At least you'll make some money.",
      },
    ],
    soal: [
      {
        no: 40,
        tanya: "What does the woman suggest that the man do?",
        pilihan: [
          "Buy another gift",
          "Make some pasta",
          "Take an earlier bus",
          "Borrow a clean shirt",
        ],
        kunci: 1,
        kenapaSalah: [
          "Wanita itu hanya bertanya apakah hadiahnya sudah ada, dan ternyata sudah dibeli bulan lalu.",
          "",
          "Busnya baru berangkat besok siang, dan wanita itu tidak menyuruhnya berangkat lebih awal.",
          "Kemejanya sendiri akan kering sepuluh menit lagi, jadi ia tidak perlu meminjam.",
        ],
        bukti: "Try pasta. My roommate has an easy recipe.",
        bahas:
          "Pria itu harus membuat makan siang untuk tiga puluh orang, padahal ia hanya bisa membuat roti panggang. Wanita itu menyarankan “Try pasta” dan akan mengirim resep yang mudah.",
      },
      {
        no: 41,
        tanya: "What will the woman do on Saturday?",
        pilihan: [
          "Play in a soccer game",
          "Go to a graduation",
          "Sleep most of the day",
          "Work at a bookstore",
        ],
        kunci: 3,
        kenapaSalah: [
          "Pertandingannya dipindah ke minggu depan.",
          "Yang pergi ke acara kelulusan adalah pria itu.",
          "Itu rencana awalnya (“I was going to sleep”), tetapi batal karena bosnya menelepon.",
          "",
        ],
        bukti:
          "my boss at the bookstore called. Somebody's sick, so now I'm working.",
        bahas:
          "Bosnya di toko buku (“my boss at the bookstore”) menelepon karena ada pegawai yang sakit. Wanita itu berkata “so now I'm working”, jadi hari Sabtu ia bekerja di sana.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "mc2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi. I always lock my bike outside Dawson Hall, and it's getting rusty from all this rain. Is there anywhere with a roof?",
      },
      {
        oleh: "Man",
        teks: "There's a bike room under the library. It's ten dollars a semester.",
      },
      {
        oleh: "Woman",
        teks: "Is it safe? My roommate's bike was stolen last fall.",
      },
      {
        oleh: "Man",
        teks: "You need your student card to get in, and there's a camera.",
      },
      {
        oleh: "Woman",
        teks: "Great. It's a longer walk to class, but I don't mind. Can I pay now?",
      },
      {
        oleh: "Man",
        teks: "First, I need the number from the bottom of your bike.",
      },
      {
        oleh: "Woman",
        teks: "Could I email it to you?",
      },
      {
        oleh: "Man",
        teks: "Just take a picture of it. People always copy it down wrong. Then come back before four, and I'll set everything up.",
      },
      {
        oleh: "Woman",
        teks: "OK, my bike's right outside.",
      },
    ],
    soal: [
      {
        no: 42,
        tanya: "Why does the woman talk to the man?",
        pilihan: [
          "To report a stolen bike",
          "To keep her bike dry",
          "To pay a parking fine",
          "To park closer to class",
        ],
        kunci: 1,
        kenapaSalah: [
          "Yang pernah dicuri adalah sepeda teman sekamarnya, dan itu terjadi musim gugur lalu.",
          "",
          "Sepuluh dolar adalah biaya ruang sepeda per semester, bukan denda.",
          "Tempat yang baru justru lebih jauh dari kelasnya (“a longer walk to class”).",
        ],
        bukti: "it's getting rusty from all this rain",
        bahas:
          "Sepedanya mulai berkarat karena hujan (“getting rusty from all this rain”), jadi ia bertanya “Is there anywhere with a roof?” Ia mencari tempat beratap supaya sepedanya tidak kehujanan.",
      },
      {
        no: 43,
        tanya: "Why does the man ask for a picture?",
        pilihan: [
          "Numbers often get copied wrong",
          "Bikes often get stolen on campus",
          "Emails sometimes get lost",
          "Her student card needs a photo",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Pencurian sepeda disebut oleh wanita itu, dan bukan itu alasan petugasnya meminta foto.",
          "Wanita itu menawarkan mengirim email, tetapi petugasnya tidak berkata bahwa email bisa hilang.",
          "Kartu mahasiswa hanya dipakai untuk masuk ke ruang sepeda, dan tidak perlu foto baru.",
        ],
        bukti: "People always copy it down wrong.",
        bahas:
          "Petugasnya perlu nomor di bagian bawah sepeda, lalu berkata “Just take a picture of it. People always copy it down wrong”. “Copy down” berarti menyalin, jadi ia meminta foto karena orang sering salah menyalin nomornya.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "ma1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hello, everyone. I look after this building, and I have some news about tomorrow. A crew is replacing some old wires on the roof, so we won't have any electricity from six in the morning until noon. The building will stay open, and your classes will meet as usual. But the elevator won't run, so give yourself time for the stairs. You don't have to turn off the computers in the basement tonight. We'll do that. The refrigerator in the lounge will be off, too, so if you have food in there, please take it home this evening. Thanks, and sorry for the trouble.",
      },
    ],
    soal: [
      {
        no: 44,
        tanya: "Where will a crew be working tomorrow?",
        pilihan: [
          "In the elevator",
          "On the stairs",
          "In the basement",
          "On the roof",
        ],
        kunci: 3,
        kenapaSalah: [
          "Liftnya tidak diperbaiki; lift itu hanya mati selama tidak ada listrik.",
          "Tangga adalah jalan yang dipakai orang selama liftnya mati, bukan tempat para pekerja.",
          "Yang ada di ruang bawah tanah adalah komputer, bukan kabel yang diganti.",
          "",
        ],
        bukti: "A crew is replacing some old wires on the roof",
        bahas:
          "“Crew” berarti sekelompok pekerja. Mereka mengganti kabel lama “on the roof”, jadi tempat kerjanya di atap. Karena itulah listriknya mati sampai tengah hari.",
      },
      {
        no: 45,
        tanya: "What are some people asked to do this evening?",
        pilihan: [
          "Shut down the computers",
          "Use the stairs",
          "Take home their food",
          "Leave the building by six",
        ],
        kunci: 2,
        kenapaSalah: [
          "Komputernya akan dimatikan oleh petugas gedung (“We'll do that”).",
          "Tangga dipakai besok, saat liftnya mati, bukan malam ini.",
          "",
          "Jam enam adalah jam listrik mulai padam besok pagi, bukan batas waktu pulang.",
        ],
        bukti: "so if you have food in there, please take it home this evening",
        bahas:
          "Kulkas di ruang santai juga akan mati, jadi orang yang menyimpan makanan di sana diminta “please take it home this evening”. “It” adalah makanan itu.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "ma2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Hi, everybody. I work at the front desk here at the gym, and we're running out of space. Since September, you've left behind fourteen sweatshirts, six pairs of shoes, and one cowboy hat. Everything's on the long table by the exit, so please look for your things on your way out. You have until Friday. Last year we sold what was left, and we made nine dollars. So this time, the theater students are taking the clothes for their spring play. If you don't want to see your favorite sweatshirt on a stage, come and get it.",
      },
    ],
    soal: [
      {
        no: 46,
        tanya: "What is the speaker trying to do?",
        pilihan: [
          "Advertise a clothing sale",
          "Clear some space at the gym",
          "Ask for donated clothes",
          "Find help for the front desk",
        ],
        kunci: 1,
        kenapaSalah: [
          "Barang sisanya dijual tahun lalu, bukan tahun ini.",
          "",
          "Pembicara tidak meminta pakaian; ia ingin mahasiswa mengambil kembali barang mereka sendiri.",
          "Meja depan hanya tempat pembicara bekerja; ia tidak mencari pegawai.",
        ],
        bukti: "we're running out of space",
        bahas:
          "Gym-nya “running out of space”, artinya hampir kehabisan tempat, karena banyak barang mahasiswa yang tertinggal. Karena itu pembicara meminta mereka mengambil barangnya, supaya tempatnya lega lagi.",
      },
      {
        no: 47,
        tanya: "What will happen to some clothes after Friday?",
        pilihan: [
          "They will be used in a play",
          "They will be sold for a few dollars",
          "They will be moved to the front desk",
          "They will stay by the exit",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Itu yang dilakukan tahun lalu, dan hasilnya hanya sembilan dolar.",
          "Meja depan adalah tempat pembicara bekerja, bukan tempat pakaiannya dipindahkan.",
          "Pakaiannya ada di dekat pintu keluar hanya sampai hari Jumat.",
        ],
        bukti:
          "So this time, the theater students are taking the clothes for their spring play.",
        bahas:
          "Batas mengambilnya hari Jumat (“You have until Friday”). Sesudah itu “the theater students are taking the clothes for their spring play”, jadi pakaian yang tersisa akan dipakai di sebuah drama.",
      },
    ],
  },
];

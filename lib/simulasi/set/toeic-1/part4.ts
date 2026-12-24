import type { RekamanToeic } from "@/lib/simulasi/toeic.types";

// TOEIC Set 1, Part 4: 10 pembicaraan, soal 71–100.

export const PART4: RekamanToeic[] = [
  {
    rujukan: "telephone message",
    audio: "p4-01.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hello, this message is for Mr. Okafor. This is Renata calling from Dunmore Carpets about the order for your dining room. The wool carpet you picked arrived at our warehouse this morning, but when our team unrolled it, they noticed a long stain along one edge. We don't want to install it in that condition, so we've asked the manufacturer to send another roll. Unfortunately, that means we can't come on Thursday as planned. The new roll should get here early next week, and our crew is free on either Wednesday or Friday. To thank you for your patience, we'll take away your old carpet at no charge. Please call me back at this number and let me know which of those two days suits you.",
      },
    ],
    soal: [
      {
        no: 71,
        kunci: 2,
        jenis: "Topik",
        tanya: "Why is the speaker calling?",
        audio: "q71.mp3",
        pilihan: [
          "To correct a measurement",
          "To request a missing payment",
          "To describe a problem with a product",
          "To suggest a different color",
        ],
        bahas:
          "Penelepon memberi tahu bahwa karpet yang datang punya “a long stain along one edge”, jadi barangnya bermasalah.",
        kenapaSalah: [
          "Ukuran ruangan atau karpet tidak dibahas.",
          "Tidak ada pembayaran yang ditagih.",
          "",
          "Karpet penggantinya sama, bukan warna lain.",
        ],
      },
      {
        no: 72,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the speaker offer to do for free?",
        audio: "q72.mp3",
        pilihan: [
          "Clean a rug",
          "Remove some old flooring",
          "Store some furniture",
          "Deliver some samples",
        ],
        bahas:
          "Toko akan “take away your old carpet at no charge”, artinya membawa pergi karpet lama tanpa biaya.",
        kenapaSalah: [
          "Karpet yang bernoda diganti, bukan dibersihkan.",
          "",
          "Penyimpanan perabot tidak disebut.",
          "Yang akan dikirim gulungan karpet baru, bukan contoh.",
        ],
      },
      {
        no: 73,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What is the listener asked to do?",
        audio: "q73.mp3",
        pilihan: [
          "Choose a date",
          "Visit a store",
          "Measure a room",
          "Send a photograph",
        ],
        bahas:
          "Pendengar diminta menelepon dan memberi tahu “which of those two days suits you”, yaitu memilih Rabu atau Jumat.",
        kenapaSalah: [
          "",
          "Dia diminta menelepon, bukan datang ke toko.",
          "Tidak ada permintaan untuk mengukur ruangan.",
          "Foto tidak disebut sama sekali.",
        ],
      },
    ],
  },
  {
    rujukan: "announcement",
    audio: "p4-02.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good afternoon, everyone. This is your captain speaking. We've finished boarding, and the skies ahead look clear, but I'm afraid we can't leave the gate just yet. Some of the meal carts for this flight were put on the wrong aircraft, and the catering truck is bringing them over now. That should take about twenty-five minutes. While we wait, you're welcome to get up and stretch your legs, but please keep the area by the front door clear. I know some of you have connecting flights in Denver. We should make up most of the lost time in the air. Even so, our gate agents there will be waiting for you as you come off the plane, and they'll help you find your next flight. Thank you for your patience.",
      },
    ],
    soal: [
      {
        no: 74,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What is causing a delay?",
        audio: "q74.mp3",
        pilihan: [
          "Some supplies have not arrived.",
          "Some passengers are late.",
          "The weather is poor.",
          "A door needs to be repaired.",
        ],
        bahas:
          "Pesawat menunggu “meal carts” yang salah dimasukkan ke pesawat lain dan sedang diantar oleh “catering truck”.",
        kenapaSalah: [
          "",
          "Semua penumpang sudah naik: “We've finished boarding”.",
          "Cuacanya baik: “the skies ahead look clear”.",
          "Pintu hanya disebut supaya areanya tidak terhalang.",
        ],
      },
      {
        no: 75,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the speaker say the listeners may do now?",
        audio: "q75.mp3",
        pilihan: [
          "Use their phones",
          "Order a drink",
          "Get off the plane",
          "Leave their seats",
        ],
        bahas:
          "Kapten berkata “you're welcome to get up and stretch your legs”, jadi penumpang boleh berdiri dari kursinya.",
        kenapaSalah: [
          "Pemakaian telepon tidak dibahas.",
          "Tidak ada tawaran minuman.",
          "Mereka boleh berdiri, tetapi tidak disebut boleh turun.",
          "",
        ],
      },
      {
        no: 76,
        kunci: 1,
        jenis: "Rincian",
        tanya: "According to the speaker, what will happen in Denver?",
        audio: "q76.mp3",
        pilihan: [
          "Meals will be handed out.",
          "Staff will meet passengers at the gate.",
          "A new crew will come on board.",
          "A connecting flight will be delayed.",
        ],
        bahas:
          "Di Denver, “gate agents” akan “be waiting for you as you come off the plane”, jadi petugas menemui penumpang di gerbang.",
        kenapaSalah: [
          "Kereta makanan ditunggu sekarang, sebelum berangkat.",
          "",
          "Pergantian kru tidak disebut.",
          "Yang terlambat pesawat ini; penerbangan lanjutan tidak dikatakan tertunda.",
        ],
      },
    ],
  },
  {
    rujukan: "talk",
    audio: "p4-03.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Good morning, and welcome to Halvorsen Packaging. I'm Priya Nair, and I'll be leading today's session. Our machines are fast and powerful, so before you go anywhere near them, you need to know how to work around them without getting hurt. This morning, we'll cover protective clothing and warning signs, and after lunch, we'll walk through the production floor together. At the end of the day, there's a short quiz. You'll need at least eighty percent on it before your supervisor can give you any shifts. Don't worry, nearly everybody does well. First, though, please take the yellow sheet out of your folder and write down the name and phone number of someone we can reach in an emergency.",
      },
    ],
    soal: [
      {
        no: 77,
        kunci: 3,
        jenis: "Topik",
        tanya: "What is the session mainly about?",
        audio: "q77.mp3",
        pilihan: [
          "Improving product quality",
          "Repairing equipment",
          "Reducing waste",
          "Preventing injuries",
        ],
        bahas:
          "Pembicara ingin peserta tahu cara bekerja di dekat mesin “without getting hurt”, jadi topiknya mencegah kecelakaan kerja.",
        kenapaSalah: [
          "Mutu produk tidak dibahas.",
          "Mesin disebut karena berbahaya, bukan karena rusak.",
          "Limbah produksi tidak disebut.",
          "",
        ],
      },
      {
        no: 78,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What must the listeners do before they are given shifts?",
        audio: "q78.mp3",
        pilihan: [
          "Sign a contract",
          "Pass a test",
          "Visit a clinic",
          "Meet with a supervisor",
        ],
        bahas:
          "Peserta harus mendapat “at least eighty percent” di “a short quiz” sebelum diberi jadwal kerja.",
        kenapaSalah: [
          "Kontrak kerja tidak disebut.",
          "",
          "Tidak ada pemeriksaan kesehatan yang disebut.",
          "Supervisor memberi jadwal; pertemuan dengannya tidak disyaratkan.",
        ],
      },
      {
        no: 79,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What will the listeners most likely do next?",
        audio: "q79.mp3",
        pilihan: [
          "Fill out a form",
          "Put on a uniform",
          "Tour a work area",
          "Watch a video",
        ],
        bahas:
          "Setelah kata “First, though”, peserta diminta mengambil “the yellow sheet” dan menulis kontak darurat di situ.",
        kenapaSalah: [
          "",
          "Pakaian pelindung baru dibahas nanti, bukan dipakai sekarang.",
          "Berkeliling area produksi baru dilakukan setelah makan siang.",
          "Video tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "advertisement",
    audio: "p4-04.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Is your staff still spending Friday afternoons emptying trash cans and wiping down the break room? Leave that to Brightwell. We look after offices of every size in the Tri-County area, from two-room clinics to ten-story buildings. Other companies send whoever happens to be available. With Brightwell, the team you meet on the first day is the team you'll see on every visit, so they know exactly how you like things done. And if you sign up for six months before the end of April, we'll wash all your windows for nothing. Wondering what it would cost? Go to Brightwell Services dot com, type in the size of your office, and you'll see a price in less than a minute.",
      },
    ],
    soal: [
      {
        no: 80,
        kunci: 0,
        jenis: "Topik",
        tanya: "What type of business is being advertised?",
        audio: "q80.mp3",
        pilihan: [
          "A cleaning service",
          "A security company",
          "A moving company",
          "A property rental agency",
        ],
        bahas:
          "Brightwell mengambil alih pekerjaan “emptying trash cans and wiping down the break room”, yaitu membersihkan kantor.",
        kenapaSalah: [
          "",
          "Penjagaan gedung tidak ditawarkan.",
          "Tidak ada jasa pindahan kantor.",
          "Ukuran kantor disebut untuk harga jasa, bukan sewa.",
        ],
      },
      {
        no: 81,
        kunci: 1,
        jenis: "Rincian",
        tanya:
          "According to the speaker, how is the business different from others?",
        audio: "q81.mp3",
        pilihan: [
          "It has the lowest prices in the area.",
          "It sends the same workers each time.",
          "It answers calls at any hour.",
          "It guarantees its work for six months.",
        ],
        bahas:
          "Tim yang datang di hari pertama “is the team you'll see on every visit”, sedangkan perusahaan lain mengirim siapa saja.",
        kenapaSalah: [
          "Harganya tidak dibandingkan dengan perusahaan lain.",
          "",
          "Jam layanan telepon tidak disebut.",
          "Enam bulan adalah lama langganan, bukan masa jaminan.",
        ],
      },
      {
        no: 82,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What can the listeners do on a Web site?",
        audio: "q82.mp3",
        pilihan: [
          "Read customer reviews",
          "Schedule a visit",
          "Download a coupon",
          "Get a price estimate",
        ],
        bahas:
          "Di situsnya, pendengar mengetik ukuran kantor lalu “you'll see a price in less than a minute”.",
        kenapaSalah: [
          "Ulasan pelanggan tidak disebut.",
          "Situsnya disebut untuk melihat harga, bukan membuat janji.",
          "Promonya cuci jendela gratis, bukan kupon.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "talk",
    audio: "p4-05.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Welcome to Castellano Chocolates. I'm Mei-Ling, and I'll be showing you around today. My great-uncle started this business in nineteen fifty-two, selling candy from a cart outside the train station, and we've been in this building since nineteen seventy. We'll begin in the roasting room and finish in the packing area, where the boxes are still filled by hand. Normally, we'd visit the molding room too, but a new machine is being put in there this week. Instead, one of our chefs will show you how she decorates our holiday chocolates. You're welcome to take pictures anywhere in the building. Now, the roasting room gets very warm, so before we go in, please hang your jackets on the hooks behind me.",
      },
    ],
    soal: [
      {
        no: 83,
        kunci: 2,
        jenis: "Rincian",
        tanya: "According to the speaker, what happened in 1970?",
        audio: "q83.mp3",
        pilihan: [
          "The company was founded.",
          "A shop opened at a train station.",
          "The business moved to its current site.",
          "A new owner took over.",
        ],
        bahas:
          "Usahanya dimulai dengan gerobak di luar stasiun, lalu “we've been in this building since nineteen seventy”. Jadi pada tahun itu usahanya pindah ke gedung yang sekarang.",
        kenapaSalah: [
          "Usahanya sudah dimulai pada tahun 1952.",
          "Di stasiun hanya ada gerobak, dan itu pada tahun 1952.",
          "",
          "Pergantian pemilik tidak disebut.",
        ],
      },
      {
        no: 84,
        kunci: 2,
        jenis: "Rincian",
        tanya: "Why will the listeners be unable to see the molding room?",
        audio: "q84.mp3",
        pilihan: [
          "The floor is being cleaned.",
          "An inspection is taking place.",
          "Some equipment is being installed.",
          "A private event is being held.",
        ],
        bahas:
          "Ruang itu dilewati karena “a new machine is being put in there this week”, artinya ada mesin yang sedang dipasang.",
        kenapaSalah: [
          "Pembersihan lantai tidak disebut.",
          "Tidak ada pemeriksaan yang disebut.",
          "",
          "Peragaan menghias cokelat adalah penggantinya, bukan penyebabnya.",
        ],
      },
      {
        no: 85,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What are the listeners asked to do before the tour begins?",
        audio: "q85.mp3",
        pilihan: [
          "Put away their cameras",
          "Wash their hands",
          "Cover their hair",
          "Take off their coats",
        ],
        bahas:
          "Karena ruangannya panas, peserta diminta “hang your jackets on the hooks”, jadi jaketnya dilepas dulu.",
        kenapaSalah: [
          "Memotret justru boleh di seluruh gedung.",
          "Mencuci tangan tidak diminta.",
          "Penutup rambut tidak disebut.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "excerpt from a meeting",
    audio: "p4-06.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Thanks for coming in early. Let's start with the desk lamps we launched in April. Orders were well above our target, and I know some of you would like us to double production right away. But we've all seen a strong first month. Remember the folding chairs? They sold out in three weeks, and by the end of summer, we had a warehouse full of them. So for now, we'll keep making the same number of lamps and look at the figures again in June. In the meantime, I'd like to know what buyers actually think. Kofi has put together a short list of questions. This week, please call five of the stores you sell to and go through it with them.",
      },
    ],
    soal: [
      {
        no: 86,
        kunci: 1,
        jenis: "Kesimpulan",
        tanya: "Where do the listeners most likely work?",
        audio: "q86.mp3",
        pilihan: [
          "At a clothing manufacturer",
          "At a home furnishings company",
          "At a toy manufacturer",
          "At a packaged food company",
        ],
        bahas:
          "Perusahaannya membuat dan menjual “desk lamps” dan “folding chairs”, yaitu perlengkapan rumah.",
        kenapaSalah: [
          "Produknya lampu dan kursi, bukan pakaian.",
          "",
          "Mainan tidak disebut.",
          "Makanan tidak disebut.",
        ],
      },
      {
        no: 87,
        kunci: 3,
        jenis: "Maksud ucapan",
        tanya:
          'What does the speaker imply when he says, "They sold out in three weeks"?',
        audio: "q87.mp3",
        pilihan: [
          "A popular item should be brought back.",
          "Production should be increased right away.",
          "The price of a product was too low.",
          "Strong early sales may not continue.",
        ],
        bahas:
          "Kursi lipat itu cepat habis, tetapi di akhir musim panas “we had a warehouse full of them”. Jadi penjualan awal yang bagus belum tentu bertahan.",
        kenapaSalah: [
          "Kursinya jadi contoh peringatan, bukan barang yang ingin dijual lagi.",
          "Itu keinginan sebagian peserta; dia memilih jumlah produksi yang sama.",
          "Harga kursinya tidak disebut.",
          "",
        ],
      },
      {
        no: 88,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the speaker ask the listeners to do this week?",
        audio: "q88.mp3",
        pilihan: [
          "Revise a report",
          "Contact some customers",
          "Visit a warehouse",
          "Prepare a presentation",
        ],
        bahas:
          "Mereka diminta “call five of the stores you sell to”, yaitu menelepon toko yang menjadi pelanggan mereka.",
        kenapaSalah: [
          "Angkanya dilihat lagi bulan Juni, bukan minggu ini.",
          "",
          "Gudang hanya disebut dalam cerita tentang kursi.",
          "Presentasi tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "news report",
    audio: "p4-07.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "This is Dana Whitfield with your evening traffic report. Starting tomorrow at six A.M., the Miller Street Bridge will be closed in both directions while crews replace the road surface. The city had planned to do this work in March, but the Harbor Tunnel was still being repaired then, and drivers needed at least one way across the river. The tunnel is fully open now, so cars will be sent through it until the bridge reopens on Sunday night. Expect long lines there. There's some rain in the forecast, but the city says that won't affect the schedule. If you work downtown, you may want to leave your car at home. The city is running extra buses from the Eastgate parking lot every ten minutes, and there's no charge to ride. Stay with us, because up next, Paul Adeyemi talks with the owner of the new seafood restaurant on the waterfront.",
      },
    ],
    soal: [
      {
        no: 89,
        kunci: 2,
        jenis: "Rincian",
        tanya: "Why was some work on a bridge postponed?",
        audio: "q89.mp3",
        pilihan: [
          "Funding was not available.",
          "There were not enough workers.",
          "Another project was not finished.",
          "The weather was too wet.",
        ],
        bahas:
          "Pekerjaan itu direncanakan bulan Maret, tetapi saat itu “the Harbor Tunnel was still being repaired”, jadi perbaikan terowongan harus selesai dulu.",
        kenapaSalah: [
          "Masalah dana tidak disebut.",
          "Kekurangan pekerja tidak disebut.",
          "",
          "Hujan baru diperkirakan turun nanti dan tidak mengubah jadwal.",
        ],
      },
      {
        no: 90,
        kunci: 3,
        jenis: "Rincian",
        tanya:
          "What does the speaker suggest that people who work downtown do?",
        audio: "q90.mp3",
        pilihan: [
          "Work from home",
          "Check a map online",
          "Call a city office",
          "Ride a bus",
        ],
        bahas:
          "Pekerja di pusat kota disarankan meninggalkan mobil karena ada “extra buses” yang gratis.",
        kenapaSalah: [
          "Yang ditinggal di rumah mobilnya, bukan orangnya.",
          "Peta di internet tidak disebut.",
          "Pendengar tidak diminta menelepon pemerintah kota.",
          "",
        ],
      },
      {
        no: 91,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What will the listeners most likely hear next?",
        audio: "q91.mp3",
        pilihan: [
          "A weather forecast",
          "A sports report",
          "Some music",
          "An interview",
        ],
        bahas:
          "Acara berikutnya adalah Paul Adeyemi yang “talks with the owner of the new seafood restaurant”, yaitu wawancara.",
        kenapaSalah: [
          "Hujan hanya disinggung dalam berita jembatan, bukan acara berikutnya.",
          "Berita olahraga tidak disebut.",
          "Musik tidak disebut.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "introduction",
    audio: "p4-08.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good evening, and welcome to our small-business seminar. Tonight's guest is Ingrid Solberg, and her topic is one that many of you have asked for: how to find good employees and get them to stay. Ms. Solberg opened a tiny bakery twelve years ago with one part-time helper. Today, she has nine shops across the state, and most of her managers began at the front counter. When I invited her, I suggested a one-hour lecture. She laughed and said she'd much rather hear what's on your minds and respond to that. So, there are cards and pens on your tables. I'll come around to pick them up in about five minutes. But first, please join me in welcoming Ms. Solberg.",
      },
    ],
    soal: [
      {
        no: 92,
        kunci: 2,
        jenis: "Topik",
        tanya: "What is the topic of the seminar?",
        audio: "q92.mp3",
        pilihan: [
          "Advertising a business",
          "Managing business finances",
          "Hiring and keeping staff",
          "Choosing a business location",
        ],
        bahas:
          "Topiknya “how to find good employees and get them to stay”, yaitu merekrut dan mempertahankan karyawan.",
        kenapaSalah: [
          "Iklan atau promosi tidak dibahas.",
          "Keuangan usaha tidak disebut.",
          "",
          "Jumlah toko disebut, tetapi bukan cara memilih lokasinya.",
        ],
      },
      {
        no: 93,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the speaker say about Ms. Solberg?",
        audio: "q93.mp3",
        pilihan: [
          "She owns several stores.",
          "She has written a book.",
          "She teaches at a college.",
          "She used to work at a bank.",
        ],
        bahas:
          "Usahanya dimulai dari satu toko roti kecil, dan sekarang “she has nine shops across the state”.",
        kenapaSalah: [
          "",
          "Tidak ada buku yang disebut.",
          "Dia pemilik usaha; pekerjaan mengajar tidak disebut.",
          "Pekerjaan di bank tidak disebut.",
        ],
      },
      {
        no: 94,
        kunci: 0,
        jenis: "Maksud ucapan",
        tanya:
          'What does the speaker mean when he says, "there are cards and pens on your tables"?',
        audio: "q94.mp3",
        pilihan: [
          "The listeners should write down questions.",
          "The listeners should take notes.",
          "The listeners should make name tags.",
          "The listeners should join a mailing list.",
        ],
        bahas:
          "Ms. Solberg lebih suka mendengar “what's on your minds” lalu menjawabnya. Jadi kartunya untuk menulis pertanyaan, dan akan dikumpulkan.",
        kenapaSalah: [
          "",
          "Kartunya akan dikumpulkan, jadi bukan untuk catatan sendiri.",
          "Tanda nama tidak disebut.",
          "Daftar penerima email tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "talk and schedule",
    audio: "p4-09.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Good morning, and welcome back for the second day of the Regional Retail Conference. I have a few announcements before the first workshop. The dining hall is being used by another group today, so boxed lunches will be handed out up on the roof, where there are plenty of tables. Next, please take out your schedule. Hugo Brandt's flight was canceled last night, and he won't get here until noon. Luckily, Daniel Osei is already in the building, and the two of them have agreed to trade places. The other workshops will go ahead as printed. Finally, when you leave this afternoon, please drop your name badge in the basket by the main entrance so that we can use the holders again next year.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Day 2 Workshops" },
      {
        tipe: "tabel",
        kolom: ["Time", "Workshop", "Presenter"],
        baris: [
          ["9:00 A.M.", "Writing Better Proposals", "Elena Marsh"],
          ["10:30 A.M.", "Leading Remote Teams", "Hugo Brandt"],
          ["1:00 P.M.", "Using Customer Data", "Farah Aziz"],
          ["2:30 P.M.", "Speaking with Confidence", "Daniel Osei"],
        ],
      },
    ],
    soal: [
      {
        no: 95,
        kunci: 1,
        jenis: "Rincian",
        tanya: "Where will lunch be provided?",
        audio: "q95.mp3",
        pilihan: [
          "In a dining hall",
          "On a rooftop",
          "In a lobby",
          "In a courtyard",
        ],
        bahas:
          "Makan siang dibagikan “up on the roof” karena ruang makannya sedang dipakai kelompok lain.",
        kenapaSalah: [
          "Ruang makan sedang dipakai kelompok lain.",
          "",
          "Pintu utama hanya tempat mengumpulkan tanda nama.",
          "Halaman gedung tidak disebut.",
        ],
      },
      {
        no: 96,
        kunci: 1,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. What time will Daniel Osei's workshop begin?",
        audio: "q96.mp3",
        pilihan: ["9:00 A.M.", "10:30 A.M.", "1:00 P.M.", "2:30 P.M."],
        bahas:
          "Hugo Brandt dan Daniel Osei “have agreed to trade places”. Di jadwal, Hugo Brandt mulai pukul 10:30, jadi jam itu sekarang milik Daniel Osei.",
        kenapaSalah: [
          "Ini jam Elena Marsh, dan jadwalnya tidak berubah.",
          "",
          "Ini jam Farah Aziz, dan jadwalnya tidak berubah.",
          "Ini jam lamanya, yang sekarang dipakai Hugo Brandt.",
        ],
      },
      {
        no: 97,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What are the listeners asked to do at the end of the day?",
        audio: "q97.mp3",
        pilihan: [
          "Return their name badges",
          "Fill out a survey",
          "Pick up a certificate",
          "Register for next year",
        ],
        bahas:
          "Saat pulang, peserta diminta “drop your name badge in the basket” supaya wadahnya bisa dipakai lagi.",
        kenapaSalah: [
          "",
          "Survei tidak disebut.",
          "Sertifikat tidak disebut.",
          "Tahun depan disebut untuk pemakaian ulang wadah tanda nama.",
        ],
      },
    ],
  },
  {
    rujukan: "talk and membership table",
    audio: "p4-10.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Welcome to the open house at Larkspur Fitness Center. I'm Andre Baptiste, the manager. If you've been here before, you'll notice that we've added a second floor, so there's now twice as much room for the exercise machines. Feel free to try any of them this afternoon. And if you decide to join before you leave today, you'll go home with one of our sports bags. Now, please look at the membership table on your handout. Most of you told me at the door that you're here for the swimming pool and that you don't want to spend more than you have to. In that case, choose the cheapest membership that includes it. My staff at the front desk can sign you up.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Larkspur Fitness Center Memberships" },
      {
        tipe: "tabel",
        kolom: ["Membership", "Monthly fee", "Includes"],
        baris: [
          ["Basic", "$25", "Machines"],
          ["Standard", "$35", "Machines, classes"],
          ["Plus", "$45", "Machines, pool"],
          ["Premium", "$60", "Machines, classes, pool"],
        ],
      },
    ],
    soal: [
      {
        no: 98,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the speaker say about the fitness center?",
        audio: "q98.mp3",
        pilihan: [
          "Its hours have been extended.",
          "Its pool has been repaired.",
          "Its building has been enlarged.",
          "Its fees have been lowered.",
        ],
        bahas:
          "Pusat kebugaran itu sudah “added a second floor”, jadi gedungnya sekarang lebih besar.",
        kenapaSalah: [
          "Jam buka tidak disebut.",
          "Kolam renang disebut, tetapi bukan soal perbaikan.",
          "",
          "Tidak dikatakan bahwa biayanya turun.",
        ],
      },
      {
        no: 99,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What will people receive if they join today?",
        audio: "q99.mp3",
        pilihan: ["A bag", "A towel", "A guest pass", "A free class"],
        bahas:
          "Yang mendaftar hari ini akan “go home with one of our sports bags”, jadi hadiahnya tas.",
        kenapaSalah: [
          "",
          "Handuk tidak disebut.",
          "Kartu masuk untuk tamu tidak disebut.",
          "Kelas hanya ada di tabel, bukan sebagai hadiah.",
        ],
      },
      {
        no: 100,
        kunci: 2,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. Which membership does the speaker recommend for most of the listeners?",
        audio: "q100.mp3",
        pilihan: ["Basic", "Standard", "Plus", "Premium"],
        bahas:
          "Kebanyakan pendengar ingin berenang, dan disarankan “the cheapest membership that includes it”. Di tabel, kolam renang ada di Plus dan Premium, dan Plus lebih murah.",
        kenapaSalah: [
          "Paling murah, tetapi tidak termasuk kolam renang.",
          "Termasuk kelas, tetapi tidak termasuk kolam renang.",
          "",
          "Termasuk kolam renang, tetapi lebih mahal.",
        ],
      },
    ],
  },
];

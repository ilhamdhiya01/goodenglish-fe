import type { SoalRespons } from "@/lib/simulasi/toeic.types";

export const PART2: SoalRespons[] = [
  {
    no: 7,
    kunci: 2,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "Where", jadi yang dicari tempat. "The security desk by the elevators" adalah tempat mengambil kartu tamu.',
    tanya: "Where can I get a visitor badge?",
    pilihan: [
      "No more than two hours.",
      "My visit went very well.",
      "The security desk by the elevators.",
    ],
    kenapaSalah: [
      "Ini menjawab berapa lama, bukan di mana.",
      '"Visit" hanya mirip "visitor"; tempatnya tidak disebut.',
      "",
    ],
    audio: "r07.mp3",
  },
  {
    no: 8,
    kunci: 2,
    jenis: "Ya atau tidak",
    bahas:
      '"They\'re being delivered tomorrow" berarti brosurnya belum datang. Jawabannya "belum", tetapi disampaikan tidak langsung.',
    tanya: "Have the new brochures arrived from the print shop yet?",
    pilihan: [
      "He's arriving on the noon flight.",
      "There's a printer by the copy room.",
      "They're being delivered tomorrow.",
    ],
    kenapaSalah: [
      "Ini tentang kedatangan seseorang, bukan brosur.",
      '"Printer" hanya mirip "print shop"; ini menunjukkan letak mesin cetak.',
      "",
    ],
    audio: "r08.mp3",
  },
  {
    no: 9,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "When". "The contractor hasn\'t given us a date" berarti waktu selesainya belum diketahui.',
    tanya: "When will the lobby renovations be finished?",
    pilihan: [
      "With new floors and better lighting.",
      "The contractor hasn't given us a date.",
      "It's just past the main entrance.",
    ],
    kenapaSalah: [
      "Ini menyebut isi renovasinya, bukan waktunya.",
      "",
      "Ini menjawab di mana, bukan kapan.",
    ],
    audio: "r09.mp3",
  },
  {
    no: 10,
    kunci: 2,
    jenis: "Pernyataan",
    bahas:
      'Proyektornya bermasalah ("keeps shutting off"). "The room next door is free" menawarkan jalan keluar, yaitu pindah ke ruang sebelah.',
    tanya: "The projector in this conference room keeps shutting off.",
    pilihan: [
      "The conference was moved to June.",
      "The office shuts early on Fridays.",
      "The room next door is free.",
    ],
    kenapaSalah: [
      '"Conference" di sini berarti acara yang jadwalnya berubah, bukan ruangannya.',
      '"Shuts" di sini tentang jam tutup kantor, bukan proyektor yang mati.',
      "",
    ],
    audio: "r10.mp3",
  },
  {
    no: 11,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "Who". Jawabannya menyebut orang yang biasa melatih: "Samuel Okafor usually does that."',
    tanya: "Who's training the new cashiers this week?",
    pilihan: [
      "Samuel Okafor usually does that.",
      "Ms. Reyes takes the early train.",
      "The accountant handles cash payments.",
    ],
    kenapaSalah: [
      "",
      '"Train" di sini berarti kereta, bukan melatih.',
      '"Cash" hanya mirip "cashiers"; ini tentang siapa yang mengurus pembayaran tunai.',
    ],
    audio: "r11.mp3",
  },
  {
    no: 12,
    kunci: 2,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya warna mana yang disukai. "They all look the same to me" berarti ia tidak punya pilihan, karena semua warnanya terlihat sama.',
    tanya: "Which of these paint colors do you like for the waiting room?",
    pilihan: [
      "It was well worth the wait.",
      "The painters were very careful.",
      "They all look the same to me.",
    ],
    kenapaSalah: [
      '"Wait" hanya mirip "waiting room"; ini menilai sesuatu yang sudah lama ditunggu.',
      "Ini tentang tukang catnya, bukan warna catnya.",
      "",
    ],
    audio: "r12.mp3",
  },
  {
    no: 13,
    kunci: 0,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya memastikan apakah pernah bekerja sama dengan pemasok itu. "Only once, a few years ago" berarti pernah, tetapi hanya sekali.',
    tanya: "You've worked with this supplier before, haven't you?",
    pilihan: [
      "Only once, a few years ago.",
      "Yes, they're in the supply closet.",
      "No, I usually walk to work.",
    ],
    kenapaSalah: [
      "",
      '"Supply closet" berarti lemari perlengkapan; ini menyebut letak barang, bukan pengalaman dengan pemasok.',
      '"Walk" hanya mirip bunyi "worked"; ini tentang cara berangkat kerja.',
    ],
    audio: "r13.mp3",
  },
  {
    no: 14,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      '"How long" di sini menanyakan lama perjalanan. "Close to ninety minutes" menyebut lamanya.',
    tanya: "How long is the drive to the airport from here?",
    pilihan: [
      "With parking, somewhere around thirty dollars.",
      "At this hour, close to ninety minutes.",
      "In the summer, about twice a month.",
    ],
    kenapaSalah: [
      "Ini menjawab berapa biayanya, bukan berapa lama.",
      "",
      "Ini menjawab seberapa sering, bukan berapa lama.",
    ],
    audio: "r14.mp3",
  },
  {
    no: 15,
    kunci: 2,
    jenis: "Pilihan",
    bahas:
      'Penanya menawarkan Kamis atau Jumat. "I\'m out of the office both days" berarti kedua hari itu tidak bisa.',
    tanya: "Would you rather meet on Thursday or Friday?",
    pilihan: [
      "It was a pleasure meeting him.",
      "The third door on the left.",
      "I'm out of the office both days.",
    ],
    kenapaSalah: [
      "Ini tentang pertemuan yang sudah lewat.",
      '"Third" hanya mirip bunyi "Thursday"; ini menunjukkan tempat.',
      "",
    ],
    audio: "r15.mp3",
  },
  {
    no: 16,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "Why". "The director\'s flight was delayed" adalah alasan rapatnya dipindah ke siang.',
    tanya: "Why was the staff meeting moved to the afternoon?",
    pilihan: [
      "To the larger room upstairs.",
      "The director's flight was delayed.",
      "My new apartment is closer to work.",
    ],
    kenapaSalah: [
      "Ini menjawab pindah ke mana, bukan kenapa.",
      "",
      "Ini tentang pindah rumah, bukan jadwal rapat.",
    ],
    audio: "r16.mp3",
  },
  {
    no: 17,
    kunci: 1,
    jenis: "Ya atau tidak",
    bahas:
      '"The training session isn\'t until Monday" berarti ia belum bisa memakai sistemnya, karena pelatihannya baru hari Senin.',
    tanya: "Do you know how to use the new expense system?",
    pilihan: [
      "The express shuttle doesn't run on Sundays.",
      "The training session isn't until Monday.",
      "I haven't known him for very long.",
    ],
    kenapaSalah: [
      '"Express" hanya mirip bunyi "expense"; ini tentang jadwal bus antar-jemput.',
      "",
      '"Known" di sini berarti mengenal seseorang, bukan tahu cara memakai sistem.',
    ],
    audio: "r17.mp3",
  },
  {
    no: 18,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Yang ditanyakan pendapat klien. "She had a few concerns about the price" menyampaikan pendapatnya: harganya masih jadi masalah.',
    tanya: "What did the client think of our proposal?",
    pilihan: [
      "She had a few concerns about the price.",
      "At their headquarters in Boston.",
      "I suppose we could take a taxi.",
    ],
    kenapaSalah: [
      "",
      "Ini menjawab di mana, bukan pendapat klien.",
      '"Suppose" hanya mirip bunyi "proposal"; ini tentang naik taksi.',
    ],
    audio: "r18.mp3",
  },
  {
    no: 19,
    kunci: 2,
    jenis: "Pernyataan",
    bahas:
      'Pembicara kehilangan bukti bayar hotelnya. "Have you called the front desk?" adalah saran halus: hubungi hotelnya untuk meminta bukti bayar itu.',
    tanya: "I can't find the receipt for my hotel stay.",
    pilihan: [
      "Have you tried restarting it?",
      "Should I save you a seat?",
      "Have you called the front desk?",
    ],
    kenapaSalah: [
      "Ini saran untuk alat yang bermasalah, bukan bukti bayar yang hilang.",
      '"Seat" hanya mirip bunyi "receipt"; ini menawarkan tempat duduk.',
      "",
    ],
    audio: "r19.mp3",
  },
  {
    no: 20,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      '"Priya is the one who ordered them" tidak menyebut tempat, tetapi maksudnya: tanyakan ke Priya, karena ia yang memesan.',
    tanya: "Where should I put these boxes of paper?",
    pilihan: [
      "Priya is the one who ordered them.",
      "Kenji is putting together the sales report.",
      "Ms. Lindgren wrote that newspaper article.",
    ],
    kenapaSalah: [
      "",
      '"Putting together" berarti menyusun laporan, bukan menaruh kotak.',
      '"Newspaper" berarti koran; ini menyebut penulis artikel, bukan urusan kotak kertas.',
    ],
    audio: "r20.mp3",
  },
  {
    no: 21,
    kunci: 1,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya heran kantinnya belum buka. "They changed the hours last week" menjelaskan sebabnya: jam bukanya sudah berubah.',
    tanya: "Isn't the cafeteria supposed to be open by now?",
    pilihan: [
      "I'm supposed to call him this afternoon.",
      "They changed the hours last week.",
      "They opened a second branch last month.",
    ],
    kenapaSalah: [
      '"Supposed to" di sini tentang rencana menelepon seseorang, bukan jam buka kantin.',
      "",
      '"Opened" di sini berarti membuka cabang baru, bukan jam buka kantin.',
    ],
    audio: "r21.mp3",
  },
  {
    no: 22,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      '"It\'s posted on the company website" memberi tahu tempat melihat batas waktunya, tanpa menyebut tanggalnya langsung.',
    tanya: "When is the deadline for the job application?",
    pilihan: [
      "It's posted on the company website.",
      "It's a full-time position in accounting.",
      "It's right next to the production line.",
    ],
    kenapaSalah: [
      "",
      "Ini menyebut jenis pekerjaannya, bukan batas waktunya.",
      '"Line" hanya mirip "deadline"; ini menunjukkan letak sesuatu di pabrik.',
    ],
    audio: "r22.mp3",
  },
  {
    no: 23,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      '"How did ... go" menanyakan hasil acaranya. "Several people placed orders" berarti hasilnya bagus, karena ada yang memesan.',
    tanya: "How did the product demonstration go yesterday?",
    pilihan: [
      "Several people placed orders.",
      "Go past the bank and turn right.",
      "We produce them in Ohio.",
    ],
    kenapaSalah: [
      "",
      '"Go" di sini menunjukkan jalan, bukan hasil acara.',
      "Ini menyebut tempat pembuatan, bukan hasil acara.",
    ],
    audio: "r23.mp3",
  },
  {
    no: 24,
    kunci: 1,
    jenis: "Pernyataan",
    bahas:
      'Truknya mogok ("won\'t start"). "Let\'s use the van instead" memberi jalan keluar: pakai mobil van.',
    tanya: "Our delivery truck won't start this morning.",
    pilihan: [
      "The meeting starts at nine fifteen.",
      "Let's use the van instead.",
      "I'd like mine delivered, please.",
    ],
    kenapaSalah: [
      '"Starts" di sini tentang jam rapat, bukan mesin truk.',
      "",
      "Ini permintaan pelanggan, bukan tanggapan soal truk mogok.",
    ],
    audio: "r24.mp3",
  },
  {
    no: 25,
    kunci: 1,
    jenis: "Ya atau tidak",
    bahas:
      '"She\'s been in meetings all day" berarti Carmen belum sempat memeriksa permintaan itu, jadi belum ada persetujuan.',
    tanya: "Did Carmen approve the budget request?",
    pilihan: [
      "He requested a window seat.",
      "She's been in meetings all day.",
      "To improve our sales figures.",
    ],
    kenapaSalah: [
      "Ini tentang permintaan tempat duduk, bukan anggaran.",
      "",
      '"Improve" hanya mirip bunyi "approve"; ini menjawab untuk apa.',
    ],
    audio: "r25.mp3",
  },
  {
    no: 26,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "Who". "I think it belongs to Tomas" menyebut pemilik payungnya, jadi dialah yang meninggalkannya.',
    tanya: "Who left this umbrella in the break room?",
    pilihan: [
      "I think it belongs to Tomas.",
      "I think Hugo is on the left.",
      "I heard Ingrid repaired the brakes.",
    ],
    kenapaSalah: [
      "",
      '"Left" di sini berarti sebelah kiri, bukan meninggalkan.',
      '"Brakes" berarti rem; bunyinya saja yang sama dengan "break".',
    ],
    audio: "r26.mp3",
  },
  {
    no: 27,
    kunci: 1,
    jenis: "Pilihan",
    bahas:
      '"How many guests are we expecting?" bertanya balik, karena pilihan antara katering dan pizza tergantung jumlah tamunya.',
    tanya: "Should we hire a caterer or order pizza for the retirement party?",
    pilihan: [
      "She's worked here for thirty years.",
      "How many guests are we expecting?",
      "My order came with a salad.",
    ],
    kenapaSalah: [
      "Ini tentang lama bekerja, bukan pilihan makanannya.",
      "",
      "Ini tentang pesanan yang sudah datang, bukan rencana pesta.",
    ],
    audio: "r27.mp3",
  },
  {
    no: 28,
    kunci: 2,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya bus mana. "The number twelve stops right outside" menyebut nomor bus yang berhenti di depan gedungnya.',
    tanya: "Which bus should I take to the convention center?",
    pilihan: [
      "The convention ends on the twelfth.",
      "The business center closes at nine tonight.",
      "The number twelve stops right outside.",
    ],
    kenapaSalah: [
      "Ini menyebut tanggal acaranya selesai, bukan busnya.",
      '"Business" hanya mirip bunyi "bus"; ini tentang jam tutup pusat bisnis.',
      "",
    ],
    audio: "r28.mp3",
  },
  {
    no: 29,
    kunci: 0,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya memastikan aturan pengembalian uang untuk barang obral. "You\'d have to ask the manager" berarti ia tidak tahu pasti, jadi tanyakan ke manajernya.',
    tanya: "The store doesn't offer refunds on sale items, does it?",
    pilihan: [
      "You'd have to ask the manager.",
      "I accepted their offer on Friday.",
      "Yes, it's open until nine on Sundays.",
    ],
    kenapaSalah: [
      "",
      '"Offer" di sini berarti tawaran yang diterima seseorang.',
      "Ini tentang jam buka toko, bukan pengembalian uang.",
    ],
    audio: "r29.mp3",
  },
  {
    no: 30,
    kunci: 0,
    jenis: "Pernyataan",
    bahas:
      'Pembicara berniat ikut pelatihan. "I learned a lot from it last year" berarti ia pernah ikut dan menganggapnya berguna.',
    tanya: "I'm thinking of signing up for the leadership workshop.",
    pilihan: [
      "I learned a lot from it last year.",
      "The sign is above the counter.",
      "He shops there every weekend.",
    ],
    kenapaSalah: [
      "",
      '"Sign" di sini berarti papan tanda, bukan mendaftar.',
      '"Shops" hanya mirip "workshop"; ini tentang berbelanja.',
    ],
    audio: "r30.mp3",
  },
  {
    no: 31,
    kunci: 2,
    jenis: "Ya atau tidak",
    bahas:
      '"Let me finish this e-mail first" berarti ia mau membantu, tetapi setelah surelnya selesai.',
    tanya: "Could you help me carry these chairs to the patio?",
    pilihan: [
      "Sure, we can share a taxi.",
      "Thanks, but I've already eaten.",
      "Let me finish this e-mail first.",
    ],
    kenapaSalah: [
      '"Share" hanya mirip bunyi "chairs"; ini menyetujui naik taksi bersama.',
      "Ini menolak tawaran makan, bukan menanggapi permintaan bantuan.",
      "",
    ],
    audio: "r31.mp3",
  },
];

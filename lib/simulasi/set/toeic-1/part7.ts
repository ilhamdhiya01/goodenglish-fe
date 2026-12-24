import type { KelompokTeks } from "@/lib/simulasi/toeic.types";

// TOEIC Set 1, Part 7: 10 teks tunggal (147–175), lalu 2 kelompok teks ganda
// dan 3 kelompok tiga teks (176–200).

export const PART7: KelompokTeks[] = [
  {
    rujukan: "coupon",
    teks: [
      [
        { tipe: "judul", teks: "Penwick Office Supply" },
        { tipe: "judul", teks: "$15 off your next purchase" },
        {
          tipe: "paragraf",
          teks: "Thank you for shopping at our Dalton Avenue store today. This coupon was printed with your receipt to show our appreciation. Come back between March 1 and March 31, spend $75 or more, and we will take $15 off the total.",
        },
        {
          tipe: "daftar",
          isi: [
            "Give this coupon to a cashier at any Penwick store. It is not accepted for online or telephone orders.",
            "Paper, ink, and furniture all qualify. Printers, computers, and gift cards do not.",
            "Limit one coupon per customer. It may not be combined with any other offer.",
          ],
        },
      ],
    ],
    soal: [
      {
        no: 147,
        kunci: 0,
        tanya: "What is true about the coupon?",
        pilihan: [
          "It is valid for one month.",
          "It can be used on a Web site.",
          "It was mailed to customers.",
          "It is for first-time customers.",
        ],
        bahas:
          "Kupon berlaku 'between March 1 and March 31', jadi masa berlakunya satu bulan.",
        kenapaSalah: [
          "",
          "Kupon ini tidak diterima untuk pesanan online.",
          "Kupon ini dicetak bersama struk belanja, bukan dikirim lewat pos.",
          "Kupon ini diberikan kepada orang yang sudah pernah belanja.",
        ],
      },
      {
        no: 148,
        kunci: 1,
        tanya: "For which item could a customer use the coupon?",
        pilihan: [
          "A $60 case of paper",
          "An $80 desk chair",
          "A $100 gift card",
          "A $120 printer",
        ],
        bahas:
          "Belanjanya harus '$75 or more', dan 'furniture' termasuk barang yang boleh. Kursi seharga $80 memenuhi keduanya.",
        kenapaSalah: [
          "Kertas boleh, tetapi harganya belum mencapai $75.",
          "",
          "Kartu hadiah tidak termasuk barang yang boleh.",
          "Printer tidak termasuk barang yang boleh.",
        ],
      },
    ],
  },
  {
    rujukan: "text-message chain",
    teks: [
      [
        {
          tipe: "pesan",
          oleh: "Priya Nair",
          jam: "8:41 A.M.",
          teks: "Hi, Marcus. I'm outside the meeting room on the third floor, but the door is locked. My session for the new cashiers starts at 9:00.",
        },
        {
          tipe: "pesan",
          oleh: "Marcus Bell",
          jam: "8:43 A.M.",
          teks: "That's odd. The cleaners usually leave it open. Did you ask at the security desk?",
        },
        {
          tipe: "pesan",
          oleh: "Priya Nair",
          jam: "8:44 A.M.",
          teks: "Nobody's there. The sign says the guard will be back at 9:15.",
        },
        {
          tipe: "pesan",
          oleh: "Marcus Bell",
          jam: "8:46 A.M.",
          teks: "That's too late for you. I keep a spare key in my office, but I'm still on the train.",
        },
        {
          tipe: "pesan",
          oleh: "Priya Nair",
          jam: "8:47 A.M.",
          teks: "Can anyone else get into your office?",
        },
        {
          tipe: "pesan",
          oleh: "Marcus Bell",
          jam: "8:48 A.M.",
          teks: "Joanna at reception can. I'll call her now and ask her to bring the key up to you.",
        },
        {
          tipe: "pesan",
          oleh: "Priya Nair",
          jam: "8:50 A.M.",
          teks: "Thanks so much! I'll get my handouts in order while I wait.",
        },
      ],
    ],
    soal: [
      {
        no: 149,
        kunci: 3,
        tanya: "What is Ms. Nair preparing to do?",
        pilihan: [
          "Interview some job applicants",
          "Clean a meeting room",
          "Take a train to work",
          "Teach some new employees",
        ],
        bahas:
          "Ms. Nair menulis 'My session for the new cashiers starts at 9:00' dan menyiapkan 'handouts', jadi ia akan melatih karyawan baru.",
        kenapaSalah: [
          "Pesertanya kasir yang sudah diterima, bukan pelamar.",
          "Yang membersihkan ruangan adalah petugas kebersihan.",
          "Yang sedang naik kereta adalah Mr. Bell.",
          "",
        ],
      },
      {
        no: 150,
        kunci: 1,
        tanya:
          'At 8:46 A.M., what does Mr. Bell most likely mean when he writes, "That\'s too late for you"?',
        pilihan: [
          "Ms. Nair should start work earlier.",
          "Ms. Nair cannot wait for a guard to return.",
          "Ms. Nair will not be able to catch a train.",
          "Ms. Nair has missed an important call.",
        ],
        bahas:
          "Penjaga baru kembali 'at 9:15', padahal sesi Ms. Nair mulai 'at 9:00'. Jadi ia tidak bisa menunggu penjaga itu.",
        kenapaSalah: [
          "Mr. Bell tidak mengkritik jam kerja Ms. Nair.",
          "",
          "Ms. Nair sudah di kantor dan tidak perlu naik kereta.",
          "Tidak ada telepon yang terlewat di pesan-pesan ini.",
        ],
      },
    ],
  },
  {
    rujukan: "notice",
    teks: [
      [
        { tipe: "judul", teks: "Notice to Tenants of the Larkin Building" },
        {
          tipe: "paragraf",
          teks: "On Thursday, June 12, the water in the entire building will be turned off from 6:00 A.M. to 10:00 A.M. while workers replace an old pipe in the basement. Restrooms and kitchens on all floors will be out of service during this time. The lobby café, which normally opens at 7:00 A.M., will open at 10:30 A.M. that day.",
        },
        {
          tipe: "paragraf",
          teks: "Electricity and elevators will not be affected, so offices may stay open. If you would like bottled water for your staff, call the building office at extension 40 no later than noon on Tuesday, June 10. It will be delivered to your office at no charge.",
        },
        {
          tipe: "paragraf",
          teks: "We apologize for the inconvenience.\nRosa Delgado, Building Manager",
        },
      ],
    ],
    soal: [
      {
        no: 151,
        kunci: 3,
        tanya: "What is indicated about the café on June 12?",
        pilihan: [
          "It will be closed all day.",
          "It will serve only cold food.",
          "It will move to another floor.",
          "It will open later than usual.",
        ],
        bahas:
          "Kafe itu 'normally opens at 7:00 A.M.', tetapi pada hari itu 'will open at 10:30 A.M.', jadi bukanya lebih siang.",
        kenapaSalah: [
          "Kafe tetap buka mulai pukul 10.30.",
          "Jenis makanan di kafe tidak disebut.",
          "Kafe tetap di lobi, tidak pindah lantai.",
          "",
        ],
      },
      {
        no: 152,
        kunci: 0,
        tanya:
          "According to the notice, what can tenants do until noon on June 10?",
        pilihan: [
          "Request a delivery of drinking water",
          "Reserve a parking space",
          "Report a problem with a pipe",
          "Ask to work on a different floor",
        ],
        bahas:
          "Penyewa yang mau 'bottled water' harus menelepon 'no later than noon on Tuesday, June 10', dan airnya diantar ke kantor.",
        kenapaSalah: [
          "",
          "Tempat parkir tidak disebut di pengumuman.",
          "Pipa itu diganti pengelola; penyewa tidak diminta melapor.",
          "Pindah lantai tidak ditawarkan kepada penyewa.",
        ],
      },
    ],
  },
  {
    rujukan: "job advertisement",
    teks: [
      [
        { tipe: "judul", teks: "Warehouse Manager" },
        { tipe: "judul", teks: "Brightwell Kitchenware, Reno" },
        {
          tipe: "paragraf",
          teks: "Brightwell Kitchenware ships pots, dishes, and small appliances to more than 400 stores. This fall we will open a second warehouse, in Reno, and we need a manager to run it. You will supervise 35 workers, plan their schedules, and check stock levels every week.",
        },
        { tipe: "paragraf", teks: "Applicants must have:" },
        {
          tipe: "daftar",
          isi: [
            "four years of warehouse experience, including at least one as a supervisor",
            "a current forklift license",
            "the strength to lift boxes of up to 40 pounds",
          ],
        },
        {
          tipe: "paragraf",
          teks: "You do not need to know our inventory software, as we will teach you how to use it. New managers spend their first three weeks at our main warehouse in Sacramento, and the company pays for their hotel and meals.",
        },
        {
          tipe: "paragraf",
          teks: "To apply, send your résumé and the names of two former supervisors to jobs@brightwell.example by August 15.",
        },
      ],
    ],
    soal: [
      {
        no: 153,
        kunci: 1,
        tanya: "What is indicated about Brightwell Kitchenware?",
        pilihan: [
          "It is moving to a larger warehouse.",
          "It has only one warehouse now.",
          "It is replacing a manager who left.",
          "It is opening a store in Reno.",
        ],
        bahas:
          "Iklan menyebut 'This fall we will open a second warehouse', jadi sekarang gudangnya baru satu, yaitu yang di Sacramento.",
        kenapaSalah: [
          "Gudang di Sacramento tetap dipakai; yang di Reno adalah tambahan.",
          "",
          "Manajer ini untuk gudang baru, bukan pengganti orang lama.",
          "Yang dibuka di Reno adalah gudang, bukan toko.",
        ],
      },
      {
        no: 154,
        kunci: 3,
        tanya: "What is NOT a requirement for the position?",
        pilihan: [
          "Experience leading other workers",
          "Permission to operate a forklift",
          "The ability to lift heavy items",
          "Knowledge of a computer program",
        ],
        bahas:
          "Iklan mengatakan 'You do not need to know our inventory software', jadi pengetahuan tentang program itu bukan syarat.",
        kenapaSalah: [
          "Ini syarat: minimal satu tahun sebagai supervisor.",
          "Ini syarat: pelamar harus punya lisensi forklift.",
          "Ini syarat: kuat mengangkat kotak sampai 40 pon.",
          "",
        ],
      },
      {
        no: 155,
        kunci: 3,
        tanya:
          "What will the new manager most likely do during the first three weeks?",
        pilihan: [
          "Hire a team of workers",
          "Visit stores that sell the products",
          "Take a course to get a license",
          "Work in a different city",
        ],
        bahas:
          "Pekerjaannya di Reno, tetapi manajer baru 'spend their first three weeks at our main warehouse in Sacramento', yaitu di kota lain.",
        kenapaSalah: [
          "Merekrut pekerja tidak disebut sebagai tugas awal.",
          "Kunjungan ke toko tidak disebut di iklan.",
          "Lisensi harus sudah dimiliki sebelum melamar.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "e-mail",
    teks: [
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Manager, Alder Creek Inn"],
            ["From", "Hannah Osei"],
            ["Date", "October 14"],
            ["Subject", "My stay on October 10–12"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Manager," },
        {
          tipe: "paragraf",
          teks: "Last weekend, I stayed at the Alder Creek Inn for the first time while I was in town for my cousin's wedding. Your front desk staff were friendly, and my room was spotless. Unfortunately, the heater did not work on the first night. I reported this at 9:00 P.M. and was told that someone would come right away. Nobody came until the next morning, so I slept in my coat.",
        },
        {
          tipe: "paragraf",
          teks: "The heater was then fixed, and the second night was comfortable. When I checked out, however, I was charged the full $140 for each night. The clerk said that only you could change the bill.",
        },
        {
          tipe: "paragraf",
          teks: "I do not expect all of my money back, but I think it would be fair not to charge me for the first night. I will be back in the area in December, and your answer will help me decide where to stay.",
        },
        { tipe: "paragraf", teks: "Sincerely,\nHannah Osei" },
      ],
    ],
    soal: [
      {
        no: 156,
        kunci: 1,
        tanya: "What problem did Ms. Osei have?",
        pilihan: [
          "She was billed for a service by mistake.",
          "She waited too long for a repair.",
          "Her room was not ready on time.",
          "Her neighbors were noisy at night.",
        ],
        bahas:
          "Pemanasnya rusak dan ia melapor pukul 9 malam, tetapi 'Nobody came until the next morning'. Jadi ia terlalu lama menunggu perbaikan.",
        kenapaSalah: [
          "Tagihannya hanya berisi tarif kamar untuk dua malam.",
          "",
          "Ia tidak mengatakan bahwa kamarnya terlambat siap.",
          "Suara dari kamar lain tidak disebut.",
        ],
      },
      {
        no: 157,
        kunci: 0,
        tanya: "What does Ms. Osei ask the manager to do?",
        pilihan: [
          "Remove one night from her bill",
          "Refund the cost of her whole stay",
          "Give her a discount on a future stay",
          "Take a service fee off her bill",
        ],
        bahas:
          "Menurutnya adil kalau hotel 'not to charge me for the first night', jadi ia minta satu malam dihapus dari tagihannya.",
        kenapaSalah: [
          "",
          "Ia menulis bahwa ia tidak meminta semua uangnya kembali.",
          "Ia akan datang lagi, tetapi tidak meminta potongan untuk itu.",
          "Yang ia persoalkan tarif kamar; biaya layanan tidak disebut.",
        ],
      },
      {
        no: 158,
        kunci: 3,
        tanya: "What is suggested about Ms. Osei?",
        pilihan: [
          "She was traveling on business.",
          "She has already spoken to the manager.",
          "She has stayed at the inn several times.",
          "She is planning another trip to the area.",
        ],
        bahas:
          "Kalimat 'I will be back in the area in December' menunjukkan ia akan datang lagi ke daerah itu.",
        kenapaSalah: [
          "Ia datang untuk pernikahan sepupunya, bukan urusan kerja.",
          "Ia baru bicara dengan petugas, belum dengan manajer.",
          "Ini pertama kalinya ia menginap di sana.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "article",
    teks: [
      [
        { tipe: "judul", teks: "Fontaine Bakery Heads to Mill Street" },
        {
          tipe: "paragraf",
          teks: "MILLBROOK (April 3)—For 22 years, customers have lined up outside Fontaine Bakery on Grant Street. On April 19, the business will open at a new address, the former post office at 60 Mill Street. —[1]—.",
        },
        {
          tipe: "paragraf",
          teks: '"We had no space left," said owner Luc Fontaine, who runs the bakery with his daughter, Elise. "Only three customers could stand inside at once." The new building is four times larger and has seating for 30. —[2]—.',
        },
        {
          tipe: "paragraf",
          teks: "Mr. Fontaine first considered a site in the Eastgate shopping center, where the rent was lower. —[3]—. In the end, he chose Mill Street because most of his regular customers live close enough to go there on foot.",
        },
        {
          tipe: "paragraf",
          teks: "Prices will not change, and all nine employees will keep their jobs. With a second oven, the bakery will also be able to make something that customers have often asked for. —[4]—. Anyone who buys a loaf of bread on opening day will receive one free. The Grant Street shop will close for good on April 12.",
        },
      ],
    ],
    soal: [
      {
        no: 159,
        kunci: 0,
        tanya: "Why is the bakery moving?",
        pilihan: [
          "Its shop is too small.",
          "Its rent has gone up.",
          "Its building has been sold.",
          "Its street is being repaired.",
        ],
        bahas:
          "Pemiliknya berkata 'We had no space left' dan hanya tiga pembeli yang muat di dalam, jadi tokonya terlalu kecil.",
        kenapaSalah: [
          "",
          "Sewa hanya disebut untuk lokasi di Eastgate.",
          "Penjualan gedung tidak disebut di artikel.",
          "Perbaikan jalan tidak disebut di artikel.",
        ],
      },
      {
        no: 160,
        kunci: 0,
        tanya: "What is indicated about the Mill Street location?",
        pilihan: [
          "Its rent is higher than at another site.",
          "It is part of a shopping center.",
          "It was once used as a restaurant.",
          "It has parking spaces for customers.",
        ],
        bahas:
          "Mr. Fontaine sempat melihat lokasi di Eastgate, 'where the rent was lower'. Jadi sewa di Mill Street lebih mahal daripada di sana.",
        kenapaSalah: [
          "",
          "Yang ada di pusat belanja adalah lokasi Eastgate.",
          "Gedung itu dulunya kantor pos.",
          "Artikel menyebut pelanggan berjalan kaki, bukan tempat parkir.",
        ],
      },
      {
        no: 161,
        kunci: 3,
        tanya:
          'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The answer to those requests is a hot sandwich, which will be sold daily until 2:00 P.M."',
        pilihan: ["[1]", "[2]", "[3]", "[4]"],
        bahas:
          "'Those requests' merujuk ke 'something that customers have often asked for' tepat sebelumnya, dan 'one free' sesudahnya merujuk ke sandwich itu.",
        kenapaSalah: [
          "Sebelumnya hanya ada alamat baru, belum ada permintaan pelanggan.",
          "Kalimat sebelumnya tentang ukuran gedung, bukan permintaan pelanggan.",
          "Bagian ini membahas pilihan lokasi, bukan makanan.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "warranty information",
    teks: [
      [
        { tipe: "judul", teks: "Halden Cookware: Ten-Year Warranty" },
        {
          tipe: "paragraf",
          teks: "Thank you for choosing a Halden frying pan. If the handle comes loose or the cooking surface peels during normal home use, we will repair or replace your pan free of charge for ten years from the date of purchase.",
        },
        { tipe: "paragraf", teks: "This warranty does not cover:" },
        {
          tipe: "daftar",
          isi: [
            "pans used in restaurants or other businesses",
            "scratches caused by metal tools",
            "damage caused by heating an empty pan",
            "small changes in color, which are normal",
          ],
        },
        { tipe: "judul", teks: "How to make a claim" },
        {
          tipe: "paragraf",
          teks: "Fill out the form at www.haldencookware.example and attach a clear photograph of the problem and a copy of your receipt. You will hear from us within five business days. Please do not mail the pan to us unless we tell you to. In many cases, we can approve a claim from the photograph alone.",
        },
        {
          tipe: "paragraf",
          teks: "If your pan is no longer made, we will send you the most similar one from our current line. Please keep this card, as you will need to enter the number on the back when you make a claim.",
        },
      ],
    ],
    soal: [
      {
        no: 162,
        kunci: 1,
        tanya: "Why should customers keep the card?",
        pilihan: [
          "It proves when a pan was bought.",
          "It is needed to complete a form.",
          "It has to be mailed in with a pan.",
          "It lists a number to call for help.",
        ],
        bahas:
          "Klaim dibuat lewat formulir di situs web, dan pelanggan perlu 'enter the number on the back' kartu itu. Jadi kartunya dibutuhkan untuk mengisi formulir.",
        kenapaSalah: [
          "Bukti pembeliannya adalah struk, yang dilampirkan di formulir.",
          "",
          "Pelanggan tidak diminta mengirim kartunya.",
          "Nomor di kartu itu untuk klaim, bukan nomor telepon bantuan.",
        ],
      },
      {
        no: 163,
        kunci: 1,
        tanya: 'The word "line" in the last paragraph is closest in meaning to',
        pilihan: ["row", "collection", "rule", "border"],
        bahas:
          "'Our current line' berarti kumpulan produk yang sekarang dijual perusahaan itu, jadi paling dekat dengan 'collection'.",
        kenapaSalah: [
          "Ini arti untuk barisan orang atau benda.",
          "",
          "Kalimatnya tentang produk, bukan peraturan.",
          "Ini arti untuk garis batas.",
        ],
      },
      {
        no: 164,
        kunci: 0,
        tanya: "What are customers told to avoid doing?",
        pilihan: [
          "Sending a pan before being asked to",
          "Throwing away the original box",
          "Washing a pan in a dishwasher",
          "Buying from an unofficial seller",
        ],
        bahas:
          "Petunjuknya berkata 'Please do not mail the pan to us unless we tell you to', jadi jangan mengirim wajan sebelum diminta.",
        kenapaSalah: [
          "",
          "Yang harus disimpan adalah kartunya; kotaknya tidak disebut.",
          "Cara mencuci wajan tidak disebut.",
          "Penjual tidak resmi tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "online chat discussion",
    teks: [
      [
        {
          tipe: "pesan",
          oleh: "Renata Silva",
          jam: "2:05 P.M.",
          teks: "Hi, everyone. Thursday's radio program is about the new city library. Do we have enough to fill the half hour?",
        },
        {
          tipe: "pesan",
          oleh: "Tomasz Nowak",
          jam: "2:07 P.M.",
          teks: "I took my microphone to the library this morning, and seven visitors told me what they think of it. I still have to cut that down to eight minutes.",
        },
        {
          tipe: "pesan",
          oleh: "Aisha Khan",
          jam: "2:08 P.M.",
          teks: "I'm afraid we can't use my interview with the mayor yet. She talks about what will happen to the old library building, and her office won't announce that until Friday.",
        },
        {
          tipe: "pesan",
          oleh: "Renata Silva",
          jam: "2:10 P.M.",
          teks: "Oh, no. That was going to take up ten minutes. Didn't a listener write us a letter about the old library? One of us could read it on the air instead.",
        },
        {
          tipe: "pesan",
          oleh: "Aisha Khan",
          jam: "2:11 P.M.",
          teks: "It's only two pages.",
        },
        {
          tipe: "pesan",
          oleh: "Derek Lowe",
          jam: "2:13 P.M.",
          teks: "Then how about talking to the man who wrote it? He worked at the front desk there for 30 years. He could easily fill ten minutes with his stories.",
        },
        {
          tipe: "pesan",
          oleh: "Renata Silva",
          jam: "2:14 P.M.",
          teks: "I like that. Can you get in touch with him, Derek?",
        },
        {
          tipe: "pesan",
          oleh: "Derek Lowe",
          jam: "2:21 P.M.",
          teks: "I just called him, and he'd love to do it. He can't come to the studio, though, so someone will have to record him at his house tomorrow morning.",
        },
        {
          tipe: "pesan",
          oleh: "Tomasz Nowak",
          jam: "2:22 P.M.",
          teks: "I'll be busy with the library recording until noon.",
        },
        {
          tipe: "pesan",
          oleh: "Aisha Khan",
          jam: "2:23 P.M.",
          teks: "I'll go, then. I have nothing else planned before lunch.",
        },
        {
          tipe: "pesan",
          oleh: "Renata Silva",
          jam: "2:25 P.M.",
          teks: "Thanks, Aisha. Derek, please write a short introduction for him by the end of the day tomorrow.",
        },
      ],
    ],
    soal: [
      {
        no: 165,
        kunci: 1,
        tanya: "What has Mr. Nowak already done?",
        pilihan: [
          "Interviewed the mayor",
          "Visited a library",
          "Telephoned a listener",
          "Shortened a recording",
        ],
        bahas:
          "Mr. Nowak menulis 'I took my microphone to the library this morning', jadi ia sudah pergi ke perpustakaan.",
        kenapaSalah: [
          "Yang mewawancarai wali kota adalah Ms. Khan.",
          "",
          "Yang menelepon pendengar itu adalah Mr. Lowe.",
          "Rekamannya masih harus dipotong, jadi belum dikerjakan.",
        ],
      },
      {
        no: 166,
        kunci: 0,
        tanya: "Why can the mayor's interview not be used on Thursday?",
        pilihan: [
          "An announcement is set for Friday.",
          "The mayor wants to change an answer.",
          "The mayor is not free until Friday.",
          "The recording must be shortened first.",
        ],
        bahas:
          "Wali kota membahas nasib gedung lama, dan kantornya 'won't announce that until Friday'. Acaranya hari Kamis, jadi kabar itu belum boleh disiarkan.",
        kenapaSalah: [
          "",
          "Wali kota tidak meminta jawabannya diubah.",
          "Wawancaranya sudah ada; hari Jumat adalah waktu pengumumannya.",
          "Yang masih harus dipotong adalah rekaman Mr. Nowak di perpustakaan.",
        ],
      },
      {
        no: 167,
        kunci: 1,
        tanya:
          'At 2:11 P.M., what does Ms. Khan most likely mean when she writes, "It\'s only two pages"?',
        pilihan: [
          "She can finish a task quickly.",
          "Some material is not long enough.",
          "Part of a document is missing.",
          "Some instructions are easy to follow.",
        ],
        bahas:
          "Ms. Silva mengusulkan surat pendengar dibacakan untuk mengisi 'ten minutes'. Jawaban Ms. Khan berarti surat itu terlalu pendek untuk waktu sepanjang itu.",
        kenapaSalah: [
          "Ia menanggapi usul Ms. Silva, bukan membahas tugasnya sendiri.",
          "",
          "Suratnya memang dua halaman; tidak ada bagian yang hilang.",
          "Yang dibahas surat dari pendengar, bukan petunjuk.",
        ],
      },
      {
        no: 168,
        kunci: 2,
        tanya: "What will Ms. Khan most likely do tomorrow morning?",
        pilihan: [
          "Edit a recording",
          "Speak with the mayor again",
          "Go to a listener's home",
          "Write an introduction",
        ],
        bahas:
          "Penulis surat itu harus direkam 'at his house tomorrow morning', dan Ms. Khan menjawab 'I'll go, then'.",
        kenapaSalah: [
          "Yang mengerjakan rekaman sampai siang adalah Mr. Nowak.",
          "Tidak ada rencana bicara lagi dengan wali kota.",
          "",
          "Yang diminta menulis pengantar adalah Mr. Lowe.",
        ],
      },
    ],
  },
  {
    rujukan: "memo",
    teks: [
      [
        {
          tipe: "isian",
          isi: [
            ["To", "All office staff"],
            ["From", "Gregor Lindqvist, Human Resources"],
            ["Date", "January 8"],
            ["Subject", "Working from home"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Since last spring, employees in the accounting and design departments have been able to work from home two days a week. The results have been good: projects were finished on schedule, and fewer people took sick days. Beginning February 2, the same arrangement will be open to all office staff who have been with us for at least six months.",
        },
        {
          tipe: "paragraf",
          teks: "If you would like to take part, first talk with your supervisor and agree on the two days that suit your team. Then complete the request form on the staff Web site by January 23. Those who are already working from home do not need to do this.",
        },
        {
          tipe: "paragraf",
          teks: "A few rules will apply. Department meetings are held on Wednesdays, so everyone must be in the office on that day. When you work from home, please be available by phone from 10:00 A.M. to 3:00 P.M. The company will lend you a laptop at no charge, but it will not pay for furniture or Internet service.",
        },
        {
          tipe: "paragraf",
          teks: "I will hold an information session in the lunchroom at noon on January 15 for anyone who wants to learn more.",
        },
      ],
    ],
    soal: [
      {
        no: 169,
        kunci: 3,
        tanya: "What is the purpose of the memo?",
        pilihan: [
          "To ask for opinions about a program",
          "To explain why a program is ending",
          "To report problems with a program",
          "To open a program to more people",
        ],
        bahas:
          "Program yang tadinya untuk dua departemen kini 'will be open to all office staff' yang memenuhi syarat, jadi pesertanya diperluas.",
        kenapaSalah: [
          "Karyawan tidak diminta memberi pendapat.",
          "Programnya berlanjut, bukan dihentikan.",
          "Hasil programnya justru baik.",
          "",
        ],
      },
      {
        no: 170,
        kunci: 2,
        tanya: "What must employees in the program do?",
        pilihan: [
          "Pay a fee to borrow a laptop",
          "Send a report to a supervisor each week",
          "Come to the office on Wednesdays",
          "Answer the phone until 5:00 P.M.",
        ],
        bahas:
          "Rapat departemen diadakan hari Rabu, 'so everyone must be in the office on that day'.",
        kenapaSalah: [
          "Laptop dipinjamkan tanpa biaya.",
          "Laporan mingguan tidak disebut.",
          "",
          "Mereka harus bisa dihubungi hanya sampai pukul 15.00.",
        ],
      },
      {
        no: 171,
        kunci: 3,
        tanya:
          "What is suggested about some employees in the design department?",
        pilihan: [
          "They have worked for the company for less than six months.",
          "They have had trouble finishing projects on time.",
          "They will lead a session on January 15.",
          "They will not have to fill out a form.",
        ],
        bahas:
          "Karyawan desain sudah ikut sejak musim semi lalu, dan yang sudah bekerja dari rumah 'do not need to do this', yaitu mengisi formulir.",
        kenapaSalah: [
          "Mereka sudah ikut sejak musim semi, lebih dari enam bulan.",
          "Proyek mereka justru selesai sesuai jadwal.",
          "Sesi itu dipimpin Mr. Lindqvist.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "article",
    teks: [
      [
        { tipe: "judul", teks: "Small Wheels, Big Plans" },
        {
          tipe: "paragraf",
          teks: "Nine years ago, Nadia Petrov had a long trip to work. She rode a bicycle to the station, took a train, and then walked for twenty minutes. Full-size bicycles were not allowed on the train, and the folding ones she tried were too heavy to carry up the stairs. —[1]—.",
        },
        {
          tipe: "paragraf",
          teks: "So Ms. Petrov, who designed hospital beds for a living, built a folding bicycle in her garage. It took her two years, but the result weighed only nine kilograms and could be folded in ten seconds. —[2]—. Before long, strangers on the train were asking where they could get one.",
        },
        {
          tipe: "paragraf",
          teks: 'Today her company, Tuckaway Cycles, sells about 6,000 bicycles a year. It makes just one model, in four colors. —[3]—. "When you make one thing, you can make it well," Ms. Petrov says. Owners can also bring their bicycles in for a free checkup every year.',
        },
        {
          tipe: "paragraf",
          teks: "Not every idea has taken off. A smaller bicycle for children was dropped after one season because parents did not want to pay so much for something their children would soon outgrow. —[4]—.",
        },
        {
          tipe: "paragraf",
          teks: 'Next spring, the company will try something different. At six train stations, commuters will be able to pay by the month to use a Tuckaway bicycle and return it whenever they like. Ms. Petrov hopes that many will decide to buy one instead. "Ride it for a month," she says, "and you will not want to give it back."',
        },
      ],
    ],
    soal: [
      {
        no: 172,
        kunci: 1,
        tanya: "What did Ms. Petrov do before she started her company?",
        pilihan: [
          "She repaired bicycles.",
          "She designed medical furniture.",
          "She worked for a railway.",
          "She taught young children.",
        ],
        bahas:
          "Artikel menyebut ia 'designed hospital beds for a living', yaitu bekerja merancang tempat tidur rumah sakit.",
        kenapaSalah: [
          "Ia membuat sepeda sendiri; memperbaiki sepeda bukan pekerjaannya dulu.",
          "",
          "Ia hanya penumpang kereta, bukan pegawainya.",
          "Anak-anak hanya disebut sebagai pemakai sepeda kecil.",
        ],
      },
      {
        no: 173,
        kunci: 0,
        tanya: 'The phrase "taken off" in paragraph 4 is closest in meaning to',
        pilihan: ["succeeded", "departed", "removed", "hurried"],
        bahas:
          "Contoh sesudahnya adalah sepeda anak yang 'was dropped after one season', yaitu ide yang gagal. Jadi 'taken off' di sini berarti berhasil.",
        kenapaSalah: [
          "",
          "Ini arti untuk pesawat yang berangkat.",
          "Ini arti untuk melepas pakaian atau benda.",
          "Kalimatnya tentang hasil sebuah ide, bukan kecepatan.",
        ],
      },
      {
        no: 174,
        kunci: 2,
        tanya: "What does Tuckaway Cycles plan to do?",
        pilihan: [
          "Open a second factory",
          "Produce a lighter model",
          "Rent out its bicycles",
          "Charge for yearly checkups",
        ],
        bahas:
          "Musim semi depan, penumpang bisa 'pay by the month to use a Tuckaway bicycle and return it', artinya menyewa.",
        kenapaSalah: [
          "Pabrik kedua tidak disebut.",
          "Model yang lebih ringan tidak disebut.",
          "",
          "Pemeriksaan tahunannya gratis, dan tidak dikatakan akan berubah.",
        ],
      },
      {
        no: 175,
        kunci: 1,
        tanya:
          'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "She began taking it to work every day."',
        pilihan: ["[1]", "[2]", "[3]", "[4]"],
        bahas:
          "'It' merujuk ke sepeda lipat yang baru jadi. Karena dibawa kerja tiap hari, orang-orang 'on the train' lalu melihatnya dan bertanya.",
        kenapaSalah: [
          "Di sini sepeda lipat buatannya belum ada.",
          "",
          "Bagian ini tentang produk perusahaannya sekarang, bukan perjalanannya.",
          "Bagian ini tentang sepeda anak yang gagal.",
        ],
      },
    ],
  },
  {
    rujukan: "advertisement and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "The Foundry Workspace" },
        {
          tipe: "paragraf",
          teks: "Need a place to work in downtown Easton? Rent a desk or a private office by the month. You may leave at any time if you tell us 30 days in advance.",
        },
        {
          tipe: "tabel",
          kolom: ["Plan", "What you get", "Monthly price"],
          baris: [
            ["Drop-In", "Any open desk, 8 days a month", "$90"],
            ["Resident", "Your own desk", "$210"],
            ["Studio", "Private office for up to 4 people", "$560"],
            ["Suite", "Private office for up to 8 people", "$980"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Internet, coffee, and use of our meeting rooms are free for all members. Our quiet phone booths are also free, except for Drop-In members, who pay $4 an hour.",
        },
        {
          tipe: "paragraf",
          teks: "Sign an agreement by September 30, and your second month will be half price! Tours are given on weekdays at noon or by appointment. Write to Colin Adeyemi at colin@foundry.example.",
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Colin Adeyemi"],
            ["From", "Mei-Ling Zhou"],
            ["Date", "September 22"],
            ["Subject", "Office space"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Mr. Adeyemi," },
        {
          tipe: "paragraf",
          teks: "I saw your advertisement in the newspaper. I run a small translation company, and we have to leave our present office on October 31. There are six of us. We want to work together in one room with a door that closes, since we discuss private documents. If everything looks good, we could sign an agreement this week and move in on November 1.",
        },
        {
          tipe: "paragraf",
          teks: "I have one question. Would we be allowed to paint the walls and put up some shelves? We would pay for the work ourselves.",
        },
        {
          tipe: "paragraf",
          teks: "I am with clients until 3:00 P.M. every weekday, so I cannot join your regular tour. Could I come on Thursday at 4:00 P.M. instead?",
        },
        { tipe: "paragraf", teks: "Best regards,\nMei-Ling Zhou" },
      ],
    ],
    soal: [
      {
        no: 176,
        kunci: 2,
        tanya: "What is indicated about the Foundry Workspace?",
        pilihan: [
          "It has two locations in Easton.",
          "It is open 24 hours a day.",
          "Its largest office is for eight people.",
          "Its agreements last at least one year.",
        ],
        bahas:
          "Di tabel, kantor terbesar adalah paket Suite, 'Private office for up to 8 people'.",
        kenapaSalah: [
          "Iklan hanya menyebut satu tempat di pusat kota.",
          "Jam bukanya tidak disebut.",
          "",
          "Sewanya per bulan, dan anggota boleh berhenti kapan saja asal memberi tahu 30 hari sebelumnya.",
        ],
      },
      {
        no: 177,
        kunci: 2,
        tanya: "What do Drop-In members have to pay extra for?",
        pilihan: [
          "Meeting rooms",
          "Internet service",
          "Phone booths",
          "Hot drinks",
        ],
        bahas:
          "Bilik telepon gratis 'except for Drop-In members, who pay $4 an hour'.",
        kenapaSalah: [
          "Ruang rapat gratis untuk semua anggota.",
          "Internet gratis untuk semua anggota.",
          "",
          "Kopi gratis untuk semua anggota.",
        ],
      },
      {
        no: 178,
        kunci: 1,
        tanya:
          "What will Ms. Zhou's company receive if it signs an agreement this week?",
        pilihan: [
          "A free month of rent",
          "A lower price for one month",
          "A lower price for one year",
          "A refund of its first payment",
        ],
        bahas:
          "Surelnya tertanggal 'September 22', jadi minggu ini masih sebelum 'September 30'. Karena itu bulan keduanya 'half price'.",
        kenapaSalah: [
          "Bulan keduanya setengah harga, bukan gratis.",
          "",
          "Potongannya hanya untuk bulan kedua, bukan setahun.",
          "Bulan pertama dibayar penuh dan uangnya tidak dikembalikan.",
        ],
      },
      {
        no: 179,
        kunci: 0,
        tanya: "What does Ms. Zhou ask permission to do?",
        pilihan: [
          "Change the color of a room",
          "Move in before the end of October",
          "Put a company sign on a door",
          "Meet her clients in a shared room",
        ],
        bahas:
          "Ia bertanya apakah boleh 'paint the walls', yaitu mengubah warna ruangannya.",
        kenapaSalah: [
          "",
          "Ia mau pindah pada 1 November, setelah Oktober selesai.",
          "Ia ingin ruangan berpintu, tetapi tidak menyebut papan nama.",
          "Klien hanya disebut sebagai alasan ia sibuk sampai pukul 3 sore.",
        ],
      },
      {
        no: 180,
        kunci: 3,
        tanya: "Which plan will Ms. Zhou most likely choose?",
        pilihan: ["Drop-In", "Resident", "Studio", "Suite"],
        bahas:
          "Ada 'six of us' yang mau bekerja di satu ruangan berpintu, dan hanya paket Suite yang punya kantor untuk lebih dari empat orang.",
        kenapaSalah: [
          "Paket ini hanya meja bersama, bukan ruangan berpintu.",
          "Paket ini hanya satu meja, bukan ruangan berpintu.",
          "Kantornya hanya muat empat orang.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "invitation and form",
    teks: [
      [
        { tipe: "judul", teks: "Lakeland Restaurant Owners' Association" },
        {
          tipe: "paragraf",
          teks: "You are invited to our annual conference at the Briar Hotel in Westfield on Friday, May 8, and Saturday, May 9. This year's talks and workshops will look at ways to throw away less. Our opening speaker, chef Marguerite Tolland, will explain how her restaurant cut its costs by a third.",
        },
        {
          tipe: "paragraf",
          teks: "Friday is for talks. On Saturday, you may attend one workshop:",
        },
        {
          tipe: "daftar",
          isi: [
            "Workshop 1: Planning a Shorter Menu",
            "Workshop 2: Teaching Good Habits to Kitchen Staff",
            "Workshop 3: Getting Better Terms from Suppliers",
            "Workshop 4: Creative Cooking with Leftovers",
          ],
        },
        {
          tipe: "paragraf",
          teks: "The fee is $180 for members and $240 for nonmembers. It covers the talks, one workshop, and lunch on both days. If you register by March 31, we will take $30 off your fee. Tickets for Friday's dinner are $45 each.",
        },
      ],
      [
        { tipe: "judul", teks: "Conference Registration Form" },
        {
          tipe: "isian",
          isi: [
            ["Name", "Rafael Moreno"],
            ["Business", "Moreno's Table, Westfield"],
            ["Association member?", "Yes (No. 2217)"],
            ["Date", "March 27"],
            ["Attending", "Friday and Saturday"],
            ["Workshop choice", "Workshop 3"],
            ["Tickets for Friday's dinner", "1"],
            ["Hotel room needed?", "No"],
            ["Payment", "Please e-mail me a bill."],
            [
              "Comments",
              "The workshop rooms were so crowded last May that some of us had to stand. I hope you can use larger ones this time. Also, I live near the hotel and would be happy to help at the welcome desk on Friday morning.",
            ],
          ],
        },
      ],
    ],
    soal: [
      {
        no: 181,
        kunci: 0,
        tanya: "What will Ms. Tolland explain?",
        pilihan: [
          "How she reduced her spending",
          "How she increased her sales",
          "How she kept her best employees",
          "How she paid for a new restaurant",
        ],
        bahas:
          "Ms. Tolland akan menjelaskan 'how her restaurant cut its costs by a third', yaitu cara mengurangi pengeluarannya.",
        kenapaSalah: [
          "",
          "Yang berubah adalah biayanya; penjualan tidak disebut.",
          "Staf dapur hanya disebut di lokakarya nomor 2.",
          "Restoran baru tidak disebut di undangan.",
        ],
      },
      {
        no: 182,
        kunci: 2,
        tanya: "What is NOT included in the conference fee?",
        pilihan: [
          "The talk by Ms. Tolland",
          "Lunch on Saturday",
          "Dinner on Friday",
          "A workshop",
        ],
        bahas:
          "Biayanya mencakup 'the talks, one workshop, and lunch on both days'. Tiket makan malam dibeli terpisah seharga '$45 each'.",
        kenapaSalah: [
          "Semua ceramah sudah termasuk dalam biaya.",
          "Makan siang di kedua hari sudah termasuk.",
          "",
          "Satu lokakarya sudah termasuk dalam biaya.",
        ],
      },
      {
        no: 183,
        kunci: 0,
        tanya: "What will Mr. Moreno most likely learn about in his workshop?",
        pilihan: [
          "Making deals with sellers",
          "Training employees",
          "Offering fewer dishes",
          "Using food that is left over",
        ],
        bahas:
          "Ia memilih 'Workshop 3', yang di undangan berjudul 'Getting Better Terms from Suppliers', yaitu bernegosiasi dengan pemasok.",
        kenapaSalah: [
          "",
          "Ini isi lokakarya nomor 2.",
          "Ini isi lokakarya nomor 1.",
          "Ini isi lokakarya nomor 4.",
        ],
      },
      {
        no: 184,
        kunci: 2,
        tanya: "How much will Mr. Moreno most likely have to pay in total?",
        pilihan: ["$150", "$165", "$195", "$225"],
        bahas:
          "Biaya anggota $180 dikurangi $30 karena ia mendaftar 27 Maret, lalu ditambah satu tiket makan malam $45. Jumlahnya $195.",
        kenapaSalah: [
          "Tiket makan malam $45 belum ditambahkan.",
          "Potongan $30 hanya berlaku sekali, bukan dua kali.",
          "",
          "Potongan $30 karena mendaftar awal belum dihitung.",
        ],
      },
      {
        no: 185,
        kunci: 2,
        tanya: "What is suggested about Mr. Moreno?",
        pilihan: [
          "He will stay at the Briar Hotel.",
          "He recently joined the association.",
          "He attended last year's conference.",
          "He will give a talk on Friday.",
        ],
        bahas:
          "Ia menulis bahwa ruangannya penuh 'last May' dan 'some of us had to stand', jadi ia hadir tahun lalu.",
        kenapaSalah: [
          "Ia tidak perlu kamar karena tinggal di dekat hotel.",
          "Tidak disebut kapan ia menjadi anggota.",
          "",
          "Ia menawarkan bantuan di meja penyambutan, bukan berceramah.",
        ],
      },
    ],
  },
  {
    rujukan: "menu, e-mail, and invoice",
    teks: [
      [
        { tipe: "judul", teks: "Juniper Catering: Lunch Menus" },
        {
          tipe: "tabel",
          kolom: ["Menu", "What is included", "Price per person"],
          baris: [
            ["Garden", "Vegetable soup, green salad, bread", "$11"],
            ["Market", "Sandwiches, fruit, cookies", "$12"],
            ["Harvest", "Roast chicken, rice, green salad", "$15"],
            ["Coastal", "Grilled fish, potatoes, green beans", "$18"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "Add coffee and tea to any menu for $2 per person.",
            "The smallest order we accept is for 10 people.",
            "Orders of $400 or more are delivered free. For all other orders, delivery is $25.",
            "Please order at least three business days in advance. You may change the number of guests until noon on the day before your event.",
          ],
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "orders@junipercatering.example"],
            ["From", "Samuel Okafor"],
            ["Date", "Monday, May 4"],
            ["Subject", "Lunch on May 12"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Hello,",
        },
        {
          tipe: "paragraf",
          teks: "I would like to order lunch for a training day at Pell Insurance on Tuesday, May 12. We expect 24 people. Everyone enjoyed the Market menu that you brought us in January, but this time we would like to try the Harvest menu, with coffee and tea.",
        },
        {
          tipe: "paragraf",
          teks: "Please come by 12:15 P.M., as our afternoon session begins at 1:00 P.M. Our office is on the fifth floor, and the elevator will be out of order that week. If it is too hard for your driver to carry everything up the stairs, two of my coworkers can meet the van at the main entrance.",
        },
        { tipe: "paragraf", teks: "Thank you,\nSamuel Okafor" },
      ],
      [
        { tipe: "judul", teks: "Juniper Catering: Invoice" },
        {
          tipe: "isian",
          isi: [
            ["Invoice number", "3381"],
            ["Bill to", "Samuel Okafor, Pell Insurance"],
            ["Date of event", "May 12"],
            ["Payment due", "June 11"],
          ],
        },
        {
          tipe: "tabel",
          kolom: ["Item", "Quantity", "Price", "Total"],
          baris: [
            ["Harvest menu", "27", "$15", "$405"],
            ["Coffee and tea", "27", "$2", "$54"],
            ["Delivery", "1", "Free", "$0"],
            ["Amount due", "", "", "$459"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "This invoice includes the change you made by phone on the morning of May 11. Please pay by check or bank transfer and write the invoice number on your payment. Thank you for your business!",
        },
      ],
    ],
    soal: [
      {
        no: 186,
        kunci: 3,
        tanya:
          "According to the menu, when do customers have to pay for delivery?",
        pilihan: [
          "When they order on short notice",
          "When their address is far away",
          "When they order for fewer than 10 people",
          "When they spend less than $400",
        ],
        bahas:
          "Pesanan '$400 or more' diantar gratis, dan 'For all other orders, delivery is $25', yaitu yang kurang dari $400.",
        kenapaSalah: [
          "Pesanan harus tiga hari sebelumnya; biaya antarnya tidak terkait.",
          "Jarak alamat tidak disebut.",
          "Pesanan di bawah 10 orang tidak diterima.",
          "",
        ],
      },
      {
        no: 187,
        kunci: 0,
        tanya: "What is suggested about Pell Insurance?",
        pilihan: [
          "It had a catered meal in January.",
          "It hired new employees in April.",
          "It holds a training day every May.",
          "Its elevator will be fixed by May 12.",
        ],
        bahas:
          "Mr. Okafor menyebut menu 'that you brought us in January', jadi perusahaannya memesan makanan dari katering pada bulan Januari.",
        kenapaSalah: [
          "",
          "Ada hari pelatihan, tetapi karyawan baru tidak disebut.",
          "Yang disebut hanya pelatihan kali ini, bukan tiap tahun.",
          "Lift itu justru rusak pada minggu acaranya.",
        ],
      },
      {
        no: 188,
        kunci: 2,
        tanya: "What does Mr. Okafor offer to do if the delivery is difficult?",
        pilihan: [
          "Go down to meet the driver himself",
          "Move the lunch to a lower floor",
          "Have coworkers go to an entrance",
          "Let the driver use a back elevator",
        ],
        bahas:
          "Kalau pengemudi kesulitan membawa semuanya lewat tangga, 'two of my coworkers can meet the van at the main entrance'.",
        kenapaSalah: [
          "Yang akan turun adalah dua rekan kerjanya, bukan ia sendiri.",
          "Ia tidak menawarkan pindah dari lantai lima.",
          "",
          "Liftnya rusak, dan lift lain tidak disebut.",
        ],
      },
      {
        no: 189,
        kunci: 2,
        tanya: "What was most likely served at Pell Insurance on May 12?",
        pilihan: ["Soup", "Sandwiches", "Chicken", "Fish"],
        bahas:
          "Yang dipesan dan ditagih adalah 'Harvest menu', dan di daftar menu isinya 'Roast chicken, rice, green salad'.",
        kenapaSalah: [
          "Sup ada di menu Garden.",
          "Roti isi ada di menu Market, yang dipesan bulan Januari.",
          "",
          "Ikan ada di menu Coastal.",
        ],
      },
      {
        no: 190,
        kunci: 3,
        tanya: "What did Mr. Okafor most likely do on May 11?",
        pilihan: [
          "He switched to another menu.",
          "He canceled the hot drinks.",
          "He asked for a later delivery.",
          "He ordered some extra meals.",
        ],
        bahas:
          "Di surel ia memesan untuk '24 people', tetapi tagihannya untuk 27 porsi setelah 'the change you made by phone' pada 11 Mei. Jadi ia menambah porsi.",
        kenapaSalah: [
          "Menu di surel dan tagihan sama, yaitu Harvest.",
          "Kopi dan teh masih ada di tagihan, untuk 27 orang.",
          "Perubahan jam antar tidak disebut di tagihan.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "schedule, review, and response",
    teks: [
      [
        { tipe: "judul", teks: "Old Harbor Walks: June 1–August 31" },
        {
          tipe: "tabel",
          kolom: ["Tour", "Days", "Start", "Length"],
          baris: [
            ["Market Streets", "Monday, Thursday", "10:00 A.M.", "2 hours"],
            ["Painted Walls", "Tuesday, Friday", "2:00 P.M.", "90 minutes"],
            ["Harbor Lights", "Wednesday, Saturday", "7:30 P.M.", "2 hours"],
            ["Captains' Homes", "Sunday", "11:00 A.M.", "3 hours"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "Meet your guide at the fountain in Keel Square for all tours.",
            "Tickets are $22 for adults and $12 for children under 12.",
            "To make sure that everyone can see and hear, we take no more than 15 people on each tour.",
            "Tours go ahead in light rain. If we have to cancel, you may choose a refund or another date.",
          ],
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["Reviewed by", "Beatriz Fonseca"],
            ["Date", "July 19"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "My husband and I took an evening tour with Old Harbor Walks last week. Our guide, Owen, had a story about every building, and seeing the boats after dark was the best part of our vacation.",
        },
        {
          tipe: "paragraf",
          teks: "Two things could be better, though. There were at least 20 of us, and people at the back could not hear Owen. Also, the walk ended at the lighthouse, more than a mile from where we had started. Nobody had told us this. The buses had stopped running by then, so we had to take a taxi back to our hotel. I would still recommend the tour, but ask where it finishes!",
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["Response from", "Kenji Watanabe, Owner"],
            ["Date", "July 21"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Dear Ms. Fonseca,",
        },
        {
          tipe: "paragraf",
          teks: "Thank you for your kind words about Owen. I am sorry that your group was so big. Another guide was ill that day, and we put two groups together. We should not have done that, and it will not happen again.",
        },
        {
          tipe: "paragraf",
          teks: "You are also right about the lighthouse. The place where each tour finishes is now printed on every ticket. In addition, I would like to pay you back for your ride to the hotel. Please send a photo of the receipt to kenji@oldharborwalks.example. I hope you will join us again on your next visit.",
        },
      ],
    ],
    soal: [
      {
        no: 191,
        kunci: 1,
        tanya: "What is indicated about all of the tours?",
        pilihan: [
          "They must be booked in advance.",
          "They start at a fountain.",
          "They take two hours.",
          "They return to the starting point.",
        ],
        bahas:
          "Peserta bertemu pemandu 'at the fountain in Keel Square for all tours', jadi semua tur mulai di air mancur itu.",
        kenapaSalah: [
          "Kewajiban memesan lebih dulu tidak disebut.",
          "",
          "Ada tur yang 90 menit dan ada yang 3 jam.",
          "Tur Ms. Fonseca berakhir di mercusuar, jauh dari titik awalnya.",
        ],
      },
      {
        no: 192,
        kunci: 2,
        tanya: "Which tour did Ms. Fonseca most likely take?",
        pilihan: [
          "The Monday and Thursday tour",
          "The Tuesday and Friday tour",
          "The Wednesday and Saturday tour",
          "The Sunday tour",
        ],
        bahas:
          "Ia ikut 'an evening tour'. Di jadwal, hanya Harbor Lights yang mulai malam hari, pukul '7:30 P.M.', dan harinya Rabu dan Sabtu.",
        kenapaSalah: [
          "Tur ini mulai pukul 10 pagi.",
          "Tur ini mulai pukul 2 siang.",
          "",
          "Tur ini mulai pukul 11 siang.",
        ],
      },
      {
        no: 193,
        kunci: 3,
        tanya: "What is suggested about Ms. Fonseca's tour?",
        pilihan: [
          "It started later than planned.",
          "It was led by the owner of the company.",
          "It included a ride on a boat.",
          "It had more people than is usually allowed.",
        ],
        bahas:
          "Ada 'at least 20 of us', padahal jadwal menyebut 'no more than 15 people on each tour', jadi melebihi batas.",
        kenapaSalah: [
          "Keterlambatan tidak disebut.",
          "Pemandunya Owen, sedangkan pemiliknya Mr. Watanabe.",
          "Mereka hanya melihat perahu sambil berjalan kaki.",
          "",
        ],
      },
      {
        no: 194,
        kunci: 2,
        tanya: "What has Mr. Watanabe's company changed?",
        pilihan: [
          "The place where a tour ends",
          "The guide for one of its tours",
          "The text on its tickets",
          "The time when a tour begins",
        ],
        bahas:
          "Tempat berakhirnya tur 'is now printed on every ticket', jadi tulisan di tiketnya bertambah.",
        kenapaSalah: [
          "Tempat berakhirnya kini ditulis di tiket, tetapi tidak dipindahkan.",
          "Owen justru dipuji, dan tidak ada kabar ia diganti.",
          "",
          "Perubahan jam mulai tidak disebut di balasannya.",
        ],
      },
      {
        no: 195,
        kunci: 3,
        tanya: "What cost does Mr. Watanabe offer to pay back?",
        pilihan: ["A bus fare", "A tour ticket", "A hotel bill", "A taxi fare"],
        bahas:
          "Ia mau mengganti biaya 'your ride to the hotel', dan di ulasannya Ms. Fonseca menulis 'we had to take a taxi back to our hotel'.",
        kenapaSalah: [
          "Bus sudah tidak berjalan malam itu.",
          "Ia tidak menawarkan uang tiket turnya kembali.",
          "Yang diganti perjalanan ke hotel, bukan hotelnya.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "job posting, letter, and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "Graphic Designer, Plumfield Press" },
        {
          tipe: "paragraf",
          teks: "Plumfield Press publishes cookbooks and travel guides. We are looking for a full-time designer to join the cover team at our Ashford office on June 1. You will create book covers, choose the photographs for them, and prepare posters for bookstores.",
        },
        { tipe: "paragraf", teks: "Applicants must have:" },
        {
          tipe: "daftar",
          isi: [
            "a degree in graphic design",
            "at least three years of experience as a designer",
            "samples of printed work",
          ],
        },
        {
          tipe: "paragraf",
          teks: "It would be a plus if you speak a second language or have worked in publishing. Please send a letter, a résumé, and up to ten samples to Laura Bianchi, art director, by April 24. Interviews will be held in the first week of May.",
        },
      ],
      [
        { tipe: "paragraf", teks: "April 20" },
        { tipe: "paragraf", teks: "Dear Ms. Bianchi," },
        {
          tipe: "paragraf",
          teks: "I would like to apply for the position of graphic designer. Since finishing my degree in graphic design five years ago, I have worked for Corso and Lane, an advertising agency, where I design packages and posters for food companies. Last year, my label for a jar of jam won first place in a regional contest.",
        },
        {
          tipe: "paragraf",
          teks: "I have not worked on books before, but a good package, like a good cover, has to catch the eye quickly. I grew up speaking both Hungarian and English, and I have always loved your travel guides.",
        },
        {
          tipe: "paragraf",
          teks: "I should mention that I must give my employer several weeks' notice. The earliest I could start would be the last week of June. I have enclosed eight samples of my work.",
        },
        { tipe: "paragraf", teks: "Sincerely,\nAnika Varga" },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Anika Varga"],
            ["From", "Laura Bianchi"],
            ["Date", "April 28"],
            ["Subject", "Interview at Plumfield Press"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Ms. Varga," },
        {
          tipe: "paragraf",
          teks: "Thank you for your application. We enjoyed looking at your samples, and the jam label was everyone's favorite. We would like to meet you on Wednesday, May 6. Here is the plan for the day:",
        },
        {
          tipe: "tabel",
          kolom: ["Time", "Activity"],
          baris: [
            ["10:00 A.M.", "Interview with me"],
            ["11:00 A.M.", "Tour of the office with Chidi Eze"],
            ["11:30 A.M.", "Design task"],
            ["12:30 P.M.", "Lunch with the cover team"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "For the task, you will make a simple cover for a book about baking bread. We will provide a computer. As for when you could start, the date in your letter is fine with us. Please let me know by Friday, May 1, whether you can come.",
        },
        { tipe: "paragraf", teks: "Best regards,\nLaura Bianchi" },
      ],
    ],
    soal: [
      {
        no: 196,
        kunci: 0,
        tanya:
          "According to the job posting, what is one duty of the position?",
        pilihan: [
          "Selecting pictures",
          "Taking photographs",
          "Drawing maps",
          "Updating a Web site",
        ],
        bahas:
          "Tugasnya termasuk 'choose the photographs' untuk sampul buku, yaitu memilih gambar.",
        kenapaSalah: [
          "",
          "Desainer memilih foto yang sudah ada, bukan memotret.",
          "Panduan wisata diterbitkan di sana, tetapi menggambar peta tidak disebut.",
          "Tugasnya sampul buku dan poster; situs web tidak disebut.",
        ],
      },
      {
        no: 197,
        kunci: 1,
        tanya:
          "Which preferred but not required qualification does Ms. Varga have?",
        pilihan: [
          "A degree in design",
          "Knowledge of two languages",
          "Experience in publishing",
          "Skill in photography",
        ],
        bahas:
          "Lowongan menyebut 'It would be a plus if you speak a second language', dan Ms. Varga berbicara 'both Hungarian and English'.",
        kenapaSalah: [
          "Ia memilikinya, tetapi gelar itu syarat wajib.",
          "",
          "Ini nilai tambah, tetapi ia belum pernah mengerjakan buku.",
          "Keahlian fotografi tidak disebut sebagai nilai tambah.",
        ],
      },
      {
        no: 198,
        kunci: 2,
        tanya:
          "What is true about the sample that Ms. Bianchi's team liked best?",
        pilihan: [
          "It was made for a travel company.",
          "It was created for a school project.",
          "It was the winner of a competition.",
          "It was printed on the cover of a book.",
        ],
        bahas:
          "Yang paling disukai adalah 'the jam label', dan di suratnya Ms. Varga menulis bahwa label itu 'won first place in a regional contest'.",
        kenapaSalah: [
          "Label itu untuk selai, bukan perusahaan perjalanan.",
          "Label itu dibuat tahun lalu saat ia sudah bekerja.",
          "",
          "Label itu untuk stoples; ia belum pernah mengerjakan buku.",
        ],
      },
      {
        no: 199,
        kunci: 1,
        tanya: "When will Ms. Varga most likely start work if she is hired?",
        pilihan: [
          "At the beginning of June",
          "At the end of June",
          "In the middle of July",
          "At the beginning of August",
        ],
        bahas:
          "Suratnya menyebut 'the last week of June', dan Ms. Bianchi menjawab 'the date in your letter is fine with us'.",
        kenapaSalah: [
          "Ini tanggal di lowongan, tetapi ia belum bisa mulai.",
          "",
          "Bulan Juli tidak disebut di ketiga teks.",
          "Bulan Agustus tidak disebut di ketiga teks.",
        ],
      },
      {
        no: 200,
        kunci: 0,
        tanya: "What will Ms. Varga do right after she tours the office?",
        pilihan: [
          "Design a book cover",
          "Have a meal with a team",
          "Answer interview questions",
          "Show samples of her work",
        ],
        bahas:
          "Setelah tur pukul 11.00 ada 'Design task' pukul 11.30, dan tugasnya adalah 'make a simple cover for a book'.",
        kenapaSalah: [
          "",
          "Makan siang baru pukul 12.30, setelah tugas desain.",
          "Wawancaranya pukul 10.00, sebelum tur.",
          "Contoh karyanya sudah dikirim bersama surat lamaran.",
        ],
      },
    ],
  },
];

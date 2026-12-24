import type { KelompokTeks } from "@/lib/simulasi/toeic.types";

// TOEIC Set 2, Part 7: 10 teks tunggal (147–175), lalu 2 kelompok teks ganda
// dan 3 kelompok tiga teks (176–200).

export const PART7: KelompokTeks[] = [
  {
    rujukan: "parking ticket",
    teks: [
      [
        { tipe: "judul", teks: "Corliss Street Garage" },
        {
          tipe: "isian",
          isi: [
            ["Ticket number", "48213"],
            ["Entered", "Saturday, April 17, 9:52 A.M."],
          ],
        },
        {
          tipe: "tabel",
          kolom: ["Time parked", "Rate"],
          baris: [
            ["Up to 1 hour", "$3"],
            ["Up to 3 hours", "$7"],
            ["Up to 6 hours", "$12"],
            ["Full day", "$18"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "Keep this ticket in your pocket or bag while you are away. Please do not leave it on your dashboard.",
            "Pay at a machine on Level 1 before you go back to your car. You then have 15 minutes to drive out. The exit gate will read your ticket.",
            "If you lose your ticket, you will be charged $18, no matter how long you have parked.",
            "For any other problem, press the red button at the gate, and a guard will come to help.",
          ],
        },
      ],
    ],
    soal: [
      {
        no: 147,
        kunci: 1,
        tanya: "What are drivers told to do with the ticket?",
        pilihan: [
          "Leave it on the dashboard of the car",
          "Carry it with them while they are away",
          "Hand it to a guard as they drive out",
          "Have it stamped at a nearby store",
        ],
        bahas:
          "Tiketnya harus disimpan 'in your pocket or bag while you are away', jadi pengemudi membawanya.",
        kenapaSalah: [
          "Tiket justru tidak boleh ditinggal di dasbor.",
          "",
          "Tiketnya dibaca oleh gerbang; penjaga hanya datang kalau ada masalah.",
          "Cap dari toko tidak disebut di tiket.",
        ],
      },
      {
        no: 148,
        kunci: 1,
        tanya: "When should drivers pay for parking?",
        pilihan: [
          "As soon as they have parked",
          "On the way back to their car",
          "At the gate as they drive out",
          "As they pick up their ticket",
        ],
        bahas:
          "Pengemudi diminta membayar di mesin Level 1 'before you go back to your car', jadi saat akan kembali ke mobilnya.",
        kenapaSalah: [
          "Biayanya tergantung lama parkir, jadi belum dibayar saat baru parkir.",
          "",
          "Gerbang keluar hanya membaca tiket yang sudah dibayar.",
          "Saat masuk, yang tercatat di tiket baru jam masuknya.",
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
          oleh: "Ines Carvalho",
          jam: "1:12 P.M.",
          teks: "Dev, the front desk just called me. There's a huge box of flowers in the lobby with your name on it.",
        },
        {
          tipe: "pesan",
          oleh: "Dev Malhotra",
          jam: "1:13 P.M.",
          teks: "For me? My birthday isn't until August. Who sent it?",
        },
        {
          tipe: "pesan",
          oleh: "Ines Carvalho",
          jam: "1:15 P.M.",
          teks: 'The card says, "To Dev and his designers. We love our new Web site! From all of us at Marlow Travel."',
        },
        {
          tipe: "pesan",
          oleh: "Dev Malhotra",
          jam: "1:16 P.M.",
          teks: "How kind of them! We only finished it last week.",
        },
        {
          tipe: "pesan",
          oleh: "Ines Carvalho",
          jam: "1:17 P.M.",
          teks: "The front desk wants the box moved soon. Visitors have to walk around it.",
        },
        {
          tipe: "pesan",
          oleh: "Dev Malhotra",
          jam: "1:18 P.M.",
          teks: "Oh, dear. I'm about to call a client, and it will take at least an hour.",
        },
        {
          tipe: "pesan",
          oleh: "Ines Carvalho",
          jam: "1:19 P.M.",
          teks: "My hands are free.",
        },
        {
          tipe: "pesan",
          oleh: "Dev Malhotra",
          jam: "1:20 P.M.",
          teks: "You're the best! Please put the flowers in the kitchen, where the whole team can enjoy them. There's a vase under the sink.",
        },
      ],
    ],
    soal: [
      {
        no: 149,
        kunci: 2,
        tanya: "Why did Marlow Travel send flowers?",
        pilihan: [
          "To wish someone a happy birthday",
          "To thank a customer for a booking",
          "To show that it likes some work",
          "To celebrate the opening of an office",
        ],
        bahas:
          "Kartunya ditujukan 'To Dev and his designers' dan berbunyi 'We love our new Web site!'. Jadi Marlow Travel senang dengan hasil kerja mereka.",
        kenapaSalah: [
          "Ulang tahun Mr. Malhotra baru bulan Agustus.",
          "Mr. Malhotra membuat situs web untuk mereka, bukan memesan perjalanan.",
          "",
          "Yang baru adalah situs webnya, bukan kantor.",
        ],
      },
      {
        no: 150,
        kunci: 0,
        tanya:
          'At 1:19 P.M., what does Ms. Carvalho most likely mean when she writes, "My hands are free"?',
        pilihan: [
          "She can pick up a delivery.",
          "She can call a client.",
          "She has completed a project.",
          "She has already emptied a box.",
        ],
        bahas:
          "Kotak bunganya harus dipindahkan, tetapi Mr. Malhotra akan menelepon klien. Ms. Carvalho menawarkan diri, lalu diminta 'put the flowers in the kitchen'.",
        kenapaSalah: [
          "",
          "Yang akan menelepon klien tetap Mr. Malhotra.",
          "Proyek yang selesai adalah situs web buatan tim Mr. Malhotra.",
          "Kotaknya masih di lobi dan belum diambil.",
        ],
      },
    ],
  },
  {
    rujukan: "notice",
    teks: [
      [
        { tipe: "judul", teks: "Eastmoor Community Center: Pool Closing" },
        {
          tipe: "paragraf",
          teks: "The indoor pool will be closed from Monday, May 3, through Sunday, May 16. The tiles around the edge have become slippery with age, and workers will replace all of them with a rougher kind. We expect to open the pool again at 6:00 A.M. on Monday, May 17. The gym and the changing rooms will stay open as usual.",
        },
        {
          tipe: "paragraf",
          teks: "During these two weeks, all swimming lessons will be held in the pool at Dunmore High School, two miles from here. The days and times will stay the same, and teachers will meet their students at the school's main entrance.",
        },
        {
          tipe: "paragraf",
          teks: "If you cannot get to the school, please speak to the front desk by April 30. We will take the cost of the lessons you miss off your next bill.",
        },
      ],
    ],
    soal: [
      {
        no: 151,
        kunci: 0,
        tanya: "Why will the pool be closed?",
        pilihan: [
          "To make the floor safer",
          "To repair a water heater",
          "To enlarge the changing rooms",
          "To prepare for a competition",
        ],
        bahas:
          "Ubin di tepi kolam 'have become slippery' dan akan diganti dengan yang lebih kasar, supaya orang tidak terpeleset.",
        kenapaSalah: [
          "",
          "Pemanas air tidak disebut di pengumuman.",
          "Ruang ganti tetap buka dan tidak diubah.",
          "Perlombaan tidak disebut di pengumuman.",
        ],
      },
      {
        no: 152,
        kunci: 3,
        tanya:
          "What is offered to students who cannot get to Dunmore High School?",
        pilihan: [
          "Extra lessons in June",
          "Free use of the gym",
          "A ride from the center",
          "A reduced bill",
        ],
        bahas:
          "Biaya les yang terlewat akan dikurangkan dari tagihan berikutnya: 'We will take the cost of the lessons you miss off your next bill'.",
        kenapaSalah: [
          "Les pengganti tidak ditawarkan.",
          "Ruang olahraga tetap buka seperti biasa, tetapi tidak disebut gratis.",
          "Tumpangan ke sekolah itu tidak ditawarkan.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "job advertisement",
    teks: [
      [
        { tipe: "judul", teks: "Receptionist" },
        { tipe: "judul", teks: "Larchwood Family Clinic" },
        {
          tipe: "paragraf",
          teks: "For 30 years, our doctors have cared for families in Garnet Hills. We are looking for a friendly person to join our front desk. The hours are 1:00 P.M. to 7:00 P.M., Monday through Wednesday, and 9:00 A.M. to 1:00 P.M. every other Saturday.",
        },
        {
          tipe: "paragraf",
          teks: "You will greet patients, answer the telephone, and set up appointments. Once a month, you will also order paper and other office supplies.",
        },
        {
          tipe: "paragraf",
          teks: "You need a high school diploma and at least one year in a job where you dealt with the public, such as in a store or a restaurant. We are happy to teach you about medical offices. Speaking Spanish is helpful but not necessary.",
        },
        {
          tipe: "paragraf",
          teks: "Pay starts at $19 an hour and goes up to $21 after three months. To apply, stop by the clinic at 85 Orchard Road on any weekday and fill out a form. We are sorry, but we cannot take applications by e-mail or telephone.",
        },
      ],
    ],
    soal: [
      {
        no: 153,
        kunci: 0,
        tanya: "What is true about the position?",
        pilihan: [
          "It includes ordering supplies.",
          "It involves work every Saturday.",
          "It is a full-time job.",
          "It has the same hours every day.",
        ],
        bahas:
          "Sebulan sekali, resepsionis ini juga 'order paper and other office supplies', jadi memesan perlengkapan termasuk tugasnya.",
        kenapaSalah: [
          "",
          "Kerjanya 'every other Saturday', yaitu dua minggu sekali.",
          "Kerjanya hanya tiga hari seminggu, ditambah sebagian hari Sabtu.",
          "Jam kerja hari Sabtu berbeda dari hari Senin sampai Rabu.",
        ],
      },
      {
        no: 154,
        kunci: 1,
        tanya: "What must applicants have?",
        pilihan: [
          "Experience in a medical office",
          "Experience serving the public",
          "Experience as a receptionist",
          "Experience with office software",
        ],
        bahas:
          "Pelamar perlu minimal satu tahun di pekerjaan 'where you dealt with the public, such as in a store or a restaurant'.",
        kenapaSalah: [
          "Klinik akan mengajarkan pekerjaan di kantor medis.",
          "",
          "Pengalaman melayani orang di toko atau restoran sudah cukup.",
          "Program komputer kantor tidak disebut di iklan.",
        ],
      },
      {
        no: 155,
        kunci: 0,
        tanya: "How should people apply for the position?",
        pilihan: [
          "By going to the clinic",
          "By calling the front desk",
          "By sending an e-mail",
          "By using a Web site",
        ],
        bahas:
          "Pelamar diminta 'stop by the clinic' dan mengisi formulir di sana, jadi harus datang langsung.",
        kenapaSalah: [
          "",
          "Lamaran lewat telepon tidak diterima.",
          "Lamaran lewat surel tidak diterima.",
          "Situs web tidak disebut di iklan.",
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
            ["To", "Yusuf Demir"],
            ["From", "Tamsin Blake, Quillfeather Books"],
            ["Date", "November 4"],
            ["Subject", "It has been a while!"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Mr. Demir," },
        {
          tipe: "paragraf",
          teks: "Our records show that you last shopped at Quillfeather Books in February. A lot has changed since then. We now have a children's room upstairs, and a small tea shop opened beside the front window last month.",
        },
        {
          tipe: "paragraf",
          teks: "We would love to see you again, so here is an offer just for customers who have been away for six months or more. Bring a copy of this e-mail to the store by November 30, and you will get 25 percent off everything you buy that day. You can print it or simply have it open on your phone.",
        },
        {
          tipe: "paragraf",
          teks: "You may also remember our reading club, which you joined two years ago. Many members could not come on Tuesday mornings because of their jobs, so the club now meets on Thursdays at 7:00 P.M. On November 18, writer Paolo Ricci will visit to talk about his new mystery. You would be very welcome.",
        },
        {
          tipe: "paragraf",
          teks: "Warm regards,\nTamsin Blake\nOwner, Quillfeather Books",
        },
      ],
    ],
    soal: [
      {
        no: 156,
        kunci: 1,
        tanya: "What is the main purpose of the e-mail?",
        pilihan: [
          "To thank a customer for a recent order",
          "To encourage a customer to return",
          "To ask a customer for an opinion",
          "To tell a customer about a new address",
        ],
        bahas:
          "Mr. Demir terakhir belanja bulan Februari, lalu toko itu menulis 'We would love to see you again' dan memberi penawaran. Tujuannya supaya ia datang lagi.",
        kenapaSalah: [
          "Ia sudah lama tidak belanja di sana.",
          "",
          "Ia tidak diminta memberi pendapat.",
          "Tokonya berubah di dalam, tetapi tidak pindah.",
        ],
      },
      {
        no: 157,
        kunci: 1,
        tanya: "What must Mr. Demir do to receive the discount?",
        pilihan: [
          "Spend more than a certain amount",
          "Visit the store by a certain date",
          "Enter a code on a Web site",
          "Bring a club membership card",
        ],
        bahas:
          "Ia harus membawa salinan surel itu 'to the store by November 30', jadi ia perlu datang sebelum batas tanggalnya.",
        kenapaSalah: [
          "Potongannya untuk semua belanjaan, tanpa jumlah minimal.",
          "",
          "Penawaran ini dipakai di toko, tanpa kode.",
          "Yang dibawa adalah salinan surel, bukan kartu klub.",
        ],
      },
      {
        no: 158,
        kunci: 3,
        tanya: "What is indicated about the reading club?",
        pilihan: [
          "It is led by a well-known writer.",
          "It gathers in the tea shop.",
          "It has fewer members than before.",
          "It meets later in the day than it used to.",
        ],
        bahas:
          "Dulu klubnya bertemu 'on Tuesday mornings', sekarang 'on Thursdays at 7:00 P.M.', jadi jamnya lebih malam.",
        kenapaSalah: [
          "Penulis itu hanya datang sebagai tamu pada 18 November.",
          "Tempat berkumpulnya klub tidak disebut.",
          "Tidak disebut bahwa anggotanya berkurang.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "article",
    teks: [
      [
        { tipe: "judul", teks: "A Clean Start in Harwick Falls" },
        {
          tipe: "paragraf",
          teks: "When Lindiwe Dube's son was a baby, every soap in the store turned his skin red. So Ms. Dube, who was driving a school bus at the time, borrowed a book from the library and made her own from olive oil and goat's milk.",
        },
        {
          tipe: "paragraf",
          teks: "She gave the extra bars to other parents, and before long they were asking to buy more. Today her company, Plain Bar, makes 900 bars a week in the same home kitchen where she started. Ms. Dube does the mixing, and her husband, Themba, packs the orders.",
        },
        {
          tipe: "paragraf",
          teks: '"Every bar has to dry for six weeks on racks in our dining room, and the racks are always full," she says. "A machine would be faster, but it would not be the same soap." For that reason, Plain Bar sells to just 12 small shops. When two supermarket chains asked for thousands of bars, Ms. Dube told them no.',
        },
        {
          tipe: "paragraf",
          teks: "She does have other plans, though. In October, she will begin teaching evening classes at the Harwick Falls Library, where she found that first book. The fee is $20, and everyone will go home with four bars of soap.",
        },
      ],
    ],
    soal: [
      {
        no: 159,
        kunci: 0,
        tanya: "Why did Ms. Dube first make soap?",
        pilihan: [
          "To solve a problem her son had",
          "To treat her dry skin",
          "To make gifts for her friends",
          "To earn some money from home",
        ],
        bahas:
          "Sabun dari toko 'turned his skin red', yaitu kulit bayinya, jadi ia membuat sabun sendiri untuk anaknya.",
        kenapaSalah: [
          "",
          "Yang kulitnya bermasalah adalah anaknya, bukan dia.",
          "Ia memang membagikan sabun, tetapi hanya yang berlebih; itu bukan tujuan awalnya.",
          "Ia baru menjual sabun setelah orang tua lain memintanya.",
        ],
      },
      {
        no: 160,
        kunci: 3,
        tanya: "What is suggested about Plain Bar?",
        pilihan: [
          "It has moved to a larger kitchen.",
          "It has hired workers from the area.",
          "It has bought a faster machine.",
          "It has turned down some big orders.",
        ],
        bahas:
          "Dua jaringan supermarket meminta 'thousands of bars', dan 'Ms. Dube told them no', jadi pesanan besar itu ditolak.",
        kenapaSalah: [
          "Sabunnya masih dibuat di dapur yang sama.",
          "Yang disebut bekerja hanya ia dan suaminya.",
          "Ia tidak mau memakai mesin.",
          "",
        ],
      },
      {
        no: 161,
        kunci: 3,
        tanya: "What information about Plain Bar is NOT given in the article?",
        pilihan: [
          "How long its soap has to dry",
          "Who packs its orders",
          "How many shops it sells to",
          "What year it was started",
        ],
        bahas:
          "Artikel hanya menyebut sabun pertama dibuat 'When Lindiwe Dube's son was a baby'. Tahun mulainya perusahaan itu tidak ada.",
        kenapaSalah: [
          "Disebut: enam minggu.",
          "Disebut: suaminya, Themba.",
          "Disebut: 12 toko kecil.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "instructions",
    teks: [
      [
        { tipe: "judul", teks: "Wrenfield Home: Returning an Item" },
        {
          tipe: "paragraf",
          teks: "We hope you love your new sheets, towels, or curtains. If you do not, you may send them back within 60 days of delivery. Items must be in their original bag and must not have been used or washed. —[1]—.",
        },
        {
          tipe: "daftar",
          isi: [
            'Step 1: Log in to your account at www.wrenfieldhome.example, find your order, and click on "Return." You will be asked to choose a reason from a list. —[2]—.',
            "Step 2: Print the shipping label that appears on the screen. —[3]—. Tape the label to the outside of the box so that it covers the old address.",
            "Step 3: Take the box to any Swiftline Parcel office. Keep the receipt until your money has been returned.",
          ],
        },
        {
          tipe: "paragraf",
          teks: "Your refund will go to the card you paid with within ten days after the box reaches us. We take $6 out of each refund to cover shipping. We do not do this if an item was damaged when it arrived or was not the one you ordered. —[4]—.",
        },
        {
          tipe: "paragraf",
          teks: "Would you like the same item in a different size or color? Please do not follow the steps above. Instead, call us at 555-0119 so that we can set the new item aside for you before it sells out.",
        },
      ],
    ],
    soal: [
      {
        no: 162,
        kunci: 2,
        tanya: "What is indicated about the shipping cost for most returns?",
        pilihan: [
          "It is paid by the store.",
          "It depends on the weight of the box.",
          "It is taken out of the refund.",
          "It is paid at the parcel office.",
        ],
        bahas:
          "Toko menulis 'We take $6 out of each refund to cover shipping', jadi ongkos kirimnya dipotong dari uang kembali. Potongan ini tidak berlaku kalau barangnya rusak saat tiba atau salah kirim.",
        kenapaSalah: [
          "Toko hanya menanggungnya kalau barangnya rusak saat tiba atau salah kirim.",
          "Potongannya $6 untuk tiap pengembalian uang, dan berat kotak tidak disebut.",
          "",
          "Kotaknya memang diserahkan di sana, tetapi ongkosnya dipotong dari uang kembali.",
        ],
      },
      {
        no: 163,
        kunci: 0,
        tanya: "What should customers do if they want a different color?",
        pilihan: [
          "Contact the store by telephone",
          "Choose a reason from a list",
          "Put a note inside the box",
          "Place a new order online",
        ],
        bahas:
          "Untuk 'a different size or color', pelanggan diminta 'call us at 555-0119', yaitu menelepon.",
        kenapaSalah: [
          "",
          "Itu bagian dari langkah pengembalian, yang tidak dipakai di sini.",
          "Catatan di dalam kotak tidak disebut.",
          "Pelanggan diminta menelepon, bukan memesan lagi lewat situs.",
        ],
      },
      {
        no: 164,
        kunci: 2,
        tanya:
          'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "If you are unable to do this at home, we will be glad to mail one to you."',
        pilihan: ["[1]", "[2]", "[3]", "[4]"],
        bahas:
          "'Do this' merujuk ke 'Print the shipping label', dan 'one' berarti satu label. Kalimat sesudahnya melanjutkan dengan cara menempel label itu.",
        kenapaSalah: [
          "Di sini belum ada benda yang bisa dikirimkan toko.",
          "Sebelumnya tentang memilih alasan, dan labelnya belum disebut.",
          "",
          "Bagian ini tentang potongan biaya, bukan mencetak label.",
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
          oleh: "Beata Kowalska",
          jam: "9:32 A.M.",
          teks: "Good morning. The printing company needs our spring catalog by Friday. Nikhil, how are the photos of the lamps coming along?",
        },
        {
          tipe: "pesan",
          oleh: "Nikhil Rao",
          jam: "9:34 A.M.",
          teks: "I took the last of them yesterday, and they're all in the shared folder. I'm happy with everything except page 12. The green desk lamp looks blue.",
        },
        {
          tipe: "pesan",
          oleh: "Paulette Simmons",
          jam: "9:36 A.M.",
          teks: "I noticed that, too. People will send it back if it isn't what they saw in the picture.",
        },
        {
          tipe: "pesan",
          oleh: "Beata Kowalska",
          jam: "9:37 A.M.",
          teks: "Can you fix it on the computer?",
        },
        {
          tipe: "pesan",
          oleh: "Nikhil Rao",
          jam: "9:39 A.M.",
          teks: "I tried for an hour, but then the wall behind it turns green as well.",
        },
        {
          tipe: "pesan",
          oleh: "Beata Kowalska",
          jam: "9:40 A.M.",
          teks: "We have plenty of other lamps. Could we just take that one out?",
        },
        {
          tipe: "pesan",
          oleh: "Paulette Simmons",
          jam: "9:41 A.M.",
          teks: "It's our best seller.",
        },
        {
          tipe: "pesan",
          oleh: "Beata Kowalska",
          jam: "9:42 A.M.",
          teks: "You're right. Then we need a new photo. Where is the lamp now?",
        },
        {
          tipe: "pesan",
          oleh: "Nikhil Rao",
          jam: "9:43 A.M.",
          teks: "Back in the warehouse. The studio is free this afternoon, if I can get hold of the lamp by then.",
        },
        {
          tipe: "pesan",
          oleh: "Jorge Ibarra",
          jam: "9:45 A.M.",
          teks: "I have a meeting at the warehouse at 11:00. I can have the lamp on your desk by 1:00, Nikhil.",
        },
        {
          tipe: "pesan",
          oleh: "Beata Kowalska",
          jam: "9:47 A.M.",
          teks: "Wonderful. Paulette, could you check the prices on the last two pages today? If all goes well, I'll send everything to the printing company on Wednesday.",
        },
        {
          tipe: "pesan",
          oleh: "Paulette Simmons",
          jam: "9:48 A.M.",
          teks: "Sure. I'll do it right after lunch.",
        },
      ],
    ],
    soal: [
      {
        no: 165,
        kunci: 3,
        tanya: "What problem does Mr. Rao mention?",
        pilihan: [
          "A photo is too dark to use.",
          "A photo is missing from a folder.",
          "A photo is not sharp enough.",
          "A photo has the wrong color in it.",
        ],
        bahas:
          "Mr. Rao menulis 'The green desk lamp looks blue', jadi warna di fotonya tidak sesuai.",
        kenapaSalah: [
          "Yang salah warna lampunya, bukan foto yang gelap.",
          "Semua fotonya sudah ada di folder bersama.",
          "Ia tidak menyebut foto yang buram.",
          "",
        ],
      },
      {
        no: 166,
        kunci: 2,
        tanya:
          'At 9:41 A.M., what does Ms. Simmons most likely mean when she writes, "It\'s our best seller"?',
        pilihan: [
          "A lamp should be shown on the cover.",
          "More of the lamps should be ordered.",
          "A lamp should not be left out.",
          "The price of a lamp should not be cut.",
        ],
        bahas:
          "Ms. Kowalska bertanya 'Could we just take that one out?'. Ms. Simmons mengingatkan bahwa lampu itu paling laku, jadi jangan dikeluarkan dari katalog.",
        kenapaSalah: [
          "Sampul katalog tidak dibahas; fotonya di halaman 12.",
          "Persediaan lampu tidak sedang dibahas.",
          "",
          "Penurunan harga tidak sedang dibahas.",
        ],
      },
      {
        no: 167,
        kunci: 2,
        tanya: "What does Mr. Ibarra offer to do?",
        pilihan: [
          "Reserve a studio",
          "Take a photograph",
          "Bring an item to a coworker",
          "Move a meeting to the afternoon",
        ],
        bahas:
          "Ia akan ke gudang dan menulis 'I can have the lamp on your desk by 1:00, Nikhil', jadi ia membawakan lampu itu.",
        kenapaSalah: [
          "Studionya sudah kosong dan akan dipakai Mr. Rao.",
          "Yang memotret adalah Mr. Rao.",
          "",
          "Rapatnya tetap pukul 11.00 di gudang.",
        ],
      },
      {
        no: 168,
        kunci: 3,
        tanya: "What will most likely happen on Wednesday?",
        pilihan: [
          "A lamp will be photographed.",
          "Some prices will be checked.",
          "A meeting will be held at a warehouse.",
          "A catalog will be sent to a printer.",
        ],
        bahas:
          "Ms. Kowalska menulis 'I'll send everything to the printing company on Wednesday', yaitu semua isi katalognya.",
        kenapaSalah: [
          "Lampunya akan difoto siang ini, bukan hari Rabu.",
          "Ms. Simmons memeriksa harga hari ini setelah makan siang.",
          "Rapat di gudang diadakan hari ini pukul 11.00.",
          "",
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
            ["To", "All sales and service staff"],
            ["From", "Farida Rahimi, Accounting"],
            ["Date", "August 23"],
            ["Subject", "Travel expenses"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Starting on September 1, please use the new Expenses page on the staff Web site when you want to be paid back for the cost of a business trip. We will stop accepting paper forms on that date.",
        },
        {
          tipe: "paragraf",
          teks: 'The new system is simple. Take a picture of each receipt with your phone, add it to the page, and press "Send" within 30 days of the end of your trip. Once your supervisor has approved the request, the money should reach your bank account in about five days. With paper forms, this often took a month.',
        },
        {
          tipe: "paragraf",
          teks: "The limits are the same as before: $160 a night for a hotel and $55 a day for meals. You do not need a receipt for any meal under $15 or for bus and subway fares. Taxi drivers, however, must always be asked for one. If you think you will go over a limit, for example because hotels are full during a trade fair, write to me before you leave. I cannot approve extra costs after a trip.",
        },
        {
          tipe: "paragraf",
          teks: "None of this affects airplane tickets. Mr. Sandoval in my office will go on booking them for you and paying for them with the company's credit card.",
        },
      ],
    ],
    soal: [
      {
        no: 169,
        kunci: 3,
        tanya: "What is the purpose of the memo?",
        pilihan: [
          "To set new limits on spending",
          "To explain how to book a trip",
          "To ask employees to spend less",
          "To introduce an online system",
        ],
        bahas:
          "Karyawan diminta memakai 'the new Expenses page on the staff Web site' untuk mendapat ganti biaya perjalanan, dan memo ini menjelaskan caranya.",
        kenapaSalah: [
          "Batas pengeluarannya sama seperti sebelumnya.",
          "Tiket pesawat tetap dipesankan Mr. Sandoval, dan itu hanya disebut di akhir.",
          "Karyawan tidak diminta berhemat.",
          "",
        ],
      },
      {
        no: 170,
        kunci: 0,
        tanya: 'The word "reach" in paragraph 2 is closest in meaning to',
        pilihan: ["arrive in", "stretch across", "speak to", "add up to"],
        bahas:
          "'The money should reach your bank account' berarti uangnya masuk ke rekening, jadi paling dekat dengan 'arrive in'.",
        kenapaSalah: [
          "",
          "Ini arti untuk sesuatu yang membentang.",
          "Ini arti untuk menghubungi seseorang.",
          "Ini arti untuk jumlah yang mencapai angka tertentu.",
        ],
      },
      {
        no: 171,
        kunci: 3,
        tanya:
          "Whom should employees contact if they expect to go over a spending limit?",
        pilihan: [
          "Their supervisor",
          "Mr. Sandoval",
          "An employee in Personnel",
          "Ms. Rahimi",
        ],
        bahas:
          "Memo itu meminta 'write to me before you leave', dan penulisnya adalah Farida Rahimi dari Accounting.",
        kenapaSalah: [
          "Atasan menyetujui permintaan ganti biaya setelah perjalanan.",
          "Mr. Sandoval mengurus tiket pesawat.",
          "Bagian Personnel tidak disebut di memo.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "article",
    teks: [
      [
        { tipe: "judul", teks: "From Buttons to Paintbrushes" },
        {
          tipe: "paragraf",
          teks: "For 60 years, the Rowland factory on Canal Street made buttons for shirts and coats. After it closed in 1998, nobody knew what to do with the huge brick building. —[1]—. Twice the city made plans to knock it down, and twice there was not enough money for the job.",
        },
        {
          tipe: "paragraf",
          teks: 'Then, one day in 2016, furniture maker Ignacio Paz stepped inside to get out of the rain. "I looked up at the windows and forgot about the weather," he says. —[2]—. Mr. Paz called five friends, all artists who were working in dark basements. Together they persuaded the city to rent them the building for a dollar a year. In return, they would pay for all the repairs.',
        },
        {
          tipe: "paragraf",
          teks: "The work took three years. Neighbors helped to carry out 90 truckloads of trash, and a local company fixed the roof for free. —[3]—. Today Canal Street Studios is home to 34 artists, including painters, potters, and a violin maker. Rents are low, but there is a catch: on the first Sunday of every month, all of the artists must open their doors to the public.",
        },
        {
          tipe: "paragraf",
          teks: 'Not everyone liked the idea at first. Shop owners nearby feared that visitors would take all the parking spaces. Mina Farrokh, who runs the ice cream shop across the street, was one of them. —[4]—. "Now I sell more on an open Sunday than in the rest of the week," she says with a laugh.',
        },
      ],
    ],
    soal: [
      {
        no: 172,
        kunci: 2,
        tanya: "What is indicated about the building on Canal Street?",
        pilihan: [
          "It was bought by some artists.",
          "It was repaired with city money.",
          "It took three years to repair.",
          "It stood empty for five years.",
        ],
        bahas:
          "Para seniman menanggung semua perbaikan gedung itu, dan 'The work took three years'.",
        kenapaSalah: [
          "Gedungnya disewa $1 setahun, bukan dibeli.",
          "Semua perbaikan dibayar para seniman, bukan kota.",
          "",
          "Pabriknya tutup tahun 1998, dan Mr. Paz baru masuk tahun 2016.",
        ],
      },
      {
        no: 173,
        kunci: 1,
        tanya: 'The word "catch" in paragraph 3 is closest in meaning to',
        pilihan: ["reward", "condition", "lock", "supply"],
        bahas:
          "Sewanya murah, tetapi para seniman 'must open their doors to the public' sebulan sekali. Jadi 'catch' di sini berarti syarat yang harus dipenuhi.",
        kenapaSalah: [
          "Yang disebut sesudahnya kewajiban, bukan hadiah.",
          "",
          "Ini arti untuk pengunci pintu atau tas.",
          "Kalimatnya tidak membahas persediaan barang.",
        ],
      },
      {
        no: 174,
        kunci: 1,
        tanya:
          'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "They were dirty, but they ran from the floor to the ceiling and filled the room with light."',
        pilihan: ["[1]", "[2]", "[3]", "[4]"],
        bahas:
          "'They' merujuk ke 'the windows' yang baru dilihat Mr. Paz. Cahayanya juga cocok dengan teman-temannya yang bekerja 'in dark basements'.",
        kenapaSalah: [
          "Sebelumnya hanya ada satu gedung, jadi 'they' tidak cocok.",
          "",
          "Sebelumnya tentang sampah dan atap, bukan sumber cahaya.",
          "Sebelumnya tentang pemilik toko, bukan bagian gedung.",
        ],
      },
      {
        no: 175,
        kunci: 3,
        tanya: "What is suggested about the open Sundays?",
        pilihan: [
          "They raise money for repairs.",
          "They include lessons for visitors.",
          "They take place every week.",
          "They involve all of the artists.",
        ],
        bahas:
          "Pada hari Minggu itu, 'all of the artists must open their doors to the public', jadi semua seniman ikut serta.",
        kenapaSalah: [
          "Perbaikannya sudah selesai, dan acara ini tidak disebut untuk mencari dana.",
          "Pelajaran untuk pengunjung tidak disebut.",
          "Acaranya hanya pada Minggu pertama tiap bulan.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "advertisement and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "Marigold House Painters" },
        {
          tipe: "paragraf",
          teks: "Give your home a fresh new look! Our family business has been painting homes in Tilbury for 18 years.",
        },
        {
          tipe: "tabel",
          kolom: ["Job", "Time needed", "Price"],
          baris: [
            ["Bedroom", "1 day", "$380"],
            ["Living room", "2 days", "$620"],
            ["Kitchen", "3 days", "$950"],
            ["Outside of a house", "6 days", "From $3,200"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Our prices cover paint, brushes, and two coats on every wall. We will even move your furniture for you. Holes and cracks can be repaired for an extra charge.",
        },
        {
          tipe: "paragraf",
          teks: "Spring offer: Book two or more rooms by March 15 and take 10 percent off the total!",
        },
        {
          tipe: "paragraf",
          teks: "Write to Stefan Novak at stefan@marigoldpainters.example. Please tell us which rooms you want painted, how large they are, what colors you would like, and when we can come to look at them.",
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Stefan Novak"],
            ["From", "Abena Mensah"],
            ["Date", "March 2"],
            ["Subject", "Painting at 27 Poplar Lane"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Mr. Novak," },
        {
          tipe: "paragraf",
          teks: "The man next door, Walt Jensen, showed me your advertisement. You painted his house last summer, and he was very pleased. I would like you to paint my living room and one bedroom. I am thinking of a warm yellow for the living room and plain white for the bedroom.",
        },
        {
          tipe: "paragraf",
          teks: "I do have a question. There is a brown stain on the bedroom ceiling from an old leak. The roof was fixed long ago, but each time I paint over the stain, it shows through again. Do you know a way to hide it for good?",
        },
        {
          tipe: "paragraf",
          teks: "My parents are coming to stay on April 9, so I hope the work can be finished before then. You can come to see the rooms on any weekday after 4:00 P.M. If the plan suits us both, I will book right away.",
        },
        { tipe: "paragraf", teks: "Sincerely,\nAbena Mensah" },
      ],
    ],
    soal: [
      {
        no: 176,
        kunci: 2,
        tanya: "What is NOT included in the prices in the advertisement?",
        pilihan: [
          "The cost of paint",
          "A second coat of paint",
          "Repairs to walls",
          "Moving furniture",
        ],
        bahas:
          "Lubang dan retakan diperbaiki 'for an extra charge', jadi biayanya belum termasuk dalam harga.",
        kenapaSalah: [
          "Harganya sudah mencakup cat.",
          "Harganya sudah mencakup dua lapis cat.",
          "",
          "Pekerjanya juga memindahkan perabot.",
        ],
      },
      {
        no: 177,
        kunci: 3,
        tanya: "How did Ms. Mensah learn about Marigold House Painters?",
        pilihan: [
          "From a relative",
          "From a coworker",
          "From a store clerk",
          "From a neighbor",
        ],
        bahas:
          "Iklannya ditunjukkan oleh 'The man next door', yaitu tetangganya, Mr. Jensen.",
        kenapaSalah: [
          "Orang tuanya hanya disebut sebagai tamu yang akan datang.",
          "Rekan kerja tidak disebut di surel.",
          "Pegawai toko tidak disebut di surel.",
          "",
        ],
      },
      {
        no: 178,
        kunci: 1,
        tanya: "How much will Ms. Mensah most likely pay for the work?",
        pilihan: ["$855", "$900", "$950", "$1,000"],
        bahas:
          "Ruang tamu $620 ditambah kamar tidur $380 menjadi $1.000. Karena memesan dua ruangan sebelum 'March 15', ia dapat potongan 10 persen, jadi $900.",
        kenapaSalah: [
          "Ini harga dapur setelah dipotong 10 persen, padahal dapurnya tidak dicat.",
          "",
          "Ini harga dapur, padahal yang dicat ruang tamu dan kamar tidur.",
          "Ini totalnya sebelum dipotong 10 persen.",
        ],
      },
      {
        no: 179,
        kunci: 1,
        tanya: "What does Ms. Mensah ask about?",
        pilihan: [
          "How long paint takes to dry",
          "How to cover an old stain",
          "Which type of paint to buy",
          "How many coats a ceiling needs",
        ],
        bahas:
          "Ada 'a brown stain on the bedroom ceiling', dan ia bertanya apakah ada cara 'to hide it for good'.",
        kenapaSalah: [
          "Ia tidak menanyakan lama cat mengering.",
          "",
          "Ia tidak menanyakan jenis cat, dan catnya sudah termasuk harga.",
          "Ia menyebut langit-langit, tetapi tidak menanyakan jumlah lapisannya.",
        ],
      },
      {
        no: 180,
        kunci: 2,
        tanya:
          "What information requested in the advertisement does Ms. Mensah leave out?",
        pilihan: [
          "The rooms to be painted",
          "The colors she prefers",
          "The size of the rooms",
          "The best time for a visit",
        ],
        bahas:
          "Iklan meminta pelanggan menulis 'how large they are', tetapi surel Ms. Mensah tidak menyebut ukuran ruangannya.",
        kenapaSalah: [
          "Ia menyebut ruang tamu dan satu kamar tidur.",
          "Ia menyebut kuning dan putih.",
          "",
          "Ia menyebut hari kerja setelah pukul 4 sore.",
        ],
      },
    ],
  },
  {
    rujukan: "schedule and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "Dunbar Medical Supply: Computer Classes" },
        {
          tipe: "tabel",
          kolom: ["Class", "Date and time", "Room", "Teacher"],
          baris: [
            [
              "First Steps with Spreadsheets",
              "Tuesday, October 5, 9:00–11:00 A.M.",
              "204",
              "Hye-jin Moon",
            ],
            [
              "Slide Shows That Work",
              "Thursday, October 7, 1:00–3:00 P.M.",
              "204",
              "Leon Abara",
            ],
            [
              "Spreadsheets: Charts",
              "Tuesday, October 12, 9:00–11:00 A.M.",
              "110",
              "Hye-jin Moon",
            ],
            [
              "Keeping Files Safe",
              "Thursday, October 14, 1:00–2:00 P.M.",
              "110",
              "Leon Abara",
            ],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "The classes are free. All employees who handle customer records have to take Keeping Files Safe. The other classes are open to anyone who is interested.",
            "There are computers in Room 204. For classes in Room 110, please bring a laptop.",
            "Sign up with Paula Whitcombe in Personnel by October 1. If you cannot come, let her know at least one day before the class.",
          ],
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Paula Whitcombe"],
            ["From", "Ravi Chandran"],
            ["Date", "Wednesday, October 6"],
            ["Subject", "Computer classes"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Ms. Whitcombe," },
        {
          tipe: "paragraf",
          teks: "I really enjoyed yesterday's class. I had never used a spreadsheet before, and this morning I made one to keep track of our deliveries. Ms. Moon was very patient with all of my questions.",
        },
        {
          tipe: "paragraf",
          teks: "Unfortunately, I have to give up my seat in tomorrow's class. Two of our drivers are ill, and my supervisor needs me at the loading dock all afternoon. My coworker Greta Olsen would be happy to go in my place, if that is all right with you. I still plan to attend on October 12.",
        },
        {
          tipe: "paragraf",
          teks: "Will you offer these classes again? Several people in the warehouse wanted to come but could not get away this month. Things are usually slow here in January, so that would be a good time for us.",
        },
        { tipe: "paragraf", teks: "Thank you,\nRavi Chandran" },
      ],
    ],
    soal: [
      {
        no: 181,
        kunci: 1,
        tanya: "What is indicated about the class on October 14?",
        pilihan: [
          "It starts earlier than the others.",
          "It is shorter than the others.",
          "It costs more than the others.",
          "It is in a different room from the others.",
        ],
        bahas:
          "Di jadwal, kelas 14 Oktober berlangsung '1:00–2:00 P.M.', jadi hanya satu jam. Kelas lainnya masing-masing dua jam.",
        kenapaSalah: [
          "Kelasnya mulai pukul 1 siang, sedangkan dua kelas lain mulai pukul 9 pagi.",
          "",
          "Semua kelasnya gratis.",
          "Kelas 12 Oktober juga diadakan di Room 110.",
        ],
      },
      {
        no: 182,
        kunci: 2,
        tanya: "What will Ms. Olsen most likely learn about?",
        pilihan: [
          "Making charts",
          "Protecting files",
          "Preparing presentations",
          "Using a spreadsheet for the first time",
        ],
        bahas:
          "Ms. Olsen menggantikan Mr. Chandran di 'tomorrow's class', yaitu 7 Oktober. Di jadwal, kelas hari itu 'Slide Shows That Work'.",
        kenapaSalah: [
          "Kelas ini tanggal 12 Oktober, dan Mr. Chandran akan hadir.",
          "Kelas ini tanggal 14 Oktober.",
          "",
          "Kelas ini sudah lewat, tanggal 5 Oktober.",
        ],
      },
      {
        no: 183,
        kunci: 2,
        tanya: "What will Mr. Chandran need to do for the class on October 12?",
        pilihan: [
          "Go to it in the afternoon",
          "Get a new handout",
          "Bring a computer with him",
          "Meet a different teacher",
        ],
        bahas:
          "Kelas 12 Oktober ada di Room 110, dan untuk ruangan itu peserta diminta 'please bring a laptop'.",
        kenapaSalah: [
          "Kelasnya pagi, pukul 9 sampai 11.",
          "Bahan cetak tidak disebut di kedua teks.",
          "",
          "Gurunya tetap Ms. Moon, seperti kelas pertamanya.",
        ],
      },
      {
        no: 184,
        kunci: 0,
        tanya:
          'In the e-mail, the word "slow" in paragraph 3 is closest in meaning to',
        pilihan: ["quiet", "gradual", "late", "lengthy"],
        bahas:
          "Orang gudang tidak sempat ikut bulan ini, sedangkan Januari 'would be a good time for us'. Jadi 'slow' di sini berarti sedang sepi pekerjaan.",
        kenapaSalah: [
          "",
          "Ini arti untuk perubahan yang terjadi sedikit demi sedikit.",
          "Ini arti untuk sesuatu yang terlambat, misalnya jam yang lambat.",
          "Ini arti untuk proses yang memakan waktu lama.",
        ],
      },
      {
        no: 185,
        kunci: 0,
        tanya: "What is suggested about Mr. Chandran?",
        pilihan: [
          "He attended a class in Room 204.",
          "He was too ill to work this week.",
          "He hopes to teach a class in January.",
          "He is the supervisor of Ms. Olsen.",
        ],
        bahas:
          "Surelnya tertanggal 6 Oktober dan menyebut 'yesterday's class', yaitu kelas 5 Oktober. Di jadwal, kelas itu diadakan di Room 204.",
        kenapaSalah: [
          "",
          "Yang sakit dua sopir, sedangkan ia tetap bekerja.",
          "Ia berharap kelasnya diadakan lagi bulan Januari, bukan ingin mengajar.",
          "Ms. Olsen adalah rekan kerjanya, bukan bawahannya.",
        ],
      },
    ],
  },
  {
    rujukan: "room list and e-mails",
    teks: [
      [
        { tipe: "judul", teks: "Willowmere Lodge: Our Rooms" },
        {
          tipe: "tabel",
          kolom: ["Room", "Beds", "View", "Price per night"],
          baris: [
            ["Fern", "One double", "Garden", "$95"],
            ["Birch", "Two single", "Garden", "$105"],
            ["Heron", "One double", "Lake", "$130"],
            ["Otter", "One double, two single", "Lake", "$175"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "Breakfast is included and is served from 7:30 to 9:30 A.M.",
            "The Fern room is on the ground floor. All other rooms are upstairs, and we have no elevator.",
            "Dogs and cats may stay in the Fern room only.",
            "Bicycles can be rented for $12 a day. They are free for guests who stay four nights or more.",
          ],
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Willowmere Lodge"],
            ["From", "Linh Tran"],
            ["Date", "June 14"],
            ["Subject", "A room in July"],
          ],
        },
        { tipe: "paragraf", teks: "Hello," },
        {
          tipe: "paragraf",
          teks: "I would like to reserve a room for four nights, from Monday, July 12, until Friday, July 16. My sister and I will share it. We each want our own bed, but we do not need a room as big as your largest one.",
        },
        {
          tipe: "paragraf",
          teks: "We are coming to hike in Carver Park and plan to set out at 6:30 every morning, before it gets hot. Since that is too early for breakfast, could you pack some food for us to take along?",
        },
        {
          tipe: "paragraf",
          teks: "We will be arriving by train. Is there a bus from the station to the lodge?",
        },
        { tipe: "paragraf", teks: "Thank you,\nLinh Tran" },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Linh Tran"],
            ["From", "Ola Bankole, Willowmere Lodge"],
            ["Date", "June 15"],
            ["Subject", "RE: A room in July"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Ms. Tran," },
        {
          tipe: "paragraf",
          teks: "Thank you for your message. The room that suits you best is free for your first three nights, but someone else has reserved it for July 15. For that night, I can move you to the Otter room. You would pay the same price as for your first room, and you would have a view of the lake!",
        },
        {
          tipe: "paragraf",
          teks: "We will gladly make you a bag with sandwiches, fruit, and juice each evening. You can pick it up at the front desk on your way out.",
        },
        {
          tipe: "paragraf",
          teks: "No buses run from the station, but I can meet you there with my car. Just tell me when your train gets in. If you are happy with this plan, please call me at 555-0173 by June 20 with your credit card number.",
        },
        { tipe: "paragraf", teks: "Best wishes,\nOla Bankole" },
      ],
    ],
    soal: [
      {
        no: 186,
        kunci: 1,
        tanya: "What is indicated about the Fern room?",
        pilihan: [
          "It is the largest room.",
          "It is open to guests with pets.",
          "It has a view of the water.",
          "It can be reached only by stairs.",
        ],
        bahas:
          "Daftar itu menyebut 'Dogs and cats may stay in the Fern room only', jadi tamu boleh membawa hewan ke kamar ini.",
        kenapaSalah: [
          "Kamar terbesar adalah Otter, dengan tiga tempat tidur.",
          "",
          "Pemandangannya kebun, bukan danau.",
          "Kamar ini di lantai dasar.",
        ],
      },
      {
        no: 187,
        kunci: 0,
        tanya: "In which room will Ms. Tran most likely stay on July 12?",
        pilihan: ["Birch", "Fern", "Heron", "Otter"],
        bahas:
          "Ia dan saudarinya masing-masing ingin 'our own bed' tetapi tidak perlu kamar terbesar. Di daftar, itu kamar Birch dengan 'Two single' beds.",
        kenapaSalah: [
          "",
          "Kamar ini hanya punya satu tempat tidur besar.",
          "Kamar ini hanya punya satu tempat tidur besar.",
          "Ini kamar terbesar; mereka pindah ke sana 15 Juli.",
        ],
      },
      {
        no: 188,
        kunci: 3,
        tanya: "What does Ms. Tran ask the lodge to do?",
        pilihan: [
          "Suggest a place to hike",
          "Let her check in early",
          "Keep her bags after she checks out",
          "Prepare meals to take away",
        ],
        bahas:
          "Karena berangkat sebelum jam sarapan, ia bertanya 'could you pack some food for us to take along?'.",
        kenapaSalah: [
          "Ia sudah memilih Carver Park.",
          "Jam masuk kamar tidak disebut.",
          "Penitipan tas tidak disebut.",
          "",
        ],
      },
      {
        no: 189,
        kunci: 0,
        tanya:
          "How much will Ms. Tran most likely pay for the night of July 15?",
        pilihan: ["$105", "$130", "$175", "$280"],
        bahas:
          "Malam itu ia pindah ke Otter, tetapi membayar 'the same price as for your first room'. Kamar pertamanya, Birch, harganya $105.",
        kenapaSalah: [
          "",
          "Ini harga kamar Heron, yang tidak ia pakai.",
          "Ini harga biasa kamar Otter, tetapi ia tidak membayar segitu.",
          "Ini jumlah harga Birch dan Otter.",
        ],
      },
      {
        no: 190,
        kunci: 0,
        tanya: "What will Ms. Tran be able to do at no extra cost?",
        pilihan: [
          "Use a bicycle",
          "Ride a bus from the station",
          "Leave a car at the lodge",
          "Cancel her reservation",
        ],
        bahas:
          "Sepeda gratis 'for guests who stay four nights or more', dan Ms. Tran menginap 'for four nights'.",
        kenapaSalah: [
          "",
          "Tidak ada bus dari stasiun.",
          "Ia datang naik kereta, dan tempat parkir tidak disebut.",
          "Aturan pembatalan tidak disebut di ketiga teks.",
        ],
      },
    ],
  },
  {
    rujukan: "announcement, form, and article",
    teks: [
      [
        { tipe: "judul", teks: "The Golden Ladle Recipe Contest" },
        {
          tipe: "paragraf",
          teks: "Pemberly Market is looking for the best home cook in town! Send us one recipe of your own by September 15. Ten people will be chosen to cook at our Elm Road store on Saturday, October 9, and shoppers will taste the dishes and vote.",
        },
        {
          tipe: "daftar",
          isi: [
            "Anyone aged 18 or over may enter, except people who cook for a living.",
            "Each dish must include at least one fruit or vegetable grown in Pemberly County.",
            "Use no more than ten ingredients.",
            "The dish must be ready to eat in 90 minutes or less.",
          ],
        },
        {
          tipe: "tabel",
          kolom: ["Place", "Prize"],
          baris: [
            ["First", "$500 worth of groceries"],
            ["Second", "A set of kitchen knives"],
            ["Third", "A cooking class for two"],
          ],
        },
      ],
      [
        { tipe: "judul", teks: "Golden Ladle Entry Form" },
        {
          tipe: "isian",
          isi: [
            ["Name", "Matteo Greco"],
            ["Occupation", "Mail carrier"],
            ["Name of dish", "Smoky Corn Soup"],
            ["Number of ingredients", "9"],
            ["Local ingredient", "Corn from Tull Farm"],
            ["Time needed", "50 minutes"],
            [
              "Tell us about your dish",
              "My grandmother made a soup like this at the end of every summer. Hers was full of cream, but my wife cannot have milk, so I use potatoes to make it thick instead.",
            ],
            [
              "Is there anything else we should know?",
              "My cousin is getting married at 4:00 P.M. on October 9. If I am chosen, I can cook that day, but I will not be able to stay until the end.",
            ],
          ],
        },
      ],
      [
        { tipe: "judul", teks: "Pumpkin Bread Takes the Prize" },
        {
          tipe: "paragraf",
          teks: "PEMBERLY (October 11)—More than 300 shoppers came hungry to Pemberly Market on Saturday for the final of the Golden Ladle Recipe Contest.",
        },
        {
          tipe: "paragraf",
          teks: 'First place went to school nurse Sunita Kapoor for her pumpkin bread, which received 121 votes. "I baked it 14 times last month," she said. "My neighbors are tired of it!" Matteo Greco came second with 98 votes. He had already left when the results were read, so his daughter, Elena, went up to accept his prize. Ruben Castillo was third with a peach cake.',
        },
        {
          tipe: "paragraf",
          teks: "The market received 140 recipes, twice as many as last year. Store manager Dana Whitlock said that next year's final may be spread over two days. The recipes of all ten finalists will appear in the market's free newsletter in November.",
        },
      ],
    ],
    soal: [
      {
        no: 191,
        kunci: 1,
        tanya: "Who is NOT allowed to enter the contest?",
        pilihan: [
          "People who won last year",
          "People who work as cooks",
          "People who live outside the town",
          "People who are related to store employees",
        ],
        bahas:
          "Semua orang dewasa boleh ikut 'except people who cook for a living', yaitu orang yang bekerja sebagai juru masak.",
        kenapaSalah: [
          "Larangan untuk pemenang tahun lalu tidak disebut.",
          "",
          "Yang harus lokal adalah bahan makanannya, bukan pesertanya.",
          "Larangan untuk keluarga karyawan tidak disebut.",
        ],
      },
      {
        no: 192,
        kunci: 2,
        tanya: "What is indicated about Mr. Greco's soup?",
        pilihan: [
          "It is made with cream.",
          "It takes over an hour to make.",
          "It is made with potatoes.",
          "It was invented by his wife.",
        ],
        bahas:
          "Di formulir ia menulis 'I use potatoes to make it thick instead', jadi supnya memakai kentang.",
        kenapaSalah: [
          "Yang memakai krim adalah sup neneknya; istrinya tidak bisa minum susu.",
          "Waktunya hanya 50 menit.",
          "",
          "Idenya dari sup buatan neneknya.",
        ],
      },
      {
        no: 193,
        kunci: 1,
        tanya: "Why most likely did Mr. Greco leave the event early?",
        pilihan: [
          "To go to work",
          "To attend a wedding",
          "To pick up his daughter",
          "To visit his grandmother",
        ],
        bahas:
          "Artikel menyebut ia sudah pergi saat hasilnya dibacakan. Di formulir ia menulis 'My cousin is getting married at 4:00 P.M. on October 9'.",
        kenapaSalah: [
          "Ia tidak menyebut harus bekerja hari itu.",
          "",
          "Anaknya ada di acara itu dan menerima hadiahnya.",
          "Neneknya hanya disebut sebagai asal ide supnya.",
        ],
      },
      {
        no: 194,
        kunci: 2,
        tanya: "What was Elena Greco most likely given at the event?",
        pilihan: [
          "Free groceries",
          "A cooking class for two",
          "A set of knives",
          "A cash prize",
        ],
        bahas:
          "Elena menerima hadiah ayahnya, yang 'came second'. Di pengumuman, hadiah kedua adalah 'A set of kitchen knives'.",
        kenapaSalah: [
          "Ini hadiah pertama, untuk Ms. Kapoor.",
          "Ini hadiah ketiga, untuk Mr. Castillo.",
          "",
          "Tidak ada hadiah uang; hadiah pertamanya pun berupa belanjaan.",
        ],
      },
      {
        no: 195,
        kunci: 2,
        tanya: "What is suggested about Ms. Kapoor's pumpkin bread?",
        pilihan: [
          "It is based on an old family recipe.",
          "It contains more than ten ingredients.",
          "It takes 90 minutes or less to make.",
          "It was improved with advice from neighbors.",
        ],
        bahas:
          "Aturan lomba meminta tiap masakan 'ready to eat in 90 minutes or less'. Rotinya menang, jadi pasti memenuhi aturan itu.",
        kenapaSalah: [
          "Yang berasal dari masakan keluarga adalah sup Mr. Greco.",
          "Aturan lombanya paling banyak sepuluh bahan.",
          "",
          "Tetangganya hanya disebut sudah bosan dengan roti itu.",
        ],
      },
    ],
  },
  {
    rujukan: "catalog page, order form, and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "Ridgeway Office Seating" },
        {
          tipe: "tabel",
          kolom: ["Chair", "Description", "Colors", "Price"],
          baris: [
            ["Aspen", "Cloth seat, no arms", "Black, gray", "$95"],
            ["Cedar", "Cloth seat, arms", "Black, gray, blue", "$140"],
            ["Linden", "Leather seat, arms", "Black, brown", "$230"],
            ["Maple", "Leather seat, arms, headrest", "Black", "$285"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "The Maple holds up to 350 pounds. All other chairs hold up to 275 pounds.",
            "Buy ten or more of the same chair and get 10 percent off the price of each one.",
            "Chairs arrive in parts, with the tools you need. For $15 a chair, our delivery team will put them together for you.",
            "All chairs come with a five-year guarantee.",
          ],
        },
      ],
      [
        { tipe: "judul", teks: "Ridgeway Order Form" },
        {
          tipe: "isian",
          isi: [
            ["Order number", "5527"],
            ["Customer", "Ferris Accounting, 411 Beacon Road, third floor"],
            ["Ordered by", "Nadine Boucher"],
            ["Order date", "February 8"],
            ["Delivery date", "Thursday, February 18"],
          ],
        },
        {
          tipe: "tabel",
          kolom: ["Item", "Quantity", "Price", "Total"],
          baris: [
            ["Cedar, gray", "12", "$126", "$1,512"],
            ["Maple, black", "2", "$285", "$570"],
            ["Putting chairs together", "14", "$15", "$210"],
            ["Amount paid", "", "", "$2,292"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Delivery notes: Please come before noon. The large elevator is not available in the afternoon.",
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "service@ridgewayseating.example"],
            ["From", "Nadine Boucher"],
            ["Date", "February 19"],
            ["Subject", "Order 5527"],
          ],
        },
        { tipe: "paragraf", teks: "Hello," },
        {
          tipe: "paragraf",
          teks: "Our chairs came yesterday at 10:00 A.M., and our two managers love their Maple chairs. Sadly, there were two problems with the rest of the order.",
        },
        {
          tipe: "paragraf",
          teks: "First, two of the gray chairs have no arms, so they are clearly not the kind we ordered. Please exchange them for the right ones by March 1. Two accountants are joining our company that day, and they will need somewhere to sit!",
        },
        {
          tipe: "paragraf",
          teks: "Second, we paid you to put all 14 chairs together. Your team finished only eight of them before leaving for another job. My coworkers and I had to do the other six ourselves. I would like you to return what we paid for those six.",
        },
        {
          tipe: "paragraf",
          teks: "I look forward to your reply.\nNadine Boucher",
        },
      ],
    ],
    soal: [
      {
        no: 196,
        kunci: 3,
        tanya:
          "According to the catalog page, what is true about the Maple chair?",
        pilihan: [
          "It is sold in several colors.",
          "It has the longest guarantee.",
          "It arrives in one piece.",
          "It can support the most weight.",
        ],
        bahas:
          "Maple 'holds up to 350 pounds', sedangkan kursi lain hanya sampai 275 pon.",
        kenapaSalah: [
          "Maple hanya ada dalam warna hitam.",
          "Semua kursi punya garansi yang sama, lima tahun.",
          "Semua kursi datang dalam bentuk terpisah.",
          "",
        ],
      },
      {
        no: 197,
        kunci: 3,
        tanya:
          "What is true about most of the chairs that Ferris Accounting ordered?",
        pilihan: [
          "They have leather seats.",
          "They come with headrests.",
          "They hold up to 350 pounds.",
          "They are also sold in blue.",
        ],
        bahas:
          "Di formulir, 12 dari 14 kursi yang dipesan adalah Cedar. Di katalog, warna Cedar adalah 'Black, gray, blue', jadi kursi itu juga dijual dalam warna biru.",
        kenapaSalah: [
          "Dudukan Cedar dari kain; yang dari kulit hanya dua kursi Maple.",
          "Sandaran kepala hanya ada di Maple, dan yang dipesan hanya dua.",
          "Itu batas berat Maple; batas untuk Cedar 275 pon.",
          "",
        ],
      },
      {
        no: 198,
        kunci: 0,
        tanya: "Which chair was most likely sent by mistake?",
        pilihan: ["Aspen", "Cedar", "Linden", "Maple"],
        bahas:
          "Dua kursi abu-abu yang datang 'have no arms'. Di katalog, hanya Aspen yang tertulis 'no arms', dan ada warna abu-abunya.",
        kenapaSalah: [
          "",
          "Ini kursi yang memang dipesan, dan ada lengannya.",
          "Kursi ini punya lengan dan tidak ada warna abu-abunya.",
          "Kursi ini dipesan dan datang dengan benar.",
        ],
      },
      {
        no: 199,
        kunci: 1,
        tanya: "How much money does Ms. Boucher want to be returned?",
        pilihan: ["$30", "$90", "$120", "$210"],
        bahas:
          "Ia minta uang untuk 'those six', yaitu enam kursi yang dirakit sendiri. Biayanya $15 per kursi, jadi 6 × $15 = $90.",
        kenapaSalah: [
          "Ini biaya merakit dua kursi saja.",
          "",
          "Ini biaya delapan kursi yang sudah dirakit tim Ridgeway.",
          "Ini biaya merakit semua 14 kursi.",
        ],
      },
      {
        no: 200,
        kunci: 0,
        tanya: "What will happen at Ferris Accounting on March 1?",
        pilihan: [
          "New employees will start work.",
          "Managers will hold a meeting.",
          "An elevator will be repaired.",
          "An office will move to another floor.",
        ],
        bahas:
          "Ms. Boucher menulis 'Two accountants are joining our company that day', jadi ada karyawan baru yang mulai bekerja.",
        kenapaSalah: [
          "",
          "Manajer hanya disebut sebagai pemakai kursi Maple.",
          "Liftnya hanya tidak bisa dipakai sore hari.",
          "Pindah lantai tidak disebut.",
        ],
      },
    ],
  },
];

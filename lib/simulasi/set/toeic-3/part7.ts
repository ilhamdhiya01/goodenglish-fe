import type { KelompokTeks } from "@/lib/simulasi/toeic.types";

// TOEIC Set 3, Part 7: 10 teks tunggal (147–175), lalu 2 kelompok teks ganda
// dan 3 kelompok tiga teks (176–200).

export const PART7: KelompokTeks[] = [
  {
    rujukan: "receipt",
    teks: [
      [
        { tipe: "judul", teks: "Tolliver Building Supply" },
        {
          tipe: "isian",
          isi: [
            ["Date", "Saturday, March 6, 10:24 A.M."],
            ["Customer", "Lourdes Quiroga"],
          ],
        },
        {
          tipe: "tabel",
          kolom: ["Item", "Quantity", "Price", "Total"],
          baris: [
            ["Wall paint, mixed to Sea Gray", "2", "$31.00", "$62.00"],
            ["Paint roller", "1", "$9.50", "$9.50"],
            ["Pine board, cut to 5 feet", "4", "$7.00", "$28.00"],
            ["Door handle*", "1", "$10.50", "$10.50"],
            ["Subtotal", "", "", "$110.00"],
            ["Tolliver Club savings (10%)", "", "", "–$11.00"],
            ["Paid by credit card", "", "", "$99.00"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Changed your mind? Bring unused items back with this receipt within 45 days, and we will return your money. We cannot take back paint that was mixed for you, wood that was cut for you, or anything marked with a star (*).",
        },
        {
          tipe: "paragraf",
          teks: "Is something too big for your car? Our truck can be rented for $20 an hour. Ask at the front desk.",
        },
      ],
    ],
    soal: [
      {
        no: 147,
        kunci: 1,
        tanya: "What is indicated about Ms. Quiroga?",
        pilihan: [
          "She paid in cash.",
          "She shopped on a weekend.",
          "She paid to join a club.",
          "She returned an item.",
        ],
        bahas:
          "Tanggal di struknya 'Saturday, March 6', jadi ia berbelanja di akhir pekan.",
        kenapaSalah: [
          "Ia membayar dengan kartu kredit.",
          "",
          "Angka $11 dari klub toko adalah potongan harga, bukan biaya untuk bergabung.",
          "Struk ini hanya berisi barang yang dibeli.",
        ],
      },
      {
        no: 148,
        kunci: 0,
        tanya: "Which item could Ms. Quiroga return for a refund?",
        pilihan: [
          "The paint roller",
          "The wall paint",
          "The pine boards",
          "The door handle",
        ],
        bahas:
          "Barang yang belum dipakai boleh dikembalikan, kecuali cat campuran, kayu potongan, dan barang 'marked with a star (*)'. Yang tidak termasuk larangan itu hanya rol catnya.",
        kenapaSalah: [
          "",
          "Catnya dicampur khusus menjadi Sea Gray.",
          "Papannya sudah dipotong menjadi 5 kaki.",
          "Barang ini diberi tanda bintang di struk.",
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
          oleh: "Luca Ferrante",
          jam: "3:05 P.M.",
          teks: "Farah, I'm still at the airport in Denver. My flight was supposed to leave at 3:40, but now the board says 6:15.",
        },
        {
          tipe: "pesan",
          oleh: "Farah Siddiqui",
          jam: "3:07 P.M.",
          teks: "Oh, no! Is it because of the storm?",
        },
        {
          tipe: "pesan",
          oleh: "Luca Ferrante",
          jam: "3:08 P.M.",
          teks: "No, that's over. The plane is at the gate, but our pilots are still on their way from another city.",
        },
        {
          tipe: "pesan",
          oleh: "Farah Siddiqui",
          jam: "3:09 P.M.",
          teks: "So you won't be here for our 7:00 dinner with the buyers from Kessler Hotels.",
        },
        {
          tipe: "pesan",
          oleh: "Luca Ferrante",
          jam: "3:11 P.M.",
          teks: "I'm afraid not. I land at 8:30. I feel bad about leaving you with all three of them.",
        },
        {
          tipe: "pesan",
          oleh: "Farah Siddiqui",
          jam: "3:12 P.M.",
          teks: "I've had dinner with them before.",
        },
        {
          tipe: "pesan",
          oleh: "Luca Ferrante",
          jam: "3:14 P.M.",
          teks: "Thanks, Farah. Just make sure they see our new prices. I'll e-mail you the list now.",
        },
      ],
    ],
    soal: [
      {
        no: 149,
        kunci: 3,
        tanya: "Why has Mr. Ferrante's flight been delayed?",
        pilihan: [
          "The weather is bad.",
          "The plane needs a repair.",
          "The gate is being used.",
          "The crew has not arrived.",
        ],
        bahas:
          "Mr. Ferrante menulis 'our pilots are still on their way from another city', jadi awak pesawatnya belum datang.",
        kenapaSalah: [
          "Badainya sudah lewat.",
          "Kerusakan pesawat tidak disebut.",
          "Pesawat Mr. Ferrante sendiri sudah ada di gerbang.",
          "",
        ],
      },
      {
        no: 150,
        kunci: 3,
        tanya:
          'At 3:12 P.M., what does Ms. Siddiqui most likely mean when she writes, "I\'ve had dinner with them before"?',
        pilihan: [
          "She can suggest a good restaurant.",
          "She would like to skip a dinner.",
          "She expects some buyers to be late.",
          "She can meet some buyers alone.",
        ],
        bahas:
          "Mr. Ferrante merasa tidak enak 'about leaving you with all three of them'. Ms. Siddiqui sudah mengenal mereka, jadi ia sanggup menemui mereka sendirian, dan Mr. Ferrante berterima kasih.",
        kenapaSalah: [
          "Mereka tidak sedang memilih restoran.",
          "Ia tetap akan datang, dan Mr. Ferrante berterima kasih.",
          "Yang terlambat adalah Mr. Ferrante, bukan para pembeli.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "notice",
    teks: [
      [
        { tipe: "judul", teks: "Sandpiper Business Park: Parking Lots" },
        {
          tipe: "paragraf",
          teks: "The lines in our two parking lots will be repainted on the weekend of September 18 and 19. The painters will work in the north lot on Saturday and in the south lot on Sunday. Only the lot where they are working will be closed, and it will open again at 6:00 A.M. the next day.",
        },
        {
          tipe: "paragraf",
          teks: "Please do not leave your car overnight in a lot that is about to be painted. Any car still there at 7:00 A.M. will be moved to Fenner Street, and the owner will have to pay for this.",
        },
        {
          tipe: "paragraf",
          teks: "Many of you have told us that it is hard to open your car doors without hitting the next car. For this reason, the new lines will be farther apart. This means that we will lose 14 spaces, but there should still be enough room for everyone.",
        },
        {
          tipe: "paragraf",
          teks: "Yolanda Pruitt, Property Manager",
        },
      ],
    ],
    soal: [
      {
        no: 151,
        kunci: 1,
        tanya: "How will the parking lots be different after the work?",
        pilihan: [
          "They will hold more cars.",
          "They will have wider spaces.",
          "They will be open all night.",
          "They will have brighter lights.",
        ],
        bahas:
          "Garis barunya 'will be farther apart' supaya pintu mobil mudah dibuka, jadi tiap tempat parkir lebih lebar.",
        kenapaSalah: [
          "Jumlah tempatnya justru berkurang 14.",
          "",
          "Perubahan jam buka tidak disebut.",
          "Lampu tidak disebut di pengumuman.",
        ],
      },
      {
        no: 152,
        kunci: 0,
        tanya: "Where can people park at noon on September 18?",
        pilihan: [
          "In the south lot",
          "In the north lot",
          "In both of the lots",
          "In neither of the lots",
        ],
        bahas:
          "Tanggal 18 adalah hari Sabtu, saat pengecatan dilakukan 'in the north lot'. Hanya tempat yang dicat yang ditutup, jadi yang di selatan tetap bisa dipakai.",
        kenapaSalah: [
          "",
          "Bagian utara sedang dicat hari Sabtu itu.",
          "Bagian utara ditutup selama dicat.",
          "Yang ditutup hanya satu, yaitu yang sedang dicat.",
        ],
      },
    ],
  },
  {
    rujukan: "job advertisement",
    teks: [
      [
        { tipe: "judul", teks: "Delivery Driver" },
        { tipe: "judul", teks: "Pickett Farm Boxes" },
        {
          tipe: "paragraf",
          teks: "Every week, we bring boxes of fresh vegetables to more than 800 homes. We now need another driver to work Tuesday through Friday, 6:00 A.M. to 2:00 P.M.",
        },
        {
          tipe: "paragraf",
          teks: "You will load your van at the farm and make about 40 stops a day. Many customers are at work when their box comes. In that case, leave it by the door, take a photo of it, and send it to them so that they know it is there.",
        },
        {
          tipe: "paragraf",
          teks: "You must be able to lift 35 pounds and must have had a driver's license for at least three years. We supply the van, the fuel, and a warm jacket with our name on it. You will need your own phone for maps and messages. Pay is $22 an hour.",
        },
        {
          tipe: "paragraf",
          teks: "Interested? There is no need to send a résumé. Just come to the farm at 310 Pickett Road on Saturday, April 10, between 9:00 A.M. and noon. You will talk with our manager, Renske Vos, and take one of our vans out on the road for ten minutes. Please bring your license.",
        },
      ],
    ],
    soal: [
      {
        no: 153,
        kunci: 1,
        tanya: "What should drivers do if a customer is not home?",
        pilihan: [
          "Call the customer for instructions",
          "Leave the box outside",
          "Leave the box with a neighbor",
          "Leave a note on the door",
        ],
        bahas:
          "Kalau pelanggan sedang tidak di rumah, sopir diminta 'leave it by the door', jadi kotaknya ditinggal di luar rumah.",
        kenapaSalah: [
          "Sopir langsung meninggalkan kotaknya dan mengirim foto, bukan menelepon.",
          "",
          "Kotaknya ditinggal di dekat pintu, bukan dititipkan.",
          "Pelanggan diberi tahu lewat foto, bukan lewat catatan di pintu.",
        ],
      },
      {
        no: 154,
        kunci: 2,
        tanya: "What is NOT provided by the company?",
        pilihan: ["A vehicle", "Fuel", "A telephone", "Clothing"],
        bahas:
          "Iklannya mengatakan 'You will need your own phone', jadi telepon harus disediakan sopir sendiri.",
        kenapaSalah: [
          "Perusahaan menyediakan mobil van.",
          "Perusahaan menyediakan bahan bakarnya.",
          "",
          "Perusahaan menyediakan jaket hangat.",
        ],
      },
      {
        no: 155,
        kunci: 1,
        tanya: "What will applicants do on April 10?",
        pilihan: [
          "Deliver some boxes",
          "Drive a company van",
          "Hand in a résumé",
          "Take a written test",
        ],
        bahas:
          "Pada hari itu pelamar akan 'take one of our vans out on the road for ten minutes', yaitu mencoba menyetir van perusahaan.",
        kenapaSalah: [
          "Mengantar kotak baru dilakukan setelah diterima bekerja.",
          "",
          "Résumé tidak diperlukan.",
          "Tes tertulis tidak disebut di iklan.",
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
            ["To", "Annika Lindgren"],
            ["From", "Hakeem Yusuf, Fairlane Grocers"],
            ["Date", "August 30"],
            ["Subject", "Be one of the first"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Ms. Lindgren," },
        {
          tipe: "paragraf",
          teks: "When you filled out our customer survey last spring, you wrote that you do not like standing in line to pay. Hundreds of other shoppers said the same, so we have made an app that lets you skip the line. You scan each item with your phone as you put it in your cart. Then you pay on the phone and walk out.",
        },
        {
          tipe: "paragraf",
          teks: "Before we offer the app to everyone in November, we would like 200 customers to try it at our Hobart Street store from September 13 to October 10. We ask that you shop with it at least once a week and answer five short questions at the end of each trip. To thank you, we will mail you a $40 gift card when the four weeks are over.",
        },
        {
          tipe: "paragraf",
          teks: "If you would like to take part, reply by September 6 and tell me what kind of phone you have. I will then send you a link to the app. Don't worry if you are not used to apps. Our staff will be there to help.",
        },
        {
          tipe: "paragraf",
          teks: "Best regards,\nHakeem Yusuf",
        },
      ],
    ],
    soal: [
      {
        no: 156,
        kunci: 3,
        tanya: "Why did Mr. Yusuf write to Ms. Lindgren?",
        pilihan: [
          "To announce that an app is ready for everyone",
          "To thank her for her help in testing an app",
          "To ask for her opinion of an app she uses",
          "To ask for her help in testing an app",
        ],
        bahas:
          "Sebelum aplikasinya dibuka untuk semua orang, toko itu 'would like 200 customers to try it'. Jadi ia mengajak Ms. Lindgren ikut uji coba.",
        kenapaSalah: [
          "Aplikasinya baru dibuka untuk semua orang pada bulan November.",
          "Uji cobanya belum mulai, jadi belum ada bantuan yang perlu dibalas.",
          "Ms. Lindgren belum punya aplikasinya; tautannya baru dikirim setelah ia membalas.",
          "",
        ],
      },
      {
        no: 157,
        kunci: 1,
        tanya: "What is indicated about Ms. Lindgren?",
        pilihan: [
          "She has just bought a new phone.",
          "She has given the store her opinion.",
          "She has already used the app.",
          "She has worked at Fairlane Grocers.",
        ],
        bahas:
          "Ms. Lindgren pernah 'filled out our customer survey' dan menulis bahwa ia tidak suka mengantre, jadi ia sudah memberi pendapatnya.",
        kenapaSalah: [
          "Mr. Yusuf belum tahu jenis teleponnya.",
          "",
          "Tautan aplikasinya baru dikirim setelah ia membalas.",
          "Ia disebut sebagai pelanggan, bukan karyawan.",
        ],
      },
      {
        no: 158,
        kunci: 3,
        tanya: "What does Mr. Yusuf ask customers to do?",
        pilihan: [
          "Spend $40 on each visit",
          "Shop at two different stores",
          "Send a reply by October 10",
          "Shop at a store every week",
        ],
        bahas:
          "Mr. Yusuf menulis 'We ask that you shop with it at least once a week', jadi pelanggan diminta berbelanja di toko itu setiap minggu.",
        kenapaSalah: [
          "Angka $40 adalah nilai kartu hadiahnya.",
          "Uji cobanya hanya di toko Hobart Street.",
          "Batas membalas adalah 6 September; 10 Oktober adalah hari terakhir uji coba.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "article",
    teks: [
      [
        { tipe: "judul", teks: "Fresh Juice Before Sunrise" },
        {
          tipe: "paragraf",
          teks: 'At 5:00 in the morning, most of Alcott Street is dark. The exception is a yellow stand beside the subway station, where Samir Haddad is already cutting oranges. —[1]—. "They have been on their feet all night, and they want something fresh before they go to bed," he says.',
        },
        {
          tipe: "paragraf",
          teks: "Mr. Haddad used to work in the bank across the street. From his desk, he could see the stand, which had been empty since the man who sold newspapers there moved away. —[2]—. Three years ago, the city put it up for sale. Mr. Haddad bought it, left the bank, and painted the stand himself.",
        },
        {
          tipe: "paragraf",
          teks: "The fruit comes from farms outside the city. Mr. Haddad asks for apples and pears that are too small or too oddly shaped for supermarkets. —[3]—. Farmers are happy to let them go for half the usual price, so a large cup of juice costs just $4.",
        },
        {
          tipe: "paragraf",
          teks: 'In May, he hired a helper, and the stand now stays open until 6:00 P.M. —[4]—. Friends often tell him to open a real shop, but he is not interested. "In a shop, I would have to wait for people to come in," he says. "Here, they walk right past me."',
        },
      ],
    ],
    soal: [
      {
        no: 159,
        kunci: 2,
        tanya: "What is indicated about Mr. Haddad's stand?",
        pilihan: [
          "It was once a part of a bank.",
          "It was moved closer to a hospital.",
          "It was once used to sell newspapers.",
          "It was painted by a friend of his.",
        ],
        bahas:
          "Kios itu kosong 'since the man who sold newspapers there moved away', jadi dulu dipakai untuk menjual koran.",
        kenapaSalah: [
          "Bank di seberang jalan adalah tempat kerja lama Mr. Haddad.",
          "Kiosnya ada di samping stasiun, dan pemindahan tidak disebut.",
          "",
          "Mr. Haddad mengecat kios itu sendiri.",
        ],
      },
      {
        no: 160,
        kunci: 0,
        tanya: "How is Mr. Haddad able to keep his prices low?",
        pilihan: [
          "He uses fruit that stores do not want.",
          "He buys fruit in very large amounts.",
          "He grows some of the fruit himself.",
          "He runs the stand without any help.",
        ],
        bahas:
          "Ia memakai buah yang 'too small or too oddly shaped for supermarkets', dan petani menjualnya setengah harga.",
        kenapaSalah: [
          "",
          "Jumlah buah yang dibelinya tidak disebut.",
          "Buahnya datang dari petani di luar kota.",
          "Ia sudah punya seorang pembantu sejak Mei.",
        ],
      },
      {
        no: 161,
        kunci: 0,
        tanya:
          'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "His first customers are nurses on their way home from the hospital."',
        pilihan: ["[1]", "[2]", "[3]", "[4]"],
        bahas:
          "Kalimat sesudahnya, 'They have been on their feet all night', membutuhkan orang yang dimaksud 'they', yaitu para perawat yang baru selesai bekerja malam.",
        kenapaSalah: [
          "",
          "Di sini kiosnya belum dibeli, jadi belum ada pelanggan.",
          "Bagian ini tentang buah dari petani.",
          "Bagian ini tentang jam tutup dan rencana toko.",
        ],
      },
    ],
  },
  {
    rujukan: "instructions",
    teks: [
      [
        { tipe: "judul", teks: "Norbeck Wall Shelf: How to Put It Up" },
        {
          tipe: "paragraf",
          teks: "Before you begin, make sure that the bag holds two metal arms, four plastic plugs, and four screws. If anything is missing, please do not send the shelf back. Any Norbeck shop will hand you a new part for free, and you do not need a receipt. You will also need a drill, a hammer, a screwdriver, and a pencil.",
        },
        {
          tipe: "daftar",
          isi: [
            "Step 1: Hold the metal arms against the wall, 24 inches apart. Mark the place for each screw with a pencil.",
            "Step 2: Drill a hole two inches deep at each mark. Never drill directly above or below a light switch, as there may be wires in the wall.",
            "Step 3: Push a plastic plug into each hole. Tap it with a hammer until it is even with the wall. Plugs are for brick and stone only. Wood is strong enough to hold the screws by itself.",
            "Step 4: Fasten the arms to the wall with the screws.",
            "Step 5: Lay the shelf on the arms and press down until you hear a click.",
          ],
        },
        {
          tipe: "paragraf",
          teks: "The shelf can hold up to 30 pounds. Put heavy things near the ends, over the metal arms, and lighter things in the middle. Clean the shelf with a dry cloth, because water can leave marks on the wood.",
        },
      ],
    ],
    soal: [
      {
        no: 162,
        kunci: 3,
        tanya: "What should customers do if a part is missing?",
        pilihan: [
          "Fill out a form online",
          "Send the shelf back",
          "Call the company",
          "Go to a shop",
        ],
        bahas:
          "Petunjuknya menyebut 'Any Norbeck shop will hand you a new part for free', jadi pelanggan cukup datang ke tokonya.",
        kenapaSalah: [
          "Formulir online tidak disebut.",
          "Pelanggan justru diminta tidak mengirim raknya kembali.",
          "Nomor telepon tidak diberikan di petunjuk.",
          "",
        ],
      },
      {
        no: 163,
        kunci: 2,
        tanya: "Where should heavy things be placed?",
        pilihan: [
          "In the middle of the shelf",
          "At the back of the shelf",
          "Near the ends of the shelf",
          "All along the shelf",
        ],
        bahas:
          "Paragraf terakhir menyebut 'Put heavy things near the ends, over the metal arms', jadi barang berat diletakkan di dekat kedua ujung rak.",
        kenapaSalah: [
          "Bagian tengah adalah tempat barang yang lebih ringan.",
          "Petunjuknya membedakan ujung dan tengah, bukan depan dan belakang.",
          "",
          "Barang berat hanya di dekat ujung, tidak di sepanjang rak.",
        ],
      },
      {
        no: 164,
        kunci: 1,
        tanya:
          'The word "leave" in the last paragraph is closest in meaning to',
        pilihan: ["depart", "cause", "forget", "permit"],
        bahas:
          "Kalimat 'water can leave marks on the wood' berarti air bisa menimbulkan bekas di kayu. Jadi paling dekat dengan 'cause'.",
        kenapaSalah: [
          "Ini arti untuk orang atau kendaraan yang pergi.",
          "",
          "Ini arti untuk barang yang tertinggal karena lupa.",
          "Ini berarti mengizinkan, padahal air tidak memberi izin.",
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
          oleh: "Gloria Mbeki",
          jam: "10:31 A.M.",
          teks: "Good morning, all. The movers are coming on Saturday to take us to Fulton Street. Is everything on track?",
        },
        {
          tipe: "pesan",
          oleh: "Hiroshi Tanabe",
          jam: "10:33 A.M.",
          teks: "Not quite. I just heard from the Internet company. They can't connect the new office until Tuesday.",
        },
        {
          tipe: "pesan",
          oleh: "Colette Dubois",
          jam: "10:34 A.M.",
          teks: "But I have customers to answer on Monday!",
        },
        {
          tipe: "pesan",
          oleh: "Andre Whitfield",
          jam: "10:36 A.M.",
          teks: "Could we put off the move and keep working here until Tuesday?",
        },
        {
          tipe: "pesan",
          oleh: "Gloria Mbeki",
          jam: "10:37 A.M.",
          teks: "We're not the only ones who are moving. The next company gets the keys to this office on Sunday.",
        },
        {
          tipe: "pesan",
          oleh: "Hiroshi Tanabe",
          jam: "10:39 A.M.",
          teks: "Then let's all work from home on Monday. Everyone has a laptop, and I can have our office calls sent to our cell phones.",
        },
        {
          tipe: "pesan",
          oleh: "Gloria Mbeki",
          jam: "10:40 A.M.",
          teks: "Good idea. Does that suit everyone?",
        },
        {
          tipe: "pesan",
          oleh: "Colette Dubois",
          jam: "10:42 A.M.",
          teks: "I'm having a new kitchen put in that day. It will be far too noisy to talk to customers.",
        },
        {
          tipe: "pesan",
          oleh: "Andre Whitfield",
          jam: "10:43 A.M.",
          teks: "Come to my house, Colette. It's quiet, and I have a big table that we can share.",
        },
        {
          tipe: "pesan",
          oleh: "Colette Dubois",
          jam: "10:44 A.M.",
          teks: "That's so kind. Thank you!",
        },
        {
          tipe: "pesan",
          oleh: "Gloria Mbeki",
          jam: "10:46 A.M.",
          teks: "Wonderful. One more thing. Please write your new room number on all of your boxes by Friday afternoon. There are markers in the supply closet.",
        },
        {
          tipe: "pesan",
          oleh: "Hiroshi Tanabe",
          jam: "10:47 A.M.",
          teks: "How do we find out our room numbers?",
        },
        {
          tipe: "pesan",
          oleh: "Gloria Mbeki",
          jam: "10:48 A.M.",
          teks: "Oh, sorry! They're on the floor plan. I'll e-mail it to all of you right now.",
        },
      ],
    ],
    soal: [
      {
        no: 165,
        kunci: 3,
        tanya: "What problem does Mr. Tanabe mention?",
        pilihan: [
          "The movers cannot come until Tuesday.",
          "The new desks will not arrive until Tuesday.",
          "The keys will not be ready until Tuesday.",
          "The Internet will not work until Tuesday.",
        ],
        bahas:
          "Mr. Tanabe menulis bahwa perusahaan Internet 'can't connect the new office until Tuesday', padahal mereka pindah hari Sabtu.",
        kenapaSalah: [
          "Petugas pindahan tetap datang hari Sabtu.",
          "Meja baru tidak disebut di percakapan.",
          "Kunci yang disebut adalah kunci kantor lama, yang diserahkan hari Minggu.",
          "",
        ],
      },
      {
        no: 166,
        kunci: 1,
        tanya:
          'At 10:37 A.M., what does Ms. Mbeki most likely mean when she writes, "We\'re not the only ones who are moving"?',
        pilihan: [
          "The movers will be very busy.",
          "The staff cannot stay any longer.",
          "The building will be crowded.",
          "The staff should help one another.",
        ],
        bahas:
          "Mr. Whitfield bertanya apakah mereka bisa 'keep working here until Tuesday'. Perusahaan berikutnya menerima kunci kantor itu hari Minggu, jadi mereka harus sudah pergi.",
        kenapaSalah: [
          "Ia menanggapi usul menunda pindah, bukan membahas petugas pindahan.",
          "",
          "Yang ia maksud adalah kantornya akan dipakai pihak lain, bukan ramainya gedung.",
          "Ia menolak usul Mr. Whitfield, bukan meminta staf saling membantu.",
        ],
      },
      {
        no: 167,
        kunci: 2,
        tanya: "What does Mr. Whitfield offer Ms. Dubois?",
        pilihan: [
          "A laptop to borrow",
          "Help with her boxes",
          "A place to work",
          "A ride to the office",
        ],
        bahas:
          "Rumah Ms. Dubois akan berisik, jadi Mr. Whitfield menulis 'Come to my house' dan menawarkan meja untuk dipakai bersama.",
        kenapaSalah: [
          "Semua orang sudah punya laptop.",
          "Ia tidak menawarkan bantuan untuk kotak-kotaknya.",
          "",
          "Ia tidak menawarkan tumpangan.",
        ],
      },
      {
        no: 168,
        kunci: 0,
        tanya: "What will Ms. Mbeki most likely do next?",
        pilihan: [
          "Send her coworkers a plan",
          "Write numbers on some boxes",
          "Get markers from a closet",
          "Call the moving company",
        ],
        bahas:
          "Nomor ruangan ada di 'the floor plan', dan Ms. Mbeki menulis 'I'll e-mail it to all of you right now'.",
        kenapaSalah: [
          "",
          "Kotaknya baru harus diberi nomor sebelum Jumat sore.",
          "Ia hanya memberi tahu tempat spidolnya.",
          "Jadwal petugas pindahan sudah pasti, dan ia tidak menyebut akan menelepon.",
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
            ["To", "All employees"],
            ["From", "Ingrid Solheim, Human Resources"],
            ["Date", "September 27"],
            ["Subject", "Step Up"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Many of you have told me that you spend too much of the day in a chair. On October 11, we will begin Step Up, a ten-week program that will help you to move more. It is free, and it is up to you whether you join.",
        },
        {
          tipe: "paragraf",
          teks: "Every Monday and Thursday at 12:15 P.M., a trainer from Brightside Gym will meet you in the lobby and lead a 30-minute walk along the river. If it rains, she will teach a stretching class in our cafeteria instead. On those two days, everyone who joins may take 15 extra minutes for lunch, so there will still be time to eat.",
        },
        {
          tipe: "paragraf",
          teks: "You will also be given a small device that counts your steps. Each Friday, write your number on the chart outside my office. At the end of the program, the company will buy lunch for the department with the highest average. Let me stress that it is the average that counts, not the total. Our mail room, with its staff of four, has as good a chance as the sales department.",
        },
        {
          tipe: "paragraf",
          teks: "To join, stop by my office by October 6 and pick up your device. If you have a health problem, please talk to your doctor before you start.",
        },
      ],
    ],
    soal: [
      {
        no: 169,
        kunci: 0,
        tanya: "What is the memo mainly about?",
        pilihan: [
          "The start of an exercise program",
          "The results of an exercise program",
          "A change of trainers in an exercise program",
          "A new time for an exercise program",
        ],
        bahas:
          "Ms. Solheim menulis 'On October 11, we will begin Step Up', lalu menjelaskan cara kerja program olahraga itu dan cara ikut.",
        kenapaSalah: [
          "",
          "Programnya belum mulai, jadi belum ada hasilnya.",
          "Hanya satu pelatih yang disebut, dan ia tidak menggantikan siapa pun.",
          "Jamnya disebut sebagai jadwal pertama, bukan perubahan.",
        ],
      },
      {
        no: 170,
        kunci: 1,
        tanya: 'The word "stress" in paragraph 3 is closest in meaning to',
        pilihan: ["worry", "underline", "pressure", "strain"],
        bahas:
          "'Let me stress that it is the average that counts' berarti Ms. Solheim ingin menegaskan hal itu. 'Underline' juga bisa berarti menegaskan, bukan hanya menggarisbawahi tulisan.",
        kenapaSalah: [
          "Ini tentang rasa cemas, bukan menegaskan sesuatu.",
          "",
          "Ini berarti menekan orang supaya melakukan sesuatu, padahal ia sedang menegaskan aturan.",
          "Ini arti untuk beban pada tubuh atau benda.",
        ],
      },
      {
        no: 171,
        kunci: 2,
        tanya: "Why does Ms. Solheim mention the mail room?",
        pilihan: [
          "To say where a chart can be found",
          "To say where devices are handed out",
          "To show that a small team can win",
          "To name the winner of an earlier contest",
        ],
        bahas:
          "Yang dihitung adalah rata-rata, jadi mail room yang hanya punya empat orang 'has as good a chance as the sales department'. Artinya, tim kecil juga bisa menang.",
        kenapaSalah: [
          "Bagan itu ada di luar kantor Ms. Solheim.",
          "Alat penghitung langkah diambil di kantor Ms. Solheim.",
          "",
          "Lomba sebelumnya tidak disebut, dan program ini baru akan mulai.",
        ],
      },
    ],
  },
  {
    rujukan: "article",
    teks: [
      [
        { tipe: "judul", teks: "Good as New on Pruitt Avenue" },
        {
          tipe: "paragraf",
          teks: "Walk past 88 Pruitt Avenue, and you may hear a violin, then a trumpet, and then the same three notes on a clarinet again and again. It is not a concert. It is Imani Cole at work. She has been fixing musical instruments here for 26 years, and she tries out each one before it goes home. —[1]—.",
        },
        {
          tipe: "paragraf",
          teks: "Ms. Cole was playing the trumpet in a hotel band when somebody dropped a suitcase on it. The only repairman in town, Walter Finch, had a long waiting list and was getting ready to retire. —[2]—. Instead of taking the job, he offered to show her how to do it herself. She came back the next day to learn more, and a year later the shop was hers.",
        },
        {
          tipe: "paragraf",
          teks: "These days, half of her work comes from schools. When classes end in June, vans bring her about 300 instruments, and every one of them has to be ready by the first week of September. —[3]—. Two college students help her to get through them all.",
        },
        {
          tipe: "paragraf",
          teks: 'Not everything can be saved. When a repair would cost more than a new instrument, Ms. Cole tells the owners so. —[4]—. She has used them to build more than 40 instruments, which children can borrow for as long as they like if their families cannot afford to buy one. "They are not pretty," she says with a smile, "but they are loud, and that is what children want."',
        },
      ],
    ],
    soal: [
      {
        no: 172,
        kunci: 0,
        tanya: "What is indicated about Mr. Finch?",
        pilihan: [
          "He was planning to stop working.",
          "He was a member of a hotel band.",
          "He was related to Ms. Cole.",
          "He was a teacher at a school.",
        ],
        bahas:
          "Mr. Finch 'was getting ready to retire', artinya ia akan segera berhenti bekerja.",
        kenapaSalah: [
          "",
          "Yang bermain di band hotel adalah Ms. Cole.",
          "Hubungan keluarga dengan Ms. Cole tidak disebut.",
          "Ia mengajari Ms. Cole di bengkelnya, bukan di sekolah.",
        ],
      },
      {
        no: 173,
        kunci: 2,
        tanya: "When is Ms. Cole most likely the busiest?",
        pilihan: [
          "In the winter",
          "In the spring",
          "In the summer",
          "In the fall",
        ],
        bahas:
          "Sekitar 300 alat musik datang 'in June' dan harus selesai 'by the first week of September', jadi ia paling sibuk di musim panas.",
        kenapaSalah: [
          "Pekerjaan besar di musim dingin tidak disebut.",
          "Alat musik dari sekolah baru datang bulan Juni.",
          "",
          "Alat musik sekolah harus sudah selesai awal September.",
        ],
      },
      {
        no: 174,
        kunci: 1,
        tanya: "What does Ms. Cole do for some children?",
        pilihan: [
          "She gives them free lessons.",
          "She lends them instruments.",
          "She takes them to concerts.",
          "She pays them to help her.",
        ],
        bahas:
          "Ada lebih dari 40 alat musik 'which children can borrow for as long as they like', jadi ia meminjamkannya.",
        kenapaSalah: [
          "Pelajaran musik untuk anak-anak tidak disebut.",
          "",
          "Konser untuk anak-anak tidak disebut.",
          "Yang membantunya adalah dua mahasiswa.",
        ],
      },
      {
        no: 175,
        kunci: 3,
        tanya:
          'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "If they decide not to go ahead, she asks whether she may keep the parts."',
        pilihan: ["[1]", "[2]", "[3]", "[4]"],
        bahas:
          "'They' merujuk ke 'the owners' yang baru diberi tahu soal biaya. Lalu 'She has used them to build more than 40 instruments' merujuk ke 'the parts'.",
        kenapaSalah: [
          "Di sini belum ada keputusan yang harus diambil pemilik.",
          "Kalimat sesudahnya tentang Mr. Finch, bukan suku cadang.",
          "Alat musik sekolah harus diperbaiki semua sebelum September.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "brochure and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "Bridgeline Translation" },
        {
          tipe: "paragraf",
          teks: "Whether you have a menu or a contract, our translators can put it into any of 25 languages. A second translator reads every page before we send it to you.",
        },
        {
          tipe: "tabel",
          kolom: ["Service", "Ready in", "Price per page"],
          baris: [
            ["Standard", "5 business days", "$24"],
            ["Web site", "6 business days", "$30"],
            ["Express", "2 business days", "$36"],
            ["Legal or medical", "7 business days", "$45"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "New customers get 20 percent off their first order.",
            "For $10, we will also mail you a printed copy.",
            "To order, send your text to orders@bridgeline.example. Tell us which language you need and when you need it. If you write between 8:00 A.M. and 5:00 P.M. on a weekday, we will send you a price within two hours.",
          ],
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "orders@bridgeline.example"],
            ["From", "Adaeze Obi, Heron Bay Hotel"],
            ["Date", "Monday, April 5, 9:10 A.M."],
            ["Subject", "Guest guide"],
          ],
        },
        { tipe: "paragraf", teks: "Hello," },
        {
          tipe: "paragraf",
          teks: "Last year, you put our hotel's Web site into Spanish, and several guests have told me how natural it sounds. Now I need your help again.",
        },
        {
          tipe: "paragraf",
          teks: "I have attached our guest guide, which is ten pages long. I would like to have it in Korean. A group of 30 people from Seoul will check in on Thursday morning, so I must have the guide by the end of the day on Wednesday. Please just e-mail it to me, as we will print it here.",
        },
        {
          tipe: "paragraf",
          teks: "There is a map on page 6. Please leave the names of the streets in English. Our guests will need to match them to the signs when they go for a walk.",
        },
        { tipe: "paragraf", teks: "Thank you,\nAdaeze Obi" },
      ],
    ],
    soal: [
      {
        no: 176,
        kunci: 3,
        tanya: "What is indicated about Bridgeline Translation?",
        pilihan: [
          "It mails a printed copy of every order.",
          "It gives its regular customers a discount.",
          "It has offices in 25 countries.",
          "It can translate a restaurant's menu.",
        ],
        bahas:
          "Brosurnya menulis 'Whether you have a menu or a contract, our translators can put it into any of 25 languages', jadi menu restoran juga bisa diterjemahkan.",
        kenapaSalah: [
          "Salinan cetak hanya dikirim kalau pelanggan membayar $10.",
          "Potongan 20 persen hanya untuk pelanggan baru.",
          "Angka 25 adalah jumlah bahasanya, bukan jumlah negara.",
          "",
        ],
      },
      {
        no: 177,
        kunci: 0,
        tanya: "Why does Ms. Obi need the guide soon?",
        pilihan: [
          "A group is about to arrive.",
          "A new hotel is about to open.",
          "A printing company is waiting for it.",
          "Some new employees are about to start.",
        ],
        bahas:
          "Rombongan 30 orang dari Seoul 'will check in on Thursday morning', jadi panduannya harus siap sebelum itu.",
        kenapaSalah: [
          "",
          "Hotelnya sudah buka dan sudah punya tamu sejak tahun lalu.",
          "Panduannya akan dicetak sendiri di hotel.",
          "Panduannya untuk tamu, dan karyawan baru tidak disebut.",
        ],
      },
      {
        no: 178,
        kunci: 1,
        tanya: "How much will Ms. Obi most likely pay for the guide?",
        pilihan: ["$288", "$360", "$370", "$450"],
        bahas:
          "Ia menulis hari Senin dan perlu hasilnya hari Rabu, jadi harus memakai Express ('2 business days', $36 per halaman). Untuk 10 halaman, biayanya $360.",
        kenapaSalah: [
          "Potongan 20 persen hanya untuk pelanggan baru.",
          "",
          "Ia tidak meminta salinan cetak seharga $10.",
          "Ini harga untuk teks hukum atau medis.",
        ],
      },
      {
        no: 179,
        kunci: 2,
        tanya: "Into what language does Ms. Obi want the guide translated?",
        pilihan: ["Chinese", "Japanese", "Korean", "Spanish"],
        bahas:
          "Tentang panduan tamunya, Ms. Obi menulis 'I would like to have it in Korean', karena rombongan tamunya datang dari Seoul.",
        kenapaSalah: [
          "Bahasa Mandarin tidak disebut, dan rombongannya datang dari Seoul.",
          "Bahasa Jepang tidak disebut di surel.",
          "",
          "Bahasa Spanyol dipakai untuk situs web hotel tahun lalu, bukan untuk panduan ini.",
        ],
      },
      {
        no: 180,
        kunci: 0,
        tanya: "When will Bridgeline Translation most likely answer Ms. Obi?",
        pilihan: ["On Monday", "On Tuesday", "On Wednesday", "On Thursday"],
        bahas:
          "Surelnya dikirim 'Monday, April 5, 9:10 A.M.', dan brosurnya menjanjikan harga 'within two hours' pada jam kerja. Jadi jawabannya datang hari itu juga.",
        kenapaSalah: [
          "",
          "Jawabannya dijanjikan dalam dua jam, bukan sehari.",
          "Hari Rabu adalah batas waktu terjemahannya selesai.",
          "Hari Kamis adalah hari tamunya datang.",
        ],
      },
    ],
  },
  {
    rujukan: "agenda and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "Oakhurst Gardens: Annual Staff Meeting" },
        {
          tipe: "paragraf",
          teks: "Friday, January 22, Delmont Hotel, Main Hall",
        },
        {
          tipe: "tabel",
          kolom: ["Time", "Session", "Led by"],
          baris: [
            ["9:00 A.M.", "Coffee and welcome", "Joelle Baptiste"],
            ["9:30 A.M.", "Our Next Three Stores", "Amina Diallo, president"],
            [
              "10:45 A.M.",
              "What Our Customers Say",
              "Keiko Morita, customer service",
            ],
            ["11:45 A.M.", "Lunch", ""],
            ["1:00 P.M.", "Small-group talks", "Store managers"],
            ["2:30 P.M.", "The Year in Numbers", "Viktor Amsel, accounting"],
            [
              "3:30 P.M.",
              "Awards for ten or more years of service",
              "Amina Diallo, president",
            ],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "You will receive a name badge when you arrive. The number on the back is your room for the small-group talks.",
            "If you do not eat meat, please tell Joelle Baptiste by January 15.",
          ],
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "All staff"],
            ["From", "Joelle Baptiste"],
            ["Date", "January 21"],
            ["Subject", "Changes for tomorrow"],
          ],
        },
        { tipe: "paragraf", teks: "Dear all," },
        {
          tipe: "paragraf",
          teks: "Please note a few changes to tomorrow's meeting. We are about to buy the land for our store in Garrison, and the owner can sign the contract only tomorrow morning. Ms. Diallo has to be there, so she will not reach the hotel until about 1:00. For that reason, she and Mr. Amsel will trade times. She will be with us for the awards as planned.",
        },
        {
          tipe: "paragraf",
          teks: "Ms. Morita would like to show a short film, so her session will run 15 minutes longer. Lunch will be a little shorter, and the afternoon will begin on time.",
        },
        {
          tipe: "paragraf",
          teks: "The hotel's garage is closed for repairs. Please park behind the library on Weller Street, which is a five-minute walk away.",
        },
        {
          tipe: "paragraf",
          teks: "Finally, will the 12 people who are receiving awards please sit in the front row at 3:30? We would like to take a group picture.",
        },
        { tipe: "paragraf", teks: "See you tomorrow,\nJoelle Baptiste" },
      ],
    ],
    soal: [
      {
        no: 181,
        kunci: 3,
        tanya:
          "How will employees know which room to go to for the small-group talks?",
        pilihan: [
          "By asking a store manager",
          "By reading a sign in the hall",
          "By checking an e-mail",
          "By looking at a badge",
        ],
        bahas:
          "Karyawan mendapat 'a name badge', dan 'The number on the back is your room', jadi mereka cukup melihat tanda namanya.",
        kenapaSalah: [
          "Manajer toko memimpin diskusinya, bukan membagi ruangan.",
          "Papan petunjuk di aula tidak disebut.",
          "Surelnya tidak menyebut nomor ruangan.",
          "",
        ],
      },
      {
        no: 182,
        kunci: 2,
        tanya: "When will lunch most likely begin?",
        pilihan: [
          "After the president speaks",
          "After the small-group talks",
          "After a film is shown",
          "After the awards are given",
        ],
        bahas:
          "Di agenda, makan siang ada tepat setelah sesi Ms. Morita. Menurut surelnya, Ms. Morita akan 'show a short film' di sesi itu, jadi makan siang mulai setelah film diputar.",
        kenapaSalah: [
          "Ms. Diallo baru tiba sekitar pukul 13.00, jadi ia berbicara setelah makan siang.",
          "Diskusi kelompok kecil mulai pukul 13.00, setelah makan siang.",
          "",
          "Penghargaan diberikan pukul 15.30, di akhir acara.",
        ],
      },
      {
        no: 183,
        kunci: 2,
        tanya: "What session will most likely be held at 9:30 A.M.?",
        pilihan: [
          "Our Next Three Stores",
          "What Our Customers Say",
          "The Year in Numbers",
          "Small-group talks",
        ],
        bahas:
          "Ms. Diallo dan Mr. Amsel 'will trade times'. Jadi sesi Mr. Amsel, 'The Year in Numbers', pindah dari pukul 14.30 ke 9.30.",
        kenapaSalah: [
          "Sesi Ms. Diallo ini pindah ke pukul 14.30.",
          "Sesi Ms. Morita tetap mulai pukul 10.45.",
          "",
          "Diskusi kelompok kecil tetap pukul 13.00.",
        ],
      },
      {
        no: 184,
        kunci: 1,
        tanya: "Why will Ms. Diallo miss part of the meeting?",
        pilihan: [
          "She will be meeting some customers.",
          "She will be buying some land.",
          "She will be opening a new store.",
          "She will be flying in from another city.",
        ],
        bahas:
          "Perusahaannya akan 'buy the land for our store in Garrison'. Pemiliknya hanya bisa menandatangani kontrak besok pagi, dan Ms. Diallo harus hadir.",
        kenapaSalah: [
          "Yang ia temui adalah pemilik tanah, bukan pelanggan.",
          "",
          "Tanah untuk tokonya baru akan dibeli, jadi belum buka.",
          "Penerbangan tidak disebut; ia terlambat karena harus hadir saat kontrak ditandatangani.",
        ],
      },
      {
        no: 185,
        kunci: 3,
        tanya:
          "What is suggested about the people who are asked to sit in the front row?",
        pilihan: [
          "They will give short talks.",
          "They were chosen by customers.",
          "They will work at a new store.",
          "They have been employees for years.",
        ],
        bahas:
          "Yang duduk di depan adalah '12 people who are receiving awards'. Di agenda, penghargaan itu untuk 'ten or more years of service', jadi mereka sudah lama bekerja.",
        kenapaSalah: [
          "Mereka akan difoto, bukan diminta berbicara.",
          "Penghargaannya untuk masa kerja, bukan pilihan pelanggan.",
          "Penempatan mereka di toko baru tidak disebut.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "advertisement, form, and e-mail",
    teks: [
      [
        { tipe: "judul", teks: "Redstart Car Rental, Port Lawson Airport" },
        {
          tipe: "tabel",
          kolom: ["Type", "Seats", "Price per day"],
          baris: [
            ["Compact", "4", "$38"],
            ["Sedan", "5", "$49"],
            ["SUV", "7", "$76"],
            ["Van", "12", "$98"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "Drive as far as you like. We never charge by the mile.",
            "Rent a car for five days or more, and one of those days is free.",
            "Add a second driver at no cost. All drivers must be 23 or older.",
            "Child seats are available for $8 a day.",
            "If we run out of the type of car you reserved, we will give you a larger one for the same price.",
            "Return the car with a full tank, or we will fill it for $6 a gallon.",
            "Plans changed? You can cancel for free until the day before your trip.",
          ],
        },
      ],
      [
        { tipe: "judul", teks: "Redstart Rental Form" },
        {
          tipe: "isian",
          isi: [
            ["Customer", "Naveen Pillai"],
            ["Second driver", "Leela Pillai"],
            ["Type reserved", "Sedan"],
            ["Type provided", "SUV, gray"],
            ["Picked up", "Friday, June 11, 2:00 P.M."],
            ["Returned", "Wednesday, June 16, 1:30 P.M."],
          ],
        },
        {
          tipe: "tabel",
          kolom: ["Charge", "Amount"],
          baris: [
            ["Rental, sedan price", "$196"],
            ["Fuel, 4 gallons", "$24"],
            ["Total", "$220"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Notes: No new marks or scratches on the car. According to the fuel gauge, the tank was three-quarters full when the car was returned. The charge for fuel was added to the customer's credit card.",
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "help@redstartcars.example"],
            ["From", "Naveen Pillai"],
            ["Date", "June 18"],
            ["Subject", "My recent rental"],
          ],
        },
        { tipe: "paragraf", teks: "Hello," },
        {
          tipe: "paragraf",
          teks: "On Wednesday, I returned an SUV that I had rented from you. We were happy with it, and all of our camping things fit in the back. However, I see that I was charged $24 for fuel. That cannot be right. I filled the tank at a gas station on Airport Road just ten minutes before I returned the car. The receipt is attached. I believe the gauge is broken, because it never went above three-quarters during our whole trip. Please have someone look at it, and please return my $24.",
        },
        {
          tipe: "paragraf",
          teks: "Also, my daughter thinks she left a library book under the back seat. It is about whales and has a blue cover. If you find it, could you mail it to me at 19 Orchard Lane, Tilden? I would be glad to pay the postage.",
        },
        { tipe: "paragraf", teks: "Thank you,\nNaveen Pillai" },
      ],
    ],
    soal: [
      {
        no: 186,
        kunci: 3,
        tanya: "According to the advertisement, what is NOT free?",
        pilihan: [
          "Driving a long distance",
          "Being moved to a larger car",
          "Canceling a week early",
          "Using a child seat",
        ],
        bahas:
          "Iklannya menulis 'Child seats are available for $8 a day', jadi kursi anak harus dibayar.",
        kenapaSalah: [
          "Tidak ada biaya per mil.",
          "Kalau mobil pesanan habis, mobil yang lebih besar diberikan dengan harga yang sama.",
          "Pembatalan gratis sampai sehari sebelum perjalanan.",
          "",
        ],
      },
      {
        no: 187,
        kunci: 1,
        tanya:
          "What is the regular daily price of the car that Mr. Pillai drove?",
        pilihan: ["$49", "$76", "$98", "$196"],
        bahas:
          "Di formulir tertulis 'Type provided: SUV', jadi mobil yang ia pakai adalah SUV. Di tabel iklan, harga SUV $76 per hari.",
        kenapaSalah: [
          "Ini harga sedan, yaitu mobil yang ia pesan, bukan yang ia pakai.",
          "",
          "Ini harga van, yang tidak pernah ia sewa.",
          "Ini biaya sewa yang ia bayar untuk seluruh perjalanan, bukan harga per hari.",
        ],
      },
      {
        no: 188,
        kunci: 1,
        tanya: "How many days of rental did Mr. Pillai pay for?",
        pilihan: ["Three", "Four", "Five", "Seven"],
        bahas:
          "Ia menyewa lima hari, dari 11 sampai 16 Juni, dan menurut iklan 'one of those days is free'. Jadi ia membayar empat hari: 4 × $49 = $196.",
        kenapaSalah: [
          "Yang gratis hanya satu hari, bukan dua.",
          "",
          "Ia menyewa lima hari, tetapi satu harinya gratis.",
          "Tujuh adalah jumlah kursi SUV, bukan jumlah hari sewanya.",
        ],
      },
      {
        no: 189,
        kunci: 0,
        tanya: "What does Mr. Pillai say about the SUV?",
        pilihan: [
          "It had room for all of his things.",
          "It was comfortable on long drives.",
          "It used too much fuel.",
          "One of its seats was dirty.",
        ],
        bahas:
          "Ia menulis 'all of our camping things fit in the back', jadi semua barangnya muat di mobil itu.",
        kenapaSalah: [
          "",
          "Ia senang dengan mobilnya, tetapi kenyamanan di perjalanan jauh tidak disebut.",
          "Ia mempersoalkan biaya bahan bakar, bukan borosnya mobil.",
          "Kursi hanya disebut sebagai tempat buku tertinggal.",
        ],
      },
      {
        no: 190,
        kunci: 2,
        tanya: "What does Mr. Pillai hope to receive in the mail?",
        pilihan: [
          "A copy of a form",
          "A gas station receipt",
          "A lost book",
          "A discount coupon",
        ],
        bahas:
          "Anaknya meninggalkan 'a library book under the back seat', dan ia bertanya 'could you mail it to me'.",
        kenapaSalah: [
          "Ia tidak meminta salinan formulir.",
          "Struk itu justru ia lampirkan di surelnya.",
          "",
          "Ia meminta uang $24 kembali, bukan kupon.",
        ],
      },
    ],
  },
  {
    rujukan: "schedule, invitation, and review",
    teks: [
      [
        { tipe: "judul", teks: "Tamarack Gallery: Fall Shows" },
        {
          tipe: "tabel",
          kolom: ["Show", "Artist", "Dates", "Room"],
          baris: [
            ["Quiet Rivers", "Astrid Lund", "September 4–26", "East"],
            ["Paper Cities", "Bao Nguyen", "September 18–October 17", "West"],
            ["Hands at Work", "Chiara Rossi", "October 2–31", "East"],
            ["Clay and Fire", "Mateo Ruiz", "October 23–November 21", "West"],
          ],
        },
        {
          tipe: "daftar",
          isi: [
            "The gallery is open Tuesday through Sunday, 11:00 A.M. to 6:00 P.M.",
            "One ticket lets you into both rooms. Tickets are $9 for adults and free for members and children under 12.",
            "You are welcome to take pictures, but please do not use a flash.",
            "At 2:00 P.M. on the first day of each show, the artist will give a short talk.",
          ],
        },
      ],
      [
        { tipe: "judul", teks: "An Evening with Chiara Rossi" },
        { tipe: "paragraf", teks: "Dear Member," },
        {
          tipe: "paragraf",
          teks: "As a thank-you for your support, we would like to invite you to meet photographer Chiara Rossi at the Tamarack Gallery on Friday, October 1, from 6:30 to 8:30 P.M. You will be able to walk through her new show, Hands at Work, a day before anyone else.",
        },
        {
          tipe: "paragraf",
          teks: "Ms. Rossi spent two years taking pictures of bakers, shoemakers, and farm workers, and she has a story to tell about each of them. Drinks and snacks will be served. You will also be able to buy signed copies of her photographs that evening.",
        },
        {
          tipe: "paragraf",
          teks: "This event is for members only, and there is room for 60 people. Please call Penelope Marsh at 555-0142 by September 24 to save your place.",
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["Reviewed by", "Declan Moyo"],
            ["Date", "October 10"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "I visited the Tamarack Gallery for the first time yesterday with two friends. We went to see the photographs by Chiara Rossi, and they are wonderful. My favorite shows an old shoemaker holding a tiny red boot.",
        },
        {
          tipe: "paragraf",
          teks: "The bigger surprise, though, was in the other room. The artist there has built a whole town, with a train station and even laundry hanging between the houses. We stayed for almost an hour and kept finding new things.",
        },
        {
          tipe: "paragraf",
          teks: "I have just one complaint. The cards beside the photographs are printed in such small letters that we had to take pictures of them and make them bigger on our phones. Still, it was $9 well spent. The woman at the desk told me about the special evenings for members, so I plan to join before the next show.",
        },
      ],
    ],
    soal: [
      {
        no: 191,
        kunci: 0,
        tanya: "What is indicated about the Tamarack Gallery?",
        pilihan: [
          "It sometimes has two shows at once.",
          "It does not allow photography.",
          "It lets students in for free.",
          "It is open late on Fridays.",
        ],
        bahas:
          "Di jadwal, tanggal beberapa pameran bertumpuk. Misalnya, 'Quiet Rivers' dan 'Paper Cities' sama-sama berlangsung pada 18–26 September di ruang yang berbeda.",
        kenapaSalah: [
          "",
          "Pengunjung boleh memotret asal tanpa lampu kilat.",
          "Yang gratis hanya anggota dan anak di bawah 12 tahun.",
          "Jadwalnya sampai pukul 18.00 setiap hari buka.",
        ],
      },
      {
        no: 192,
        kunci: 3,
        tanya: "What is true about the event on October 1?",
        pilihan: [
          "Members may each bring a friend.",
          "It will be held in the West room.",
          "Signed photographs will be given away.",
          "People must call ahead to attend.",
        ],
        bahas:
          "Undangannya meminta 'Please call Penelope Marsh at 555-0142 by September 24 to save your place', jadi orang yang mau datang harus menelepon dulu.",
        kenapaSalah: [
          "Acaranya hanya untuk anggota.",
          "Di jadwal, pameran Ms. Rossi ada di ruang East.",
          "Foto bertanda tangan itu dijual, bukan dibagikan.",
          "",
        ],
      },
      {
        no: 193,
        kunci: 0,
        tanya: "Whose work surprised Mr. Moyo?",
        pilihan: [
          "Bao Nguyen's",
          "Astrid Lund's",
          "Chiara Rossi's",
          "Mateo Ruiz's",
        ],
        bahas:
          "Kejutannya ada 'in the other room', berupa sebuah kota kecil. Ia datang 9 Oktober, dan di jadwal ruang West saat itu berisi 'Paper Cities' karya Bao Nguyen.",
        kenapaSalah: [
          "",
          "Pameran ini sudah selesai 26 September.",
          "Foto-foto ini memang tujuan kunjungannya, di ruang East.",
          "Pameran ini baru mulai 23 Oktober.",
        ],
      },
      {
        no: 194,
        kunci: 0,
        tanya: "What is suggested about Mr. Moyo?",
        pilihan: [
          "He paid to get into the gallery.",
          "He is a member of the gallery.",
          "He has met Ms. Rossi in person.",
          "He often goes to the gallery.",
        ],
        bahas:
          "Ia menulis 'it was $9 well spent', dan di jadwal $9 adalah harga tiket orang dewasa. Jadi ia membayar untuk masuk.",
        kenapaSalah: [
          "",
          "Ia baru berencana menjadi anggota.",
          "Acara dan ceramah Ms. Rossi sudah lewat saat ia datang pada 9 Oktober.",
          "Itu kunjungannya yang pertama.",
        ],
      },
      {
        no: 195,
        kunci: 2,
        tanya: "What problem did Mr. Moyo have at the gallery?",
        pilihan: [
          "He had to wait in a long line.",
          "He was told not to take pictures.",
          "He had trouble reading some cards.",
          "He found the rooms too crowded.",
        ],
        bahas:
          "Kartu di samping foto dicetak 'in such small letters' sampai harus diperbesar di telepon, jadi tulisannya sulit dibaca.",
        kenapaSalah: [
          "Antrean tidak disebut di ulasannya.",
          "Ia justru memotret kartu-kartunya, dan tidak ada yang melarang.",
          "",
          "Ia tidak menyebut ruangannya ramai.",
        ],
      },
    ],
  },
  {
    rujukan: "job posting and e-mails",
    teks: [
      [
        { tipe: "judul", teks: "Service Technician, Kettering Coffee Repair" },
        {
          tipe: "paragraf",
          teks: "We put in and repair coffee machines at 600 cafés, hotels, and offices. Our Halsey branch is looking for a technician to visit customers, find out what is wrong with their machines, and fix them. You will also show café workers how to keep their machines clean.",
        },
        {
          tipe: "paragraf",
          teks: "You must have a certificate in electrical repair, a driver's license, and at least two years of experience in repairing machines of any kind. You will work one weekend a month.",
        },
        {
          tipe: "tabel",
          kolom: ["Years of experience", "Hourly pay"],
          baris: [
            ["2–4", "$27"],
            ["5–7", "$30"],
            ["8–10", "$33"],
            ["More than 10", "$36"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "Please write to Sunniva Dahl at s.dahl@kettering.example by November 12. Include the name of a person who knows your work well.",
        },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Sunniva Dahl"],
            ["From", "Emeka Nwosu"],
            ["Date", "November 8"],
            ["Subject", "Service technician"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Ms. Dahl," },
        {
          tipe: "paragraf",
          teks: "I would like to apply for the job at your Halsey branch. I earned my certificate in electrical repair and then joined Lindell Appliance, where I have repaired washing machines and dishwashers for the past six years. I enjoy my work, but the company has decided to close its repair department at the end of December.",
        },
        {
          tipe: "paragraf",
          teks: "I have never fixed coffee machines for a living. However, I bought an old one at a yard sale last year, took it apart, and got it running again. It makes excellent coffee!",
        },
        {
          tipe: "paragraf",
          teks: "Judith Crane was my supervisor at Lindell for the first four years, and she has agreed to answer your questions. Her e-mail address is j.crane@westontools.example. I have a driver's license, and working on weekends is no problem for me.",
        },
        { tipe: "paragraf", teks: "Sincerely,\nEmeka Nwosu" },
      ],
      [
        {
          tipe: "isian",
          isi: [
            ["To", "Sunniva Dahl"],
            ["From", "Judith Crane"],
            ["Date", "November 16"],
            ["Subject", "RE: Emeka Nwosu"],
          ],
        },
        { tipe: "paragraf", teks: "Dear Ms. Dahl," },
        {
          tipe: "paragraf",
          teks: "I am happy to tell you about Emeka. He was the best technician on my team. Customers often asked for him by name, because he was always on time and explained things in simple words. When new people joined us, I had them ride along with him for their first month.",
        },
        {
          tipe: "paragraf",
          teks: "You asked whether there was anything he needed to work on. In his first year, his reports often reached me several days late. He does not like paperwork! Then we gave our technicians tablet computers, and after that I had every report by the end of the day.",
        },
        {
          tipe: "paragraf",
          teks: "I would gladly work with Emeka again. In fact, I tried to hire him for my present company last spring, but we could not match his pay.",
        },
        { tipe: "paragraf", teks: "Best regards,\nJudith Crane" },
      ],
    ],
    soal: [
      {
        no: 196,
        kunci: 2,
        tanya: "What is mentioned as a duty of the technician?",
        pilihan: [
          "Selling coffee machines",
          "Training new technicians",
          "Teaching customers' employees",
          "Ordering parts for machines",
        ],
        bahas:
          "Teknisi juga akan 'show café workers how to keep their machines clean', yaitu mengajari karyawan milik pelanggan.",
        kenapaSalah: [
          "Tugasnya memperbaiki; penjualan mesin tidak disebut.",
          "Ini pernah dilakukan Mr. Nwosu di Lindell, bukan tugas di lowongan.",
          "",
          "Pemesanan suku cadang tidak disebut di lowongan.",
        ],
      },
      {
        no: 197,
        kunci: 1,
        tanya:
          "How much will Mr. Nwosu most likely be paid per hour if he is hired?",
        pilihan: ["$27", "$30", "$33", "$36"],
        bahas:
          "Mr. Nwosu sudah memperbaiki mesin 'for the past six years'. Di tabel, pengalaman 5–7 tahun dibayar $30 per jam.",
        kenapaSalah: [
          "Empat tahun hanya masa kerjanya bersama Ms. Crane.",
          "",
          "Bayaran ini untuk pengalaman 8 sampai 10 tahun.",
          "Bayaran ini untuk pengalaman lebih dari 10 tahun.",
        ],
      },
      {
        no: 198,
        kunci: 3,
        tanya: "Why most likely is Mr. Nwosu looking for a new job?",
        pilihan: [
          "He would like to earn more money.",
          "He does not want to work weekends.",
          "He is moving to another city.",
          "He will lose his present job.",
        ],
        bahas:
          "Lindell Appliance akan 'close its repair department at the end of December', padahal Mr. Nwosu bekerja sebagai tukang reparasi di sana.",
        kenapaSalah: [
          "Ia tidak menyebut gaji sebagai alasannya.",
          "Ia justru tidak keberatan bekerja di akhir pekan.",
          "Ia tidak menyebut pindah kota.",
          "",
        ],
      },
      {
        no: 199,
        kunci: 0,
        tanya: "What is suggested about Ms. Crane?",
        pilihan: [
          "She has left Lindell Appliance.",
          "She has worked with Ms. Dahl.",
          "She has a certificate in repair.",
          "She has trained at Kettering.",
        ],
        bahas:
          "Ms. Crane dulu atasan Mr. Nwosu 'at Lindell', tetapi ia menulis pernah mau merekrutnya untuk 'my present company'. Jadi ia sekarang bekerja di tempat lain.",
        kenapaSalah: [
          "",
          "Ia hanya menjawab pertanyaan Ms. Dahl tentang Mr. Nwosu.",
          "Yang disebut punya sertifikat adalah Mr. Nwosu.",
          "Pelatihan di Kettering tidak disebut.",
        ],
      },
      {
        no: 200,
        kunci: 2,
        tanya:
          "According to Ms. Crane, what did Mr. Nwosu have trouble with at first?",
        pilihan: [
          "Getting to customers on time",
          "Explaining things clearly",
          "Turning in reports promptly",
          "Using a tablet computer",
        ],
        bahas:
          "Di tahun pertamanya, 'his reports often reached me several days late', jadi ia sering terlambat menyerahkan laporan.",
        kenapaSalah: [
          "Ia selalu tepat waktu saat menemui pelanggan.",
          "Ia justru menjelaskan dengan kata-kata sederhana.",
          "",
          "Tablet itu justru membuat laporannya cepat selesai.",
        ],
      },
    ],
  },
];

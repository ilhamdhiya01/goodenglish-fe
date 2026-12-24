import type { KelompokBaca } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 3, Reading modul 2 mudah: no. 36–50.

export const RM: KelompokBaca[] = [
  {
    tugas: "kata",
    paragraf:
      "For your first camping trip, choose a place that is close to home. That [way], you [can] drive [back] if [you] forget [something] you [need]. Arrive [before] the [sun] goes [down], because [putting] up a tent is much harder in the dark. The ground gets cold at night, even in summer, so bring a thick mat to put under your sleeping bag. Simple meals, such as sandwiches and fruit, are best. Before you go to bed, put all your food in the car, or animals may come looking for it.",
    soal: [
      {
        no: 36,
        bahas:
          "Kalimat ini menyebut keuntungan dari saran sebelumnya, yaitu memilih tempat dekat rumah. Ungkapannya “that way” (dengan begitu).",
      },
      {
        no: 37,
        bahas:
          "Di antara “you” dan kata kerja dasar “drive” perlu kata bantu. Yang tiga huruf dan mulai dengan c- adalah “can” (bisa).",
      },
      {
        no: 38,
        bahas:
          "Tempatnya “close to home”, jadi kalau ada yang tertinggal orang bisa pulang dulu: “drive back” (menyetir kembali).",
      },
      {
        no: 39,
        bahas:
          "Kata kerja “forget” perlu subjek. Orang yang diberi saran di seluruh paragraf ini adalah “you”.",
      },
      {
        no: 40,
        bahas:
          "Sesudah “forget” perlu objek, yaitu benda yang dibutuhkan. Yang mulai dengan some- adalah “something” (sesuatu).",
      },
      {
        no: 41,
        bahas:
          "Sesudah “something you” perlu kata kerja yang mulai dengan ne-: “something you need” = sesuatu yang kamu butuhkan.",
      },
      {
        no: 42,
        bahas:
          "Memasang tenda lebih sulit “in the dark”, jadi orang harus tiba sebelum gelap. Kata yang mulai dengan bef- adalah “before” (sebelum).",
      },
      {
        no: 43,
        bahas:
          "Yang turun sebelum hari menjadi gelap adalah matahari: “the sun goes down” = matahari terbenam.",
      },
      {
        no: 44,
        bahas:
          "Pasangan kata untuk matahari terbenam adalah “goes down”. Petunjuk lainnya “in the dark” di akhir kalimat.",
      },
      {
        no: 45,
        bahas:
          "“Put up a tent” berarti memasang tenda. Karena menjadi subjek untuk “is”, bentuknya memakai -ing dan huruf t-nya dua: “putting”.",
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "Plum Kettle Coffee" },
      { tipe: "judul", teks: "Buy a Large Drink, Get a Small Drink Free" },
      {
        tipe: "paragraf",
        teks: "Last week, you drank your coffee while builders were working on our ceiling. It was loud and dusty, but you stayed and smiled. This coupon is our way to say how much that meant to us.",
      },
      {
        tipe: "daftar",
        isi: [
          "Coffee, tea, and hot chocolate are all included. You can also try our new iced plum tea.",
          "Use this coupon at any of our three shops by June 30. The one on Mabry Street, which opened in May, has no ice machine yet, so it sells only hot drinks.",
          "You cannot use coupons on June 14. On that day, every drink is half price for our tenth birthday.",
          "Please bring the paper coupon. We do not accept photos.",
        ],
      },
    ],
    soal: [
      {
        no: 46,
        kunci: 3,
        tanya: "Why is Plum Kettle Coffee giving customers this coupon?",
        pilihan: [
          "To let customers try a new drink",
          "To announce the opening of a new shop",
          "To celebrate the company's birthday",
          "To thank customers for their patience",
        ],
        bukti:
          "It was loud and dusty, but you stayed and smiled. This coupon is our way to say how much that meant to us.",
        bahas:
          "Pelanggan tetap datang walaupun kedainya “loud and dusty” karena ada tukang bangunan. Kupon ini cara kedai menghargai hal itu (“how much that meant to us”), jadi tujuannya berterima kasih atas kesabaran mereka.",
        kenapaSalah: [
          "Teh plum dingin hanya salah satu minuman yang boleh dipilih, bukan alasan kuponnya dibagikan.",
          "Kedai baru sudah buka bulan Mei dan disebut hanya karena belum punya mesin es.",
          "Ulang tahunnya dirayakan dengan setengah harga pada 14 Juni, dan hari itu kupon tidak berlaku.",
          "",
        ],
      },
      {
        no: 47,
        kunci: 2,
        tanya:
          "What can a customer get for free with this coupon at the Mabry Street shop?",
        pilihan: [
          "A large hot tea",
          "A large iced coffee",
          "A small hot chocolate",
          "A small iced plum tea",
        ],
        bukti:
          "The one on Mabry Street, which opened in May, has no ice machine yet, so it sells only hot drinks.",
        bahas:
          "Yang gratis adalah minuman kecil (“Get a Small Drink Free”), dan kedai di Mabry Street “sells only hot drinks”. Yang memenuhi keduanya adalah cokelat panas ukuran kecil.",
        kenapaSalah: [
          "Kedai ini menjual teh panas, tetapi yang ukuran besar harus dibeli, bukan gratis.",
          "Ukuran besar tidak gratis, dan kedai ini tidak menjual minuman dingin.",
          "",
          "Ukurannya benar, tetapi kedai ini belum punya mesin es untuk minuman dingin.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "Skylark Line" },
      { tipe: "judul", teks: "Morning Trains to Pinfold Airport, April 1–30" },
      {
        tipe: "tabel",
        kolom: [
          "Train",
          "Leaves Central Station",
          "Leaves Linnet Park",
          "Arrives at airport",
        ],
        baris: [
          ["Train 2", "7:15", "7:27", "7:55"],
          ["Train 4*", "7:35", "Does not stop", "8:00"],
          ["Train 6", "7:55", "8:07", "8:35"],
          ["Train 8*", "8:15", "Does not stop", "8:40"],
        ],
      },
      {
        tipe: "daftar",
        isi: [
          "* Fast train, Monday to Friday only. All other trains run every day.",
          "Central Station and Linnet Park have ticket machines, which take cash and cards. On the train, you can pay only by card.",
          "The elevator at Linnet Park is closed until May 2, and the platform is 45 steps below the street. If you have heavy bags, start at Central Station.",
          "At the airport, follow the blue signs to Terminal 1, or walk across the bridge to Terminal 2. A yellow bus goes to Terminal 3. For Terminal 4, change to the shuttle train.",
          "All international flights leave from Terminal 3.",
        ],
      },
    ],
    soal: [
      {
        no: 48,
        kunci: 0,
        tanya:
          "Which train will get a passenger to the airport by 8:30 on a Saturday morning?",
        pilihan: ["Train 2", "Train 4", "Train 6", "Train 8"],
        bukti: "Train 2 7:15 7:27 7:55",
        bahas:
          "Train 2 tiba pukul 7:55 dan tidak bertanda bintang, jadi jalan setiap hari (“All other trains run every day”). Kereta lain yang tiba sebelum 8:30 hanya jalan “Monday to Friday”.",
        kenapaSalah: [
          "",
          "Kereta ini tiba pukul 8:00, tetapi bertanda bintang, jadi tidak jalan pada hari Sabtu.",
          "Kereta ini jalan pada hari Sabtu, tetapi baru tiba pukul 8:35.",
          "Kereta ini tidak jalan pada hari Sabtu, dan tibanya pukul 8:40.",
        ],
      },
      {
        no: 49,
        kunci: 1,
        tanya:
          "What should passengers with international flights do when they get to the airport?",
        pilihan: [
          "Walk across the bridge",
          "Take the yellow bus",
          "Follow the blue signs",
          "Change to another train",
        ],
        bukti: "A yellow bus goes to Terminal 3.",
        bahas:
          "Semua penerbangan internasional berangkat “from Terminal 3”, dan yang menuju ke sana adalah “a yellow bus”. Jadi penumpangnya harus naik bus kuning.",
        kenapaSalah: [
          "Jembatan itu menuju Terminal 2.",
          "",
          "Tanda biru itu menunjukkan jalan ke Terminal 1.",
          "Kereta penghubung itu menuju Terminal 4.",
        ],
      },
      {
        no: 50,
        kunci: 1,
        tanya: "What is true about Linnet Park station in April?",
        pilihan: [
          "Passengers cannot buy tickets there.",
          "Passengers need to use the stairs.",
          "Passengers can pay only by card.",
          "Passengers cannot use it on Saturdays.",
        ],
        bukti:
          "The elevator at Linnet Park is closed until May 2, and the platform is 45 steps below the street.",
        bahas:
          "Selama April liftnya tidak bisa dipakai (“closed until May 2”), sedangkan peronnya “45 steps below the street”. Jadi penumpang harus lewat tangga.",
        kenapaSalah: [
          "Di stasiun ini ada mesin tiket: “Central Station and Linnet Park have ticket machines”.",
          "",
          "Aturan hanya kartu berlaku di dalam kereta; mesin di stasiun juga menerima uang tunai.",
          "Yang hanya jalan Senin sampai Jumat adalah kereta cepat; Train 2 dan Train 6 tetap berhenti di sini setiap hari.",
        ],
      },
    ],
  },
];

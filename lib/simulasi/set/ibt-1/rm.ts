import type { KelompokBaca } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 1, Reading modul 2 mudah: no. 36–50.

export const RM: KelompokBaca[] = [
  {
    tugas: "kata",
    paragraf:
      "The library in our neighborhood has only one room, but it is almost never empty. After [school], children [come] here [to] read [or] do [their] homework [at] the [wooden] table. [Older] people [prefer] the [quiet] corner by the window, where they can look through the newspapers. Most of the books were gifts from families who live nearby. If you want one that is not on the shelves, the librarian can order it from the main library downtown. It usually arrives in two or three days.",
    soal: [
      {
        no: 36,
        bahas:
          "Anak-anak datang lalu mengerjakan “homework”, jadi waktunya sepulang sekolah: “after school”.",
      },
      {
        no: 37,
        bahas:
          "Sesudah “children” dan sebelum “here” perlu kata kerja bentuk sekarang yang mulai dengan co-: “come here” (datang ke sini).",
      },
      {
        no: 38,
        bahas:
          "Tujuan datang ditulis dengan “to” + kata kerja: “come here to read” = datang untuk membaca.",
      },
      {
        no: 39,
        bahas:
          "“Read” dan “do … homework” adalah dua pilihan kegiatan. Kata hubung dua huruf yang mulai dengan o adalah “or” (atau).",
      },
      {
        no: 40,
        bahas:
          "PR itu milik “children”, jadi kata miliknya “their”. “These” tidak cocok karena “homework” tidak punya bentuk jamak.",
      },
      {
        no: 41,
        bahas:
          "Kata depan untuk duduk dan bekerja di meja adalah “at”: “at the … table”.",
      },
      {
        no: 42,
        bahas:
          "Kata ini menerangkan bahan mejanya, yaitu kayu: “wooden” (dari kayu). “Woolen” (dari wol) tidak cocok untuk meja.",
      },
      {
        no: 43,
        bahas:
          "Kalimat sebelumnya tentang anak-anak, lalu kalimat ini tentang orang yang lebih tua: “older people”. Karena di awal kalimat, hurufnya besar.",
      },
      {
        no: 44,
        bahas:
          "Sesudah “older people” perlu kata kerja. Yang mulai dengan pre- dan cocok dengan tempat yang dipilih adalah “prefer” (lebih suka).",
      },
      {
        no: 45,
        bahas:
          "Sudut di dekat jendela dipakai untuk membaca koran, jadi tempatnya tenang: “quiet”.",
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "Saltmarsh Bike Rental" },
      { tipe: "judul", teks: "Rental Receipt" },
      {
        tipe: "isian",
        isi: [
          ["Customer", "Fern Delacourt"],
          ["Date", "Tuesday, June 10"],
          ["Picked up", "10:00 a.m."],
          ["Return by", "8:00 p.m."],
          ["Deposit", "$40, paid by card"],
        ],
      },
      {
        tipe: "tabel",
        kolom: ["Item", "Price"],
        baris: [
          ["City bike, one day", "$26"],
          ["Helmet", "Free"],
          ["Lock", "$4"],
          ["Discount", "-$5"],
          ["Total", "$25"],
        ],
      },
      {
        tipe: "paragraf",
        teks: "Our shop closes at 5:00 p.m. If you come back before then, we will return your deposit right away. If you come later, lock the bike to the rack outside and put the key in the green box. We will return your deposit the next morning.",
      },
      {
        tipe: "paragraf",
        teks: "There is a $10 late fee after 8:00 p.m. If we do not have the bike by morning, you will pay for a second day.",
      },
      { tipe: "judul", teks: "Ways to Save (one per rental)" },
      {
        tipe: "daftar",
        isi: [
          "Every Tuesday: $5 off",
          "Students: $4 off",
          "Online reservations: $3 off",
          "Next visit: Show this receipt and get a free lock",
        ],
      },
    ],
    soal: [
      {
        no: 46,
        kunci: 3,
        tanya: "Why did Ms. Delacourt get a discount?",
        pilihan: [
          "She is a university student",
          "She booked the bike online",
          "She showed an old receipt",
          "She came on the right day",
        ],
        bukti: "Every Tuesday: $5 off",
        bahas:
          "Potongannya “-$5”, dan tanggal sewanya “Tuesday, June 10”. Ini cocok dengan “Every Tuesday: $5 off”, jadi ia mendapat potongan karena harinya.",
        kenapaSalah: [
          "Potongan untuk mahasiswa $4, sedangkan di struknya $5.",
          "Potongan untuk pesanan online $3, sedangkan di struknya $5.",
          "Struk lama memberi gembok gratis, padahal ia membayar $4 untuk gemboknya.",
          "",
        ],
      },
      {
        no: 47,
        kunci: 3,
        tanya:
          "What will happen if Ms. Delacourt returns the bike at 6:30 p.m.?",
        pilihan: [
          "She will get her deposit right away",
          "She will be charged a late fee",
          "She will have to pay for a second day",
          "She will get her deposit the next day",
        ],
        bukti: "We will return your deposit the next morning.",
        bahas:
          "Pukul 6.30 tokonya sudah tutup (“closes at 5:00 p.m.”), tetapi batas kembalinya pukul 8.00. Jadi ia tidak terlambat, dan depositnya dikembalikan “the next morning”.",
        kenapaSalah: [
          "Deposit langsung dikembalikan hanya kalau ia datang sebelum toko tutup pukul 5.00.",
          "Denda baru berlaku sesudah pukul 8.00 malam.",
          "Hari kedua dibayar hanya kalau sepedanya belum ada sampai pagi.",
          "",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "Harcastle Hall Laundry Room" },
      {
        tipe: "paragraf",
        teks: "This room is open to Harcastle Hall residents from 7:00 a.m. to 11:00 p.m. Please follow these rules.",
      },
      {
        tipe: "daftar",
        isi: [
          "Pay with your student card. The machines do not take coins or bills.",
          "The washers add soap by themselves, so please leave yours in your room.",
          "Take your clothes out as soon as the machine stops.",
          "If a machine has finished but someone else's clothes are inside, wait fifteen minutes for the owner. Then you may put them in a blue basket. Do not put them in a dryer.",
          "If a machine is broken, text its number to our repair company at 555-0179. The front desk cannot help with repairs. If a machine took your money, fill out a form there to get it back.",
        ],
      },
    ],
    soal: [
      {
        no: 48,
        kunci: 0,
        tanya: "What do residents need in order to use a washer?",
        pilihan: [
          "A student card",
          "A blue basket",
          "Some coins",
          "Their own soap",
        ],
        bukti: "Pay with your student card.",
        bahas:
          "Mesinnya dibayar dengan kartu: “Pay with your student card”. Uang tunai tidak diterima, dan sabunnya sudah ada di mesin.",
        kenapaSalah: [
          "",
          "Keranjang biru dipakai untuk pakaian orang lain yang tertinggal di mesin.",
          "Mesinnya tidak menerima koin: “do not take coins or bills”.",
          "Mesin menambahkan sabun sendiri, jadi sabun penghuni ditinggal di kamar.",
        ],
      },
      {
        no: 49,
        kunci: 1,
        tanya:
          "A washer stopped ten minutes ago, but someone's clothes are still inside. What should the next person do?",
        pilihan: [
          "Put the clothes in a dryer",
          "Give the owner more time",
          "Move the clothes to a basket",
          "Take the clothes to the front desk",
        ],
        bukti: "wait fifteen minutes for the owner",
        bahas:
          "Aturannya “wait fifteen minutes for the owner”, sedangkan mesinnya baru berhenti sepuluh menit. Jadi orang berikutnya masih harus menunggu pemiliknya.",
        kenapaSalah: [
          "Ini dilarang: “Do not put them in a dryer”.",
          "",
          "Pakaian baru boleh dipindahkan ke keranjang setelah lima belas menit.",
          "Meja depan disebut untuk urusan uang kembali, bukan untuk pakaian yang tertinggal.",
        ],
      },
      {
        no: 50,
        kunci: 2,
        tanya: "How should residents report a broken machine?",
        pilihan: [
          "By filling out a form",
          "By visiting the front desk",
          "By sending a text message",
          "By calling a repair company",
        ],
        bukti:
          "If a machine is broken, text its number to our repair company at 555-0179.",
        bahas:
          "Kata “text” di sini kata kerja yang berarti mengirim pesan singkat: “text its number to our repair company”. Jadi mesin rusak dilaporkan lewat pesan.",
        kenapaSalah: [
          "Formulir dipakai untuk meminta uang kembali, bukan untuk melaporkan kerusakan.",
          "Meja depan tidak bisa membantu perbaikan: “cannot help with repairs”.",
          "",
          "Perusahaannya benar, tetapi caranya dengan mengirim pesan, bukan menelepon.",
        ],
      },
    ],
  },
];

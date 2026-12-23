import type { TeksRumpang } from "@/lib/simulasi/toeic.types";

export const PART6: TeksRumpang[] = [
  {
    rujukan: "e-mail",
    teks: [
      {
        tipe: "isian",
        isi: [
          ["To", "Renata Oliveira"],
          ["From", "Steadman Safety Training"],
          ["Date", "April 14"],
          ["Subject", "First aid course"],
        ],
      },
      { tipe: "paragraf", teks: "Dear Ms. Oliveira," },
      {
        tipe: "paragraf",
        teks: "Thank you for registering for our one-day first aid course. We have ___ your payment of $85, and your place is now confirmed. The course will be held on Saturday, April 26, at 9:00 A.M. at the Overbrook Community Center.",
      },
      {
        tipe: "paragraf",
        teks: "During the morning, you will learn how to treat cuts and burns. ___, you will practice helping a person who has stopped breathing. You will be kneeling on the floor, so please wear ___ clothes. At the end of the day, each participant will be given a certificate.",
      },
      {
        tipe: "paragraf",
        teks: "Each class has only twelve places. ___ That way, we can offer your place to someone on the waiting list.",
      },
      { tipe: "paragraf", teks: "Sincerely,\nOwen Hargreave" },
    ],
    soal: [
      {
        no: 131,
        tipe: "kata",
        pilihan: ["received", "returned", "refused", "delayed"],
        kunci: 0,
        bahas:
          'Tempatnya sudah pasti, "your place is now confirmed", karena pembayarannya sudah masuk. "Received" berarti sudah menerima.',
        kenapaSalah: [
          "",
          "Kalau uangnya dikembalikan, tempatnya tidak akan dipastikan.",
          "Kalau pembayarannya ditolak, tempatnya tidak akan dipastikan.",
          "Pembayaran yang ditunda tidak membuat tempatnya pasti.",
        ],
      },
      {
        no: 132,
        tipe: "kata",
        pilihan: ["Otherwise", "Instead", "Afterward", "Nevertheless"],
        kunci: 2,
        bahas:
          'Kalimat sebelumnya menceritakan kegiatan "During the morning", lalu ada kegiatan berikutnya. Urutan ini memakai "Afterward", artinya sesudah itu.',
        kenapaSalah: [
          "Berarti kalau tidak, padahal tidak ada syarat sebelumnya.",
          "Berarti sebagai gantinya, padahal kedua kegiatannya dilakukan.",
          "",
          "Berarti walaupun begitu, padahal kedua kegiatannya tidak berlawanan.",
        ],
      },
      {
        no: 133,
        tipe: "kata",
        pilihan: ["loose", "loosely", "loosen", "looseness"],
        kunci: 0,
        bahas:
          'Kata yang kosong menerangkan kata benda "clothes", jadi dipakai kata sifat. "Loose clothes" berarti pakaian longgar, cocok untuk berlutut di lantai.',
        kenapaSalah: [
          "",
          "Kata keterangan, tidak bisa menerangkan kata benda clothes.",
          "Kata kerja, padahal kata kerjanya sudah ada: wear.",
          "Kata benda, tidak bisa menerangkan clothes.",
        ],
      },
      {
        no: 134,
        tipe: "kalimat",
        pilihan: [
          "There is free parking behind the community center.",
          "If you cannot come, please tell us by April 22.",
          "You can buy a first aid kit from our online store.",
          "We are pleased that you enjoyed the class last week.",
        ],
        kunci: 1,
        bahas:
          'Kalimat berikutnya, "That way, we can offer your place to someone", hanya masuk akal kalau peserta memberi kabar tidak bisa datang.',
        kenapaSalah: [
          "Tempat parkir tidak membuat kursi peserta bisa diberikan.",
          "",
          "Membeli kotak obat tidak membuat kursi peserta bisa diberikan.",
          "Bertentangan dengan isi surel: kursusnya belum diadakan.",
        ],
      },
    ],
  },
  {
    rujukan: "notice",
    teks: [
      { tipe: "judul", teks: "New Cafeteria Hours" },
      {
        tipe: "paragraf",
        teks: "Beginning Monday, May 5, the employee cafeteria will open at 6:30 A.M. ___ of 7:30 A.M. ___ Until now, they have had to start work without a hot breakfast.",
      },
      {
        tipe: "paragraf",
        teks: "To make this possible, the cafeteria will also close an hour earlier, at 3:00 P.M. Hot lunches will still be served from 11:30 A.M. to 1:30 P.M. ___, the lunch schedule will stay the same.",
      },
      {
        tipe: "paragraf",
        teks: "The machines beside the cafeteria sell sandwiches and drinks at all hours. Anyone who gets hungry after 3:00 P.M. can use ___.",
      },
      {
        tipe: "paragraf",
        teks: "If you have questions, please call Esra Yildiz at extension 214.",
      },
    ],
    soal: [
      {
        no: 135,
        tipe: "kata",
        pilihan: ["because", "regardless", "instead", "outside"],
        kunci: 2,
        bahas:
          'Jam buka yang baru, "6:30 A.M.", menggantikan jam lama, "7:30 A.M." Untuk pengganti dipakai "instead of".',
        kenapaSalah: [
          "Because of berarti karena, padahal jam bukan penyebabnya.",
          "Regardless of berarti tanpa memedulikan, bukan pengganti.",
          "",
          "Outside of berarti di luar, bukan pengganti.",
        ],
      },
      {
        no: 136,
        tipe: "kalimat",
        pilihan: [
          "Workers on the early shift asked us for this change.",
          "Several new tables were placed near the windows.",
          "Breakfast will no longer be sold in the cafeteria.",
          "Visitors may eat lunch there if they have a pass.",
        ],
        kunci: 0,
        bahas:
          'Kalimat berikutnya memakai "they" untuk orang yang selama ini harus "start work without a hot breakfast". Orang itu adalah pekerja giliran pagi.',
        kenapaSalah: [
          "",
          "They di kalimat berikutnya menunjuk orang, bukan meja.",
          "Bertentangan dengan jam buka yang lebih pagi untuk sarapan.",
          "Kalimat berikutnya tentang orang yang mulai bekerja, bukan tamu.",
        ],
      },
      {
        no: 137,
        tipe: "kata",
        pilihan: [
          "On the contrary",
          "In other words",
          "If not",
          "For instance",
        ],
        kunci: 1,
        bahas:
          'Makan siang "will still be served" pada jam itu, dan kalimat berikutnya mengulang maksud yang sama. Untuk itu dipakai "In other words", artinya dengan kata lain.',
        kenapaSalah: [
          "Berarti justru sebaliknya, padahal kedua kalimatnya sejalan.",
          "",
          "Berarti kalau tidak, padahal tidak ada syarat sebelumnya.",
          "Berarti misalnya, padahal kalimat berikutnya bukan contoh.",
        ],
      },
      {
        no: 138,
        tipe: "kata",
        pilihan: ["it", "ours", "them", "itself"],
        kunci: 2,
        bahas:
          'Setelah pukul 3:00 P.M. yang masih bisa dipakai adalah "the machines". Kata itu jamak dan menjadi objek "use", jadi dipakai "them".',
        kenapaSalah: [
          "Tunggal, padahal machines jamak dan kantinnya sudah tutup.",
          "Berarti milik kami, padahal tidak ada milik yang dibandingkan.",
          "",
          "Berarti dirinya sendiri, tidak cocok dengan subjek anyone.",
        ],
      },
    ],
  },
  {
    rujukan: "press release",
    teks: [
      { tipe: "judul", teks: "Pellworth Shoes to Open in Ashbury" },
      {
        tipe: "paragraf",
        teks: "ASHBURY (September 2)—Pellworth Shoes will open a new store at 75 Market Street on Saturday, September 13. ___ Since then, the family business has become known for comfortable shoes at fair prices.",
      },
      {
        tipe: "paragraf",
        teks: '"Every week, people from Ashbury drive forty minutes to our Tarrville store," said owner Lucia Ferraro. "Soon they will not have to ___ so far."',
      },
      {
        tipe: "paragraf",
        teks: "The new store will have a ___ counter. Customers can leave worn shoes there and pick them up two days later, looking like new.",
      },
      {
        tipe: "paragraf",
        teks: "The doors will open at 10:00 A.M. on September 13. ___, Ashbury customers can order from the company's Web site.",
      },
    ],
    soal: [
      {
        no: 139,
        tipe: "kalimat",
        pilihan: [
          "The new store will be twice as large as the first one.",
          "The company is now looking for a buyer for its factory.",
          "The company opened its first shop in Tarrville in 1998.",
          "Shoppers will be able to try on this winter's styles.",
        ],
        kunci: 2,
        bahas:
          'Kalimat berikutnya diawali "Since then", jadi harus ada waktu di masa lalu yang disebut lebih dulu. Waktu itu tahun 1998, saat toko pertamanya dibuka.',
        kenapaSalah: [
          "Tidak menyebut waktu lampau yang ditunjuk Since then.",
          "Tidak menyebut waktu lampau yang ditunjuk Since then.",
          "",
          "Tidak menyebut waktu lampau yang ditunjuk Since then.",
        ],
      },
      {
        no: 140,
        tipe: "kata",
        pilihan: ["wait", "carry", "search", "travel"],
        kunci: 3,
        bahas:
          'Kalimat sebelumnya menyebut orang "drive forty minutes" ke toko lain. Dengan toko baru, mereka tidak perlu pergi sejauh itu, yaitu "travel so far".',
        kenapaSalah: [
          "Berarti menunggu, padahal yang dibahas jarak perjalanan.",
          "Berarti membawa, padahal yang dibahas jarak perjalanan.",
          "Berarti mencari, padahal mereka sudah tahu tokonya.",
          "",
        ],
      },
      {
        no: 141,
        tipe: "kata",
        pilihan: ["repair", "payment", "gift", "information"],
        kunci: 0,
        bahas:
          'Pelanggan meninggalkan "worn shoes" lalu mengambilnya lagi "looking like new". Jadi tempat itu untuk memperbaiki sepatu.',
        kenapaSalah: [
          "",
          "Tempat membayar tidak membuat sepatu lama seperti baru.",
          "Tempat hadiah tidak membuat sepatu lama seperti baru.",
          "Tempat bertanya tidak membuat sepatu lama seperti baru.",
        ],
      },
      {
        no: 142,
        tipe: "kata",
        pilihan: ["As a result", "For example", "If so", "Until then"],
        kunci: 3,
        bahas:
          'Tokonya baru dibuka "on September 13". Sebelum tanggal itu pelanggan bisa memesan lewat situs web, jadi dipakai "Until then", artinya sampai saat itu.',
        kenapaSalah: [
          "Berarti akibatnya, padahal pesanan online bukan akibat pembukaan toko.",
          "Berarti misalnya, padahal pesanan online bukan contoh jam buka.",
          "Berarti kalau begitu, padahal tidak ada kemungkinan yang disebut.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "letter",
    teks: [
      {
        tipe: "isian",
        isi: [
          ["Date", "November 12"],
          ["To", "Mr. Tunde Balogun\n29 Quarry Lane"],
          ["From", "Norvale Electric"],
        ],
      },
      { tipe: "paragraf", teks: "Dear Mr. Balogun," },
      {
        tipe: "paragraf",
        teks: "Thank you for your letter of November 3 about your October electric bill. You were right to ___ the total of $412. An employee typed two numbers in the wrong order, and you should have been charged $142.",
      },
      {
        tipe: "paragraf",
        teks: "You ___ the full $412. We therefore owe you $270. ___ If you would rather receive a check, please call our billing office at 555-0119 by November 20.",
      },
      {
        tipe: "paragraf",
        teks: "To ___ this kind of mistake from happening again, every bill will now be checked by a second person before it is mailed. We are sorry for the trouble, and we thank you for telling us about it.",
      },
      {
        tipe: "paragraf",
        teks: "Sincerely,\nMei-Ling Chua\nCustomer Accounts",
      },
    ],
    soal: [
      {
        no: 143,
        tipe: "kata",
        pilihan: ["accept", "question", "trust", "pay"],
        kunci: 1,
        bahas:
          'Kalimat berikutnya mengakui angkanya salah: "you should have been charged $142". Jadi Mr. Balogun benar ketika mempertanyakan jumlahnya, yaitu "question".',
        kenapaSalah: [
          "Berarti menerima, padahal jumlahnya ternyata salah.",
          "",
          "Berarti memercayai, padahal jumlahnya ternyata salah.",
          "Berarti membayar, padahal jumlah yang benar hanya $142.",
        ],
      },
      {
        no: 144,
        tipe: "kata",
        pilihan: ["will pay", "have paid", "should pay", "are paying"],
        kunci: 1,
        bahas:
          'Kalimat berikutnya, "We therefore owe you $270", berarti uangnya sudah diterima perusahaan. Jadi dipakai "have paid", artinya sudah membayar.',
        kenapaSalah: [
          "Berarti belum membayar, padahal perusahaan sudah berutang kepadanya.",
          "",
          "Berarti harus membayar, padahal tagihan yang benar hanya $142.",
          "Berarti belum selesai membayar, padahal perusahaan sudah berutang kepadanya.",
        ],
      },
      {
        no: 145,
        tipe: "kalimat",
        pilihan: [
          "The new meter will be installed at no cost to you.",
          "You should send us the rest of the payment by mail.",
          "Our office will be closed for the holiday next week.",
          "This amount will be taken off your next electric bill.",
        ],
        kunci: 3,
        bahas:
          '"This amount" menunjuk $270 di kalimat sebelumnya. Kalimat sesudahnya menawarkan cara lain untuk menerimanya: "If you would rather receive a check".',
        kenapaSalah: [
          "Pemasangan meteran tidak berhubungan dengan uang $270 itu.",
          "Bertentangan dengan kalimat sebelumnya: perusahaan yang berutang.",
          "Hari libur kantor tidak berhubungan dengan pilihan menerima cek.",
          "",
        ],
      },
      {
        no: 146,
        tipe: "kata",
        pilihan: ["protect", "avoid", "refuse", "prevent"],
        kunci: 3,
        bahas:
          'Tagihan diperiksa orang kedua supaya kesalahannya tidak terulang. Pola "prevent" + benda + "from happening" berarti mencegah sesuatu terjadi.',
        kenapaSalah: [
          "Berarti melindungi, padahal kesalahan bukan hal yang dilindungi.",
          "Artinya mirip, tetapi tidak memakai pola from happening.",
          "Berarti menolak, tidak memakai pola from happening.",
          "",
        ],
      },
    ],
  },
];

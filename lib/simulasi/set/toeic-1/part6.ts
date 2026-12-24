import type { TeksRumpang } from "@/lib/simulasi/toeic.types";

export const PART6: TeksRumpang[] = [
  {
    rujukan: "e-mail",
    teks: [
      {
        tipe: "isian",
        isi: [
          ["To", "Carlos Medina"],
          ["From", "Brightwell Furniture"],
          ["Date", "March 4"],
          ["Subject", "Order 20716"],
        ],
      },
      { tipe: "paragraf", teks: "Dear Mr. Medina," },
      {
        tipe: "paragraf",
        teks: "Thank you for ordering a dining table from Brightwell Furniture. Unfortunately, your table will not arrive on March 6 as we had promised. A storm ___ several roads near our warehouse, and our trucks cannot leave. ___ We now expect to bring the table to your home on March 13.",
      },
      {
        tipe: "paragraf",
        teks: "We know that this change may be inconvenient. ___, we have refunded the $45 delivery fee to your credit card.",
      },
      {
        tipe: "paragraf",
        teks: "If you would rather not wait, you may ___ the order at no charge. Simply reply to this message by March 10, and your full payment will be returned.",
      },
      { tipe: "paragraf", teks: "Sincerely,\nPriya Nair\nCustomer Care" },
    ],
    soal: [
      {
        no: 131,
        tipe: "kata",
        pilihan: ["would close", "closing", "has closed", "to close"],
        kunci: 2,
        bahas:
          'Badainya sudah terjadi dan akibatnya masih terasa sekarang: "our trucks cannot leave". Karena itu dipakai "has closed".',
        kenapaSalah: [
          "Untuk pengandaian, padahal jalannya sungguh sudah ditutup.",
          "Tanpa is, tidak bisa menjadi kata kerja utama.",
          "",
          "Tidak bisa menjadi kata kerja utama kalimat.",
        ],
      },
      {
        no: 132,
        tipe: "kalimat",
        pilihan: [
          "The table comfortably seats up to eight people.",
          "We are glad that it was delivered on schedule.",
          "The roads should be open again early next week.",
          "Drivers who wish to join our team may apply online.",
        ],
        kunci: 2,
        bahas:
          'Kalimat sebelumnya menyebut jalan yang ditutup, dan sesudahnya ada jadwal baru, "We now expect". Kabar kapan jalan dibuka menghubungkan keduanya.',
        kenapaSalah: [
          "Ukuran meja tidak berhubungan dengan jalan atau jadwal baru.",
          "Bertentangan dengan isi surel: mejanya belum dikirim.",
          "",
          "Lowongan sopir tidak berhubungan dengan keterlambatan ini.",
        ],
      },
      {
        no: 133,
        tipe: "kata",
        pilihan: [
          "For this reason",
          "In the same way",
          "For example",
          "Otherwise",
        ],
        kunci: 0,
        bahas:
          'Perubahan jadwal itu "inconvenient", dan karena itulah ongkos kirimnya dikembalikan. Hubungan sebab dan akibat ini memakai "For this reason".',
        kenapaSalah: [
          "",
          "Berarti dengan cara yang sama, padahal tidak ada persamaan.",
          "Pengembalian uang bukan contoh dari ketidaknyamanan.",
          "Berarti kalau tidak, padahal uangnya sudah dikembalikan.",
        ],
      },
      {
        no: 134,
        tipe: "kata",
        pilihan: ["increase", "repeat", "track", "cancel"],
        kunci: 3,
        bahas:
          'Pelanggan yang tidak mau menunggu akan menerima "your full payment" kembali. Artinya pesanannya dibatalkan.',
        kenapaSalah: [
          "Menambah pesanan tidak membuat uangnya dikembalikan.",
          "Mengulang pesanan tidak membuat uangnya dikembalikan.",
          "Melacak pesanan tidak membuat uangnya dikembalikan.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "notice",
    teks: [
      { tipe: "judul", teks: "New Parking Policy for All Employees" },
      {
        tipe: "paragraf",
        teks: "Starting on June 1, all employees will need a permit to park in the Webster Street garage. The garage often fills up by 8:30 A.M. ___ many spaces are being used by people who do not work here.",
      },
      {
        tipe: "paragraf",
        teks: "Permits are free of charge. However, each employee may have only ___. To get yours, bring your driver's license and license plate number to the security office in the lobby. Please do this before the end of May.",
      },
      {
        tipe: "paragraf",
        teks: "From June 1, any car without a permit will be ___ at the owner's expense. The towing company will not return a car until a $120 fee has been paid.",
      },
      { tipe: "paragraf", teks: "Visitors do not need a permit. ___" },
    ],
    soal: [
      {
        no: 135,
        tipe: "kata",
        pilihan: ["unless", "until", "although", "because"],
        kunci: 3,
        bahas:
          'Garasi cepat penuh, dan sebabnya banyak tempat dipakai "people who do not work here". Sebab memakai "because".',
        kenapaSalah: [
          "Berarti kecuali jika, padahal ini penyebab garasi penuh.",
          "Berarti sampai, padahal ini penyebab garasi penuh.",
          "Berarti walaupun, padahal kedua bagiannya tidak berlawanan.",
          "",
        ],
      },
      {
        no: 136,
        tipe: "kata",
        pilihan: ["it", "them", "one", "other"],
        kunci: 2,
        bahas:
          'Kalimat sebelumnya membahas "permits". "Only one" berarti hanya satu izin untuk tiap karyawan.',
        kenapaSalah: [
          "Menunjuk satu benda tertentu, padahal izinnya belum tertentu.",
          "Menunjuk semua izin, tidak cocok dengan pembatasan only.",
          "",
          "Butuh kata benda sesudahnya, misalnya other permits.",
        ],
      },
      {
        no: 137,
        tipe: "kata",
        pilihan: ["repaired", "removed", "insured", "washed"],
        kunci: 1,
        bahas:
          'Kalimat berikutnya menyebut "the towing company", yaitu perusahaan derek yang menahan mobilnya. Jadi mobil tanpa izin akan dipindahkan.',
        kenapaSalah: [
          "Perusahaan derek menahan mobilnya, bukan memperbaikinya.",
          "",
          "Teksnya membahas mobil diderek, bukan asuransi.",
          "Teksnya membahas mobil diderek, bukan dicuci.",
        ],
      },
      {
        no: 138,
        tipe: "kalimat",
        pilihan: [
          "Their permits will be mailed to them in June.",
          "They should continue to use the lot behind the building.",
          "They must pay the $120 fee before they park.",
          "Employees will not need one after June 1, either.",
        ],
        kunci: 1,
        bahas:
          '"They" menunjuk "visitors", yang tidak butuh izin. Kalimat ini menjelaskan di mana mereka parkir.',
        kenapaSalah: [
          "Bertentangan dengan kalimat sebelumnya: tamu tidak butuh izin.",
          "",
          "Biaya $120 itu untuk mengambil mobil yang diderek, bukan untuk parkir.",
          "Bertentangan dengan awal teks: mulai 1 Juni semua karyawan butuh izin.",
        ],
      },
    ],
  },
  {
    rujukan: "advertisement",
    teks: [
      { tipe: "judul", teks: "Product Photography for Small Businesses" },
      {
        tipe: "paragraf",
        teks: "Do you sell handmade goods or other products online? ___ In this four-week course, professional photographer Amara Diallo will show you how to take clear, attractive pictures with the phone you already own.",
      },
      {
        tipe: "paragraf",
        teks: "Classes meet on Tuesday evenings at the Tilden Arts Center, beginning September 9. No experience is ___. Ms. Diallo starts with the basics and explains every step.",
      },
      {
        tipe: "paragraf",
        teks: "The $180 fee covers all four classes and the use of our lights and tables. ___, students receive a free month of access to our studio after the course ends.",
      },
      {
        tipe: "paragraf",
        teks: "The class is limited to ten students. Last spring, it ___ up within three days, so call 555-0142 soon to register.",
      },
    ],
    soal: [
      {
        no: 139,
        tipe: "kalimat",
        pilihan: [
          "Our camera store will close at the end of the month.",
          "Paintings by local artists are on display all week.",
          "Thank you for sending us pictures of your products.",
          "Better photos can help you attract more buyers.",
        ],
        kunci: 3,
        bahas:
          'Kalimat sebelumnya bertanya kepada penjual online, dan sesudahnya menawarkan kursus mengambil "attractive pictures". Manfaat foto yang lebih baik menghubungkan keduanya.',
        kenapaSalah: [
          "Penutupan toko kamera tidak berhubungan dengan tawaran kursus.",
          "Pameran lukisan tidak berhubungan dengan menjual produk online.",
          "Pembaca belum mengirim foto; mereka baru ditawari kursus.",
          "",
        ],
      },
      {
        no: 140,
        tipe: "kata",
        pilihan: ["successful", "similar", "available", "necessary"],
        kunci: 3,
        bahas:
          'Pengajarnya "starts with the basics", jadi pemula boleh ikut. "No experience is necessary" berarti tidak perlu pengalaman.',
        kenapaSalah: [
          "Berarti berhasil, tidak menjelaskan syarat ikut kursus.",
          "Berarti mirip, padahal tidak ada yang dibandingkan.",
          "Berarti tersedia, padahal pengalaman bukan sesuatu yang disediakan.",
          "",
        ],
      },
      {
        no: 141,
        tipe: "kata",
        pilihan: ["Instead", "In addition", "In other words", "If not"],
        kunci: 1,
        bahas:
          'Kalimat sebelumnya menyebut yang didapat dari biaya kursus, lalu ada satu keuntungan lagi, "a free month of access". Tambahan memakai "In addition".',
        kenapaSalah: [
          "Berarti sebagai gantinya, padahal keduanya sama-sama didapat.",
          "",
          "Untuk mengulang maksud yang sama, padahal ini hal baru.",
          "Berarti kalau tidak, padahal tidak ada syarat sebelumnya.",
        ],
      },
      {
        no: 142,
        tipe: "kata",
        pilihan: ["fills", "filled", "will fill", "filling"],
        kunci: 1,
        bahas:
          '"Last spring" menunjukkan waktu lampau, jadi kata kerjanya "filled". "Filled up" berarti menjadi penuh.',
        kenapaSalah: [
          "Untuk kebiasaan sekarang, bukan musim semi lalu.",
          "",
          "Untuk masa depan, bukan musim semi lalu.",
          "Tanpa was, tidak bisa menjadi kata kerja utama.",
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
          ["Date", "October 3"],
          ["To", "Ms. Beatriz Fontaine\n58 Chestnut Court"],
          ["From", "Harlan River Museum"],
        ],
      },
      { tipe: "paragraf", teks: "Dear Ms. Fontaine," },
      {
        tipe: "paragraf",
        teks: "Thank you for your generous gift to the Harlan River Museum. Your donation helped us ___ the Clara Bell, our oldest wooden boat. After eight months of work, its engine runs again, and water no longer leaks in.",
      },
      {
        tipe: "paragraf",
        teks: "To celebrate, we are holding a dinner for ___ who supported the project. It will take place at the museum on Friday, October 24, at 6:30 P.M. ___ This tour will last about twenty minutes, so please wear comfortable shoes.",
      },
      {
        tipe: "paragraf",
        teks: "You are welcome to bring one ___. Please call Tomas Reyes at 555-0168 by October 15 and give him both of your names.",
      },
      { tipe: "paragraf", teks: "Sincerely,\nIngrid Solberg\nDirector" },
    ],
    soal: [
      {
        no: 143,
        tipe: "kata",
        pilihan: ["restore", "rename", "sell", "borrow"],
        kunci: 0,
        bahas:
          'Setelah delapan bulan dikerjakan, "its engine runs again" dan kapalnya tidak bocor lagi. Jadi kapalnya diperbaiki seperti semula, yaitu "restore".',
        kenapaSalah: [
          "",
          "Mengganti nama kapal tidak membuat mesinnya hidup lagi.",
          "Kapalnya masih milik museum, tidak dijual.",
          "Kapalnya milik museum sendiri, tidak perlu dipinjam.",
        ],
      },
      {
        no: 144,
        tipe: "kata",
        pilihan: ["them", "they", "those", "this"],
        kunci: 2,
        bahas:
          '"Those who" berarti orang-orang yang. Di sini maksudnya semua orang yang "supported the project".',
        kenapaSalah: [
          "Tidak dipakai sebelum who dengan arti orang-orang yang.",
          "Kata ganti subjek, tidak bisa setelah for.",
          "",
          "Tunggal dan untuk benda, bukan orang-orang.",
        ],
      },
      {
        no: 145,
        tipe: "kalimat",
        pilihan: [
          "Before we eat, our curator will show everyone around the boat.",
          "The boat will be moved to another museum next spring.",
          "Unfortunately, the museum does not have a dining area.",
          "Please let us know if there is any food you cannot eat.",
        ],
        kunci: 0,
        bahas:
          'Kalimat berikutnya memakai "This tour", jadi turnya harus disebut lebih dulu. Hanya kalimat ini yang menceritakan orang diajak berkeliling kapal.',
        kenapaSalah: [
          "",
          "Tidak menyebut tur yang ditunjuk oleh This tour.",
          "Bertentangan dengan rencana makan malam di museum.",
          "Cocok dengan makan malam, tetapi tidak menyebut tur yang ditunjuk This tour.",
        ],
      },
      {
        no: 146,
        tipe: "kata",
        pilihan: ["guest", "dish", "gift", "photo"],
        kunci: 0,
        bahas:
          'Kalimat berikutnya meminta "both of your names", yaitu nama dua orang. Jadi Ms. Fontaine boleh membawa satu tamu.',
        kenapaSalah: [
          "",
          "Makanan tidak menjelaskan kenapa dua nama diminta.",
          "Hadiah tidak menjelaskan kenapa dua nama diminta.",
          "Foto tidak menjelaskan kenapa dua nama diminta.",
        ],
      },
    ],
  },
];

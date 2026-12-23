import type { SoalKalimat } from "@/lib/simulasi/toeic.types";

export const PART5: SoalKalimat[] = [
  {
    no: 101,
    jenis: "Bentuk kata",
    kalimat:
      "The bakery delivers ___ 400 loaves of bread to restaurants and schools in the city every morning.",
    pilihan: ["approximate", "approximation", "approximates", "approximately"],
    kunci: 3,
    bahas:
      'Kata yang kosong menerangkan angka "400", jadi yang dipakai kata keterangan. "Approximately 400" berarti kira-kira 400.',
    kenapaSalah: [
      "Kata sifat atau kata kerja, tidak bisa menerangkan angka.",
      "Kata benda, tidak bisa menerangkan angka.",
      "Kata kerja, padahal kata kerjanya sudah ada: delivers.",
      "",
    ],
  },
  {
    no: 102,
    jenis: "Kata kerja",
    kalimat:
      "Please use the side entrance this week because the front lobby ___ by a team of contractors.",
    pilihan: [
      "has been painting",
      "will be painting",
      "is painting",
      "is being painted",
    ],
    kunci: 3,
    bahas:
      'Lobi dicat "by a team of contractors", jadi kalimatnya pasif. Pekerjaannya sedang berlangsung "this week", jadi dipakai "is being painted".',
    kenapaSalah: [
      "Bentuk aktif, seolah lobinya yang mengecat.",
      "Bentuk aktif, seolah lobinya yang akan mengecat.",
      "Bentuk aktif, seolah lobinya yang sedang mengecat.",
      "",
    ],
  },
  {
    no: 103,
    jenis: "Kosakata",
    kalimat:
      "Before any work began, the roofing company gave Mr. Zielinski a written ___ of the total cost.",
    pilihan: ["estimate", "permit", "complaint", "solution"],
    kunci: 0,
    bahas:
      'Sebelum pekerjaan dimulai, perusahaan memberi perkiraan "of the total cost". Perkiraan biaya disebut "estimate".',
    kenapaSalah: [
      "",
      "Berarti surat izin, bukan keterangan jumlah biaya.",
      "Berarti keluhan, dan pasangannya about, bukan of.",
      "Berarti jalan keluar masalah, dan pasangannya to, bukan of.",
    ],
  },
  {
    no: 104,
    jenis: "Kata depan",
    kalimat:
      "Each van in the company's fleet is now equipped ___ a camera that helps drivers back up safely.",
    pilihan: ["of", "from", "to", "with"],
    kunci: 3,
    bahas:
      'Kata "equipped" berpasangan dengan "with". "Equipped with a camera" berarti dilengkapi kamera.',
    kenapaSalah: [
      "Tidak berpasangan dengan equipped.",
      "Menunjukkan asal, tidak berpasangan dengan equipped.",
      "Equipped to diikuti kata kerja, misalnya equipped to carry, bukan benda.",
      "",
    ],
  },
  {
    no: 105,
    jenis: "Kosakata",
    kalimat:
      "Employees who have been with the firm for one year are ___ for five additional vacation days.",
    pilihan: ["able", "eligible", "likely", "entitled"],
    kunci: 1,
    bahas:
      'Karyawan yang sudah bekerja "for one year" memenuhi syarat untuk mendapat cuti tambahan. Kata yang berpasangan dengan "for" di sini "eligible".',
    kenapaSalah: [
      "Berarti mampu, dan diikuti to dengan kata kerja.",
      "",
      "Berarti kemungkinan besar, dan diikuti to dengan kata kerja.",
      "Berarti berhak, tetapi pasangannya to, bukan for.",
    ],
  },
  {
    no: 106,
    jenis: "Kata hubung",
    kalimat:
      "Please write the room number on every box ___ the movers will know where to leave it.",
    pilihan: ["so that", "whereas", "as though", "in case"],
    kunci: 0,
    bahas:
      'Nomor ruangan ditulis dengan tujuan "the movers will know where to leave it". Tujuan memakai "so that", artinya supaya.',
    kenapaSalah: [
      "",
      "Berarti sedangkan, padahal kedua bagian kalimatnya tidak berlawanan.",
      "Berarti seolah-olah, bukan tujuan.",
      "Berarti untuk berjaga-jaga kalau, bukan tujuan.",
    ],
  },
  {
    no: 107,
    jenis: "Bentuk kata",
    kalimat:
      "The aisles in the remodeled supermarket are much ___ than before, which makes shopping with a cart easier.",
    pilihan: ["wide", "widely", "wider", "width"],
    kunci: 2,
    bahas:
      'Kata "than" menunjukkan perbandingan, dan yang dibandingkan adalah keadaan "the aisles". Jadi dipakai kata sifat bentuk -er, "wider".',
    kenapaSalah: [
      "Kata sifat biasa, padahal than butuh bentuk perbandingan.",
      "Kata keterangan, tidak bisa menerangkan aisles.",
      "",
      "Kata benda, tidak bisa membentuk perbandingan dengan than.",
    ],
  },
  {
    no: 108,
    jenis: "Kosakata",
    kalimat:
      "Ms. Farhadi is ___ visiting suppliers in Vietnam but will be back in the office on Monday.",
    pilihan: ["currently", "recently", "previously", "eventually"],
    kunci: 0,
    bahas:
      'Bentuk "is visiting" dan "will be back" menunjukkan ia sedang pergi sekarang. "Currently" berarti saat ini.',
    kenapaSalah: [
      "",
      "Berarti baru-baru ini, tidak cocok dengan is visiting.",
      "Berarti sebelumnya, tidak cocok dengan is visiting.",
      "Berarti pada akhirnya, padahal kunjungannya sedang berlangsung.",
    ],
  },
  {
    no: 109,
    jenis: "Kata kerja",
    kalimat:
      "The spare monitors ___ in the basement closet may be borrowed by staff on any floor.",
    pilihan: ["store", "stores", "storing", "stored"],
    kunci: 3,
    bahas:
      'Kata kerja utamanya sudah ada, yaitu "may be borrowed". "Monitors stored in the closet" adalah bentuk pendek dari "monitors that are stored in the closet".',
    kenapaSalah: [
      "Kata kerja utamanya sudah ada, yaitu may be borrowed.",
      "Kata kerja utamanya sudah ada, dan monitors jamak.",
      "Bermakna aktif, seolah monitornya yang menyimpan.",
      "",
    ],
  },
  {
    no: 110,
    jenis: "Bentuk kata",
    kalimat:
      "If you see anything ___ in the parking lot after hours, call the security desk right away.",
    pilihan: ["suspiciously", "suspicion", "suspects", "suspicious"],
    kunci: 3,
    bahas:
      'Kata sifat yang menerangkan "anything" diletakkan sesudahnya. "Anything suspicious" berarti apa pun yang mencurigakan.',
    kenapaSalah: [
      "Kata keterangan, tidak bisa menerangkan anything.",
      "Kata benda, tidak bisa menerangkan anything.",
      "Kata benda jamak atau kata kerja, bukan kata sifat.",
      "",
    ],
  },
  {
    no: 111,
    jenis: "Kata ganti",
    kalimat:
      "Guides at the nature park must provide ___ own boots, but the park supplies jackets and hats.",
    pilihan: ["they", "their", "them", "theirs"],
    kunci: 1,
    bahas:
      'Sebelum "own" dan kata benda "boots" dibutuhkan kata ganti milik. "Their own boots" berarti sepatu bot milik mereka sendiri.',
    kenapaSalah: [
      "Kata ganti subjek, tidak bisa berada sebelum own.",
      "",
      "Kata ganti objek, tidak bisa berada sebelum own.",
      "Berdiri sendiri, tidak diikuti own dan kata benda.",
    ],
  },
  {
    no: 112,
    jenis: "Kosakata",
    kalimat:
      "Due to a ___ of qualified drivers, the moving company has had to refuse several jobs this month.",
    pilihan: ["variety", "majority", "shortage", "selection"],
    kunci: 2,
    bahas:
      'Perusahaan terpaksa "refuse several jobs" karena sopirnya kurang. Kekurangan disebut "shortage".',
    kenapaSalah: [
      "Berarti beragam pilihan, bukan alasan menolak pekerjaan.",
      "Berarti sebagian besar, bukan alasan menolak pekerjaan.",
      "",
      "Berarti kumpulan pilihan, bukan alasan menolak pekerjaan.",
    ],
  },
  {
    no: 113,
    jenis: "Kata kerja",
    kalimat:
      "We look forward to ___ you at the product demonstration in our Phoenix showroom next month.",
    pilihan: ["meeting", "meet", "met", "have met"],
    kunci: 0,
    bahas:
      'Di ungkapan "look forward to", kata "to" adalah kata depan. Karena itu kata kerja sesudahnya memakai -ing: "meeting".',
    kenapaSalah: [
      "",
      "To di ungkapan ini tidak diikuti bentuk dasar.",
      "Bentuk lampau tidak bisa mengikuti kata depan to.",
      "To di ungkapan ini tidak diikuti have.",
    ],
  },
  {
    no: 114,
    jenis: "Bentuk kata",
    kalimat:
      "___ at Monday's safety briefing is required for everyone who works on the factory floor.",
    pilihan: ["Attendance", "Attendees", "Attend", "Attended"],
    kunci: 0,
    bahas:
      'Kalimat ini butuh kata benda tunggal sebagai subjek "is required". Yang diwajibkan adalah kehadiran, yaitu "attendance".',
    kenapaSalah: [
      "",
      "Berarti para peserta, jamak, tidak cocok dengan is.",
      "Kata kerja bentuk dasar, tidak bisa menjadi subjek is.",
      "Kata kerja bentuk lampau, tidak bisa menjadi subjek is.",
    ],
  },
  {
    no: 115,
    jenis: "Kosakata",
    kalimat:
      "Our technicians were able to ___ the problem with your account in less than an hour.",
    pilihan: ["respond", "resolve", "convince", "agree"],
    kunci: 1,
    bahas:
      'Kata yang cocok dengan objek "the problem" adalah "resolve", artinya menyelesaikan.',
    kenapaSalah: [
      "Berarti menanggapi, dan butuh to sebelum the problem.",
      "",
      "Berarti meyakinkan, objeknya harus orang.",
      "Berarti setuju, dan butuh with atau on sebelum objeknya.",
    ],
  },
  {
    no: 116,
    jenis: "Kata depan",
    kalimat:
      "Refunds for returned merchandise are issued ___ five business days of the date we receive the package.",
    pilihan: ["within", "during", "until", "besides"],
    kunci: 0,
    bahas:
      'Pola "within" + lama waktu + "of" berarti paling lambat sekian lama setelah sesuatu. Di sini paling lambat "five business days" setelah paket diterima.',
    kenapaSalah: [
      "",
      "Diikuti nama acara atau masa, bukan batas jumlah hari.",
      "Diikuti titik waktu, bukan lama waktu.",
      "Berarti selain, tidak menunjukkan waktu.",
    ],
  },
  {
    no: 117,
    jenis: "Kosakata",
    kalimat:
      "Mr. Kaminski turned ___ the job offer because the office was too far from his home.",
    pilihan: ["off", "down", "on", "into"],
    kunci: 1,
    bahas:
      'Kantornya "too far from his home", jadi tawaran itu ditolak. "Turn down" berarti menolak.',
    kenapaSalah: [
      "Turn off berarti mematikan, misalnya lampu atau mesin.",
      "",
      "Turn on berarti menyalakan, misalnya lampu atau mesin.",
      "Turn into berarti berubah menjadi sesuatu.",
    ],
  },
  {
    no: 118,
    jenis: "Kata kerja",
    kalimat:
      "If the supplier ___ us about the price increase sooner, we would have ordered more tiles in May.",
    pilihan: ["would tell", "tells", "had told", "has told"],
    kunci: 2,
    bahas:
      'Bagian hasilnya "would have ordered", yaitu pengandaian tentang masa lalu. Pasangannya di bagian "if" adalah "had" + bentuk ketiga.',
    kenapaSalah: [
      "Would tidak dipakai di bagian if seperti ini.",
      "Bentuk sekarang tidak berpasangan dengan would have ordered.",
      "",
      "Bentuk dengan has tidak berpasangan dengan would have ordered.",
    ],
  },
  {
    no: 119,
    jenis: "Bentuk kata",
    kalimat:
      "Switching to online forms has saved the claims department a ___ amount of time each week.",
    pilihan: ["considerate", "considerable", "considerably", "consideration"],
    kunci: 1,
    bahas:
      'Kata benda "amount" diterangkan kata sifat yang berarti cukup besar, yaitu "considerable". Hati-hati, "considerate" juga kata sifat tetapi artinya lain.',
    kenapaSalah: [
      "Berarti penuh perhatian, untuk sifat orang, bukan jumlah.",
      "",
      "Kata keterangan, tidak bisa menerangkan kata benda amount.",
      "Kata benda, bukan kata yang menerangkan amount.",
    ],
  },
  {
    no: 120,
    jenis: "Kosakata",
    kalimat:
      "The first two rows are ___ for award winners and their families, so please choose another seat.",
    pilihan: ["attached", "limited", "filled", "reserved"],
    kunci: 3,
    bahas:
      'Orang lain diminta "choose another seat" karena kursi itu disediakan khusus. "Reserved for" berarti disediakan untuk.',
    kenapaSalah: [
      "Berarti terpasang, dan pasangannya to, bukan for.",
      "Berarti terbatas, dan pasangannya to, bukan for.",
      "Berarti terisi, dan pasangannya with, bukan for.",
      "",
    ],
  },
  {
    no: 121,
    jenis: "Kata kerja",
    kalimat:
      "The bank's new phone app allows customers ___ their monthly bills without visiting a branch.",
    pilihan: ["to pay", "paying", "paid", "pay"],
    kunci: 0,
    bahas:
      'Polanya "allow" + orang + "to" + kata kerja. Jadi "allows customers to pay" berarti memungkinkan pelanggan membayar.',
    kenapaSalah: [
      "",
      "Bentuk -ing tidak dipakai setelah allow dan orangnya.",
      "Bentuk lampau tidak dipakai setelah allow dan orangnya.",
      "Butuh to sebelumnya setelah allow dan orangnya.",
    ],
  },
  {
    no: 122,
    jenis: "Bentuk kata",
    kalimat:
      "After twenty years as a hotel manager, Ms. Achterberg now works as a ___ for small inns.",
    pilihan: ["consult", "consulting", "consultation", "consultant"],
    kunci: 3,
    bahas:
      'Setelah "works as a" dibutuhkan kata benda untuk pekerjaan seseorang. "Consultant" berarti konsultan.',
    kenapaSalah: [
      "Kata kerja, tidak bisa berada setelah a.",
      "Nama kegiatannya, bukan sebutan orangnya.",
      "Berarti konsultasi, yaitu kegiatan, bukan orang.",
      "",
    ],
  },
  {
    no: 123,
    jenis: "Kosakata",
    kalimat:
      "Umbrella sales ___ our forecast last month, so every store sold out before the rainy season ended.",
    pilihan: ["exceeded", "succeeded", "proceeded", "extended"],
    kunci: 0,
    bahas:
      'Payungnya "sold out", jadi penjualannya lebih tinggi daripada perkiraan. "Exceeded" berarti melebihi.',
    kenapaSalah: [
      "",
      "Berarti berhasil, dan butuh in sebelum bendanya.",
      "Berarti melanjutkan, tidak diikuti objek langsung.",
      "Berarti memperpanjang, padahal penjualan tidak memperpanjang perkiraan.",
    ],
  },
  {
    no: 124,
    jenis: "Kata hubung",
    kalimat:
      "The training committee has not yet decided ___ the workshop will be held online or in person.",
    pilihan: ["about", "while", "whether", "despite"],
    kunci: 2,
    bahas:
      'Setelah "has not yet decided" ada dua kemungkinan, "online or in person". "Whether ... or" berarti apakah ... atau.',
    kenapaSalah: [
      "Kata depan, diikuti benda, bukan kalimat lengkap dengan will be held.",
      "Berarti sementara, tidak menunjukkan hal yang diputuskan.",
      "",
      "Berarti meskipun, dan diikuti benda, bukan kalimat lengkap.",
    ],
  },
  {
    no: 125,
    jenis: "Bentuk kata",
    kalimat:
      "Tenants may not paint the walls or replace the carpet without ___ from the building owner.",
    pilihan: ["approve", "approved", "approval", "approves"],
    kunci: 2,
    bahas:
      'Setelah kata depan "without" dibutuhkan kata benda. "Approval from the owner" berarti persetujuan dari pemilik.',
    kenapaSalah: [
      "Kata kerja bentuk dasar, tidak bisa mengikuti without.",
      "Bentuk lampau kata kerja, bukan kata benda.",
      "",
      "Kata kerja, tidak bisa mengikuti without.",
    ],
  },
  {
    no: 126,
    jenis: "Kata ganti",
    kalimat:
      "The chairs in the new conference center are more comfortable than ___ in our old building.",
    pilihan: ["them", "those", "that", "they"],
    kunci: 1,
    bahas:
      'Yang dibandingkan adalah "the chairs" di dua tempat. Supaya "chairs" tidak diulang, dipakai kata ganti jamak "those".',
    kenapaSalah: [
      "Tidak bisa diterangkan langsung oleh in our old building.",
      "",
      "Untuk benda tunggal, padahal chairs jamak.",
      "Tidak bisa diterangkan langsung oleh in our old building.",
    ],
  },
  {
    no: 127,
    jenis: "Kata depan",
    kalimat:
      "The entire sales team will attend the trade fair ___ Mr. Popov, who must stay for an audit.",
    pilihan: ["including", "among", "except", "toward"],
    kunci: 2,
    bahas:
      'Mr. Popov "must stay", jadi hanya ia yang tidak ikut. "Except" berarti kecuali.',
    kenapaSalah: [
      "Berarti termasuk, padahal Mr. Popov tidak ikut.",
      "Berarti di antara banyak orang, padahal hanya satu nama.",
      "",
      "Berarti ke arah, tidak menunjukkan pengecualian.",
    ],
  },
  {
    no: 128,
    jenis: "Kosakata",
    kalimat:
      "Passengers in business class receive a ___ meal, so there is no need to buy food before boarding.",
    pilihan: ["confidential", "complimentary", "voluntary", "temporary"],
    kunci: 1,
    bahas:
      'Penumpang tidak perlu "buy food" karena makanannya diberikan gratis. "Complimentary" berarti gratis sebagai bagian dari layanan.',
    kenapaSalah: [
      "Berarti rahasia, untuk informasi, bukan makanan.",
      "",
      "Berarti sukarela, untuk tindakan orang, bukan makanan.",
      "Berarti sementara, tidak cocok untuk makanan.",
    ],
  },
  {
    no: 129,
    jenis: "Kata kerja",
    kalimat:
      "Mr. Guerrero ___ with a client when the fire alarm rang, so he had to end the call.",
    pilihan: ["has spoken", "speaks", "was speaking", "is speaking"],
    kunci: 2,
    bahas:
      'Pembicaraannya sedang berlangsung di masa lalu ketika "the fire alarm rang". Untuk itu dipakai "was" + kata kerja -ing.',
    kenapaSalah: [
      "Tidak cocok dengan satu waktu lampau, when the alarm rang.",
      "Untuk kebiasaan sekarang, padahal kejadiannya sudah lewat.",
      "",
      "Untuk saat ini, padahal alarmnya berbunyi di masa lalu.",
    ],
  },
  {
    no: 130,
    jenis: "Bentuk kata",
    kalimat:
      "Enrollment in the company's fitness program has risen ___ since the monthly fee was lowered in April.",
    pilihan: ["steady", "steadily", "steadiness", "steadier"],
    kunci: 1,
    bahas:
      'Kata yang kosong menerangkan cara naiknya, "has risen", jadi dipakai kata keterangan. "Steadily" berarti terus-menerus sedikit demi sedikit.',
    kenapaSalah: [
      "Kata sifat, tidak bisa menerangkan kata kerja risen.",
      "",
      "Kata benda, tidak bisa menerangkan kata kerja risen.",
      "Kata sifat perbandingan, tidak bisa menerangkan kata kerja risen.",
    ],
  },
];

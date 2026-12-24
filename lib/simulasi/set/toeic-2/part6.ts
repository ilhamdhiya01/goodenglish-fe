import type { TeksRumpang } from "@/lib/simulasi/toeic.types";

export const PART6: TeksRumpang[] = [
  {
    rujukan: "e-mail",
    teks: [
      {
        tipe: "isian",
        isi: [
          ["To", "All tenants, Kestrel Court"],
          ["From", "Noor Rahmani, Property Manager"],
          ["Date", "August 11"],
          ["Subject", "Elevator repairs"],
        ],
      },
      { tipe: "paragraf", teks: "Dear tenants," },
      {
        tipe: "paragraf",
        teks: "Our elevator will be out of ___ from Monday, August 18, through Wednesday, August 20. It has stopped between floors several times this summer. To fix this problem, technicians ___ the motor and the control panel.",
      },
      {
        tipe: "paragraf",
        teks: "We know that using the stairs will be difficult for some of you. ___ To ask for this service, please call the office at 555-0137.",
      },
      {
        tipe: "paragraf",
        teks: "We had hoped to have the work done at night. ___, the noise would have kept many of you awake, so the technicians will be here from 9:00 A.M. to 5:00 P.M. each day.",
      },
      { tipe: "paragraf", teks: "Thank you for your patience.\nNoor Rahmani" },
    ],
    soal: [
      {
        no: 131,
        tipe: "kata",
        pilihan: ["service", "stock", "date", "reach"],
        kunci: 0,
        bahas:
          'Lift itu sering berhenti dan akan diperbaiki, jadi tidak bisa dipakai selama tiga hari. Mesin yang tidak bisa dipakai disebut "out of service".',
        kenapaSalah: [
          "",
          "Out of stock berarti barang dagangan habis.",
          "Out of date berarti ketinggalan zaman atau kedaluwarsa.",
          "Out of reach berarti tidak terjangkau tangan.",
        ],
      },
      {
        no: 132,
        tipe: "kata",
        pilihan: [
          "replaced",
          "have replaced",
          "will replace",
          "were replacing",
        ],
        kunci: 2,
        bahas:
          'Surel ini ditulis 11 Agustus, sedangkan perbaikannya baru mulai "Monday, August 18". Jadi kata kerjanya untuk masa depan, "will replace".',
        kenapaSalah: [
          "Untuk masa lampau, padahal pekerjaannya belum dimulai.",
          "Berarti sudah selesai, padahal pekerjaannya belum dimulai.",
          "",
          "Untuk masa lampau, padahal pekerjaannya belum dimulai.",
        ],
      },
      {
        no: 133,
        tipe: "kalimat",
        pilihan: [
          "The stairs were painted a brighter color last spring.",
          "Rent for August was due on the first of the month.",
          "The elevator was repaired sooner than we had expected.",
          "Our staff can carry heavy bags up to your apartment.",
        ],
        kunci: 3,
        bahas:
          'Kalimat sebelumnya menyebut penyewa yang sulit naik tangga, dan sesudahnya ada "this service". Bantuan membawakan tas adalah layanan yang dimaksud.',
        kenapaSalah: [
          "Warna tangga bukan layanan yang bisa diminta penyewa.",
          "Uang sewa tidak berhubungan dengan sulitnya naik tangga.",
          "Bertentangan dengan isi surel: liftnya belum diperbaiki.",
          "",
        ],
      },
      {
        no: 134,
        tipe: "kata",
        pilihan: ["Similarly", "However", "Therefore", "For instance"],
        kunci: 1,
        bahas:
          'Awalnya mereka ingin bekerja "at night", tetapi suaranya akan mengganggu tidur. Dua hal yang berlawanan ini dihubungkan dengan "However".',
        kenapaSalah: [
          "Berarti begitu juga, padahal kedua kalimatnya berlawanan.",
          "",
          "Berarti karena itu, padahal suara bising bukan akibat harapan mereka.",
          "Berarti misalnya, padahal suara bising bukan contoh harapan mereka.",
        ],
      },
    ],
  },
  {
    rujukan: "newsletter article",
    teks: [
      { tipe: "judul", teks: "Ride-to-Work Program Picks Up Speed" },
      {
        tipe: "paragraf",
        teks: "Last April, Verrano Foods started a program for employees who want to travel to work by bicycle. ___ By September, that number had grown to 85.",
      },
      {
        tipe: "paragraf",
        teks: "Participants receive $30 a month to help ___ the cost of repairs and equipment. The company has also built a shower room and a locked storage area for bicycles. ___ are next to the east entrance.",
      },
      {
        tipe: "paragraf",
        teks: 'Marisol Quintero, an accountant, joined the program in May. "I used to spend forty minutes sitting in traffic," she says. "___, I get here in half that time, and I have more energy when I arrive."',
      },
      {
        tipe: "paragraf",
        teks: "To join, stop by the human resources office.",
      },
    ],
    soal: [
      {
        no: 135,
        tipe: "kalimat",
        pilihan: [
          "The program is expected to begin early next year.",
          "Parking at the main office is still free of charge.",
          "Only 20 people took part during the first month.",
          "Safety classes were held in the company cafeteria.",
        ],
        kunci: 2,
        bahas:
          'Kalimat berikutnya memakai "that number", jadi harus ada angka yang disebut lebih dulu. Jumlah peserta naik dari 20 menjadi 85.',
        kenapaSalah: [
          "Bertentangan dengan awal teks: programnya sudah dimulai April lalu.",
          "Tidak menyebut jumlah yang ditunjuk oleh that number.",
          "",
          "Tidak menyebut jumlah yang ditunjuk oleh that number.",
        ],
      },
      {
        no: 136,
        tipe: "kata",
        pilihan: ["cover", "raise", "earn", "spend"],
        kunci: 0,
        bahas:
          'Uang $30 itu membantu peserta membayar "repairs and equipment". "Cover the cost" berarti menanggung biayanya.',
        kenapaSalah: [
          "",
          "Berarti menaikkan, padahal uang itu meringankan biaya.",
          "Berarti mendapat uang, tidak berpasangan dengan cost.",
          "Objeknya uang atau waktu, bukan cost.",
        ],
      },
      {
        no: 137,
        tipe: "kata",
        pilihan: ["Few", "Several", "Others", "Both"],
        kunci: 3,
        bahas:
          'Kalimat sebelumnya menyebut tepat dua tempat: "a shower room and a locked storage area". Untuk dua hal sekaligus dipakai "both".',
        kenapaSalah: [
          "Berarti hanya sedikit dari banyak, padahal tempatnya cuma dua.",
          "Berarti beberapa, lebih dari dua, padahal tempatnya cuma dua.",
          "Berarti yang lain, padahal tidak ada tempat lain.",
          "",
        ],
      },
      {
        no: 138,
        tipe: "kata",
        pilihan: ["Even so", "These days", "In that case", "If not"],
        kunci: 1,
        bahas:
          'Kalimat sebelumnya menceritakan kebiasaan lama, "I used to spend forty minutes". Sesudahnya keadaan sekarang, jadi dipakai "These days".',
        kenapaSalah: [
          "Berarti walaupun begitu, padahal ini perbandingan dulu dan sekarang.",
          "",
          "Berarti kalau begitu, padahal tidak ada syarat atau kemungkinan.",
          "Berarti kalau tidak, padahal tidak ada syarat atau kemungkinan.",
        ],
      },
    ],
  },
  {
    rujukan: "instructions",
    teks: [
      { tipe: "judul", teks: "Caring for Your Wooden Table" },
      {
        tipe: "paragraf",
        teks: "Thank you for ___ a Rowanfield table. Follow these steps to keep it looking new.",
      },
      {
        tipe: "paragraf",
        teks: "Dust the table once a week with a soft cloth. If you spill a drink, wipe it up right away. ___, the liquid may sink in and leave a mark that is hard to remove.",
      },
      {
        tipe: "paragraf",
        teks: "Do not place the table beside a radiator or a sunny window. Too much ___ can make the wood crack.",
      },
      {
        tipe: "paragraf",
        teks: "Every six months, the wood needs a thin coat of furniture oil. Rub the oil in gently with a clean cloth, and wipe off any extra after ten minutes. Then leave the table empty overnight so that the oil can dry. ___",
      },
    ],
    soal: [
      {
        no: 139,
        tipe: "kata",
        pilihan: ["choose", "choosing", "chosen", "to choose"],
        kunci: 1,
        bahas:
          'Setelah kata depan "for", kata kerja memakai bentuk -ing: "Thank you for choosing".',
        kenapaSalah: [
          "Bentuk dasar tidak bisa langsung mengikuti for.",
          "",
          "Bentuk ketiga tidak bisa mengikuti for dan punya objek.",
          "Bentuk dengan to tidak dipakai setelah thank you for.",
        ],
      },
      {
        no: 140,
        tipe: "kata",
        pilihan: ["Likewise", "Therefore", "Otherwise", "Meanwhile"],
        kunci: 2,
        bahas:
          'Tumpahan harus dilap "right away". Kalau tidak dilap, cairannya "may sink in and leave a mark"; hubungan ini memakai "Otherwise".',
        kenapaSalah: [
          "Berarti begitu juga, padahal kedua kalimatnya tidak serupa.",
          "Berarti karena itu, padahal mengelap tidak menyebabkan noda.",
          "",
          "Berarti sementara itu, padahal ini akibat kalau tidak dilap.",
        ],
      },
      {
        no: 141,
        tipe: "kata",
        pilihan: ["moisture", "weight", "dust", "heat"],
        kunci: 3,
        bahas:
          'Kalimat sebelumnya melarang meja diletakkan dekat "a radiator or a sunny window". Keduanya membuat kayu panas, jadi jawabannya "heat".',
        kenapaSalah: [
          "Berarti kelembapan, bukan akibat pemanas atau sinar matahari.",
          "Berarti berat, tidak berhubungan dengan pemanas atau sinar matahari.",
          "Berarti debu, tidak berhubungan dengan pemanas atau sinar matahari.",
          "",
        ],
      },
      {
        no: 142,
        tipe: "kalimat",
        pilihan: [
          "Pick a table that matches the color of your chairs.",
          "By morning, it will be ready to use again.",
          "For this reason, oil should never touch the wood.",
          "Our drivers will call you before they deliver it.",
        ],
        kunci: 1,
        bahas:
          'Mejanya dibiarkan kosong "overnight" sampai minyaknya kering. Kelanjutannya: pagi harinya meja bisa dipakai lagi.',
        kenapaSalah: [
          "Pembaca sudah punya mejanya, jadi tidak perlu memilih lagi.",
          "",
          "Bertentangan dengan langkah sebelumnya: kayunya justru diberi minyak.",
          "Pengiriman tidak berhubungan dengan cara memberi minyak.",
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
          ["Date", "February 9"],
          ["To", "Mr. Kwame Asante\nDelmore Paper Supply"],
          ["From", "Wrenfield Printing"],
        ],
      },
      { tipe: "paragraf", teks: "Dear Mr. Asante," },
      {
        tipe: "paragraf",
        teks: "I am writing to let you know that Wrenfield Printing will soon have a new ___. On March 2, we are moving from Finch Street to 410 Carver Road. ___ This includes the twelve boxes of envelopes that we ordered last week, which are due on March 5.",
      },
      {
        tipe: "paragraf",
        teks: "Trucks are not allowed to stop in front of the new building. ___, your drivers should use the entrance on Mott Lane, behind the building.",
      },
      {
        tipe: "paragraf",
        teks: "Our accounting department will stay at Finch Street until summer. For now, please continue to mail your ___ there so that we can pay you on time.",
      },
      {
        tipe: "paragraf",
        teks: "Sincerely,\nHana Kovac\nOffice Manager",
      },
    ],
    soal: [
      {
        no: 143,
        tipe: "kata",
        pilihan: ["owner", "name", "logo", "address"],
        kunci: 3,
        bahas:
          'Kalimat berikutnya menjelaskan bahwa perusahaan pindah "from Finch Street to 410 Carver Road". Jadi yang baru adalah alamatnya.',
        kenapaSalah: [
          "Surat ini tidak menyebut pergantian pemilik.",
          "Surat ini tidak menyebut pergantian nama.",
          "Surat ini tidak menyebut pergantian logo.",
          "",
        ],
      },
      {
        no: 144,
        tipe: "kalimat",
        pilihan: [
          "From that day on, please send all of our orders there.",
          "The new building has large windows and high ceilings.",
          "We have now received everything that we ordered from you.",
          "We hope that your own move to Carver Road went well.",
        ],
        kunci: 0,
        bahas:
          'Kalimat berikutnya, "This includes the twelve boxes of envelopes", menunjuk pesanan yang harus dikirim. Pesanan itu datang 5 Maret, setelah mereka pindah.',
        kenapaSalah: [
          "",
          "Jendela dan langit-langit tidak bisa mencakup dua belas kotak amplop.",
          "Bertentangan dengan amplop yang baru akan datang 5 Maret.",
          "Yang pindah adalah Wrenfield Printing, bukan perusahaan Mr. Asante.",
        ],
      },
      {
        no: 145,
        tipe: "kata",
        pilihan: ["Similarly", "Even so", "Instead", "Besides"],
        kunci: 2,
        bahas:
          'Truk tidak boleh berhenti "in front of the new building", jadi sopir memakai pintu di belakang sebagai gantinya. Artinya "Instead".',
        kenapaSalah: [
          "Berarti begitu juga, padahal kedua tempatnya berlawanan.",
          "Berarti walaupun begitu, padahal pintu belakang adalah jalan keluarnya.",
          "",
          "Berarti lagi pula, padahal ini pengganti, bukan alasan tambahan.",
        ],
      },
      {
        no: 146,
        tipe: "kata",
        pilihan: ["invoices", "samples", "catalogs", "packages"],
        kunci: 0,
        bahas:
          'Yang dikirim ke "accounting department" supaya "we can pay you on time" adalah tagihan, yaitu "invoices".',
        kenapaSalah: [
          "",
          "Berarti contoh barang, bukan dasar untuk membayar.",
          "Berarti daftar barang, bukan dasar untuk membayar.",
          "Paket dikirim ke alamat baru, bukan ke Finch Street.",
        ],
      },
    ],
  },
];

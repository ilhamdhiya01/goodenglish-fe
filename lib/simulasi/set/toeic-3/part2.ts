import type { SoalRespons } from "@/lib/simulasi/toeic.types";

export const PART2: SoalRespons[] = [
  {
    no: 7,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "When". "We\'ll text you when they come in" berarti waktunya belum pasti; pelanggan akan dikabari lewat pesan begitu kacamatanya datang.',
    tanya: "When will my new glasses be ready?",
    pilihan: [
      "The optician is on Mill Road.",
      "We'll text you when they come in.",
      "I'd like a glass of iced tea.",
    ],
    kenapaSalah: [
      "Ini menjawab di mana, bukan kapan.",
      "",
      '"Glass" di sini berarti gelas minuman, bukan kacamata.',
    ],
    audio: "r07.mp3",
  },
  {
    no: 8,
    kunci: 0,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya ingin tahu apakah stopkontaknya sudah diperbaiki. "He\'s still working on it" berarti belum selesai, karena tukang listriknya masih mengerjakannya.',
    tanya: "Did the electrician fix the outlet in the storage room?",
    pilihan: [
      "He's still working on it.",
      "She bought it at an outlet mall.",
      "They're fixing dinner right now.",
    ],
    kenapaSalah: [
      "",
      '"Outlet mall" berarti pusat belanja, bukan stopkontak.',
      '"Fixing dinner" berarti menyiapkan makan malam, bukan memperbaiki.',
    ],
    audio: "r08.mp3",
  },
  {
    no: 9,
    kunci: 0,
    jenis: "Pernyataan",
    bahas:
      'Liftnya mati lagi ("out of service"), jadi harus naik tangga. "I could use the exercise" berarti ia tidak keberatan, karena sekalian berolahraga.',
    tanya: "The elevator is out of service again.",
    pilihan: [
      "I could use the exercise.",
      "The service here is always friendly.",
      "She's out of town until Monday.",
    ],
    kenapaSalah: [
      "",
      '"Service" di sini berarti pelayanan, bukan keadaan lift.',
      '"Out of town" berarti ke luar kota; ini tentang seseorang.',
    ],
    audio: "r09.mp3",
  },
  {
    no: 10,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "Who". "We hired an agency for that" berarti yang menerjemahkan adalah agen dari luar, bukan karyawan sendiri.',
    tanya: "Who's going to translate the user manual into Spanish?",
    pilihan: [
      "The manual is in the top drawer.",
      "We hired an agency for that.",
      "Lucia is going to Spain in August.",
    ],
    kenapaSalah: [
      "Ini menyebut letak buku panduannya, bukan penerjemahnya.",
      "",
      '"Spain" hanya mirip "Spanish"; ini tentang rencana perjalanan Lucia.',
    ],
    audio: "r10.mp3",
  },
  {
    no: 11,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      '"How long" di sini menanyakan lama tinggal. "Since I got my job at the hospital" menyebut sejak kapan ia tinggal di sana.',
    tanya: "How long have you been living in this neighborhood?",
    pilihan: [
      "Since I got my job at the hospital.",
      "It's a little over three miles long.",
      "I'm leaving in about half an hour.",
    ],
    kenapaSalah: [
      "",
      '"Long" di sini tentang jarak, bukan lama tinggal.',
      '"Leaving" hanya mirip bunyi "living"; ini tentang waktu berangkat.',
    ],
    audio: "r11.mp3",
  },
  {
    no: 12,
    kunci: 1,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya memastikan kuponnya masih berlaku ("still valid"). "Let me check the date on the back" berarti ia belum tahu dan akan melihat tanggalnya dulu.',
    tanya: "This coupon is still valid, isn't it?",
    pilihan: [
      "The valet will bring it around front.",
      "Let me check the date on the back.",
      "No, I'm still at the office.",
    ],
    kenapaSalah: [
      '"Valet" berarti petugas parkir; bunyinya saja yang mirip "valid".',
      "",
      '"Still" di sini tentang keberadaan seseorang, bukan masa berlaku kupon.',
    ],
    audio: "r12.mp3",
  },
  {
    no: 13,
    kunci: 0,
    jenis: "Pilihan",
    bahas:
      '"Parking is terrible around there" berarti sulit mencari parkir di sana. Jadi ia lebih memilih naik kereta bawah tanah daripada menyetir.',
    tanya: "Do you want to drive to the client's office or take the subway?",
    pilihan: [
      "Parking is terrible around there.",
      "I'd like it to go, please.",
      "I sent the client both files.",
    ],
    kenapaSalah: [
      "",
      '"To go" berarti makanan dibawa pulang, bukan cara pergi.',
      "Ini tentang berkas yang dikirim, bukan cara pergi.",
    ],
    audio: "r13.mp3",
  },
  {
    no: 14,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Penanya mencari tempat menyimpan toner cadangan. "We ran out of it yesterday" berarti tonernya sudah habis, jadi tidak ada yang bisa diambil.',
    tanya: "Where do we keep the extra printer toner?",
    pilihan: [
      "We ran out of it yesterday.",
      "They kept the meeting short.",
      "That costs an extra ten dollars.",
    ],
    kenapaSalah: [
      "",
      '"Kept" di sini tentang rapat yang singkat, bukan menyimpan barang.',
      '"Extra" di sini tentang biaya tambahan, bukan toner cadangan.',
    ],
    audio: "r14.mp3",
  },
  {
    no: 15,
    kunci: 2,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya minta tolong difotokan. "Which button do I press?" berarti ia bersedia, dan hanya perlu tahu tombol yang harus ditekan.',
    tanya: "Would you mind taking our picture in front of the fountain?",
    pilihan: [
      "Should we take the stairs?",
      "Where did you hang the painting?",
      "Which button do I press?",
    ],
    kenapaSalah: [
      '"Take" di sini berarti lewat tangga, bukan memotret.',
      "Ini tentang lukisan yang digantung, bukan permintaan memotret.",
      "",
    ],
    audio: "r15.mp3",
  },
  {
    no: 16,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya "Why". "Fuel costs have gone up again" adalah alasan ongkos kirimnya mahal: harga bahan bakar naik.',
    tanya: "Why are the shipping fees so high this month?",
    pilihan: [
      "Fuel costs have gone up again.",
      "They're shipping it on Thursday.",
      "Because the ceilings are so high.",
    ],
    kenapaSalah: [
      "",
      "Ini menjawab kapan barang dikirim, bukan kenapa ongkosnya mahal.",
      '"High" di sini tentang langit-langit yang tinggi, bukan ongkos.',
    ],
    audio: "r16.mp3",
  },
  {
    no: 17,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya pintu masuk mana. "The one by the loading dock" menunjuk pintunya, yaitu yang di dekat tempat bongkar muat.',
    tanya: "Which entrance should the delivery driver use?",
    pilihan: [
      "The one by the loading dock.",
      "The blue drive has more storage.",
      "The entrance fee is eight dollars.",
    ],
    kenapaSalah: [
      "",
      '"Drive" di sini berarti alat penyimpan data, bukan sopir.',
      "Ini menyebut harga tiket masuk, bukan pintu masuknya.",
    ],
    audio: "r17.mp3",
  },
  {
    no: 18,
    kunci: 2,
    jenis: "Pernyataan",
    bahas:
      'Baterai laptopnya cepat habis ("hardly lasts an hour"). "You can borrow mine this afternoon" menawarkan bantuan: pakai laptop miliknya dulu.',
    tanya: "My laptop battery hardly lasts an hour anymore.",
    pilihan: [
      "You can have the last sandwich.",
      "I can drive you home in an hour.",
      "You can borrow mine this afternoon.",
    ],
    kenapaSalah: [
      '"Last" di sini berarti yang terakhir, bukan daya tahan baterai.',
      '"Hour" di sini tentang waktu mengantar pulang, bukan daya tahan baterai.',
      "",
    ],
    audio: "r18.mp3",
  },
  {
    no: 19,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      'Penanya ingin tahu isi paketnya. "I haven\'t opened it yet" berarti ia sendiri belum tahu, karena paketnya belum dibuka.',
    tanya: "What's in the package on your desk?",
    pilihan: [
      "My desk is by the window.",
      "I haven't opened it yet.",
      "I'm packing for Toronto tonight.",
    ],
    kenapaSalah: [
      "Ini menyebut letak mejanya, bukan isi paketnya.",
      "",
      '"Packing" hanya mirip "package"; ini tentang berkemas untuk perjalanan.',
    ],
    audio: "r19.mp3",
  },
  {
    no: 20,
    kunci: 2,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya mengira Mr. Tanaka ikut makan malam. "His parents are visiting this week" menjelaskan kenapa ia tidak ikut: orang tuanya sedang berkunjung, jadi ia bersama mereka.',
    tanya: "Isn't Mr. Tanaka joining us for dinner?",
    pilihan: [
      "He joined the company in May.",
      "She was the winner last year.",
      "His parents are visiting this week.",
    ],
    kenapaSalah: [
      '"Joined" di sini berarti mulai bekerja, bukan ikut makan malam.',
      '"Winner" hanya mirip bunyi "dinner"; ini tentang pemenang.',
      "",
    ],
    audio: "r20.mp3",
  },
  {
    no: 21,
    kunci: 2,
    jenis: "Kata tanya",
    bahas:
      '"How do you like" menanyakan pendapat. "My back doesn\'t hurt anymore" berarti ia puas, karena kursi barunya membuat punggungnya tidak sakit lagi.',
    tanya: "How do you like your new office chair?",
    pilihan: [
      "I take it with milk and sugar.",
      "She's chairing the committee this year.",
      "My back doesn't hurt anymore.",
    ],
    kenapaSalah: [
      "Ini tentang cara minum kopi atau teh, bukan kursi.",
      '"Chairing" berarti memimpin panitia, bukan kursi kantor.',
      "",
    ],
    audio: "r21.mp3",
  },
  {
    no: 22,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya siapa yang bertanggung jawab ("in charge of"). "Fatima took it over in April" berarti Fatima yang mengurusnya sejak April.',
    tanya: "Who's in charge of the company newsletter?",
    pilihan: [
      "Fatima took it over in April.",
      "Grace charged it to her card.",
      "Viktor mailed the letter this morning.",
    ],
    kenapaSalah: [
      "",
      '"Charged" di sini berarti membayar dengan kartu, bukan bertanggung jawab.',
      '"Letter" hanya mirip "newsletter"; ini tentang surat yang dikirim.',
    ],
    audio: "r22.mp3",
  },
  {
    no: 23,
    kunci: 2,
    jenis: "Pernyataan",
    bahas:
      'Antrean di kasir panjang ("a long line"). "I can open another register" memberi jalan keluar: ia akan membuka satu kasir lagi.',
    tanya: "There's a long line at the checkout counter.",
    pilihan: [
      "I can have the sleeves shortened.",
      "You can call my direct line.",
      "I can open another register.",
    ],
    kenapaSalah: [
      "Ini tawaran memendekkan lengan baju, bukan jalan keluar untuk antrean panjang.",
      '"Line" di sini berarti sambungan telepon, bukan antrean.',
      "",
    ],
    audio: "r23.mp3",
  },
  {
    no: 24,
    kunci: 2,
    jenis: "Ya atau tidak",
    bahas:
      '"They\'re next on my list" berarti ia belum membaca pedoman itu, tetapi akan membacanya setelah ini.',
    tanya: "Have you read the safety guidelines for the warehouse?",
    pilihan: [
      "I saved about forty dollars.",
      "The house was painted dark red.",
      "They're next on my list.",
    ],
    kenapaSalah: [
      '"Saved" hanya mirip bunyi "safety"; ini tentang menghemat uang.',
      '"Red" berarti merah; bunyinya saja yang sama dengan "read".',
      "",
    ],
    audio: "r24.mp3",
  },
  {
    no: 25,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya di mana fotonya diambil. "At last year\'s awards banquet" menyebut tempatnya, yaitu di acara jamuan penghargaan tahun lalu.',
    tanya: "Where was this photograph of the team taken?",
    pilihan: [
      "By a professional photographer.",
      "At last year's awards banquet.",
      "It took almost three hours.",
    ],
    kenapaSalah: [
      "Ini menjawab siapa yang memotret, bukan di mana.",
      "",
      "Ini menjawab berapa lama, bukan di mana.",
    ],
    audio: "r25.mp3",
  },
  {
    no: 26,
    kunci: 2,
    jenis: "Pilihan",
    bahas:
      'Penanya menawarkan tagihan lewat surel atau di kertas. "Our accountant has to sign the original" berarti yang dibutuhkan tagihan di kertas, karena akuntannya harus menandatangani dokumen aslinya.',
    tanya: "Should I e-mail you the invoice or send a paper copy?",
    pilihan: [
      "I'd rather sit near the window.",
      "Coffee would be better, thanks.",
      "Our accountant has to sign the original.",
    ],
    kenapaSalah: [
      "Ini memilih tempat duduk, bukan cara mengirim tagihan.",
      '"Coffee" hanya mirip bunyi "copy"; ini memilih minuman.',
      "",
    ],
    audio: "r26.mp3",
  },
  {
    no: 27,
    kunci: 1,
    jenis: "Kata tanya",
    bahas:
      'Pertanyaannya kapan petugas pindahan datang. "Their truck just pulled in" berarti mereka baru saja tiba.',
    tanya: "When are the movers supposed to get here?",
    pilihan: [
      "The movie lasts two hours.",
      "Their truck just pulled in.",
      "We moved it to the corner.",
    ],
    kenapaSalah: [
      '"Movie" hanya mirip bunyi "movers"; ini tentang lama film.',
      "",
      "Ini menjawab dipindah ke mana, bukan kapan petugasnya datang.",
    ],
    audio: "r27.mp3",
  },
  {
    no: 28,
    kunci: 1,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya memastikan bahwa helm tidak perlu dipakai di area ini. "Not until we pass the yellow line" berarti di sini memang belum perlu; helm baru wajib setelah melewati garis kuning.',
    tanya: "We don't need to wear helmets in this area, do we?",
    pilihan: [
      "No, she wore a gray suit.",
      "Not until we pass the yellow line.",
      "Yes, it's a lovely area to live in.",
    ],
    kenapaSalah: [
      '"Wore" di sini tentang pakaian seseorang, bukan aturan memakai helm.',
      "",
      '"Area" di sini berarti lingkungan tempat tinggal; ini tidak menjawab soal helm.',
    ],
    audio: "r28.mp3",
  },
  {
    no: 29,
    kunci: 2,
    jenis: "Pernyataan",
    bahas:
      'Pembicara sulit menghubungi pemilik gedung ("trouble reaching the landlord"). "He never answers before noon" menjelaskan sebabnya: orang itu baru bisa dihubungi setelah jam 12 siang.',
    tanya: "I'm having trouble reaching the landlord this morning.",
    pilihan: [
      "The top shelf is hard to reach.",
      "We landed a little after three.",
      "He never answers before noon.",
    ],
    kenapaSalah: [
      '"Reach" di sini berarti menggapai rak, bukan menghubungi orang.',
      '"Landed" hanya mirip bunyi "landlord"; ini tentang pesawat yang mendarat.',
      "",
    ],
    audio: "r29.mp3",
  },
  {
    no: 30,
    kunci: 0,
    jenis: "Kata tanya",
    bahas:
      'Penanya mencari cara menghilangkan noda tinta. "I\'d take it to a dry cleaner" menyarankan supaya dibawa ke penatu, bukan dibersihkan sendiri.',
    tanya: "What's the best way to remove this ink stain?",
    pilihan: [
      "I'd take it to a dry cleaner.",
      "I'd take the highway at this hour.",
      "I think they removed his name.",
    ],
    kenapaSalah: [
      "",
      '"Way" dijawab sebagai rute jalan, bukan cara membersihkan noda.',
      '"Removed" di sini tentang nama yang dihapus, bukan noda.',
    ],
    audio: "r30.mp3",
  },
  {
    no: 31,
    kunci: 1,
    jenis: "Ya atau tidak",
    bahas:
      'Penanya ingin tahu apakah tiketnya masih ada. "There\'s some space in the balcony" berarti masih ada, yaitu tempat di balkon.',
    tanya: "Can I still get tickets for tonight's concert?",
    pilihan: [
      "There's concrete under the tiles.",
      "There's some space in the balcony.",
      "There's a ticket on your windshield.",
    ],
    kenapaSalah: [
      '"Concrete" berarti beton; bunyinya saja yang mirip "concert".',
      "",
      '"Ticket" di sini berarti surat tilang, bukan tiket konser.',
    ],
    audio: "r31.mp3",
  },
];

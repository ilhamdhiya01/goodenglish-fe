import type { RekamanToeic } from "@/lib/simulasi/toeic.types";

// TOEIC Set 3, Part 4: 10 pembicaraan, soal 71–100.

export const PART4: RekamanToeic[] = [
  {
    rujukan: "telephone message",
    audio: "p4-01.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Hi, Ms. Castillo. This is Karim Farouk from Elmcrest Realty. Yesterday, after I showed you the apartment on Vine Street, you wanted to know whether the owner would allow a dog. I spoke with her this morning, and she says that's fine as long as you pay an extra two hundred dollars up front. If you'd like the place, I'll need your application by Thursday. Please don't use the form I handed you, though. It turns out that it's last year's, and the questions have changed. I'll e-mail you the right one in a few minutes. Oh, and when I was locking up, I noticed a blue umbrella in the kitchen. I believe it's yours. I've got it here at the office, so stop in whenever you're in the neighborhood.",
      },
    ],
    soal: [
      {
        no: 71,
        kunci: 1,
        jenis: "Topik",
        tanya: "Why is the speaker calling?",
        audio: "q71.mp3",
        pilihan: [
          "To arrange a viewing",
          "To respond to a question",
          "To recommend another apartment",
          "To confirm a move-in date",
        ],
        bahas:
          "Kemarin Ms. Castillo “wanted to know whether the owner would allow a dog”. Penelepon sudah bertanya kepada pemiliknya dan sekarang menyampaikan jawabannya.",
        kenapaSalah: [
          "Apartemennya sudah dilihat kemarin.",
          "",
          "Yang dibicarakan hanya apartemen di Vine Street.",
          "Tanggal pindah tidak disebut.",
        ],
      },
      {
        no: 72,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the speaker say about the form he gave the listener?",
        audio: "q72.mp3",
        pilihan: [
          "It is missing a page.",
          "It is out of date.",
          "It needs the owner's signature.",
          "It was meant for another client.",
        ],
        bahas:
          "Formulir yang diberikan ternyata “last year's, and the questions have changed”, jadi sudah tidak berlaku lagi.",
        kenapaSalah: [
          "Halaman yang hilang tidak disebut.",
          "",
          "Tanda tangan pemilik tidak disebut.",
          "Klien lain tidak disebut.",
        ],
      },
      {
        no: 73,
        kunci: 2,
        jenis: "Rincian",
        tanya: "Why does the speaker invite the listener to his office?",
        audio: "q73.mp3",
        pilihan: [
          "To sign a lease",
          "To pick up some keys",
          "To collect a lost item",
          "To meet the owner",
        ],
        bahas:
          "Penelepon menemukan “a blue umbrella” milik Ms. Castillo dan menyimpannya di kantor. Dia boleh mampir untuk mengambilnya.",
        kenapaSalah: [
          "Penandatanganan kontrak sewa tidak disebut.",
          "Yang disimpan di kantor payung, bukan kunci.",
          "",
          "Pertemuan dengan pemilik tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "announcement",
    audio: "p4-02.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Attention, passengers waiting for the ten fifteen train to Briarton. Today, your train will leave from platform seven, not platform two. The station turns one hundred years old this morning, and a youth orchestra is playing for visitors on platform two. To get to platform seven, take the stairs beside the ticket office. The train is on time, but it has four cars today instead of the usual eight. You may sit anywhere you like, but please put your bags on the racks above you so that everyone can find a seat. There's no café car this morning, either, so if you think you'll get hungry on the way, now is the time to visit the snack stand by the main entrance. Thank you for traveling with Northline Rail.",
      },
    ],
    soal: [
      {
        no: 74,
        kunci: 2,
        jenis: "Rincian",
        tanya: "Why will the train leave from a different platform?",
        audio: "q74.mp3",
        pilihan: [
          "A track is being repaired.",
          "Another train is late.",
          "A concert is being held.",
          "A stairway is being cleaned.",
        ],
        bahas:
          "Peron dua sedang dipakai karena “a youth orchestra is playing for visitors” di sana, artinya ada pertunjukan musik.",
        kenapaSalah: [
          "Perbaikan rel tidak disebut.",
          "Kereta lain yang terlambat tidak disebut.",
          "",
          "Tangga disebut sebagai jalan ke peron tujuh.",
        ],
      },
      {
        no: 75,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the speaker say about the train?",
        audio: "q75.mp3",
        pilihan: [
          "It is running late.",
          "It is shorter than usual.",
          "It will make extra stops.",
          "It has reserved seats only.",
        ],
        bahas:
          "Keretanya hanya punya “four cars today instead of the usual eight”, jadi lebih pendek daripada biasanya.",
        kenapaSalah: [
          "Keretanya tepat waktu: “The train is on time”.",
          "",
          "Tempat berhenti tambahan tidak disebut.",
          "Penumpang boleh duduk di mana saja.",
        ],
      },
      {
        no: 76,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the speaker suggest doing before boarding?",
        audio: "q76.mp3",
        pilihan: [
          "Checking a route map",
          "Putting tags on bags",
          "Buying some food",
          "Having a ticket ready",
        ],
        bahas:
          "Kereta ini tidak punya gerbong makan. Penumpang yang mungkin lapar disarankan “visit the snack stand” sekarang, yaitu membeli makanan dulu.",
        kenapaSalah: [
          "Peta rute tidak disebut.",
          "Tas diminta ditaruh di rak, bukan diberi label.",
          "",
          "Loket tiket hanya disebut sebagai petunjuk arah.",
        ],
      },
    ],
  },
  {
    rujukan: "talk",
    audio: "p4-03.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "All right, everyone, we open in an hour, so let's get you comfortable with these new registers. You just watched me ring up two novels and a travel guide, so you know the basics. Now, here's the part I like best. With the old machines, if someone brought something back without a receipt, you had to come and find me. With these, you tap the customer's card, and the sale comes up on the screen in seconds. You can take care of it yourself. There's a manual next to each machine, and you're welcome to take it home tonight. For now, find a partner. One of you will be the cashier, and the other will be the customer. After ten minutes, trade places. I'll answer any questions at the end.",
      },
    ],
    soal: [
      {
        no: 77,
        kunci: 0,
        jenis: "Kesimpulan",
        tanya: "Where do the listeners most likely work?",
        audio: "q77.mp3",
        pilihan: [
          "At a bookstore",
          "At a clothing store",
          "At a pharmacy",
          "At a hardware store",
        ],
        bahas:
          "Barang yang baru saja dihitung di mesin kasir adalah “two novels and a travel guide”, yaitu buku.",
        kenapaSalah: [
          "",
          "Pakaian tidak disebut.",
          "Obat tidak disebut.",
          "Alat pertukangan tidak disebut.",
        ],
      },
      {
        no: 78,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the speaker like about the new machines?",
        audio: "q78.mp3",
        pilihan: [
          "They make returns easier.",
          "They shorten checkout lines.",
          "They prevent pricing mistakes.",
          "They accept more kinds of cards.",
        ],
        bahas:
          "Dulu kasir harus memanggil atasan kalau pelanggan “brought something back without a receipt”. Sekarang data penjualannya langsung muncul, jadi pengembalian barang lebih mudah.",
        kenapaSalah: [
          "",
          "Yang cepat muncul data penjualan lama; antrean kasir tidak disebut.",
          "Kesalahan harga tidak disebut.",
          "Kartu pelanggan dipakai untuk mencari data; jenis kartunya tidak dibahas.",
        ],
      },
      {
        no: 79,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What will the listeners most likely do next?",
        audio: "q79.mp3",
        pilihan: [
          "Watch a demonstration",
          "Read a manual",
          "Ask some questions",
          "Work in pairs",
        ],
        bahas:
          "Pembicara berkata “For now, find a partner”, lalu satu orang menjadi kasir dan yang lain menjadi pelanggan. Jadi mereka berlatih berdua.",
        kenapaSalah: [
          "Peragaannya sudah mereka lihat tadi.",
          "Buku panduannya boleh dibaca di rumah nanti malam.",
          "Pertanyaan baru dijawab di akhir.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "advertisement",
    audio: "p4-04.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Spring is here, gardeners! After fifteen years on Route Nine, Thornfield Garden Supply now has a sister store on Oak Avenue, right next to the post office. You'll find the same shovels, seeds, and flowerpots you love at the first one, plus a lot more parking. Do your tomatoes never seem to grow? Put some dirt from your yard in a bag and bring it in. Our experts will find out what's in it and tell you what to plant there, and you won't pay a cent. Buying something heavy? We can bring it to your house the same day for a small fee. And here's a way to save. Is there a pile of empty plastic pots in your garage? Hand them to the cashier so we can use them again, and we'll take ten percent off your bill. Come and see us soon!",
      },
    ],
    soal: [
      {
        no: 80,
        kunci: 1,
        jenis: "Topik",
        tanya: "What does the speaker announce about the business?",
        audio: "q80.mp3",
        pilihan: [
          "It is celebrating an anniversary.",
          "It has a second store.",
          "It has launched a new product line.",
          "It has moved to a larger building.",
        ],
        bahas:
          "Toko itu “now has a sister store on Oak Avenue”, artinya sekarang ada toko kedua selain toko pertamanya di Route Nine.",
        kenapaSalah: [
          "Lima belas tahun disebut, tetapi perayaan ulang tahun tidak.",
          "",
          "Barang di toko baru sama dengan di toko pertama.",
          "Toko di Oak Avenue adalah tambahan, bukan tempat pindah.",
        ],
      },
      {
        no: 81,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the business do for free?",
        audio: "q81.mp3",
        pilihan: [
          "It delivers large purchases.",
          "It replaces damaged products.",
          "It tests customers' samples.",
          "It teaches weekend classes.",
        ],
        bahas:
          "Pelanggan membawa “some dirt from your yard”, lalu ahlinya memeriksa isinya dan “you won't pay a cent”. Jadi contoh tanah dari pelanggan diperiksa gratis.",
        kenapaSalah: [
          "Barang berat diantar “for a small fee”, jadi tidak gratis.",
          "Penggantian barang rusak tidak disebut.",
          "",
          "Kelas akhir pekan tidak disebut.",
        ],
      },
      {
        no: 82,
        kunci: 0,
        jenis: "Rincian",
        tanya: "How can the listeners receive a discount?",
        audio: "q82.mp3",
        pilihan: [
          "By bringing in used containers",
          "By joining a mailing list",
          "By spending a certain amount",
          "By shopping on a certain day",
        ],
        bahas:
          "Potongan sepuluh persen diberikan kalau pelanggan menyerahkan “empty plastic pots” ke kasir, yaitu membawa wadah bekas untuk dipakai lagi.",
        kenapaSalah: [
          "",
          "Daftar penerima surat tidak disebut.",
          "Batas belanja tidak disebut.",
          "Hari tertentu tidak disyaratkan.",
        ],
      },
    ],
  },
  {
    rujukan: "talk",
    audio: "p4-05.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good morning, and welcome aboard the Silver Tern. I'm Mateo, and I'll be your guide this morning. In about ten minutes, we'll come to the old drawbridge. We're too tall to go under it, so we'll sit there until the operator raises it. It never takes long. Just past that, look to your left, and you'll see a long brick building right beside the maritime museum. It was built to store sugar, and then it stood empty for nearly twenty years. Today, about sixty families call it home. Now, if you're sitting in the front rows, you may get splashed when we pick up speed. In the box by the stairs, there are some yellow coats that'll keep you dry. Take one if you need it, and put it back before you leave.",
      },
    ],
    soal: [
      {
        no: 83,
        kunci: 2,
        jenis: "Rincian",
        tanya: "Why will the boat stop during the tour?",
        audio: "q83.mp3",
        pilihan: [
          "To pick up more passengers",
          "To let people take pictures",
          "To wait for a bridge to open",
          "To give people time to shop",
        ],
        bahas:
          "Kapalnya terlalu tinggi untuk lewat di bawah “drawbridge”, jadi kapal menunggu “until the operator raises it”.",
        kenapaSalah: [
          "Penumpang tambahan tidak disebut.",
          "Waktu untuk memotret tidak disebut.",
          "",
          "Waktu untuk berbelanja tidak disebut.",
        ],
      },
      {
        no: 84,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What is the brick building used for now?",
        audio: "q84.mp3",
        pilihan: ["Offices", "Housing", "Storage", "Exhibits"],
        bahas:
          "Sekarang “about sixty families call it home”, artinya gedung itu menjadi tempat tinggal.",
        kenapaSalah: [
          "Kantor tidak disebut.",
          "",
          "Menyimpan gula adalah kegunaannya dulu.",
          "Museumnya ada di sebelah gedung itu.",
        ],
      },
      {
        no: 85,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the speaker say is in the box by the stairs?",
        audio: "q85.mp3",
        pilihan: ["Raincoats", "Life vests", "Blankets", "Binoculars"],
        bahas:
          "Di kotak itu ada “yellow coats that'll keep you dry”, yaitu jas untuk melindungi penumpang dari cipratan air.",
        kenapaSalah: [
          "",
          "Isi kotak itu dipakai supaya tetap kering, bukan sebagai pelampung.",
          "Selimut tidak disebut.",
          "Penumpang diminta melihat ke kiri, tetapi teropong tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "excerpt from a meeting",
    audio: "p4-06.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Okay, next is the new sparkling tea. Remember, this one is for office workers. We want it to keep them from nodding off at their desks at three in the afternoon. The recipe is finished, and the lab will send us samples next week. Now, about the label. The design agency sent over its first version yesterday. It has dancing lemons and a big smiling sun on it. I showed it to my family last night, and my nine-year-old loves it. But she's not the one who'll be buying this in the lobby of an office building. I've asked the agency for something more grown-up. Finally, we can't keep calling this drink Number Twelve. By Friday, I'd like each of you to send me two or three ideas for something better.",
      },
    ],
    soal: [
      {
        no: 86,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What is the new drink supposed to help people do?",
        audio: "q86.mp3",
        pilihan: [
          "Cut down on sugar",
          "Relax after work",
          "Stay hydrated",
          "Stay awake",
        ],
        bahas:
          "Minuman ini dibuat untuk “keep them from nodding off at their desks”. “Nod off” berarti tertidur, jadi tujuannya supaya orang tetap terjaga.",
        kenapaSalah: [
          "Gula tidak disebut.",
          "Minumannya untuk sore hari di meja kerja, bukan untuk bersantai sesudahnya.",
          "Kebutuhan cairan tubuh tidak disebut.",
          "",
        ],
      },
      {
        no: 87,
        kunci: 0,
        jenis: "Maksud ucapan",
        tanya:
          'What does the speaker imply when she says, "my nine-year-old loves it"?',
        audio: "q87.mp3",
        pilihan: [
          "A design does not suit a product.",
          "A drink is too sweet for adults.",
          "A flavor is likely to be popular.",
          "A label should be shown to more people.",
        ],
        bahas:
          "Minumannya untuk pekerja kantor, dan anaknya “not the one who'll be buying this”. Jadi gambar labelnya terlalu kekanak-kanakan untuk produk ini.",
        kenapaSalah: [
          "",
          "Yang dibahas gambar di labelnya; rasa manis tidak disebut.",
          "Yang disukai anaknya labelnya, bukan rasanya.",
          "Dia sudah meminta label yang lebih dewasa, bukan mencari pendapat lain.",
        ],
      },
      {
        no: 88,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What are the listeners asked to do by Friday?",
        audio: "q88.mp3",
        pilihan: [
          "Suggest some names",
          "Taste some samples",
          "Review a budget",
          "Contact an agency",
        ],
        bahas:
          "Minumannya masih disebut “Number Twelve”, dan peserta diminta mengirim “two or three ideas for something better”, yaitu usulan nama.",
        kenapaSalah: [
          "",
          "Contoh minumannya baru dikirim minggu depan.",
          "Anggaran tidak disebut.",
          "Pembicara sendiri sudah menghubungi agensinya.",
        ],
      },
    ],
  },
  {
    rujukan: "news report",
    audio: "p4-07.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "In business news, two of the region's smallest airlines are about to become one. Larkwing Air and Cordell Airways announced this morning that they'll join together in January and fly under the Cordell name. Both companies have struggled as the price of jet fuel has gone up, and their leaders say that neither could last much longer alone. For travelers, there's some good news. For the first time, they'll be able to fly from Dunfield to the coast without changing planes. Tickets that have already been bought from either airline will still be good. As for jobs, Cordell's president, Samir Khoury, says that all the pilots and flight attendants will stay. However, Larkwing's headquarters in Dunfield will close next spring, and its forty employees will be offered work in other cities.",
      },
    ],
    soal: [
      {
        no: 89,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What problem have both airlines had?",
        audio: "q89.mp3",
        pilihan: [
          "A shortage of pilots",
          "A drop in ticket sales",
          "A series of flight delays",
          "An increase in expenses",
        ],
        bahas:
          "Kedua maskapai kesulitan karena “the price of jet fuel has gone up”. Harga bahan bakar naik, jadi pengeluaran mereka bertambah.",
        kenapaSalah: [
          "Pilot disebut akan tetap bekerja, bukan kurang.",
          "Tiket lama disebut tetap berlaku; penjualan yang turun tidak disebut.",
          "Penerbangan yang terlambat tidak disebut.",
          "",
        ],
      },
      {
        no: 90,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What will some travelers be able to do?",
        audio: "q90.mp3",
        pilihan: [
          "Take a direct flight",
          "Combine reward points",
          "Change tickets for free",
          "Pay lower fares",
        ],
        bahas:
          "Penumpang bisa terbang dari Dunfield ke pantai “without changing planes”, yaitu dengan penerbangan langsung.",
        kenapaSalah: [
          "",
          "Poin hadiah tidak disebut.",
          "Tiket lama tetap berlaku; penukaran tiket tidak disebut.",
          "Harga yang disebut harga bahan bakar, bukan harga tiket.",
        ],
      },
      {
        no: 91,
        kunci: 1,
        jenis: "Rincian",
        tanya: "According to the speaker, what will happen next spring?",
        audio: "q91.mp3",
        pilihan: [
          "New crew members will be trained.",
          "An office will be shut down.",
          "A company will change its name.",
          "A president will step down.",
        ],
        bahas:
          "Kantor pusat Larkwing di Dunfield “will close next spring”, jadi sebuah kantor akan ditutup.",
        kenapaSalah: [
          "Pelatihan awak baru tidak disebut.",
          "",
          "Kedua maskapai memakai satu nama mulai Januari.",
          "Presiden Cordell disebut, tetapi bukan soal mundur.",
        ],
      },
    ],
  },
  {
    rujukan: "speech",
    audio: "p4-08.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "May I have everyone's attention? It's time for our Employee of the Year award, and this year it goes to Linh Tran. Most of our customers have never met Linh, but thousands of them know her voice. When a refrigerator stops working at ten at night, she's the one who calmly tells people what to try. And do you remember the snowstorm in February? The buses had stopped running, and I told everyone to stay home. Linh put on her boots and came in anyway, two miles through the snow. Along with this plaque, she's getting an extra week of vacation in August. Now, some of you are wondering who'll take care of all those callers while she's away. Well, my calendar is clear that week, and I've already ordered a headset. Wish me luck!",
      },
    ],
    soal: [
      {
        no: 92,
        kunci: 3,
        jenis: "Kesimpulan",
        tanya: "What is most likely Ms. Tran's job?",
        audio: "q92.mp3",
        pilihan: [
          "Repairing appliances",
          "Delivering orders",
          "Training new employees",
          "Answering customers' calls",
        ],
        bahas:
          "Ribuan pelanggan “know her voice”, dan dia memberi tahu mereka apa yang harus dicoba saat kulkas rusak. Jadi dia melayani pelanggan lewat telepon.",
        kenapaSalah: [
          "Dia memberi petunjuk lewat suara, bukan memperbaiki sendiri.",
          "Pengantaran barang tidak disebut.",
          "Karyawan baru tidak disebut.",
          "",
        ],
      },
      {
        no: 93,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What did Ms. Tran do in February?",
        audio: "q93.mp3",
        pilihan: [
          "She worked from home.",
          "She organized an event.",
          "She gave coworkers a ride.",
          "She walked to the office.",
        ],
        bahas:
          "Saat badai salju dan bus berhenti, Linh “put on her boots and came in anyway, two miles through the snow”. Artinya dia berjalan kaki ke kantor.",
        kenapaSalah: [
          "Yang lain disuruh tinggal di rumah, tetapi dia datang.",
          "Acara di bulan Februari tidak disebut.",
          "Memberi tumpangan tidak disebut.",
          "",
        ],
      },
      {
        no: 94,
        kunci: 2,
        jenis: "Maksud ucapan",
        tanya:
          'What does the speaker mean when she says, "my calendar is clear that week"?',
        audio: "q94.mp3",
        pilihan: [
          "She plans to take a vacation.",
          "She is free to meet the listeners.",
          "She will do a coworker's work.",
          "She has finished a project early.",
        ],
        bahas:
          "Kalimat itu menjawab siapa yang akan “take care of all those callers” selama Linh libur. Pembicara juga sudah memesan “a headset”, jadi dia sendiri yang akan menggantikan Linh.",
        kenapaSalah: [
          "Yang berlibur minggu itu Linh, bukan pembicara.",
          "Pertemuan dengan pendengar tidak disebut.",
          "",
          "Proyek yang selesai tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "talk and table",
    audio: "p4-09.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Good morning, runners! I'm Grace Achieng, and I'd like to thank you all for joining the Mercer Park Run. The money from your entry fees will go toward new swings and slides for the children who play here. Now, please look at the table on your race card. We've had to make one change. A road crew is working near the old mill, so we've taken two miles off one of the routes. That makes it exactly as long as the Lakeside Route. The starting times are still the same. There's water along the way, so drink whenever you need to. And when you cross the finish line, please don't stop right there. Others will be coming in behind you, so keep going until you reach the white tent. Good luck!",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Mercer Park Run" },
      {
        tipe: "tabel",
        kolom: ["Route", "Distance", "Start time"],
        baris: [
          ["Harbor", "13 miles", "7:00 A.M."],
          ["Hilltop", "8 miles", "7:45 A.M."],
          ["Lakeside", "6 miles", "8:15 A.M."],
          ["Garden", "3 miles", "8:45 A.M."],
        ],
      },
    ],
    soal: [
      {
        no: 95,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What will the entry fees be used for?",
        audio: "q95.mp3",
        pilihan: [
          "Improving a playground",
          "Repairing a road",
          "Planting some trees",
          "Supporting a hospital",
        ],
        bahas:
          "Uang pendaftaran dipakai untuk “new swings and slides for the children”, yaitu ayunan dan perosotan di taman bermain.",
        kenapaSalah: [
          "",
          "Pekerjaan jalan disebut sebagai alasan perubahan rute.",
          "Penanaman pohon tidak disebut.",
          "Rumah sakit tidak disebut.",
        ],
      },
      {
        no: 96,
        kunci: 1,
        jenis: "Grafik",
        tanya: "Look at the graphic. Which route has been changed?",
        audio: "q96.mp3",
        pilihan: ["Harbor", "Hilltop", "Lakeside", "Garden"],
        bahas:
          "Satu rute dikurangi “two miles” sehingga “exactly as long as the Lakeside Route”, yang panjangnya 6 mil. Di tabel, rute yang panjangnya 8 mil adalah Hilltop.",
        kenapaSalah: [
          "Kalau dikurangi dua mil, panjangnya 11 mil, bukan 6.",
          "",
          "Rute ini hanya pembanding panjangnya.",
          "Rute ini sejak awal lebih pendek daripada Lakeside.",
        ],
      },
      {
        no: 97,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What should the listeners do after they cross the finish line?",
        audio: "q97.mp3",
        pilihan: [
          "Have a drink",
          "Pick up a medal",
          "Return a race card",
          "Keep moving",
        ],
        bahas:
          "Pelari diminta “don't stop right there” dan “keep going until you reach the white tent”, jadi mereka harus terus bergerak.",
        kenapaSalah: [
          "Air minum disebut untuk di sepanjang rute.",
          "Medali tidak disebut.",
          "Kartu lomba hanya dipakai untuk melihat tabelnya.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "talk and delivery schedule",
    audio: "p4-10.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Morning, everybody. Before you start, let's go over this week's deliveries. The schedule's on the wall behind me. You'll notice that nothing is coming on Wednesday. That's when the new storage racks are going up, and the crew will have parts all over the loading dock until evening. Next, the front gate. The guard won't be unlocking it until eight thirty, and one of this week's trucks gets here before that. Emeka, please meet that driver at the back gate and let him in. Finally, we've been getting a lot of crushed boxes lately. If you see one, don't send it back with the driver. Use your phone to get a clear shot of it before you open it, and e-mail that to me. Then the supplier can't say we did it. Okay, let's get to work.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "This Week's Deliveries" },
      {
        tipe: "tabel",
        kolom: ["Day", "Supplier", "Arrival time"],
        baris: [
          ["Monday", "Bexley Paper", "9:00 A.M."],
          ["Tuesday", "Corwin Glass", "1:30 P.M."],
          ["Thursday", "Delmar Tools", "11:15 A.M."],
          ["Friday", "Ashby Lighting", "7:45 A.M."],
        ],
      },
    ],
    soal: [
      {
        no: 98,
        kunci: 1,
        jenis: "Rincian",
        tanya: "Why are no deliveries scheduled for Wednesday?",
        audio: "q98.mp3",
        pilihan: [
          "It is a public holiday.",
          "Some shelving will be set up.",
          "Some stock will be counted.",
          "A training session will be held.",
        ],
        bahas:
          "Hari Rabu “the new storage racks are going up”, artinya rak baru akan dipasang. Tempat bongkar muatnya penuh dengan bagian rak sampai malam.",
        kenapaSalah: [
          "Hari libur tidak disebut; ada pekerja yang memasang rak hari itu.",
          "",
          "Rak penyimpanan disebut, tetapi penghitungan barang tidak.",
          "Pelatihan tidak disebut.",
        ],
      },
      {
        no: 99,
        kunci: 3,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. Which supplier's truck will use the back gate?",
        audio: "q99.mp3",
        pilihan: [
          "Bexley Paper",
          "Corwin Glass",
          "Delmar Tools",
          "Ashby Lighting",
        ],
        bahas:
          "Gerbang depan baru dibuka pukul “eight thirty”, dan truk yang datang sebelum itu lewat gerbang belakang. Di jadwal, hanya Ashby Lighting yang datang lebih awal, yaitu pukul 7:45.",
        kenapaSalah: [
          "Datang pukul 9:00, saat gerbang depan sudah dibuka.",
          "Datang siang hari, saat gerbang depan sudah dibuka.",
          "Datang pukul 11:15, saat gerbang depan sudah dibuka.",
          "",
        ],
      },
      {
        no: 100,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What should the listeners do if a box is damaged?",
        audio: "q100.mp3",
        pilihan: [
          "Return it to the driver",
          "Contact the supplier",
          "E-mail the speaker",
          "Fill out a form",
        ],
        bahas:
          "Kalau ada kotak penyok, pekerja diminta memotretnya (“get a clear shot of it”), lalu “e-mail that to me”. Jadi fotonya dikirim lewat e-mail kepada pembicara.",
        kenapaSalah: [
          "Pembicara melarang mengirimnya kembali dengan sopir.",
          "Pemasok disebut, tetapi pekerja tidak diminta menghubunginya.",
          "",
          "Formulir tidak disebut.",
        ],
      },
    ],
  },
];

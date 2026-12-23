import type { RekamanToeic } from "@/lib/simulasi/toeic.types";

// TOEIC Set 2, Part 4: 10 pembicaraan, soal 71–100.

export const PART4: RekamanToeic[] = [
  {
    rujukan: "telephone message",
    audio: "p4-01.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi, this message is for Mr. Marchetti. It's Joyce at Fernhill Animal Clinic. Your cat, Pepper, came through her dental surgery very well, and she's already awake and eating a little. You'd planned to get her at four today, but Dr. Banerjee would like to watch her overnight, just to be safe. You can take her home any time after nine tomorrow morning. There's no charge for the extra night. We'll give you tablets for her, and she'll need one twice a day for a week. They're easier to swallow with something soft, so please pick up a few cans of cat food on your way here. We're out of it at the moment. If you have any questions, we're open until seven this evening.",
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
          "To confirm an appointment",
          "To change a pickup time",
          "To explain a price increase",
          "To ask for a signature",
        ],
        bahas:
          "Kucingnya tadinya dijemput “at four today”, tetapi sekarang baru boleh dibawa pulang “after nine tomorrow morning”. Jadi waktu jemputnya berubah.",
        kenapaSalah: [
          "Rencana semula justru diubah, bukan dipastikan.",
          "",
          "Malam tambahannya gratis, dan kenaikan harga tidak disebut.",
          "Tanda tangan tidak diminta.",
        ],
      },
      {
        no: 72,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the speaker say the listener will receive?",
        audio: "q72.mp3",
        pilihan: [
          "A reminder card",
          "A copy of an X-ray",
          "Some written instructions",
          "Some medicine",
        ],
        bahas:
          "Klinik akan memberi “tablets” yang diminum dua kali sehari selama seminggu, yaitu obat.",
        kenapaSalah: [
          "Kartu pengingat tidak disebut.",
          "Foto rontgen tidak disebut.",
          "Cara minum obatnya disampaikan langsung di pesan ini.",
          "",
        ],
      },
      {
        no: 73,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What is the listener asked to do?",
        audio: "q73.mp3",
        pilihan: [
          "Return a phone call",
          "Arrive before nine o'clock",
          "Buy some food",
          "Complete a form online",
        ],
        bahas:
          "Pendengar diminta “pick up a few cans of cat food” dalam perjalanan ke klinik, artinya membeli makanan kucing.",
        kenapaSalah: [
          "Menelepon hanya kalau ada pertanyaan.",
          "Dia boleh datang setelah pukul sembilan, bukan sebelumnya.",
          "",
          "Formulir tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "announcement",
    audio: "p4-02.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good evening, shoppers, and thank you for choosing Pennybrook Market. The time is now eight forty-five, and we'll be closing in fifteen minutes. We usually stay open until ten, but tonight our employees will be counting everything on the shelves. Please bring your items to the front of the store. The self-checkout machines have already been turned off, but cashiers are ready to help you at registers one through four. The bakery counter has already closed, but don't miss the tulips and daisies by the exit. Every bunch is half price tonight. And if you left your car in the garage under the building, have your ticket stamped at the customer service desk. Otherwise, you'll have to pay on your way out. We'll open again tomorrow morning at seven. Good night, and please get home safely.",
      },
    ],
    soal: [
      {
        no: 74,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the speaker say about the self-checkout machines?",
        audio: "q74.mp3",
        pilihan: [
          "They do not accept cash.",
          "They cannot be used now.",
          "They are for small purchases only.",
          "They were installed recently.",
        ],
        bahas:
          "Mesin kasir mandiri “have already been turned off”, jadi sekarang tidak bisa dipakai. Pembeli membayar di kasir satu sampai empat.",
        kenapaSalah: [
          "Cara membayar di mesin itu tidak disebut.",
          "",
          "Batas jumlah belanjaan tidak disebut.",
          "Kapan mesinnya dipasang tidak disebut.",
        ],
      },
      {
        no: 75,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What can the listeners buy at a reduced price?",
        audio: "q75.mp3",
        pilihan: [
          "Baked goods",
          "Fresh produce",
          "Cut flowers",
          "Cleaning products",
        ],
        bahas:
          "Yang dijual “half price” adalah “tulips and daisies” di dekat pintu keluar. Keduanya nama bunga, dan “bunch” berarti seikat.",
        kenapaSalah: [
          "Bagian roti disebut, tetapi sudah tutup.",
          "Buah dan sayur tidak disebut.",
          "",
          "Produk pembersih tidak disebut.",
        ],
      },
      {
        no: 76,
        kunci: 3,
        jenis: "Rincian",
        tanya: "Why should some listeners go to the customer service desk?",
        audio: "q76.mp3",
        pilihan: [
          "To return an item",
          "To use a coupon",
          "To collect an online order",
          "To receive free parking",
        ],
        bahas:
          "Karcis parkir perlu dicap di sana. Tanpa cap itu, “you'll have to pay on your way out”, jadi dengan cap parkirnya gratis.",
        kenapaSalah: [
          "Pengembalian barang tidak disebut.",
          "Potongan harga bunganya tidak memakai kupon.",
          "Pesanan daring tidak disebut.",
          "",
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
        teks: "Good evening, everyone, and thanks for coming. For those I haven't met, I'm Zainab Bello, and I run the design department. We're here tonight because Walter Jimenez is leaving us after thirty-one years. When Walter started, this company drew every map by hand. He was the one who talked the owners into buying our first computers, and then he patiently taught the rest of us to use them. Walter says he's finished with alarm clocks, but not with staying active. In June, he and his wife are going to cycle along the coast of Portugal. We wanted to help him get ready, so we all chipped in for something. It's under that blue sheet. Walter, would you come up here and pull it off? After that, we'll have dinner out on the patio.",
      },
    ],
    soal: [
      {
        no: 77,
        kunci: 3,
        jenis: "Topik",
        tanya: "What is the purpose of the event?",
        audio: "q77.mp3",
        pilihan: [
          "To present an annual award",
          "To mark a company anniversary",
          "To announce a promotion",
          "To celebrate a retirement",
        ],
        bahas:
          "Walter “is leaving us after thirty-one years” dan “finished with alarm clocks”, artinya dia pensiun.",
        kenapaSalah: [
          "Dia diberi hadiah perpisahan, bukan penghargaan tahunan.",
          "Tiga puluh satu tahun itu masa kerja Walter.",
          "Walter berhenti bekerja, bukan naik jabatan.",
          "",
        ],
      },
      {
        no: 78,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does Mr. Jimenez plan to do in June?",
        audio: "q78.mp3",
        pilihan: [
          "Go on a cruise",
          "Take a bicycle trip",
          "Visit relatives abroad",
          "Rent a beach house",
        ],
        bahas:
          "Pada bulan Juni, dia dan istrinya akan “cycle along the coast of Portugal”, artinya bepergian dengan sepeda.",
        kenapaSalah: [
          "Dia menyusuri pantai dengan sepeda, bukan dengan kapal.",
          "",
          "Dia pergi bersama istrinya; kerabat di luar negeri tidak disebut.",
          "Pantai disebut sebagai rute bersepeda; menyewa rumah tidak disebut.",
        ],
      },
      {
        no: 79,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What will Mr. Jimenez most likely do next?",
        audio: "q79.mp3",
        pilihan: [
          "Give a speech",
          "Uncover a gift",
          "Sit down for dinner",
          "Pose for a photograph",
        ],
        bahas:
          "Rekan-rekannya “chipped in for something” yang ada di bawah kain biru, dan Walter diminta maju untuk “pull it off”.",
        kenapaSalah: [
          "Dia diminta maju untuk membuka kain, bukan berpidato.",
          "",
          "Makan malam baru dimulai setelah itu.",
          "Berfoto tidak disebut.",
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
        teks: "Does the thought of driving onto a highway make your hands sweat? You're not alone. At Kingsley Driving School, nearly half of our students are adults who put off learning for years. Our instructors are known for staying calm, and they'll go at whatever speed feels right to you. We know you're busy, too, so there's no need to find your way to our office. We'll meet you at your front door and bring you back there when the lesson is over. Sign up for ten lessons this month, and we'll pay the fee for your road test. Not sure yet? Come to our open house on Saturday, ask our teachers anything you like, and try our driving simulator. Call five five five, zero one eight eight for details.",
      },
    ],
    soal: [
      {
        no: 80,
        kunci: 2,
        jenis: "Kesimpulan",
        tanya: "Who is the advertisement most likely intended for?",
        audio: "q80.mp3",
        pilihan: [
          "Parents of teenage drivers",
          "People who must drive for work",
          "People who are afraid to drive",
          "Students at a local college",
        ],
        bahas:
          "Iklannya dibuka dengan pertanyaan apakah menyetir di jalan raya “make your hands sweat”, lalu menonjolkan pengajar yang tenang. Jadi sasarannya orang yang takut menyetir.",
        kenapaSalah: [
          "Iklannya bicara langsung kepada calon peserta, bukan kepada orang tuanya.",
          "Pendengar disebut sibuk, tetapi menyetir untuk pekerjaan tidak disebut.",
          "",
          "“Students” di sini berarti peserta kursus, bukan mahasiswa.",
        ],
      },
      {
        no: 81,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the speaker say about the lessons?",
        audio: "q81.mp3",
        pilihan: [
          "They can start at a student's home.",
          "They include time on a simulator.",
          "They can be canceled without a fee.",
          "They are offered on weekends.",
        ],
        bahas:
          "Pengajarnya akan “meet you at your front door”, jadi peserta dijemput di rumah.",
        kenapaSalah: [
          "",
          "Simulator ditawarkan di acara hari Sabtu, bukan sebagai bagian kursus.",
          "Biaya yang disebut adalah biaya ujian, bukan pembatalan.",
          "Hari Sabtu disebut untuk acara kunjungan, bukan jadwal kursus.",
        ],
      },
      {
        no: 82,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What can the listeners do on Saturday?",
        audio: "q82.mp3",
        pilihan: [
          "Meet some former students",
          "Watch a sample lesson",
          "Listen to a safety lecture",
          "Speak with some instructors",
        ],
        bahas:
          "Di “open house” hari Sabtu, pengunjung boleh “ask our teachers anything you like”, jadi mereka bisa berbicara dengan pengajarnya.",
        kenapaSalah: [
          "Siswa disebut di awal iklan, tetapi bukan sebagai bagian dari acara itu.",
          "Pengunjung bisa mencoba simulator, bukan menonton contoh pelajaran.",
          "Ceramah keselamatan tidak disebut.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "talk",
    audio: "p4-05.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Good morning, and welcome to Ashgrove Botanical Garden. I'm Keiko, and I'll be your guide for the next hour. Most people come here to see the roses, but I'm afraid the cold spring has slowed things down, and you'll mostly find green buds there today. The water lilies, on the other hand, are at their best, so we'll spend extra time at the pond. The path around it is narrow and still wet from last night's rain, so please walk one behind the other when we get there. Before we set off, take a map from the box by the gate. All the plant names are printed on it, and you'll need them because the paint on some of our signs has faded. All right, let's start with the herb garden.",
      },
    ],
    soal: [
      {
        no: 83,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the speaker say about the roses?",
        audio: "q83.mp3",
        pilihan: [
          "They were damaged by heavy rain.",
          "They are at their best this week.",
          "They were added to the garden recently.",
          "They are blooming late this year.",
        ],
        bahas:
          "Musim semi yang dingin “has slowed things down”, dan mawarnya sebagian besar masih “green buds”. Jadi tahun ini mawarnya terlambat mekar.",
        kenapaSalah: [
          "Hujan semalam membuat jalan di sekitar kolam basah, bukan merusak mawarnya.",
          "Yang sedang paling indah adalah teratai di kolam.",
          "Kapan mawarnya ditanam tidak disebut.",
          "",
        ],
      },
      {
        no: 84,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What are the listeners asked to do near the pond?",
        audio: "q84.mp3",
        pilihan: [
          "Walk in a single line",
          "Speak in a low voice",
          "Hold on to a handrail",
          "Avoid touching the plants",
        ],
        bahas:
          "Jalannya sempit dan basah, jadi peserta diminta “walk one behind the other”, yaitu berbaris satu-satu.",
        kenapaSalah: [
          "",
          "Tidak ada permintaan untuk mengecilkan suara.",
          "Jalannya basah, tetapi pegangan tangan tidak disebut.",
          "Larangan menyentuh tanaman tidak disebut.",
        ],
      },
      {
        no: 85,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What problem does the speaker mention about some signs?",
        audio: "q85.mp3",
        pilihan: [
          "They are difficult to read.",
          "They have fallen down.",
          "They are in the wrong places.",
          "They contain old information.",
        ],
        bahas:
          "Cat di sebagian papan nama “has faded”, artinya pudar, sehingga tulisannya sulit dibaca.",
        kenapaSalah: [
          "",
          "Papan yang jatuh tidak disebut.",
          "Letak papannya tidak dipermasalahkan.",
          "Yang bermasalah catnya, bukan isinya.",
        ],
      },
    ],
  },
  {
    rujukan: "excerpt from a meeting",
    audio: "p4-06.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Next, let's talk about customer complaints. We had about ninety last month, which is twice the usual number. I read through all of them, and almost nobody was unhappy with the pans or the baking dishes themselves. People were upset because we'd promised three days, and their packages took ten. Now, some of you have suggested dropping our delivery company. But their truck comes every afternoon at four, and most days, half of our boxes aren't even sealed yet. So let's fix things on our side first. Luciana's packing team has lost four people since spring. Human resources is interviewing now, but new workers won't start until next month. Until then, I'd like a few of you to spend your afternoons in the warehouse, getting orders ready to go.",
      },
    ],
    soal: [
      {
        no: 86,
        kunci: 2,
        jenis: "Kesimpulan",
        tanya: "What does the company most likely sell?",
        audio: "q86.mp3",
        pilihan: [
          "Office supplies",
          "Garden tools",
          "Kitchen goods",
          "Sports equipment",
        ],
        bahas:
          "Barang yang dibeli pelanggan adalah “pans” dan “baking dishes”, yaitu perlengkapan dapur.",
        kenapaSalah: [
          "Alat kantor tidak disebut.",
          "Alat berkebun tidak disebut.",
          "",
          "Alat olahraga tidak disebut.",
        ],
      },
      {
        no: 87,
        kunci: 3,
        jenis: "Maksud ucapan",
        tanya:
          'What does the speaker imply when he says, "their truck comes every afternoon at four"?',
        audio: "q87.mp3",
        pilihan: [
          "A second truck is needed each day.",
          "Customers can expect their orders soon.",
          "A loading area is often crowded.",
          "A delivery company is doing its job.",
        ],
        bahas:
          "Truknya datang teratur, tetapi “half of our boxes aren't even sealed yet”. Jadi keterlambatan itu bukan salah perusahaan pengirimannya.",
        kenapaSalah: [
          "Barangnya yang belum siap; jumlah truk bukan masalahnya.",
          "Pesanan justru sering terlambat sampai.",
          "Kepadatan di tempat muat tidak disebut.",
          "",
        ],
      },
      {
        no: 88,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the speaker say about the packing team?",
        audio: "q88.mp3",
        pilihan: [
          "It often works overtime.",
          "It has fewer members now.",
          "It has a new supervisor.",
          "It needs better equipment.",
        ],
        bahas:
          "Tim pengemasan “has lost four people since spring”, jadi anggotanya sekarang lebih sedikit daripada sebelumnya.",
        kenapaSalah: [
          "Tim ini akan dibantu karyawan lain pada siang hari; lembur tidak disebut.",
          "",
          "Tim ini dipimpin Luciana, tetapi dia tidak disebut baru menjabat.",
          "Yang kurang adalah orangnya; peralatannya tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "news report",
    audio: "p4-07.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Good morning. I'm Claire Novak with your local news. After two years of planning, the Riverton Farmers Market opens this Saturday in the old bus station on Canal Street. About forty growers will be selling fruit, vegetables, eggs, and cheese, and every one of them farms within thirty miles of town. Crews spent the summer putting a new roof on the building, so shoppers will stay dry whatever the weather. Hours are eight to one. The parking lot is small, so organizers suggest coming on foot or by bike. And don't eat before you go. Chef Luis Cabrera will be making soup with vegetables from the stalls, and he'll be handing out free bowls of it all morning. Coming up next, the weekend weather.",
      },
    ],
    soal: [
      {
        no: 89,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the speaker say about the sellers?",
        audio: "q89.mp3",
        pilihan: [
          "Some of them run family farms.",
          "Most of them use organic methods.",
          "Some of them sell dairy products.",
          "Many of them helped plan the market.",
        ],
        bahas:
          "Para petani itu menjual “fruit, vegetables, eggs, and cheese”. Keju termasuk produk susu (“dairy products”).",
        kenapaSalah: [
          "Letak pertaniannya disebut, tetapi usaha keluarga tidak.",
          "Cara bertaninya tidak dijelaskan.",
          "",
          "Persiapannya dua tahun, tetapi peran penjual di dalamnya tidak disebut.",
        ],
      },
      {
        no: 90,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the speaker mention about the building?",
        audio: "q90.mp3",
        pilihan: [
          "Its roof was replaced.",
          "Its parking lot was enlarged.",
          "It used to be a school.",
          "It is close to a bus stop.",
        ],
        bahas:
          "Sepanjang musim panas, pekerja “putting a new roof on the building”, jadi atapnya sudah diganti.",
        kenapaSalah: [
          "",
          "Tempat parkirnya disebut kecil, bukan diperluas.",
          "Dulunya terminal bus, bukan sekolah.",
          "Bus disebut karena gedungnya bekas terminal.",
        ],
      },
      {
        no: 91,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What will Luis Cabrera do on Saturday?",
        audio: "q91.mp3",
        pilihan: [
          "Teach a cooking class",
          "Sign copies of a book",
          "Give away some food",
          "Judge a contest",
        ],
        bahas:
          "Luis Cabrera akan memasak sup dan “handing out free bowls of it”, artinya membagikan makanan gratis.",
        kenapaSalah: [
          "Dia memasak untuk dibagikan, bukan untuk mengajar.",
          "Buku tidak disebut.",
          "",
          "Lomba tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "talk",
    audio: "p4-08.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Hi, everyone. I'm Rohan Mehta, and I'm in charge of volunteers for the Lakeside Film Festival. Here's how tonight will work. The doors open at six thirty, and your job is to get people into the right theater quickly. Just look at the color of their tickets. Red is for Theater One, and blue is for Theater Two. Some guests may ask to sit in the front two rows. A television crew is filming from there tonight, so please tell them no politely. Now, several of you have asked whether you'll get to watch anything yourselves. Well, Theater Two has three hundred seats, and we've sold a hundred and eighty tickets. Just wait until the lights go down, and then find a place near the back. Okay, let's hand out the flashlights.",
      },
    ],
    soal: [
      {
        no: 92,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What will the listeners' main task be?",
        audio: "q92.mp3",
        pilihan: [
          "Sending people to the correct room",
          "Selling tickets at the entrance",
          "Saving seats for film actors",
          "Collecting opinions from viewers",
        ],
        bahas:
          "Tugas mereka “get people into the right theater quickly”, yaitu mengarahkan tamu ke ruang yang benar.",
        kenapaSalah: [
          "",
          "Mereka melihat warna tiket, bukan menjualnya.",
          "Dua baris depan dipakai kru televisi, bukan disimpan untuk pemain film.",
          "Meminta pendapat penonton tidak disebut.",
        ],
      },
      {
        no: 93,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the speaker say about the front two rows?",
        audio: "q93.mp3",
        pilihan: [
          "They are set aside for actors.",
          "They will be used by a TV crew.",
          "They are waiting to be repaired.",
          "They cost more than other seats.",
        ],
        bahas:
          "Tamu tidak boleh duduk di sana karena “a television crew is filming from there tonight”.",
        kenapaSalah: [
          "Pemain film tidak disebut.",
          "",
          "Kursi rusak tidak disebut.",
          "Harga kursi tidak dibandingkan.",
        ],
      },
      {
        no: 94,
        kunci: 0,
        jenis: "Maksud ucapan",
        tanya:
          'What does the speaker mean when he says, "we\'ve sold a hundred and eighty tickets"?',
        audio: "q94.mp3",
        pilihan: [
          "The listeners can see a film tonight.",
          "The listeners should expect a large crowd.",
          "The festival needs more advertising.",
          "The festival has met its sales goal.",
        ],
        bahas:
          "Relawan bertanya apakah mereka bisa ikut menonton. Ruangnya punya “three hundred seats”, jadi masih banyak kursi kosong untuk mereka.",
        kenapaSalah: [
          "",
          "Angka itu menunjukkan kursi kosong, bukan ruang yang penuh.",
          "Dia menjawab pertanyaan relawan, bukan membahas promosi.",
          "Target penjualan tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "broadcast and weather forecast",
    audio: "p4-09.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "You're listening to Radio Ninety-Four, and I'm Owen Gallagher. Many of you have been calling about our free summer concert in Hadley Park. There'll be food trucks along the lake, but no chairs on the grass, so you'll want a blanket or two. Now, the concert was supposed to be tonight, but the stage got here late, so we've had to choose another day. Nobody wants to stand in the rain, of course, but the musicians also told us they don't like playing in the heat. So we've picked the coolest day that's expected to stay dry. The music still starts at six. We also have ten pairs of backstage passes to give away. To win one, send us a message with the name of a song you'd like to hear.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Hadley Park Weather Forecast" },
      {
        tipe: "tabel",
        kolom: ["Day", "Conditions", "High"],
        baris: [
          ["Thursday", "Rain", "64°F"],
          ["Friday", "Cloudy", "71°F"],
          ["Saturday", "Partly cloudy", "79°F"],
          ["Sunday", "Sunny", "86°F"],
        ],
      },
    ],
    soal: [
      {
        no: 95,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the speaker suggest bringing to the event?",
        audio: "q95.mp3",
        pilihan: [
          "Something to eat",
          "An umbrella",
          "Extra clothing",
          "Something to sit on",
        ],
        bahas:
          "Di rumput “no chairs”, jadi pengunjung perlu “a blanket or two” untuk alas duduk.",
        kenapaSalah: [
          "Di sana sudah ada truk penjual makanan.",
          "Acaranya dipindah ke hari yang diperkirakan tidak hujan.",
          "Pakaian tambahan tidak disebut.",
          "",
        ],
      },
      {
        no: 96,
        kunci: 1,
        jenis: "Grafik",
        tanya: "Look at the graphic. When will the event take place?",
        audio: "q96.mp3",
        pilihan: ["Thursday", "Friday", "Saturday", "Sunday"],
        bahas:
          "Yang dipilih “the coolest day that's expected to stay dry”. Kamis hujan, dan di antara tiga hari lainnya suhu hari Jumat paling rendah.",
        kenapaSalah: [
          "Paling sejuk, tetapi diperkirakan hujan.",
          "",
          "Tidak hujan, tetapi lebih panas daripada hari Jumat.",
          "Tidak hujan, tetapi paling panas.",
        ],
      },
      {
        no: 97,
        kunci: 2,
        jenis: "Rincian",
        tanya: "How can the listeners try to win a prize?",
        audio: "q97.mp3",
        pilihan: [
          "By answering a question",
          "By sharing a photograph",
          "By requesting a song",
          "By visiting the station",
        ],
        bahas:
          "Untuk menang, pendengar mengirim pesan berisi “the name of a song you'd like to hear”, artinya meminta sebuah lagu.",
        kenapaSalah: [
          "Tidak ada pertanyaan kuis yang harus dijawab.",
          "Foto tidak disebut.",
          "",
          "Cukup mengirim pesan, tidak perlu datang.",
        ],
      },
    ],
  },
  {
    rujukan: "talk and building directory",
    audio: "p4-10.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Welcome to Ostrander Software. I'm Farida Rahman from human resources. We moved into this building only three weeks ago, so if you get lost today, don't feel bad. The rest of us still get lost, too. First, your ID cards. The pictures we took earlier are being printed now, and I'll hand out the cards at around eleven. Until then, someone will have to open the doors for you. Next, please look at the building directory in your folder. You'll each spend the morning with your own department. At noon, we'll all get together again for lunch in the staff lounge. It isn't listed in the directory, but it's easy to find. It's one floor below the accounting department. After lunch, Mr. Sorensen from technical support will set up your laptops.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Building Directory" },
      {
        tipe: "tabel",
        kolom: ["Floor", "Department"],
        baris: [
          ["Floor 2", "Sales"],
          ["Floor 3", "Accounting"],
          ["Floor 4", "Technical Support"],
          ["Floor 5", "Human Resources"],
        ],
      },
    ],
    soal: [
      {
        no: 98,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the speaker say about the building?",
        audio: "q98.mp3",
        pilihan: [
          "The company moved there recently.",
          "The company plans to expand it.",
          "It is shared with other businesses.",
          "It is being renovated.",
        ],
        bahas:
          "Perusahaannya “moved into this building only three weeks ago”, jadi baru saja pindah ke sana.",
        kenapaSalah: [
          "",
          "Rencana memperluas gedung tidak disebut.",
          "Perusahaan lain di gedung itu tidak disebut.",
          "Renovasi tidak disebut.",
        ],
      },
      {
        no: 99,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What will the listeners need help with this morning?",
        audio: "q99.mp3",
        pilihan: [
          "Setting up their laptops",
          "Opening some doors",
          "Filling out some forms",
          "Ordering business cards",
        ],
        bahas:
          "Kartu identitas baru dibagikan sekitar pukul sebelas. Sebelum itu, “someone will have to open the doors for you”, jadi mereka perlu dibantu membuka pintu.",
        kenapaSalah: [
          "Laptop baru disiapkan setelah makan siang, bukan pagi ini.",
          "",
          "Mengisi formulir tidak disebut.",
          "Kartu yang dibahas adalah kartu identitas, bukan kartu nama.",
        ],
      },
      {
        no: 100,
        kunci: 0,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. On which floor will the listeners meet at noon?",
        audio: "q100.mp3",
        pilihan: ["Floor 2", "Floor 3", "Floor 4", "Floor 5"],
        bahas:
          "Mereka makan siang di ruang santai yang letaknya “one floor below the accounting department”. Di daftar, Accounting ada di lantai 3, jadi ruang itu di lantai 2.",
        kenapaSalah: [
          "",
          "Ini lantai Accounting; ruang santainya satu lantai di bawahnya.",
          "Ini lantai Technical Support, tempat asal Mr. Sorensen.",
          "Ini lantai Human Resources, bagian tempat pembicara bekerja.",
        ],
      },
    ],
  },
];

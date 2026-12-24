import type { KelompokBaca } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 2, Reading modul 1: no. 1–35. Tanpa skor: 11–20 dan 31–35.

export const R1: KelompokBaca[] = [
  {
    tugas: "kata",
    paragraf:
      "Honey is one of the few foods that can sit in a cupboard for years without going bad. It [contains] very [little] water, [so] most [bacteria] cannot [grow] in [it]. Honey [is] also [acidic], and [bees] add [an] enzyme that helps protect it from germs. The jar must stay closed, however, because honey pulls moisture from the air, and wet honey can begin to ferment. After some months it may turn thick and grainy. This does not mean that it has spoiled, and setting the jar in warm water will make it smooth again.",
    soal: [
      {
        no: 1,
        bahas:
          "Sesudah subjek “It” (= madu) perlu kata kerja tunggal. Yang mulai dengan cont- dan cocok dengan “very little water” adalah “contains” (mengandung).",
      },
      {
        no: 2,
        bahas:
          "Bakteri tidak bisa tumbuh karena airnya sangat sedikit. Sebelum “water” yang tidak bisa dihitung dipakai “little”: “very little water”.",
      },
      {
        no: 3,
        bahas:
          "Air yang sedikit adalah sebabnya, dan bakteri yang tidak tumbuh adalah akibatnya. Kata hubung dua huruf untuk akibat adalah “so” (jadi).",
      },
      {
        no: 4,
        bahas:
          "Yang bisa tumbuh di makanan dan membuatnya rusak adalah “bacteria” (bakteri). Bentuknya jamak karena didahului “most”.",
      },
      {
        no: 5,
        bahas:
          "Sesudah “cannot” perlu kata kerja dasar. Yang cocok untuk bakteri dan mulai dengan gr- adalah “grow” (tumbuh).",
      },
      {
        no: 6,
        bahas:
          "Bakteri tidak bisa tumbuh di dalam madu. Kata ganti dua huruf untuk “honey” adalah “it”.",
      },
      {
        no: 7,
        bahas:
          "Di antara subjek “Honey” dan kata sifat perlu “to be”. Karena madu tunggal dan kalimatnya fakta umum, dipakai “is”.",
      },
      {
        no: 8,
        bahas:
          "Kalimat ini memberi sebab lain madu tidak cepat rusak. Sifat yang mulai dengan aci- adalah “acidic” (asam).",
      },
      {
        no: 9,
        bahas:
          "Yang membuat madu dan menambahkan enzim adalah lebah: “bees”. Bentuknya jamak karena kata kerjanya “add”, bukan “adds”.",
      },
      {
        no: 10,
        bahas:
          "Sebelum “enzyme”, kata benda tunggal yang dimulai bunyi vokal, dipakai “an”.",
      },
    ],
  },
  {
    tugas: "kata",
    tanpaSkor: true,
    paragraf:
      "A paper road map is easy to open but surprisingly hard to fold up again. Many [people] start [with] the [wrong] crease, [and] the [mistake] makes [every] later [step] harder. [Because] each [crease] can [point] up or down, a large map can be folded in thousands of ways, but only one of them matches the original. After much use, the paper also grows soft and no longer shows which way each line should go. The best method is to look closely at the creases before you open the map.",
    soal: [
      {
        no: 11,
        bahas:
          "Yang melipat peta adalah orang. Sesudah “Many” perlu kata benda jamak, dan yang mulai dengan peo- adalah “people”.",
      },
      {
        no: 12,
        bahas:
          "“Start with” berarti memulai dengan sesuatu. Kata depan yang mulai dengan wi- di sini adalah “with”.",
      },
      {
        no: 13,
        bahas:
          "Kalimat ini menyebut sebuah kesalahan, jadi lipatan yang dipilih pertama adalah lipatan yang salah: “the wrong crease”.",
      },
      {
        no: 14,
        bahas:
          "Kata ini menghubungkan dua kalimat yang sejalan: orang mulai dengan lipatan yang salah, lalu akibatnya disebut. Kata hubungnya “and”.",
      },
      {
        no: 15,
        bahas:
          "Memulai dengan “the wrong crease” adalah sebuah kesalahan. Kata yang mulai dengan mis- adalah “mistake”.",
      },
      {
        no: 16,
        bahas:
          "Kata ini diikuti kata benda tunggal dan berarti setiap: “every later step” = setiap langkah berikutnya.",
      },
      {
        no: 17,
        bahas:
          "Melipat peta dikerjakan tahap demi tahap. Yang menjadi lebih sulit adalah tiap langkahnya: “step”.",
      },
      {
        no: 18,
        bahas:
          "Lipatan yang bisa ditekuk ke dua arah adalah sebab adanya ribuan cara. Kata untuk sebab yang mulai dengan bec- adalah “because”.",
      },
      {
        no: 19,
        bahas:
          "Kata “crease” (garis lipatan) sudah muncul di kalimat sebelumnya. Bentuknya tunggal karena didahului “each”.",
      },
      {
        no: 20,
        bahas:
          "Sesudah “can” perlu kata kerja dasar. Kata yang mulai dengan po- dan cocok dengan “up or down” adalah “point”: garis lipatan bisa mengarah ke atas atau ke bawah.",
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      {
        tipe: "pesan",
        oleh: "Thistlewood Dental",
        jam: "9:05 a.m.",
        teks: "Hi, Velma. We look forward to seeing you for your cleaning on Thursday, May 8, at 10:30 a.m. As in November, you will see Dr. Quade, and the visit will take about 45 minutes.",
      },
      {
        tipe: "pesan",
        oleh: "Thistlewood Dental",
        jam: "9:06 a.m.",
        teks: "The lot behind our building, where you parked last time, is closed for repairs until June, so please use the garage on Fifth Street. From there, it is a short walk to our usual entrance. Show us your garage ticket, and we will pay for the first hour.",
      },
      {
        tipe: "pesan",
        oleh: "Thistlewood Dental",
        jam: "9:07 a.m.",
        teks: "If you plan to be here, reply YES. To cancel, reply NO, and to choose another time, reply TIME. Reply COST to see what you will pay. This is an automatic number, and we cannot read any other answer. For directions, call the front desk at 555-0126 before 5:00 p.m.",
      },
    ],
    soal: [
      {
        no: 21,
        kunci: 1,
        tanya: "What will be different from Velma's last visit?",
        pilihan: [
          "The dentist she will see",
          "The place where she parks",
          "The length of the visit",
          "The entrance she will use",
        ],
        bukti:
          "The lot behind our building, where you parked last time, is closed for repairs until June, so please use the garage on Fifth Street.",
        bahas:
          "Tempat parkir yang dipakai Velma “last time” sedang ditutup, jadi kali ini ia harus memakai “the garage on Fifth Street”. Hal lain masih sama seperti bulan November.",
        kenapaSalah: [
          "Dokternya sama seperti kunjungan November, yaitu Dr. Quade.",
          "",
          "Lamanya tetap sekitar 45 menit, sama seperti bulan November.",
          "Pintunya tetap yang biasa: “our usual entrance”.",
        ],
      },
      {
        no: 22,
        kunci: 0,
        tanya: "What can Velma do only by phone?",
        pilihan: [
          "Get directions",
          "Cancel her visit",
          "Choose another time",
          "Find out the cost",
        ],
        bukti:
          "For directions, call the front desk at 555-0126 before 5:00 p.m.",
        bahas:
          "Nomor ini hanya bisa membaca balasan YES, NO, TIME, dan COST. Petunjuk jalan tidak termasuk, jadi Velma harus menelepon: “For directions, call the front desk”.",
        kenapaSalah: [
          "",
          "Untuk membatalkan, Velma cukup membalas NO.",
          "Untuk memilih waktu lain, Velma cukup membalas TIME.",
          "Untuk melihat biayanya, Velma cukup membalas COST.",
        ],
      },
    ],
  },
  {
    tugas: "harian",
    teks: [
      { tipe: "judul", teks: "Elkhorn Valley Rail" },
      { tipe: "judul", teks: "Bringing Bags on the Train" },
      {
        tipe: "tabel",
        kolom: ["Item", "Longest side", "Weight limit", "Where it goes"],
        baris: [
          ["Small bag", "16 in.", "20 lb.", "Under your seat"],
          ["Suitcase", "28 in.", "50 lb.", "Luggage rack"],
          ["Folded bicycle", "36 in.", "40 lb.", "Luggage rack"],
          ["Guitar", "45 in.", "20 lb.", "Overhead shelf"],
          ["Skis", "80 in.", "30 lb.", "Baggage car"],
        ],
      },
      {
        tipe: "daftar",
        isi: [
          "Each passenger may bring one small bag and one suitcase for free. A second suitcase is $10, and a third is $15. No one may bring more than three suitcases.",
          "A bag that is over either limit for a small bag counts as a suitcase.",
          "Skis, guitars, and folded bicycles travel free, but each must be in a case or cover.",
          "Hand in items for the baggage car at the station desk 30 minutes before the train leaves.",
          "Every item must travel in the place shown in the table. Sunday trains have a baggage car but no overhead shelves.",
        ],
      },
    ],
    soal: [
      {
        no: 23,
        kunci: 0,
        tanya:
          "Where should a passenger put a 20-inch bag that weighs 15 pounds?",
        pilihan: [
          "On the luggage rack",
          "Under the seat",
          "On the overhead shelf",
          "In the baggage car",
        ],
        bukti:
          "A bag that is over either limit for a small bag counts as a suitcase.",
        bahas:
          "Beratnya masih boleh untuk tas kecil, tetapi panjangnya 20 inci, lebih dari “16 in.”. Karena melewati salah satu batas, tas itu “counts as a suitcase”, dan tempat koper adalah “Luggage rack”.",
        kenapaSalah: [
          "",
          "Tempat ini untuk tas kecil, yang panjangnya paling banyak 16 inci.",
          "Di tabel, tempat ini untuk gitar.",
          "Di tabel, tempat ini untuk ski.",
        ],
      },
      {
        no: 24,
        kunci: 1,
        tanya: "Which item cannot be taken on a Sunday train?",
        pilihan: [
          "A pair of skis in a case",
          "A guitar in a case",
          "A folded bicycle in a cover",
          "A 26-inch suitcase",
        ],
        bukti: "Sunday trains have a baggage car but no overhead shelves.",
        bahas:
          "Kereta hari Minggu “have … no overhead shelves”. Di tabel, barang yang harus ditaruh di “Overhead shelf” hanya gitar, dan barang tidak boleh ditaruh di tempat lain.",
        kenapaSalah: [
          "Ski masuk gerbong bagasi, dan kereta hari Minggu tetap punya gerbong itu.",
          "",
          "Sepeda lipat ditaruh di rak bagasi, jadi tetap boleh dibawa.",
          "Panjangnya masih di bawah batas 28 inci, dan koper ditaruh di rak bagasi.",
        ],
      },
      {
        no: 25,
        kunci: 3,
        tanya:
          "How much does it cost to bring one small bag and three suitcases?",
        pilihan: ["$10", "$15", "$20", "$25"],
        bukti: "A second suitcase is $10, and a third is $15.",
        bahas:
          "Satu tas kecil dan satu koper gratis. Koper kedua $10 dan koper ketiga $15, jadi semuanya $25.",
        kenapaSalah: [
          "Ini biaya koper kedua saja; koper ketiga belum dihitung.",
          "Ini biaya koper ketiga saja; koper kedua belum dihitung.",
          "Koper ketiga biayanya $15, bukan $10 seperti koper kedua.",
          "",
        ],
      },
    ],
  },
  {
    tugas: "akademik",
    judul: "A Drawer Full of Cards",
    paragraf: [
      "For much of the nineteenth century, a library's list of its holdings was usually a printed book. Copies could be sent to readers in other towns, but the list began to go out of date as soon as it left the press. New titles were squeezed into the margins or gathered in extra volumes, so a reader might have to check several lists to find one work.",
      "Cards solved this problem. Each book had its own slip of stiff, long-lasting paper, so an entry could be added or removed at any time. Most American libraries adopted cards of one size, and a metal rod that ran through the bottom of each drawer kept them in order. Some library schools taught a special handwriting that was easy to read. However, readers in other towns could no longer be sent the list and had to visit the library.",
      "In 1901 the Library of Congress began selling printed copies of its cards. Librarians in small towns no longer had to write out an entry for each popular book, although a new title might sit in a back room until its card came. Even computers did not end the system at once. In the 1970s, a center in Ohio used one to print cards for many libraries. Only later did catalogs on screens make the drawers unnecessary.",
    ],
    soal: [
      {
        no: 26,
        kunci: 3,
        tanya:
          "According to paragraph 1, why might a reader need to look in more than one list?",
        pilihan: [
          "The lists were divided by subject.",
          "Each town made a list of its own.",
          "Notes in the margins were hard to read.",
          "Newer books were listed separately.",
        ],
        bukti:
          "New titles were squeezed into the margins or gathered in extra volumes, so a reader might have to check several lists to find one work.",
        bahas:
          "Judul baru sering “gathered in extra volumes”, jadi tidak ada di daftar utamanya. Karena itu pembaca mungkin harus memeriksa beberapa daftar untuk mencari satu buku.",
        kenapaSalah: [
          "Bacaan tidak menyebut daftar yang dibagi menurut subjek.",
          "Kota lain disebut karena salinan daftarnya bisa dikirim ke sana, bukan karena membuat daftar sendiri.",
          "Judul baru memang diselipkan di pinggir halaman, tetapi tidak disebut sulit dibaca.",
          "",
        ],
      },
      {
        no: 27,
        kunci: 1,
        tanya: 'The word "ran" in paragraph 2 is closest in meaning to',
        pilihan: ["managed", "extended", "functioned", "hurried"],
        bukti: "a metal rod that ran through the bottom of each drawer",
        bahas:
          "Subjeknya “a metal rod” (batang besi), yang terpasang dari satu ujung laci ke ujung lainnya. Jadi “ran through” di sini berarti memanjang (extended).",
        kenapaSalah: [
          "Ini arti “ran” untuk mengurus tempat, misalnya perpustakaan, sedangkan subjeknya sebuah batang besi.",
          "",
          "Ini arti “ran” untuk mesin yang bekerja, dan tidak cocok dengan “through the bottom of each drawer”.",
          "Ini arti “ran” untuk orang yang bergerak cepat, sedangkan batang besi itu diam.",
        ],
      },
      {
        no: 28,
        kunci: 0,
        tanya:
          "According to paragraph 2, what was a disadvantage of the cards?",
        pilihan: [
          "They had to be used at the library.",
          "They were easily put in the wrong order.",
          "They were difficult to read.",
          "They wore out after a few years.",
        ],
        bukti:
          "readers in other towns could no longer be sent the list and had to visit the library",
        bahas:
          "Daftar yang dicetak bisa dikirim ke kota lain, tetapi kartu tidak: pembaca di sana “had to visit the library”. Jadi kekurangannya, kartu hanya bisa dipakai di perpustakaan.",
        kenapaSalah: [
          "",
          "Batang besi di dasar laci justru menjaga urutan kartunya.",
          "Tulisan khusus diajarkan, dan tulisan itu mudah dibaca.",
          "Kertasnya justru tahan lama: “stiff, long-lasting paper”.",
        ],
      },
      {
        no: 29,
        kunci: 3,
        tanya:
          "According to paragraph 3, what sometimes happened to new books in small towns after 1901?",
        pilihan: [
          "They got a handwritten card at first.",
          "They came with a printed card inside.",
          "They were sent to the Library of Congress.",
          "They were kept aside until a card came.",
        ],
        bukti: "a new title might sit in a back room until its card came",
        bahas:
          "Buku baru kadang “might sit in a back room until its card came”. Artinya, buku itu disimpan dulu sampai kartu cetaknya datang.",
        kenapaSalah: [
          "Pustakawan tidak perlu lagi menulis kartunya sendiri; mereka menunggu kartu cetak.",
          "Kartunya datang terpisah dan kadang lebih lambat daripada bukunya.",
          "Yang dikirim adalah kartu dari Library of Congress, bukan buku ke sana.",
          "",
        ],
      },
      {
        no: 30,
        kunci: 2,
        tanya:
          "What does paragraph 3 say about the use of a computer in the 1970s?",
        pilihan: [
          "It made the drawers unnecessary.",
          "It let readers search on a screen.",
          "It supplied libraries with cards.",
          "It kept track of borrowed books.",
        ],
        bukti:
          "In the 1970s, a center in Ohio used one to print cards for many libraries.",
        bahas:
          "Kata “one” menunjuk ke komputer, dan pada 1970-an komputer itu dipakai “to print cards for many libraries”. Jadi komputer justru dipakai untuk membuat kartu, belum menggantikannya.",
        kenapaSalah: [
          "Saat itu laci masih dipakai; laci menjadi tidak diperlukan sesudah masa itu: “Only later”.",
          "Katalog di layar juga baru datang sesudah masa itu.",
          "",
          "Yang dibahas adalah daftar koleksi; catatan peminjaman tidak disebut.",
        ],
      },
    ],
  },
  {
    tugas: "akademik",
    tanpaSkor: true,
    judul: "Conversations in Light",
    paragraf: [
      "On a summer evening in eastern North America, several kinds of fireflies may share the same backyard. To a person, their flashes look much alike. To the insects, which are actually beetles, each kind has its own rhythm. Males of one common species draw a rising curve shaped like the letter J, then go dark for several seconds. Others give a quick series of flashes near the treetops or one long glow close to the ground.",
      "The females of many species stay in the grass and watch. When one sees the right pattern, she does not answer immediately. She waits for a fixed interval and then flashes once, turning the end of her body, which holds her light, toward the male. It is largely the pause that tells him he has found his own kind. An answer that comes too early or too late is usually ignored.",
      "The system can also be turned against its users. Females of another group of fireflies imitate the answers of smaller species, and a male that lands beside one expecting a mate may be eaten. She gains more than a meal: his body contains bitter chemicals that help protect her from her own enemies. These females do not always need to signal, either. Some steal males already caught in spiders' webs.",
    ],
    soal: [
      {
        no: 31,
        kunci: 3,
        tanya:
          "According to paragraph 1, where do some males give a quick series of flashes?",
        pilihan: [
          "Close to the ground",
          "Down in the grass",
          "Over a pond or stream",
          "High up in the trees",
        ],
        bukti: "Others give a quick series of flashes near the treetops",
        bahas:
          "Bacaan menyebut “a quick series of flashes near the treetops”. “Treetops” adalah puncak pohon, jadi tempatnya tinggi di pepohonan.",
        kenapaSalah: [
          "Yang di dekat tanah adalah jantan dengan satu cahaya panjang (“one long glow”).",
          "Yang tinggal di rumput adalah betinanya, dan itu dibahas di paragraf kedua.",
          "Bacaan tidak menyebut kolam atau sungai.",
          "",
        ],
      },
      {
        no: 32,
        kunci: 2,
        tanya: 'The word "draw" in paragraph 1 is closest in meaning to',
        pilihan: ["attract", "pull", "trace", "choose"],
        bukti:
          "Males of one common species draw a rising curve shaped like the letter J",
        bahas:
          "Yang dibuat adalah “a rising curve shaped like the letter J”, yaitu sebuah garis cahaya di udara. Jadi “draw” berarti membuat bentuk garis (trace).",
        kenapaSalah: [
          "Ini arti “draw” untuk memikat, tetapi objeknya di sini sebuah garis, bukan betina.",
          "Ini arti “draw” untuk menarik benda, sedangkan garis cahaya tidak ditarik.",
          "",
          "Ini arti “draw” untuk mengambil kartu atau undian, dan tidak cocok dengan sebuah garis.",
        ],
      },
      {
        no: 33,
        kunci: 2,
        tanya: 'What does "one" in paragraph 2 refer to?',
        pilihan: ["A male", "A person", "A female", "A species"],
        bukti:
          "When one sees the right pattern, she does not answer immediately.",
        bahas:
          "Kalimat sebelumnya membahas “the females of many species”, yang diam di rumput dan mengamati. “One” adalah salah satu dari mereka, dan kata “she” sesudahnya juga menunjuk ke betina itu.",
        kenapaSalah: [
          "Jantan adalah yang membuat polanya, bukan yang melihatnya dari rumput.",
          "Orang yang melihat kilatannya disebut di paragraf pertama, bukan di sini.",
          "",
          "“Species” hanya menerangkan betinanya, dan tidak cocok dengan kata “she”.",
        ],
      },
      {
        no: 34,
        kunci: 0,
        tanya:
          "According to paragraph 2, what does a female do when she answers a male?",
        pilihan: [
          "She points her light at him.",
          "She repeats the pattern he made.",
          "She flashes several times in a row.",
          "She climbs to the top of the grass.",
        ],
        bukti:
          "then flashes once, turning the end of her body, which holds her light, toward the male",
        bahas:
          "Saat menjawab, betina memutar ujung tubuhnya, “which holds her light, toward the male”. Jadi cahayanya diarahkan ke jantan.",
        kenapaSalah: [
          "",
          "Jawabannya hanya satu kilatan setelah jeda, bukan tiruan pola jantan.",
          "Betinanya hanya menyala satu kali: “flashes once”.",
          "Betinanya memang di rumput, tetapi tidak disebut memanjat; yang bergerak hanya ujung tubuhnya.",
        ],
      },
      {
        no: 35,
        kunci: 0,
        tanya: "Why does the author mention spiders' webs in paragraph 3?",
        pilihan: [
          "To show another way females get food",
          "To show how spiders use the males' light",
          "To show what danger the chemicals prevent",
          "To show why males stay out of the grass",
        ],
        bukti: "Some steal males already caught in spiders' webs.",
        bahas:
          "Betina ini biasanya memancing jantan dengan sinyal palsu, tetapi “do not always need to signal”. Sebagian mencuri jantan yang sudah tersangkut di jaring laba-laba, jadi jaring itu disebut sebagai cara lain mendapat makanan.",
        kenapaSalah: [
          "",
          "Yang memakai cahaya untuk berburu adalah kunang-kunang betina, bukan laba-laba.",
          "Zat pahit itu melindungi betina dari musuhnya, tetapi jaring disebut sebagai tempat ia mencuri jantan.",
          "Jantan di paragraf ini justru turun ke dekat betina untuk mencari pasangan.",
        ],
      },
    ],
  },
];

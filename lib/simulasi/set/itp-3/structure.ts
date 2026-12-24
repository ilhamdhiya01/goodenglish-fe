import type { SoalRumpang, SoalSalah } from "@/lib/simulasi/simulasi.types";

export const STRUCTURE: (SoalRumpang | SoalSalah)[] = [
  {
    no: 1,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Klausa",
    bahas:
      'Kata kerja "weighs" dan "is" sudah ada, tetapi subjeknya belum. Yang kurang hanya frasa benda "the bee hummingbird".',
    kalimat:
      "Native to Cuba, ___ weighs only about two grams and is the smallest bird in the world.",
    pilihan: [
      "the bee hummingbird, which",
      "because the bee hummingbird",
      "it is the bee hummingbird",
      "the bee hummingbird",
    ],
    kenapaSalah: [
      '"Which" membuat anak kalimat, sehingga kalimat utamanya tidak punya kata kerja.',
      '"Because" membuat anak kalimat, sehingga kalimat utamanya hilang.',
      '"It is" menambah kata kerja yang bertabrakan dengan "weighs".',
      "",
    ],
  },
  {
    no: 2,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Kata hubung",
    bahas:
      '"No sooner" berpasangan dengan "than". Artinya, begitu jalur telegraf selesai, Pony Express langsung berhenti.',
    kalimat:
      "The telegraph line to California had no sooner been completed in 1861 ___ the Pony Express, which carried mail on horseback, went out of business.",
    pilihan: ["when", "than", "then", "that"],
    kenapaSalah: [
      '"When" berpasangan dengan "hardly" atau "scarcely", bukan "no sooner".',
      "",
      '"Then" kata keterangan, tidak bisa menyambung dua klausa ini.',
      '"That" bukan pasangan "no sooner".',
    ],
  },
  {
    no: 3,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Setelah "twice", perbandingannya memakai pola "as + kata sifat + as". Jadi yang lengkap adalah "as heavy as".',
    kalimat:
      "Gold is an extremely dense metal, and a cube of it is more than twice ___ a cube of iron of the same size.",
    pilihan: ["heavy as", "as heavy", "as heavy as", "as heavy than"],
    kenapaSalah: [
      '"As" yang pertama, sebelum "heavy", belum ada.',
      '"As" yang kedua, sebelum benda pembandingnya, belum ada.',
      "",
      '"As heavy" berpasangan dengan "as", bukan "than".',
    ],
  },
  {
    no: 4,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Klausa",
    bahas:
      'Klausa di antara dua koma menerangkan "The Bering Land Bridge". Hewan mencapai Amerika Utara dengan menyeberanginya, jadi dibutuhkan kata depan dan kata penyambung: "across which".',
    kalimat:
      "The Bering Land Bridge, ___ mammoths and other large mammals reached North America from Asia, now lies beneath shallow seas.",
    pilihan: ["which", "across which", "across it", "across that"],
    kenapaSalah: [
      'Klausanya sudah punya subjek dan objek, jadi "which" perlu kata depan.',
      "",
      '"It" tidak bisa menyambung anak kalimat ke kata benda.',
      '"That" sebagai penyambung tidak bisa dipakai setelah kata depan.',
    ],
  },
  {
    no: 5,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Kata hubung",
    bahas:
      'Setelah tempat kosong ada klausa lengkap "enough rain has fallen". "Once" berarti "begitu" atau "setelah", dan bisa diikuti klausa.',
    kalimat:
      "The seeds of many desert plants can lie dormant for years but sprout quickly ___ enough rain has fallen.",
    pilihan: ["once", "until", "upon", "afterward"],
    kenapaSalah: [
      "",
      '"Until" berarti "sampai", padahal biji baru tumbuh setelah hujan turun.',
      '"Upon" diikuti kata benda atau bentuk -ing, bukan klausa.',
      '"Afterward" kata keterangan, tidak bisa menyambung dua klausa.',
    ],
  },
  {
    no: 6,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Susunan kata",
    bahas:
      'Untuk menekankan pelakunya, susunannya "It was + orang + who + kata kerja". Artinya "Clyde Tombaugh-lah yang menemukan Pluto".',
    kalimat:
      "It was ___ Pluto in 1930 while comparing photographs taken at an observatory in Arizona.",
    pilihan: [
      "Clyde Tombaugh discovered",
      "Clyde Tombaugh who discovered",
      "who discovered Clyde Tombaugh",
      "discovered by Clyde Tombaugh",
    ],
    kenapaSalah: [
      '"Who" belum ada, jadi "was" dan "discovered" bertabrakan.',
      "",
      'Nama orangnya harus berada sebelum "who", bukan sesudah "discovered".',
      'Dalam bentuk pasif ini "Pluto" tidak punya tempat di kalimat.',
    ],
  },
  {
    no: 7,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Kata hubung",
    bahas:
      'Sebelum koma pertama hanya ada frasa benda "most other metals", dan isinya berlawanan dengan "mercury". Kata depan yang menyatakan perbedaan adalah "Unlike".',
    kalimat:
      "___ most other metals, which are solid at room temperature, mercury is a liquid that flows easily.",
    pilihan: ["Unlike", "Whereas", "Even though", "Conversely"],
    kenapaSalah: [
      "",
      '"Whereas" butuh klausa, padahal "most other metals" tidak punya kata kerja.',
      '"Even though" harus diikuti subjek dan kata kerja.',
      '"Conversely" kata keterangan, tidak bisa menyambung frasa benda.',
    ],
  },
  {
    no: 8,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Klausa",
    bahas:
      'Kata kerja utamanya sudah ada, yaitu "wrote". Di antara dua koma cukup frasa benda yang menjelaskan siapa "Gwendolyn Brooks".',
    kalimat:
      "Gwendolyn Brooks, ___ to win a Pulitzer Prize, wrote many poems about everyday life in Chicago.",
    pilihan: [
      "the first African American",
      "who the first African American",
      "was the first African American",
      "she was the first African American",
    ],
    kenapaSalah: [
      "",
      'Setelah "who" belum ada kata kerja "was".',
      '"Was" bertabrakan dengan kata kerja utama "wrote".',
      "Ini kalimat lengkap, jadi tidak bisa disisipkan hanya dengan koma.",
    ],
  },
  {
    no: 9,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Isi daftar harus sejajar. Tiga isi pertama memakai "to", yaitu "to breathe", "to lift", dan "to greet", jadi yang terakhir "to carry".',
    kalimat:
      "An elephant uses its trunk to breathe, to lift heavy objects, to greet other elephants, and ___ water to its mouth.",
    pilihan: ["carrying", "carries", "to carry", "for carrying"],
    kenapaSalah: [
      'Bentuk -ing tidak sejajar dengan "to breathe" dan "to lift".',
      'Bentuk ini tidak sejajar dengan isi daftar yang memakai "to".',
      "",
      '"For" + -ing tidak sejajar dengan isi daftar yang lain.',
    ],
  },
  {
    no: 10,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Kata hubung",
    bahas:
      '"Rather than" berarti "bukan" atau "alih-alih", dan menyambung dua hal yang sejajar: "ordinary farmworkers" dan "celebrities or political leaders".',
    kalimat:
      "The photographs that made Dorothea Lange famous in the 1930s show ordinary farmworkers ___ celebrities or political leaders.",
    pilihan: ["as opposed", "other than", "on the contrary", "rather than"],
    kenapaSalah: [
      '"As opposed" harus diikuti "to" sebelum kata benda.',
      '"Other than" berarti "selain", padahal buruh tani bukan bagian dari "celebrities".',
      '"On the contrary" kata keterangan, tidak bisa menyambung dua frasa benda.',
      "",
    ],
  },
  {
    no: 11,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Klausa",
    bahas:
      'Kata kerja "arrived" milik klausa "the first settlers". Kalimat utamanya belum ada, dan "It is believed that" mengisinya, artinya "diyakini bahwa".',
    kalimat:
      "___ the first settlers of Hawaii arrived in large canoes from other islands in Polynesia.",
    pilihan: [
      "The belief that",
      "It is believed that",
      "Believing that",
      "What is believed that",
    ],
    kenapaSalah: [
      '"The belief" menjadi subjek yang tidak punya kata kerja.',
      "",
      '"Believing" bukan kata kerja utama, jadi kalimatnya tidak lengkap.',
      '"What" tidak bisa menggantikan "It" sebagai subjek di pola ini.',
    ],
  },
  {
    no: 12,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Susunan kata",
    bahas:
      '"Enough" diletakkan sesudah kata sifat, lalu diikuti "to + kata kerja". Jadi susunannya "strong enough to snatch".',
    kalimat:
      "The talons of the harpy eagle are ___ monkeys and sloths from the treetops of South American rain forests.",
    pilihan: [
      "enough strong to snatch",
      "so strong to snatch",
      "strong enough snatching",
      "strong enough to snatch",
    ],
    kenapaSalah: [
      '"Enough" harus berada sesudah kata sifat "strong".',
      '"So strong" berpasangan dengan "that", bukan langsung "to".',
      'Setelah "strong enough" dipakai "to + kata kerja", bukan -ing.',
      "",
    ],
  },
  {
    no: 13,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Klausa",
    bahas:
      'Kalimat utamanya sudah lengkap sebelum koma. Akibat dari gerakan "glaciers" bisa ditambahkan dengan bentuk -ing: "carving", artinya "sehingga mengukir".',
    kalimat:
      "Glaciers flow slowly downhill under their own weight, ___ broad, U-shaped valleys out of the rock beneath them.",
    pilihan: ["carving", "carve", "they carve", "and carving"],
    kenapaSalah: [
      "",
      '"Carve" menjadi kata kerja utama kedua tanpa penghubung.',
      "Ini kalimat baru, jadi tidak bisa disambung hanya dengan koma.",
      '"And" membutuhkan bentuk yang sejajar dengan "flow", bukan -ing.',
    ],
  },
  {
    no: 14,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Kalau "So + kata sifat" diletakkan di awal kalimat, susunannya dibalik. "Was" berada sebelum subjek "the 1883 eruption of Krakatau".',
    kalimat:
      "So loud ___ that people heard it on an island nearly 5,000 kilometers away.",
    pilihan: [
      "the 1883 eruption of Krakatau was",
      "was it the 1883 eruption of Krakatau",
      "was the 1883 eruption of Krakatau",
      "the 1883 eruption of Krakatau",
    ],
    kenapaSalah: [
      'Susunannya belum dibalik setelah "So loud".',
      '"It" membuat subjeknya ganda.',
      "",
      "Kalimat utamanya jadi tidak punya kata kerja.",
    ],
  },
  {
    no: 15,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Kata hubung",
    bahas:
      'Setelah tempat kosong ada klausa lengkap "their forelimbs have developed". "In that" berarti "dalam hal bahwa" dan menjelaskan letak perbedaannya setelah "differ".',
    kalimat:
      "Bats differ from all other mammals ___ their forelimbs have developed into wings capable of true, powered flight.",
    pilihan: ["as well as", "despite", "in that", "due to"],
    kenapaSalah: [
      '"As well as" menambahkan hal yang sejajar, bukan menyambung klausa ini.',
      '"Despite" diikuti kata benda, bukan klausa.',
      "",
      '"Due to" diikuti kata benda, bukan klausa.',
    ],
  },
  {
    no: 16,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata depan",
    bahas:
      'Sebelum frasa benda "his experiments" dipakai "In addition to", artinya "selain". "In addition" tanpa "to" berarti "selain itu" dan berdiri sendiri.',
    kalimat:
      "[In addition] his experiments with electricity, Benjamin Franklin [helped] establish [one of] the first lending libraries [in] North America.",
    betul: "In addition to",
  },
  {
    no: 17,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Kata benda "symbol" diterangkan kata sifat "chemical". "Chemist" berarti orang, yaitu ahli kimia.',
    kalimat:
      "The [chemist] symbol for lead, Pb, [comes] from plumbum, the Latin word [from which] the English word plumber is [also] derived.",
    betul: "chemical",
  },
  {
    no: 18,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata kerja",
    bahas:
      'Udara itu naik sendiri dan tidak ada objeknya, jadi dipakai "rises". "Raise" berarti "menaikkan" dan harus diikuti objek.',
    kalimat:
      "Air [that] has been heated by the ground [raises] because it is [less] dense than the cooler air [above] it.",
    betul: "rises",
  },
  {
    no: 19,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata depan",
    bahas:
      'Untuk menyebut jasa seseorang, polanya "be credited with + -ing". Jadi yang benar "credited with inventing".',
    kalimat:
      "Edgar Allan Poe, [whose] tales of mystery remain popular, is often credited [to] inventing [the] modern detective story [in] the 1840s.",
    betul: "with",
  },
  {
    no: 20,
    tipe: "salah",
    kunci: 2,
    jenis: "Bentuk kata",
    bahas:
      'Setelah "stayed" dipakai "alive", yang berarti "tetap hidup". "Live" sebagai kata sifat hanya dipakai sebelum kata benda, misalnya "live bacteria".',
    kalimat:
      "Some bacteria [found] deep below the seafloor [may] have stayed [live] for millions of years [despite] having very little food.",
    betul: "alive",
  },
  {
    no: 21,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata kerja",
    bahas:
      'Subjeknya "The novels", dan novel itu dibaca, bukan membaca. Setelah "are" dipakai bentuk pasif "read".',
    kalimat:
      "The novels of Willa Cather, [several] of which [portray] life [on] the Great Plains, are still widely [reading] today.",
    betul: "read",
  },
  {
    no: 22,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata benda",
    bahas:
      'Setelah "every" dipakai kata benda tunggal, walaupun artinya "semua". Jadi yang benar "every mammal".',
    kalimat:
      "[Almost] every [mammals], from the mouse to the whale, [has] exactly seven bones [in] its neck.",
    betul: "mammal",
  },
  {
    no: 23,
    tipe: "salah",
    kunci: 2,
    jenis: "Bentuk kata",
    bahas:
      'Kata ini menerangkan "gas" dan berpasangan dengan "than", jadi dibutuhkan kata sifat perbandingan "safer". "Safety" adalah kata benda.',
    kalimat:
      "[Because] it does not [burn], helium is a much [safety] gas for filling airships and balloons [than] hydrogen.",
    betul: "safer",
  },
  {
    no: 24,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata depan",
    bahas:
      'Pertentangannya sudah dinyatakan oleh "Although", jadi "but" tidak boleh ditambahkan lagi. Cukup "much".',
    kalimat:
      "Although the Dead Sea Scrolls [were] hidden [in] caves for nearly two thousand years, [but much] of the writing on them can [still] be read.",
    betul: "much",
  },
  {
    no: 25,
    tipe: "salah",
    kunci: 3,
    jenis: "Bentuk kata",
    bahas:
      'Yang dimaksud jarak yang "cukup besar", jadi "considerable". "Considerate" berarti "tenggang rasa" dan dipakai untuk orang.',
    kalimat:
      "The Panama Canal, [which] opened [in] 1914, shortened the sea voyage [between] New York and San Francisco by a [considerate] distance.",
    betul: "considerable",
  },
  {
    no: 26,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata kerja",
    bahas:
      'Kata kerja setelah "fail" memakai "to + kata kerja dasar", jadi "fail to recognize". Artinya burung itu tidak mengenali telur asing tersebut.',
    kalimat:
      "The common cuckoo [lays] its eggs in the nests [of] other birds, [which] often fail [recognizing] the eggs as foreign.",
    betul: "to recognize",
  },
  {
    no: 27,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata benda",
    bahas:
      'Kata ini berdiri sendiri sebagai subjek "form" dan menggantikan "other igneous rocks", jadi bentuknya "others". "Other" harus diikuti kata benda.',
    kalimat:
      "[Some] igneous rocks form [when] magma cools slowly [beneath] the surface, while [other] form from lava that has erupted.",
    betul: "others",
  },
  {
    no: 28,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata benda",
    bahas:
      '"A number of" berarti "sejumlah" dan cocok dengan kata kerja jamak "have argued". "The number of" berarti "jumlah" dan memakai kata kerja tunggal.',
    kalimat:
      "[The number] of scholars have argued that the Homeric epics [were] recited from memory [long] before they were [written] down.",
    betul: "A number",
  },
  {
    no: 29,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata kerja",
    bahas:
      'Setelah "there", kata kerja mengikuti kata benda sesudahnya. "Many animals" jamak, jadi dipakai "are".',
    kalimat:
      "In the deep ocean, [where] sunlight never reaches, there [is] many animals [that] produce [their] own light.",
    betul: "are",
  },
  {
    no: 30,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Yang dimaksud "hampir semua", jadi "all" diterangkan kata keterangan "Nearly". "Near" berarti "dekat".',
    kalimat:
      "[Near] all of Earth's liquid fresh water [is stored] underground in layers of rock and sediment, not [in] the lakes and rivers [that] people can see.",
    betul: "Nearly",
  },
  {
    no: 31,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata kerja",
    bahas:
      'Seluruh bagian sebelum "involves" adalah subjek. Kata kerja dasar tidak bisa menjadi subjek, jadi dipakai bentuk -ing, "Determining".',
    kalimat:
      "[Determine] the age of an ancient volcanic rock often [involves] measuring how much of [its] potassium has [changed] into argon.",
    betul: "Determining",
  },
  {
    no: 32,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata depan",
    bahas:
      'Polanya "prevent + benda + from + -ing", jadi "prevent a duck\'s feathers from soaking up water".',
    kalimat:
      "Oil [that] comes from a gland near the tail [helps] prevent a duck's feathers [of] soaking up water while the bird [swims].",
    betul: "from",
  },
  {
    no: 33,
    tipe: "salah",
    kunci: 3,
    jenis: "Bentuk kata",
    bahas:
      'Yang dimaksud "bekerja keras", jadi "work hard". Kata keterangan dari "hard" tetap "hard", sedangkan "hardly" berarti "hampir tidak".',
    kalimat:
      "Songbirds [that] remain in northern forests [during] the winter, [when] insects are scarce, must work [hardly] to find enough food.",
    betul: "hard",
  },
  {
    no: 34,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata kerja",
    bahas:
      '"If Earth had" menyatakan pengandaian yang tidak nyata, jadi pasangannya "would be", bukan "will be".',
    kalimat:
      "If Earth had [no] atmosphere, [its] average surface temperature [will] be [well] below the freezing point of water.",
    betul: "would",
  },
  {
    no: 35,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata benda",
    bahas:
      'Subjeknya sudah ada, yaitu "The front teeth of rodents". Kata ganti "they" mengulang subjek itu, jadi harus dibuang.',
    kalimat:
      "The front teeth of rodents, [which] grow [throughout] the animals' lives, [they must] be worn down by [constant] gnawing.",
    betul: "must",
  },
  {
    no: 36,
    tipe: "salah",
    kunci: 3,
    jenis: "Bentuk kata",
    bahas:
      'Talc dibandingkan dengan seluruh kelompok berisi sepuluh mineral, jadi dipakai bentuk "paling", yaitu "softest". "Softer" hanya untuk membandingkan dua hal.',
    kalimat:
      "The Mohs scale, [devised] in 1812, ranks ten minerals [by] hardness [and] gives talc the lowest number because it is the [softer] of the group.",
    betul: "softest",
  },
  {
    no: 37,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata benda",
    bahas:
      'Satuan di dalam kata sifat gabungan sebelum kata benda selalu tunggal. Jadi "67-million-year-old", tanpa -s pada "year".',
    kalimat:
      "Sue, a [largely] complete, [67-million-years-old] Tyrannosaurus skeleton found in South Dakota, was [sold] at auction in 1997 [for] more than eight million dollars.",
    betul: "67-million-year-old",
  },
  {
    no: 38,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata depan",
    bahas:
      '"More than two centuries" menyatakan berapa lama, jadi dipakai "For". "During" diikuti nama masa atau kejadian, misalnya "during the war".',
    kalimat:
      "[During] more than two centuries, the rulers of Japan [kept] trade with Europe under [strict] control and permitted it only [at] Nagasaki.",
    betul: "For",
  },
  {
    no: 39,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata kerja",
    bahas:
      '"By 1900" menandai batas waktu di masa lampau, dan kejadiannya sudah selesai sebelum itu. Jadi dipakai "had disappeared", bukan "has disappeared".',
    kalimat:
      "By 1900, [after] decades of commercial hunting, the American bison [has] nearly disappeared [from] the plains where it once [roamed] in enormous herds.",
    betul: "had",
  },
  {
    no: 40,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Setelah "The" dan sebelum "with which" dibutuhkan kata benda sebagai subjek "allowed". Kata benda dari "precise" adalah "precision".',
    kalimat:
      "The [precise] with which the stones of many Inca walls [were] fitted together [allowed] the structures to survive [severe] earthquakes.",
    betul: "precision",
  },
];

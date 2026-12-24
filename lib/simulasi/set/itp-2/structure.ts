import type { SoalRumpang, SoalSalah } from "@/lib/simulasi/simulasi.types";

export const STRUCTURE: (SoalRumpang | SoalSalah)[] = [
  {
    no: 1,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Klausa",
    bahas:
      'Setelah keterangan waktu "For most of the colonial period", kalimat ini belum punya subjek dan kata kerja. "Tobacco was" mengisi keduanya.',
    kalimat:
      "For most of the colonial period, ___ the most valuable export of Virginia, shipped each year to merchants in Britain.",
    pilihan: ["tobacco being", "tobacco was", "it was tobacco", "was tobacco"],
    kenapaSalah: [
      '"Being" sendirian bukan kata kerja utama.',
      "",
      '"It" sudah menjadi subjek, jadi frasa sesudahnya tidak punya tempat.',
      "Keterangan waktu seperti ini tidak membuat susunan kalimat terbalik.",
    ],
  },
  {
    no: 2,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Kata hubung",
    bahas:
      'Setelah tempat kosong ada klausa "its container is kept tightly sealed", dan isinya syarat supaya madu awet. "Provided that" berarti "asalkan" dan diikuti klausa.',
    kalimat:
      "Honey can be stored for many years without spoiling ___ its container is kept tightly sealed.",
    pilihan: ["in case of", "otherwise", "as though", "provided that"],
    kenapaSalah: [
      '"In case of" diikuti kata benda, bukan klausa.',
      '"Otherwise" kata keterangan, tidak bisa menyambung dua klausa.',
      '"As though" berarti "seolah-olah", padahal wadahnya memang harus tertutup.',
      "",
    ],
  },
  {
    no: 3,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Untuk menyebut urutan kedua, susunannya "the + second + bentuk paling". Jadi "the second largest", artinya "terbesar kedua".',
    kalimat:
      "Lake Huron, ___ of the five Great Lakes in surface area, lies between Michigan and the Canadian province of Ontario.",
    pilihan: [
      "the largest second",
      "second the largest",
      "the second largest",
      "the second larger",
    ],
    kenapaSalah: [
      '"Second" harus berada sebelum "largest".',
      '"The" harus berada sebelum "second".',
      "",
      'Yang dibandingkan lima danau, jadi dipakai "largest", bukan "larger".',
    ],
  },
  {
    no: 4,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Klausa",
    bahas:
      'Kata kerja utamanya "became", jadi bagian di antara koma hanya frasa benda yang menjelaskan "Ragtime". "In which" dibutuhkan karena klausa sesudahnya sudah lengkap.',
    kalimat:
      "Ragtime, ___ syncopated melodies are played over a steady bass, became popular across the United States in the 1890s.",
    pilihan: [
      "is a style of music in which",
      "a style of music which",
      "it is a style of music in which",
      "a style of music in which",
    ],
    kenapaSalah: [
      '"Is" bertabrakan dengan kata kerja utama "became".',
      'Klausa sesudahnya sudah lengkap, jadi "which" membutuhkan "in".',
      '"It is" membuat kalimat baru tanpa penghubung.',
      "",
    ],
  },
  {
    no: 5,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Kata hubung",
    bahas:
      'Setelah tempat kosong ada klausa lengkap "radar instruments are able to detect objects". "Now that" berarti "karena sekarang" dan bisa diikuti klausa.',
    kalimat:
      "Archaeologists can often locate the walls of ancient cities without digging ___ radar instruments are able to detect objects beneath the soil.",
    pilihan: ["owing to", "therefore", "now that", "in spite of"],
    kenapaSalah: [
      '"Owing to" berarti "karena", tetapi diikuti kata benda, bukan klausa.',
      '"Therefore" kata keterangan, tidak bisa menyambung dua klausa.',
      "",
      '"In spite of" diikuti kata benda, bukan klausa.',
    ],
  },
  {
    no: 6,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Klausa",
    bahas:
      'Ada dua kata kerja, "becomes" dan "is digested". "Whatever insect" berarti "serangga apa pun yang", jadi seluruh bagian sebelum "is" menjadi subjek kalimat.',
    kalimat:
      "___ becomes trapped on the sticky leaves of the sundew is slowly digested by the plant.",
    pilihan: [
      "Any insect",
      "Whatever insect",
      "If an insect",
      "Whenever an insect",
    ],
    kenapaSalah: [
      'Tidak ada penghubung, jadi "becomes" dan "is" bertabrakan.',
      "",
      '"If" membuat klausa syarat, sehingga "is digested" tidak punya subjek.',
      '"Whenever" membuat klausa waktu, sehingga "is digested" tidak punya subjek.',
    ],
  },
  {
    no: 7,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Polanya "make + it + kata sifat + for ... + to". "It" mengisi tempat objek, sedangkan objek sebenarnya, "to reach the ground", ada di belakang.',
    kalimat:
      "The dense canopy of a tropical rain forest makes ___ to reach the ground, so few small plants grow there.",
    pilihan: [
      "difficult for sunlight",
      "it is difficult for sunlight",
      "it difficult for sunlight",
      "sunlight is difficult",
    ],
    kenapaSalah: [
      'Setelah "makes" belum ada objek "it".',
      '"Is" berlebih, karena setelah "makes it" langsung kata sifat.',
      "",
      '"Is" bertabrakan dengan "makes", dan yang sulit bukan sinar mataharinya.',
    ],
  },
  {
    no: 8,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Klausa",
    bahas:
      'Subjek kalimat utama harus pelaku dari "Using". Yang memakai teknik itu "Benin artists", dan kata kerja utamanya "created".',
    kalimat:
      "Using a technique known as lost-wax casting, ___ to decorate the royal palace in the sixteenth century.",
    pilihan: [
      "Benin artists created brass plaques",
      "brass plaques were created by Benin artists",
      "Benin artists creating brass plaques",
      "the brass plaques that Benin artists created",
    ],
    kenapaSalah: [
      "",
      'Subjeknya "brass plaques", padahal bukan pelat itu yang memakai teknik.',
      '"Creating" sendirian bukan kata kerja utama.',
      '"That" membuat anak kalimat, sehingga kata kerja utamanya tidak ada.',
    ],
  },
  {
    no: 9,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Kata hubung",
    bahas:
      'Setelah "the question of" ada dua kemungkinan yang disambung "or". "Whether" membuka klausa seperti ini dan berpasangan dengan "or".',
    kalimat:
      "Economists have long debated the question of ___ a higher minimum wage reduces employment among young workers or simply raises their incomes.",
    pilihan: ["whether", "that", "either", "unless"],
    kenapaSalah: [
      "",
      'Klausa dengan "that" tidak bisa mengikuti kata depan "of".',
      '"Either" berpasangan dengan "or", tetapi tidak bisa membuka klausa ini.',
      '"Unless" membuat klausa syarat, yang tidak bisa mengikuti "of".',
    ],
  },
  {
    no: 10,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Susunan kata",
    bahas:
      'Isi daftar setelah "by" harus sejajar. Dua isi pertama frasa benda dengan "their", jadi yang ketiga juga "their use of".',
    kalimat:
      "Audiences recognize the ballets of Aaron Copland by their open harmonies, their lively rhythms, and ___ American folk melodies.",
    pilihan: ["using", "their use of", "they use", "to use"],
    kenapaSalah: [
      'Bentuk -ing tidak sejajar dengan "their open harmonies".',
      "",
      "Klausa tidak sejajar dengan dua frasa benda sebelumnya.",
      "Bentuk to + verba tidak sejajar dengan dua frasa benda sebelumnya.",
    ],
  },
  {
    no: 11,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Kata hubung",
    bahas:
      '"Had nearly wiped out" terjadi lebih dulu daripada "were passed". "By the time" berarti "pada saat ... sudah" dan bisa diikuti klausa.',
    kalimat:
      "Commercial hunters had nearly wiped out the passenger pigeon ___ effective laws were passed to protect it.",
    pilihan: ["prior to", "by the time", "by then", "not until"],
    kenapaSalah: [
      '"Prior to" diikuti kata benda, bukan klausa.',
      "",
      '"By then" kata keterangan, tidak bisa menyambung dua klausa.',
      '"Not until" tidak bisa mengikuti klausa positif yang sudah lengkap.',
    ],
  },
  {
    no: 12,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Kalau "so" dipakai dengan kata benda tunggal, susunannya "so + kata sifat + a + kata benda". Jadi "so bright a star", lalu "that".',
    kalimat:
      "Sirius is ___ that experienced observers can sometimes find it in the daytime sky when the air is exceptionally clear.",
    pilihan: [
      "such bright a star",
      "so a bright star",
      "so bright a star",
      "a such bright star",
    ],
    kenapaSalah: [
      'Dengan "such", susunannya harus "such a bright star".',
      'Setelah "so" harus langsung kata sifat, bukan "a".',
      "",
      '"Such" harus berada sebelum "a", bukan sesudahnya.',
    ],
  },
  {
    no: 13,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Kata hubung",
    bahas:
      'Polanya "not X but Y", artinya "bukan X, melainkan Y". "But" menyambung dua frasa benda, "a fruit" dan "the enlarged base of the flower".',
    kalimat:
      "In botanical terms, the red flesh of a strawberry is not a fruit ___ the enlarged base of the flower, which carries the true fruits on its surface.",
    pilihan: ["however", "whereas", "instead", "but"],
    kenapaSalah: [
      '"However" kata keterangan, tidak bisa menyambung dua frasa benda.',
      '"Whereas" harus diikuti klausa, bukan frasa benda.',
      '"Instead" kata keterangan, tidak bisa menyambung dua frasa benda.',
      "",
    ],
  },
  {
    no: 14,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Klausa",
    bahas:
      'Bagian di antara koma menerangkan "laborers", yaitu orang, dan harus tersambung ke kalimat utama. Setelah "most of" untuk orang dipakai "whom".',
    kalimat:
      "In the 1860s the Central Pacific Railroad employed thousands of laborers, ___ had come from China, to lay track across the Sierra Nevada.",
    pilihan: ["most of whom", "most of them", "most of which", "whom most"],
    kenapaSalah: [
      "",
      '"Them" tidak bisa menyambung klausa ini ke kalimat utama.',
      '"Which" tidak dipakai untuk orang.',
      '"Most of" harus berada sebelum "whom".',
    ],
  },
  {
    no: 15,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Susunan kata",
    bahas:
      'Ini bentuk terbalik dari "If it had not been for", artinya "kalau bukan karena". Saat "if" dihilangkan, "had" pindah ke depan subjek "it".',
    kalimat:
      "___ for the support of the French navy in 1781, the siege of Yorktown might not have ended in an American victory.",
    pilihan: [
      "Had it not been",
      "It had not been",
      "If had it not been",
      "Were it not been",
    ],
    kenapaSalah: [
      "",
      "Ini kalimat lengkap, jadi tidak bisa disambung hanya dengan koma.",
      'Kalau memakai "if", susunannya tidak dibalik.',
      '"Been" harus didahului "had", bukan "were".',
    ],
  },
  {
    no: 16,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata kerja",
    bahas:
      'Kulit pohon itu dipakai, bukan memakai, jadi dibutuhkan bentuk pasif. Setelah "has", bentuk pasifnya "been used".',
    kalimat:
      "Willow bark, [which] contains a compound related to aspirin, [has used] for centuries [to relieve] pain [and] fever.",
    betul: "has been used",
  },
  {
    no: 17,
    tipe: "salah",
    kunci: 1,
    jenis: "Bentuk kata",
    bahas:
      'Kata ini menerangkan kata kerja "grow", jadi dipakai kata keterangan "slowly", bukan kata sifat "slow".',
    kalimat:
      "Bristlecone pines [grow] very [slow] in the cold, dry [mountains] of the western United States, and [some] have lived for thousands of years.",
    betul: "slowly",
  },
  {
    no: 18,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata benda",
    bahas:
      'Kata ini berdiri sendiri dan berarti "milik mereka", jadi bentuknya "theirs". "Their" harus diikuti kata benda, misalnya "their shells".',
    kalimat:
      "Hermit crabs [protect] themselves with empty shells that were not originally [their], [moving] into larger ones [as] they grow.",
    betul: "theirs",
  },
  {
    no: 19,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata depan",
    bahas:
      'Pasangan tetap "responsible" adalah "for", jadi "responsible for breaking down", artinya "berperan menguraikan".',
    kalimat:
      "Fungi are largely responsible [of] breaking down dead wood, a process [that] returns nutrients [to] the soil on which forests [depend].",
    betul: "for",
  },
  {
    no: 20,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Setelah "helps the plants" dibutuhkan kata kerja, yaitu "lose", artinya "kehilangan". "Loss" adalah kata benda.',
    kalimat:
      "The waxy coating on the leaves of many desert shrubs helps the plants [loss] very [little] water during the day, [even when] the air is [extremely] hot.",
    betul: "lose",
  },
  {
    no: 21,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata kerja",
    bahas:
      'Polanya "spend + waktu + kata kerja -ing". Jadi yang benar "spends up to eight hours a day grazing", bukan "to graze".',
    kalimat:
      "The manatee, [which] can weigh more than 500 kilograms, is a [gentle] plant eater [that] spends up to eight hours a day [to graze] on sea grasses.",
    betul: "grazing",
  },
  {
    no: 22,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Kata ini sejajar dengan "light" dan "waterproof", jadi dibutuhkan kata sifat "elastic". "Elasticity" adalah kata benda.',
    kalimat:
      "Cork is light, waterproof, and so [elasticity] that a stopper [made] of it can be squeezed into a bottle and [then] expand [to seal] the neck.",
    betul: "elastic",
  },
  {
    no: 23,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata benda",
    bahas:
      '"Keys" bisa dihitung dan jamak, jadi dipakai "fewer". "Less" dipakai untuk benda yang tidak bisa dihitung.',
    kalimat:
      "The harpsichord, [an] instrument [popular] in the seventeenth century, [usually] has [less] keys than the modern piano.",
    betul: "fewer",
  },
  {
    no: 24,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata depan",
    bahas:
      '"Despite" langsung diikuti kata benda, tanpa "of". Yang memakai "of" adalah "in spite of".',
    kalimat:
      "[Despite of] its name, the Jerusalem artichoke is a species [of] sunflower that Native Americans [cultivated] for its [edible] tubers.",
    betul: "Despite",
  },
  {
    no: 25,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata kerja",
    bahas:
      'Untuk kebiasaan di masa lampau, polanya "used to + kata kerja dasar", jadi "used to cut". Bentuk -ing hanya dipakai dalam "be used to", yang berarti "terbiasa".',
    kalimat:
      "Before electric refrigerators [became] common, workers [in] New England used to [cutting] large blocks of ice from frozen ponds [to keep] food cold during the summer.",
    betul: "cut",
  },
  {
    no: 26,
    tipe: "salah",
    kunci: 2,
    jenis: "Bentuk kata",
    bahas:
      '"Wetter" sudah berarti "lebih basah", jadi "more" tidak boleh ditambahkan lagi. "Much" boleh tetap ada karena artinya "jauh".',
    kalimat:
      "The Sahara, [where] some areas now receive [almost] no rain, was once much [more wetter] than it [is] today.",
    betul: "wetter",
  },
  {
    no: 27,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata benda",
    bahas:
      'Setelah angka tertentu seperti "nine", kata "thousand" tidak memakai -s. Bentuk "thousands" hanya dipakai tanpa angka, misalnya "thousands of years".',
    kalimat:
      "Corn [was] domesticated [in] southern Mexico roughly nine [thousands] years ago from a [wild] grass called teosinte.",
    betul: "thousand",
  },
  {
    no: 28,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata kerja",
    bahas:
      '"Linguistics" berakhiran -s, tetapi artinya satu bidang ilmu, jadi tunggal. Karena itu kata kerjanya "has", cocok dengan "it" dan "its".',
    kalimat:
      "Although it [draws] on psychology and history, linguistics [have] its own methods [for] describing how languages [are] structured.",
    betul: "has",
  },
  {
    no: 29,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata hubung",
    bahas:
      '"Both" berpasangan dengan "and", jadi "both the amount available and the amount that ...". "Or" berpasangan dengan "either".',
    kalimat:
      "In a [competitive] market, the price of a product depends [on] both the amount available [or] the amount that consumers [want] to buy.",
    betul: "and",
  },
  {
    no: 30,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Yang ditiadakan adalah benda, "movable eyelids", jadi dipakai "no", artinya "tidak punya kelopak mata". "Not" tidak bisa langsung menerangkan kata benda di sini.',
    kalimat:
      "Snakes have [not] movable eyelids, so [their] eyes stay [open] even when they [are] asleep.",
    betul: "no",
  },
  {
    no: 31,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata kerja",
    bahas:
      'Balada itu dinyanyikan, bukan menyanyi, jadi dipakai bentuk pasif singkat "sung", dari "that were sung".',
    kalimat:
      "Many folk songs of the southern Appalachians [can be] traced [to] much [older] ballads [singing] in England and Scotland.",
    betul: "sung",
  },
  {
    no: 32,
    tipe: "salah",
    kunci: 3,
    jenis: "Bentuk kata",
    bahas:
      'Setelah "the enormous" dibutuhkan kata benda. "Distant" adalah kata sifat; kata bendanya "distances".',
    kalimat:
      "Astronomers [rely] on the light-year, [equal] to almost ten trillion kilometers, [to express] the enormous [distant] between stars.",
    betul: "distances",
  },
  {
    no: 33,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata depan",
    bahas:
      'Pasangan tetap "similar" adalah "to". Artinya memang "mirip dengan", tetapi bahasa Inggrisnya bukan "similar with".',
    kalimat:
      "The pronghorn of North America [looks] similar [with] an antelope, but [its] closest living relatives [are] the giraffe and the okapi.",
    betul: "to",
  },
  {
    no: 34,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata kerja",
    bahas:
      'Polanya "make + orang + kata kerja dasar", tanpa "to". Jadi yang benar "make busy city dwellers look".',
    kalimat:
      "Georgia O'Keeffe painted single flowers on very large [canvases] because she [hoped] to make [busy] city dwellers [to look] at them closely.",
    betul: "look",
  },
  {
    no: 35,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Cara memindahkan batu itu membuat orang bingung, jadi dipakai "puzzling", artinya "membingungkan". "Puzzled" berarti "bingung" dan dipakai untuk orangnya.',
    kalimat:
      "How the builders of Stonehenge moved its largest stones remains [puzzled] to archaeologists, [who] have proposed [several] methods but [lack] proof for any of them.",
    betul: "puzzling",
  },
  {
    no: 36,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata benda",
    bahas:
      'Yang mengajar dan yang diajar orang yang sama, yaitu Douglass. Karena itu objek "taught" harus "himself", bukan "him".',
    kalimat:
      "[Born] into slavery in Maryland, Frederick Douglass [received] a few early lessons and then taught [him] to read with help [from] neighborhood boys.",
    betul: "himself",
  },
  {
    no: 37,
    tipe: "salah",
    kunci: 1,
    jenis: "Bentuk kata",
    bahas:
      'Setelah subjek "they" belum ada kata kerja. "Different" adalah kata sifat; kata kerjanya "differ".',
    kalimat:
      "Monocots and dicots [both] bear flowers, but they [different] in the number of seed leaves [that] their embryos [contain].",
    betul: "differ",
  },
  {
    no: 38,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata kerja",
    bahas:
      'Klausa setelah "who" butuh kata kerja lengkap. "Earning" sendirian belum lengkap, jadi yang benar "earned", sejajar waktunya dengan "composed".',
    kalimat:
      "Charles Ives, who [earning] his living in the insurance business, [composed] mainly in the evenings and [on] weekends and was [little] known to the public for decades.",
    betul: "earned",
  },
  {
    no: 39,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata benda",
    bahas:
      '"Unique" ditulis dengan huruf vokal, tetapi bunyi awalnya "yu", yaitu bunyi konsonan. Karena itu dipakai "a", bukan "an".',
    kalimat:
      "The saxophone, [invented] in the 1840s [by] a Belgian instrument maker, [combines] a brass body with a reed, giving it [an unique] sound.",
    betul: "a unique",
  },
  {
    no: 40,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata depan",
    bahas:
      'Perbandingan yang dibuka dengan "as" ditutup dengan "as" juga: "as large a diameter as Earth does". "Than" hanya dipakai setelah bentuk seperti "larger".',
    kalimat:
      "Although [its] surface is far too hot for liquid water, Venus has [almost] as large a diameter [than] Earth [does].",
    betul: "as",
  },
];

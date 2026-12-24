import type { SoalRumpang, SoalSalah } from "@/lib/simulasi/simulasi.types";

export const STRUCTURE: (SoalRumpang | SoalSalah)[] = [
  {
    no: 1,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Klausa",
    bahas:
      'Subjeknya "The roots of mangrove trees", tetapi kalimat ini belum punya kata kerja utama. "Trap" mengisi tempat itu dan cocok dengan subjek jamak "roots".',
    kalimat:
      "The roots of mangrove trees ___ sediment from tidal water, gradually building new land along many tropical coastlines.",
    pilihan: ["trapping", "to trap", "that trap", "trap"],
    kenapaSalah: [
      "Bentuk -ing sendirian tidak bisa menjadi kata kerja utama.",
      "Bentuk to + verba tidak bisa menjadi kata kerja utama.",
      '"That" membuat anak kalimat, jadi kata kerja utamanya tetap tidak ada.',
      "",
    ],
  },
  {
    no: 2,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Kata hubung",
    bahas:
      'Setelah tempat kosong hanya ada frasa benda "its location near the equator", tanpa kata kerja. Karena itu dibutuhkan kata depan, yaitu "Despite".',
    kalimat:
      "___ its location near the equator, Mount Kilimanjaro has had glaciers near its summit for thousands of years.",
    pilihan: ["Although", "Even though", "Nevertheless", "Despite"],
    kenapaSalah: [
      '"Although" harus diikuti subjek dan kata kerja.',
      '"Even though" harus diikuti subjek dan kata kerja.',
      '"Nevertheless" kata keterangan, tidak bisa menyambung frasa benda.',
      "",
    ],
  },
  {
    no: 3,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Susunan kata",
    bahas:
      'Kalimat yang diawali "Not until 1846" memakai susunan terbalik: kata kerja bantu "was" diletakkan sebelum subjek "ether".',
    kalimat:
      "Not until 1846 ___ publicly demonstrated as an anesthetic during a surgical operation at a Boston hospital.",
    pilihan: ["ether was", "was ether", "ether had been", "that ether was"],
    kenapaSalah: [
      'Susunannya belum dibalik setelah "Not until".',
      "",
      'Subjek masih di depan "had", jadi susunannya belum dibalik.',
      '"That" membuat anak kalimat, sehingga kalimat utamanya hilang.',
    ],
  },
  {
    no: 4,
    tipe: "rumpang",
    kunci: 3,
    jenis: "Klausa",
    bahas:
      '"White blossoms" adalah milik "cactus". Kata yang menyambung klausa sekaligus menyatakan milik adalah "whose".',
    kalimat:
      "The saguaro is a tall desert cactus ___ white blossoms open at night and are visited by bats, birds, and bees.",
    pilihan: ["that", "which", "its", "whose"],
    kenapaSalah: [
      '"That" tidak menyatakan milik, padahal "blossoms" sudah menjadi subjek.',
      '"Which" tidak menyatakan milik, padahal "blossoms" sudah menjadi subjek.',
      '"Its" menyatakan milik, tetapi tidak bisa menyambung dua klausa.',
      "",
    ],
  },
  {
    no: 5,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Kata hubung",
    bahas:
      '"Not only" berpasangan dengan "but also". Keduanya di sini diikuti bentuk yang sama, yaitu "for their ...".',
    kalimat:
      "The poems of Emily Dickinson are admired not only for their compressed language ___ for their unusual punctuation.",
    pilihan: ["and also", "as well as", "but also", "or else"],
    kenapaSalah: [
      '"And also" bukan pasangan "not only".',
      '"As well as" bukan pasangan "not only".',
      "",
      '"Or else" menyatakan pilihan lain, bukan pasangan "not only".',
    ],
  },
  {
    no: 6,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Klausa",
    bahas:
      'Seluruh bagian sebelum "is evidence" menjadi subjek kalimat. "That" mengubah klausa lengkap "the Moon\'s surface is heavily cratered" menjadi subjek.',
    kalimat:
      "___ the Moon's surface is heavily cratered is evidence that asteroids and comets struck it frequently in the distant past.",
    pilihan: ["That", "What", "Because", "It is"],
    kenapaSalah: [
      "",
      '"What" butuh klausa yang belum lengkap, sedangkan klausa ini sudah lengkap.',
      '"Because" membuat klausa keterangan, sehingga "is evidence" tidak punya subjek.',
      '"It is" membuat dua kalimat bertumpuk tanpa penghubung.',
    ],
  },
  {
    no: 7,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Urutan kata sifat dalam bahasa Inggris adalah ukuran, bentuk, lalu bahan, dan semuanya sebelum kata benda: "small", "oval", "wooden", lalu "boxes".',
    kalimat:
      "The Shakers, a religious community known for fine craftsmanship, made ___ for storing sewing supplies and dried herbs.",
    pilihan: [
      "oval small wooden boxes",
      "wooden small oval boxes",
      "small oval wooden boxes",
      "small boxes oval wooden",
    ],
    kenapaSalah: [
      'Ukuran "small" harus mendahului bentuk "oval".',
      'Bahan "wooden" harus paling dekat dengan kata benda.',
      "",
      '"Oval" dan "wooden" harus berada sebelum "boxes".',
    ],
  },
  {
    no: 8,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Kata hubung",
    bahas:
      '"Unless kept moist" adalah bentuk pendek dari "unless they are kept moist". Telur itu mengering kalau tidak dijaga tetap lembap, jadi dibutuhkan "Unless", yang berarti "kecuali kalau".',
    kalimat:
      "___ kept moist, the eggs of most amphibians soon dry out, because they lack the protective shells found on the eggs of birds.",
    pilihan: ["Unless", "Whether", "As if", "In case"],
    kenapaSalah: [
      "",
      '"Whether" di awal kalimat seperti ini membutuhkan pasangan "or".',
      '"As if" berarti "seolah-olah", padahal telur yang lembap justru tidak mengering.',
      '"In case" harus diikuti subjek dan kata kerja, dan artinya "untuk berjaga-jaga".',
    ],
  },
  {
    no: 9,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Klausa",
    bahas:
      'Frasa pembuka menerangkan "the obsidian blades". Pisau itu dibuat, bukan membuat, jadi dipakai bentuk pasif singkat "Made".',
    kalimat:
      "___ from volcanic glass, the obsidian blades of ancient Mesoamerica had edges sharper than those of many modern steel knives.",
    pilihan: ["Making", "They were made", "Made", "To make"],
    kenapaSalah: [
      '"Making" berarti pisau itu yang membuat sesuatu.',
      "Ini kalimat lengkap, jadi tidak bisa disambung hanya dengan koma.",
      "",
      '"To make" menyatakan tujuan dan membutuhkan objek.',
    ],
  },
  {
    no: 10,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Susunan kata",
    bahas:
      'Polanya "the + perbandingan ..., the + perbandingan ...". Karena bagian pertama "the higher", bagian kedua harus "the lower".',
    kalimat:
      "Because air pressure falls with elevation, the higher a location is, ___ the temperature at which water boils.",
    pilihan: ["lower than", "the lower", "is lower", "the lowest"],
    kenapaSalah: [
      '"Lower than" tidak berpasangan dengan "the higher".',
      "",
      '"Is lower" tidak mengikuti pola perbandingan berpasangan.',
      '"The lowest" berarti paling rendah, bukan makin rendah.',
    ],
  },
  {
    no: 11,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Kata hubung",
    bahas:
      'Dua klausa ini mempertentangkan "sound waves" dan "light". "Whereas" menyatakan pertentangan dan bisa diikuti klausa.',
    kalimat:
      "___ sound waves require a medium such as air or water, light can travel through empty space.",
    pilihan: ["Whereas", "Despite", "In contrast", "Instead of"],
    kenapaSalah: [
      "",
      '"Despite" diikuti kata benda, bukan klausa.',
      '"In contrast" tidak bisa menyambung dua klausa.',
      '"Instead of" diikuti kata benda atau bentuk -ing, bukan klausa.',
    ],
  },
  {
    no: 12,
    tipe: "rumpang",
    kunci: 2,
    jenis: "Susunan kata",
    bahas:
      'Isi daftar harus sejajar. Dua isi pertama memakai -ing, "assisting" dan "improving", jadi yang ketiga juga "promoting".',
    kalimat:
      "Jane Addams, a founder of Chicago's Hull House, was known for assisting immigrants, improving working conditions, and ___ world peace.",
    pilihan: ["to promote", "promote", "promoting", "promotion of"],
    kenapaSalah: [
      'Bentuk to + verba tidak sejajar dengan "assisting" dan "improving".',
      'Verba dasar tidak sejajar dan tidak bisa mengikuti "for".',
      "",
      'Kata benda ini tidak sejajar dengan "assisting" dan "improving".',
    ],
  },
  {
    no: 13,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Klausa",
    bahas:
      'Objek "understand" di sini adalah pertanyaan tidak langsung. Setelah "how", susunannya subjek lalu kata kerja: "sea turtles navigate".',
    kalimat:
      "Researchers still do not fully understand ___ across thousands of kilometers of open ocean to the beaches where they hatched.",
    pilihan: [
      "how do sea turtles navigate",
      "how sea turtles navigate",
      "how sea turtles navigating",
      "that how sea turtles navigate",
    ],
    kenapaSalah: [
      'Susunan tanya dengan "do" tidak dipakai di pertanyaan tidak langsung.',
      "",
      '"Navigating" sendirian bukan kata kerja lengkap.',
      '"That" dan "how" tidak boleh dipakai bersama di sini.',
    ],
  },
  {
    no: 14,
    tipe: "rumpang",
    kunci: 1,
    jenis: "Kata hubung",
    bahas:
      'Pola sebab-akibatnya "so + kata sifat + that". "So dry" disambung ke akibatnya dengan "that".',
    kalimat:
      "The soil of the southern Great Plains became so dry in the 1930s ___ strong winds lifted it into enormous clouds of dust.",
    pilihan: ["which", "that", "than", "because of"],
    kenapaSalah: [
      '"Which" tidak berpasangan dengan "so dry" untuk menyatakan akibat.',
      "",
      '"Than" dipakai untuk perbandingan, bukan akibat.',
      '"Because of" menyatakan sebab dan tidak bisa diikuti klausa.',
    ],
  },
  {
    no: 15,
    tipe: "rumpang",
    kunci: 0,
    jenis: "Susunan kata",
    bahas:
      'Kalimat diawali frasa "Among the most valuable records", jadi kata kerja "are" diletakkan sebelum subjek "the tiny air bubbles".',
    kalimat:
      "Among the most valuable records of ancient climates ___ that become trapped in polar ice as snow is compressed.",
    pilihan: [
      "are the tiny air bubbles",
      "the tiny air bubbles are",
      "being the tiny air bubbles",
      "the tiny air bubbles",
    ],
    kenapaSalah: [
      "",
      '"Are" memisahkan "bubbles" dari keterangannya, "that become trapped".',
      '"Being" bukan kata kerja utama.',
      "Kalimatnya jadi tidak punya kata kerja utama.",
    ],
  },
  {
    no: 16,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata kerja",
    bahas:
      'Subjeknya "The feathers", jamak, bukan "an owl". Jadi kata kerjanya "allow", tanpa -s.',
    kalimat:
      "The [feathers] of an owl, which [are] soft along the edges, [allows] the bird to fly [almost] silently.",
    betul: "allow",
  },
  {
    no: 17,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Kata benda "growth" diterangkan kata sifat, jadi "rapid", bukan kata keterangan "rapidly".',
    kalimat:
      "The [rapidly] growth of railroads in the nineteenth century [made] it possible [to ship] western cattle to [distant] eastern markets.",
    betul: "rapid",
  },
  {
    no: 18,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata benda",
    bahas:
      '"Most" di sini diikuti kata benda jamak, dan kata kerjanya "have". Jadi bentuk yang benar "insects".',
    kalimat:
      "Most [insect] have [two pairs] of wings, but [true] flies have [only] one pair and a set of balancing organs.",
    betul: "insects",
  },
  {
    no: 19,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata depan",
    bahas:
      'Kata kerja "consist" selalu berpasangan dengan "of", walaupun di antaranya ada "almost entirely". Artinya memang "terdiri dari", tetapi bahasa Inggrisnya bukan "consist from".',
    kalimat:
      "The rings [surrounding] Saturn consist almost entirely [from] pieces of water ice, [ranging] in size from tiny grains to chunks [as large as] a house.",
    betul: "of",
  },
  {
    no: 20,
    tipe: "salah",
    kunci: 3,
    jenis: "Bentuk kata",
    bahas:
      'Isi daftar setelah "in response to" harus sejajar, yaitu kata benda: "water", "pollution", lalu "exposure". "Expose" adalah kata kerja, dan tidak bisa diterangkan kata sifat "prolonged".',
    kalimat:
      "Corals can expel the colorful algae [living] in [their] tissues in response to unusually warm water, pollution, [or] prolonged [expose] to air at low tide.",
    betul: "exposure",
  },
  {
    no: 21,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata kerja",
    bahas:
      'Kejadiannya pada 1825 dan sejajar dengan "opened", jadi dipakai bentuk lampau "became".',
    kalimat:
      "The Erie Canal, [which] connected the Hudson River [with] Lake Erie, opened in 1825 and quickly [become] a major route [for] trade.",
    betul: "became",
  },
  {
    no: 22,
    tipe: "salah",
    kunci: 1,
    jenis: "Bentuk kata",
    bahas:
      'Setelah "its" dibutuhkan kata benda yang sejajar dengan "elasticity". Kata benda dari "strong" adalah "strength".',
    kalimat:
      "Spider silk [is] remarkable for its [strong] and its elasticity, [which] together allow a web [to absorb] the impact of flying insects.",
    betul: "strength",
  },
  {
    no: 23,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata benda",
    bahas:
      'Kata gantinya merujuk ke "The sea otter", tunggal dan bukan orang. Jadi yang benar "its", bukan "their".',
    kalimat:
      "The sea otter [often] floats on [their] back [while] using a stone [to crack] open shellfish.",
    betul: "its",
  },
  {
    no: 24,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata kerja",
    bahas:
      'Setelah kata depan "of" dalam "capable of", kata kerja memakai bentuk -ing: "generating".',
    kalimat:
      "The electric eel, [which] is not [actually] a true eel, is capable of [generate] shocks strong enough [to stun] its prey.",
    betul: "generating",
  },
  {
    no: 25,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata depan",
    bahas:
      '"The hottest hours of the day" adalah frasa benda tanpa kata kerja, jadi dipakai kata depan "during". "While" harus diikuti klausa.',
    kalimat:
      "Desert rodents [conserve] water [by] remaining in [their] burrows [while] the hottest hours of the day.",
    betul: "during",
  },
  {
    no: 26,
    tipe: "salah",
    kunci: 0,
    jenis: "Bentuk kata",
    bahas:
      'Kata sifat "small" diterangkan kata keterangan, jadi "relatively", bukan kata sifat "relative".',
    kalimat:
      "A [relative] small asteroid [traveling] at high speed can release [more] energy than [many] nuclear weapons when it strikes Earth.",
    betul: "relatively",
  },
  {
    no: 27,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata benda",
    bahas:
      '"Information" tidak bisa dihitung, jadi tidak memakai "an". Yang benar cukup "information".',
    kalimat:
      "The [invention] of the printing press [made] books cheaper and allowed [an information] to spread [more quickly] across Europe.",
    betul: "information",
  },
  {
    no: 28,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata kerja",
    bahas:
      'Ada waktu lampau yang pasti, "in 1846", jadi dipakai "discovered". "Have discovered" tidak dipakai dengan waktu seperti itu.',
    kalimat:
      "Astronomers [have discovered] the planet Neptune in 1846, [shortly] after its position [had been] predicted through [mathematical] calculations.",
    betul: "discovered",
  },
  {
    no: 29,
    tipe: "salah",
    kunci: 3,
    jenis: "Bentuk kata",
    bahas:
      'Subjeknya orang, "John Muir", jadi setelah "was an influential" dibutuhkan kata benda untuk orang: "conservationist".',
    kalimat:
      "John Muir, [whose] writings [helped] bring about the creation [of] Yosemite National Park, was an influential [conservation].",
    betul: "conservationist",
  },
  {
    no: 30,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata depan",
    bahas:
      'Sebelum frasa benda "other Impressionist painters" dipakai kata depan "Like". "Alike" tidak bisa diikuti kata benda.',
    kalimat:
      "[Alike] other Impressionist painters, Mary Cassatt [greatly] admired Japanese woodblock prints, [whose] flat colors and bold outlines [influenced] her work.",
    betul: "Like",
  },
  {
    no: 31,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata benda",
    bahas:
      'Kata ini menggantikan "fingerprints", yang jamak. Jadi yang benar "those", bukan "that".',
    kalimat:
      "The fingerprints [of] koalas are so detailed that, even [under] a microscope, they can be [difficult] to distinguish from [that] of humans.",
    betul: "those",
  },
  {
    no: 32,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata kerja",
    bahas:
      'Polanya "enable + orang + to + kata kerja", jadi "enabled architects to design". Kata kerja tanpa "to" bisa dipakai setelah "help" atau "let", tetapi tidak setelah "enable".',
    kalimat:
      "By [keeping] an elevator from falling if its cable broke, Elisha Otis's safety brake enabled architects [design] buildings [much] taller [than] earlier ones.",
    betul: "to design",
  },
  {
    no: 33,
    tipe: "salah",
    kunci: 2,
    jenis: "Bentuk kata",
    bahas:
      'Kata ini menerangkan kata kerja "erodes", jadi harus kata keterangan: "more easily", bukan "more easy".',
    kalimat:
      "[Because] sandstone [is] fairly soft, it erodes more [easy] than harder rocks [such as] granite do.",
    betul: "easily",
  },
  {
    no: 34,
    tipe: "salah",
    kunci: 1,
    jenis: "Kata depan",
    bahas:
      '"Between" berpasangan dengan "and", jadi "between 1910 and 1970". "To" berpasangan dengan "from".',
    kalimat:
      "Historians [estimate] that between 1910 [to] 1970 about six million African Americans [left] the rural South for cities [in] other regions of the country.",
    betul: "and",
  },
  {
    no: 35,
    tipe: "salah",
    kunci: 1,
    jenis: "Bentuk kata",
    bahas:
      'Setelah "can" dibutuhkan kata kerja. "Weak" adalah kata sifat; kata kerjanya "weaken".',
    kalimat:
      "When water [freezes] inside cracks in a rock, it expands and can [weak] the stone until [small] pieces break [off].",
    betul: "weaken",
  },
  {
    no: 36,
    tipe: "salah",
    kunci: 2,
    jenis: "Kata kerja",
    bahas:
      'Setelah "required that", kata kerjanya memakai bentuk dasar walaupun subjeknya tunggal: "each claimant live".',
    kalimat:
      "The Homestead Act of 1862 [granted] public land to settlers [but] required that each claimant [lives] on the land [for] five years.",
    betul: "live",
  },
  {
    no: 37,
    tipe: "salah",
    kunci: 3,
    jenis: "Bentuk kata",
    bahas:
      'Setelah "consider them highly" dibutuhkan kata sifat. "Benefit" adalah kata benda atau kata kerja; kata sifatnya "beneficial".',
    kalimat:
      "Because ladybugs feed [on] aphids and other [plant] pests, many farmers and gardeners [consider] them highly [benefit].",
    betul: "beneficial",
  },
  {
    no: 38,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata benda",
    bahas:
      'Kata kerjanya "occurs", jadi subjeknya harus tunggal. Bentuk tunggal dari "phenomena" adalah "phenomenon".',
    kalimat:
      "The [phenomena] known as the northern lights occurs [when] charged particles from the Sun [collide] with gases [in] Earth's upper atmosphere.",
    betul: "phenomenon",
  },
  {
    no: 39,
    tipe: "salah",
    kunci: 0,
    jenis: "Kata kerja",
    bahas:
      'Setelah "having" dipakai bentuk ketiga. Bentuk ketiga dari "write" adalah "written", sedangkan "wrote" bentuk kedua.',
    kalimat:
      "[Having wrote] several novels that sold poorly, Herman Melville [turned] to poetry and [supported] his family [by] working as a customs inspector.",
    betul: "Having written",
  },
  {
    no: 40,
    tipe: "salah",
    kunci: 3,
    jenis: "Kata depan",
    bahas:
      'Pasangan tetap "regardless" adalah "of", jadi "regardless of their mass".',
    kalimat:
      "In a vacuum, objects [dropped] from the same height [reach] the ground at [the same] time, regardless [to] their mass.",
    betul: "of",
  },
];

import type { PartBaca } from "@/lib/simulasi/ielts.types";

// Academic Reading Part 2, soal 14–26: pohon kota dan suhu jalan. Keempat
// peneliti di teks ini karangan.

export const A2: PartBaca = {
  teks: [
    {
      judul: "Cooler streets, one tree at a time",
      berhuruf: true,
      isi: [
        "Step from an open pavement into the shade of a mature plane tree on a hot afternoon and the relief is immediate. Yet a thermometer carried from one spot to the other may show a difference of only a degree or so. The explanation lies in how the human body gains heat. In full sun, people are warmed not just by the air but by radiation, some of it arriving directly from the sky and some given off by walls and asphalt that have been baking for hours. A crown of leaves intercepts most of the sunlight before it reaches either skin or stone. For Helena Brandvik, who studies outdoor comfort, this is why weather data are a poor guide to what trees achieve. Cities that judge their planting by air temperature alone, she argues, will wrongly conclude that it has largely failed.",
        "Shade is only half of the story. Trees also draw water from the soil and release it through tiny pores in their leaves, and the energy needed to turn that liquid into vapour is taken from the surroundings. The process, known as transpiration, works rather like sweating, but it has a weakness. When the ground dries out, many species close their pores to avoid losing more moisture, and the cooling dwindles. In a long heatwave without rain, this may happen in the very week when residents most need relief. Rohan Desikar, a plant physiologist, believes that planners have been too quick to treat trees as machines that can simply be switched on. A tree, he points out, is looking after itself rather than the neighbourhood, and unless somebody waters it, its own survival will come first.",
        "Nor is a thicker canopy always an improvement. In a narrow street lined with tall buildings, crowns that meet overhead can act as a lid. By day they keep the sun out; after dark they slow the escape of heat that the walls have stored, so the air beneath may stay warmer than in an open square nearby. They can also weaken the breeze, holding exhaust fumes close to the people who must breathe them. Adaeze Nwokorie, who builds computer models of airflow in cities, does not see this as an argument against planting. It is, she says, a reason to examine each site before reaching for a spade. A wide avenue with one pavement in the sun all day may deserve a double row, whereas a lane already shaded by its own buildings may gain little from any.",
        "Whatever the street, much of a tree’s fate is decided out of sight. In woodland, roots spread widely through loose, crumbly ground. Beneath a pavement, the earth has been pressed hard by rollers and vehicles so that the paving will not sink, and it loses the tiny spaces that normally hold oxygen and water. Rain, meanwhile, runs off the sealed surface into the drains. Roots confined to a small pit grow slowly, and those that do escape tend to follow cracks just under the slabs, lifting them and prompting complaints. Where winters are icy, salt spread on the roads adds to the strain. Engineers have developed remedies, such as plastic frames that carry the weight of the paving while leaving the soil inside them loose. These work well, but they are expensive and far easier to install while a street is being rebuilt than afterwards.",
        "Even a well-placed tree needs attention, and here public enthusiasm tends to run out. Mayors like to announce how many thousands of saplings will go into the ground, but few speeches mention the watering and pruning that must follow. Yet young trees are most likely to die in their first few summers. Callum Thorsby, who has examined the accounts of city parks departments, blames the way such schemes are paid for: planting attracts a generous single grant, while care has to be squeezed out of ordinary budgets. He would rather see cities rewarded for every tree still alive after ten years. Desikar’s concern is with those that have already survived. One large specimen, he observes, supplies far more shade and moisture than a whole row of newcomers, so protecting it should come before buying replacements.",
        "A tree planted today may be expected to stand for half a century or more, in a climate its planter will never know. Some species that have long served northern cities are already struggling in hotter summers. One response is to look to places that are now as warm as the city is likely to become, and to borrow the trees that thrive there. Another is variety, since towns that relied on a single favourite, such as the elm, lost whole avenues when disease arrived. Nwokorie supports both ideas but warns that even the best selection will take decades to cast useful shade. Awnings and pale, reflective roofs can be in place within months, she notes, and a city that neglects them in favour of planting is asking its present inhabitants to wait for a comfort that only their grandchildren may enjoy.",
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "cocok",
      jenis: "Judul",
      perintah:
        "The text has six paragraphs. Choose the correct heading for each paragraph from the list of headings, i–ix.",
      pilihan: [
        "How leaves can affect the air we breathe",
        "Sensible choices that are slow to pay off",
        "Help that may be withdrawn at the worst moment",
        "Disagreement over damaged pavements",
        "How the shape of a street affects the outcome",
        "A commitment that fades after planting",
        "A benefit that standard measurements fail to capture",
        "A sharp fall in air temperature under the trees",
        "Hidden conditions that hold trees back",
      ],
      bolehUlang: false,
      kenapaSalah: [
        "Asap kendaraan yang tertahan hanya satu rincian di paragraf tentang jalan sempit dan jalan lebar.",
        "",
        "",
        "Trotoar yang terangkat dan keluhan warga hanya satu rincian di paragraf tentang keadaan di bawah tanah.",
        "",
        "",
        "",
        "Menurut teks, suhu udara di tempat teduh hanya berbeda sekitar satu derajat, jadi tidak turun tajam.",
        "",
      ],
      soal: [
        {
          no: 14,
          tanya: "Paragraph A",
          kunci: 6,
          bukti: "weather data are a poor guide to what trees achieve",
          bahas:
            "Paragraf ini menjelaskan bahwa teduhnya pohon sangat terasa, tetapi termometer hampir tidak menunjukkannya. “Weather data are a poor guide” sama artinya dengan “standard measurements fail to capture”.",
        },
        {
          no: 15,
          tanya: "Paragraph B",
          kunci: 2,
          bukti:
            "this may happen in the very week when residents most need relief",
          bahas:
            "Pohon berhenti mendinginkan saat tanah kering, justru ketika warga paling membutuhkannya. “The cooling dwindles” menjadi “help that may be withdrawn”, dan “the very week when residents most need relief” menjadi “the worst moment”.",
        },
        {
          no: 16,
          tanya: "Paragraph C",
          kunci: 4,
          bukti:
            "A wide avenue with one pavement in the sun all day may deserve a double row, whereas a lane already shaded by its own buildings may gain little from any.",
          bahas:
            "Paragraf ini membandingkan “a narrow street lined with tall buildings” dengan “a wide avenue”: hasil menanam pohon bergantung pada bentuk jalannya, atau “the shape of a street”.",
        },
        {
          no: 17,
          tanya: "Paragraph D",
          kunci: 8,
          bukti: "much of a tree’s fate is decided out of sight",
          bahas:
            "Isinya masalah di bawah trotoar: tanah yang padat, air hujan yang terbuang, dan ruang akar yang sempit. “Out of sight” sama dengan “hidden”, dan “grow slowly” sejalan dengan “hold trees back”.",
        },
        {
          no: 18,
          tanya: "Paragraph E",
          kunci: 5,
          bukti:
            "Even a well-placed tree needs attention, and here public enthusiasm tends to run out.",
          bahas:
            "Kota bersemangat menanam, tetapi perawatan sesudahnya kurang diperhatikan dan kurang dibiayai. “Enthusiasm tends to run out” diparafrasekan menjadi “a commitment that fades”.",
        },
        {
          no: 19,
          tanya: "Paragraph F",
          kunci: 1,
          bukti:
            "even the best selection will take decades to cast useful shade",
          bahas:
            "Paragraf ini punya dua bagian. Pertama, ada dua cara yang baik untuk memilih pohon: mengambil jenis dari tempat yang lebih hangat dan menanam jenis yang beragam. Nwokorie mendukung keduanya, jadi ini “sensible choices”. Kedua, hasilnya lama: pohon terbaik pun “will take decades to cast useful shade”, sedangkan “awnings” dan atap pucat bisa dipasang dalam hitungan bulan. Itulah arti “slow to pay off”.",
        },
      ],
    },
    {
      bentuk: "cocok",
      jenis: "Nama",
      perintah:
        "Look at the following statements and the list of researchers. Match each statement with the correct researcher, A–D. You may use any letter more than once.",
      pilihan: [
        "Helena Brandvik",
        "Rohan Desikar",
        "Adaeze Nwokorie",
        "Callum Thorsby",
      ],
      bolehUlang: true,
      kenapaSalah: [
        "Ia hanya mengatakan bahwa suhu udara bukan ukuran yang tepat untuk menilai manfaat pohon; tidak ada pernyataan soal yang berisi pendapat itu.",
        "",
        "",
        "",
      ],
      soal: [
        {
          no: 20,
          tanya:
            "Trees should not be a city’s only means of protecting people from heat.",
          kunci: 2,
          bukti:
            "Awnings and pale, reflective roofs can be in place within months, she notes, and a city that neglects them in favour of planting is asking its present inhabitants to wait",
          bahas:
            "Nwokorie mengingatkan bahwa “awnings and pale, reflective roofs” bisa dipasang dalam hitungan bulan dan tidak boleh diabaikan demi menanam pohon. Artinya, pohon jangan menjadi satu-satunya cara.",
        },
        {
          no: 21,
          tanya:
            "Current funding arrangements favour planting over maintenance.",
          kunci: 3,
          bukti:
            "planting attracts a generous single grant, while care has to be squeezed out of ordinary budgets",
          bahas:
            "Thorsby menyalahkan “the way such schemes are paid for”, yang sama dengan “funding arrangements”. Penanaman mendapat dana besar, sedangkan “care” (= “maintenance”) harus diambil dari anggaran biasa.",
        },
        {
          no: 22,
          tanya:
            "Keeping established trees is more important than adding new ones.",
          kunci: 1,
          bukti:
            "One large specimen, he observes, supplies far more shade and moisture than a whole row of newcomers, so protecting it should come before buying replacements.",
          bahas:
            "Menurut Desikar, melindungi satu pohon besar “should come before buying replacements”. “Large specimen” menjadi “established trees”, dan “newcomers” menjadi “new ones”.",
        },
        {
          no: 23,
          tanya:
            "The features of a particular location should be studied before any planting is done.",
          kunci: 2,
          bukti:
            "It is, she says, a reason to examine each site before reaching for a spade.",
          bahas:
            "Kata Nwokorie, kita perlu “examine each site before reaching for a spade”. “Examine each site” sama dengan mempelajari lokasinya, dan “reaching for a spade” berarti mulai menanam.",
        },
      ],
    },
    {
      bentuk: "isian",
      jenis: "Ringkasan",
      perintah: "Complete the summary.",
      batas: { kata: 2, angka: false },
      isi: [
        { tipe: "judul", teks: "Life beneath the pavement" },
        {
          tipe: "paragraf",
          teks: "Street trees grow in far poorer ground than woodland trees. To keep the pavement level, the soil below it has been squashed by vehicles and ___, and rainwater rarely reaches it. Roots that break out of their planting hole often grow along any ___ directly below the paving, which is then pushed upwards. One solution is to use ___ to support the pavement, so that the soil does not have to be compacted. However, this is costly and is best done during major street works.",
        },
      ],
      soal: [
        {
          no: 24,
          jawaban: ["rollers"],
          bukti:
            "the earth has been pressed hard by rollers and vehicles so that the paving will not sink",
          bahas:
            "“Pressed hard by rollers and vehicles” diparafrasekan menjadi “squashed by vehicles and ...”. “So that the paving will not sink” sama dengan “to keep the pavement level”.",
        },
        {
          no: 25,
          jawaban: ["cracks"],
          bukti:
            "those that do escape tend to follow cracks just under the slabs, lifting them",
          bahas:
            "“Follow cracks just under the slabs” sama dengan “grow along any ... directly below the paving”. “Lifting them” menjadi “pushed upwards”.",
        },
        {
          no: 26,
          jawaban: ["plastic frames", "frames"],
          bukti:
            "plastic frames that carry the weight of the paving while leaving the soil inside them loose",
          bahas:
            "“Carry the weight of the paving” diparafrasekan menjadi “support the pavement”, dan “leaving the soil inside them loose” berarti tanahnya tidak perlu dipadatkan.",
        },
      ],
    },
  ],
};

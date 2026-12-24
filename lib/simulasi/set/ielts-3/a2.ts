import type { PartBaca } from "@/lib/simulasi/ielts.types";

// Academic Reading Part 2, soal 14–26: lumut kerak sebagai penunjuk mutu udara.
// Kelima peneliti yang pendapatnya dikutip karangan; William Nylander nyata.

export const A2: PartBaca = {
  teks: [
    {
      judul: "What the lichens can tell us",
      berhuruf: true,
      isi: [
        "Look closely at an old tree, a gravestone or a garden wall, and you may find patches of grey, green or orange. These are lichens, and each is not one organism but a partnership. A fungus provides the structure, while algae or certain bacteria living inside it use sunlight to make food. Having no roots, a lichen takes in nearly everything it needs from rain, mist and dust, which it absorbs over its whole surface. The leaves of most plants have a waxy coating that keeps much of the dirt out, and many trees shed them every autumn, along with whatever has built up inside. A lichen has neither defence. Whatever reaches it tends to stay, and since some lichens live for many decades, they can keep a long record of the air around them.",
        "The idea is not new. In the 1860s William Nylander, a Finnish botanist living in Paris, reported that the Luxembourg Gardens were home to many lichens that he could not find elsewhere in the city, and he suggested that they could serve as a measure of clean air. Later, as coal smoke spread over industrial Europe, botanists drew maps on which some towns appeared as ‘lichen deserts’. The chief culprit proved to be sulphur dioxide, a gas released when coal is burned. Shrubby lichens, which stand out from the bark like tiny beards, generally vanished first and flat, leafy ones next, while those forming a thin crust held on longest. Maren Tolvik, a historian of science, believes the method could have been adopted decades earlier if the few people who understood lichens had talked to those responsible for public health.",
        "Modern surveys follow the same principle. A volunteer holds a small wire ladder, divided into five squares, against a trunk and counts how many of these each species occupies. Leaning trunks are left out, because rain runs mainly down one side. The difficulty lies in making fair comparisons. Oak bark is naturally more acidic than ash bark, so the two carry different lichens even in identical air, and chalky dust blowing off ploughed fields can make either less acidic. Gethin Prosser, who trains volunteers, is not troubled when a species is wrongly named, since an expert can correct this later from dried fragments. What worries him is that beginners are drawn to trunks with rich growth and ignore bare ones, which makes a district look healthier than it is. His groups are now given a numbered list, and must inspect every tree on it.",
        "As coal fires and older power stations disappeared, sulphur dioxide fell steeply across much of western Europe, and lichens began returning to city parks. Yet not every colourful trunk is good news. Some species flourish on nitrogen compounds, such as the ammonia that drifts from livestock farms or the gases in vehicle exhausts. One bright orange lichen, once typical of farm roofs, now coats roadside trees. Lucía Arteche, an ecologist, therefore cares less about how much lichen a tree carries than about which kinds are present: a trunk thickly covered by two tolerant species may stand in worse air than one with a thin scattering of ten. Nor does she expect the original mixture to return soon. Some of the lost lichens spread poorly, and where the nearest survivors are far away, a fall in pollution may not be enough to bring them back.",
        "Lichens can also be examined in a laboratory. Because they hold on to metals such as lead, an analysis can show what has been falling on a place where no instruments have ever stood. If none grow there, they can be brought in: researchers collect healthy specimens from remote woods, hang them in mesh bags across a city, and gather them again months later. This tendency to store things can have unwelcome results. After the Chernobyl accident in 1986, reindeer in parts of Scandinavia that had eaten contaminated lichens became unfit for sale, a severe blow to the herders. For Tendai Mukwara, an environmental chemist, the method’s great merit is that it can settle arguments about blame. The mixture of metals, he explains, often differs from one industry to another, so it may point to a particular factory rather than the busy road beside it.",
        "What lichens cannot do is give a quick or precise reading. A roadside analyser can report that a gas doubled between eight and nine this morning; a lichen reflects conditions over months or years. It is also sensitive to more than pollution. A run of parched summers may remove species that the traffic has spared. For this reason Yuki Hanabusa, who advises local councils, will not argue for new traffic rules on the evidence of lichens alone. Instead, she uses them to decide which districts should receive the costly instruments that can provide firm figures. Prosser accepts these limits but sees another kind of value. A graph, he remarks, rarely changes anybody’s mind, whereas people who have spent a morning peering at bark through a magnifying glass start asking what they are breathing.",
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "cocok",
      jenis: "Informasi",
      perintah:
        "The text has six paragraphs, A–F. Which paragraph contains the following information? You may use any letter more than once.",
      pilihan: "paragraf",
      bolehUlang: true,
      kenapaSalah: [
        "",
        "",
        "Paragraf ini membahas cara relawan mendata lumut kerak dan kesalahan yang sering terjadi.",
        "Paragraf ini membahas kembalinya lumut kerak dan jenis yang menyukai nitrogen. Lumut jingga di sini menyebar sendiri, bukan dipasang orang.",
        "",
        "Paragraf ini membahas keterbatasan lumut kerak dibandingkan alat ukur, dan manfaatnya bagi warga.",
      ],
      soal: [
        {
          no: 14,
          tanya:
            "a comparison of how soon different forms of lichen disappeared",
          kunci: 1,
          bukti:
            "generally vanished first and flat, leafy ones next, while those forming a thin crust held on longest",
          bahas:
            "Paragraf ini mengurutkan tiga bentuk lumut kerak: yang seperti semak “vanished first”, yang seperti daun “next”, dan yang seperti kerak “held on longest”. “Vanished” sama dengan “disappeared”.",
        },
        {
          no: 15,
          tanya:
            "a reference to people whose livelihood suffered because of what lichens had absorbed",
          kunci: 4,
          bukti:
            "reindeer in parts of Scandinavia that had eaten contaminated lichens became unfit for sale, a severe blow to the herders",
          bahas:
            "Rusa kutub yang makan lumut kerak tercemar menjadi “unfit for sale”, dan itu “a severe blow to the herders”. Artinya, mata pencaharian (“livelihood”) para penggembala terganggu.",
        },
        {
          no: 16,
          tanya:
            "an explanation of why lichens are less able than plants to avoid a build-up of unwanted substances",
          kunci: 0,
          bukti:
            "A lichen has neither defence. Whatever reaches it tends to stay",
          bahas:
            "Daun tumbuhan punya “a waxy coating”, dan banyak pohon menggugurkan daunnya bersama kotoran di dalamnya. Lumut kerak “has neither defence”, jadi zat yang masuk “tends to stay”.",
        },
        {
          no: 17,
          tanya:
            "a description of how lichens are placed in areas where they are not found naturally",
          kunci: 4,
          bukti:
            "If none grow there, they can be brought in: researchers collect healthy specimens from remote woods, hang them in mesh bags across a city",
          bahas:
            "“If none grow there, they can be brought in” sama dengan menaruh lumut kerak di tempat yang tidak memilikinya. Caranya: diambil dari hutan terpencil, lalu digantung dalam “mesh bags”.",
        },
      ],
    },
    {
      bentuk: "cocok",
      jenis: "Nama",
      perintah:
        "Look at the following statements and the list of researchers. Match each statement with the correct researcher, A–E. You may use any letter more than once.",
      pilihan: [
        "Maren Tolvik",
        "Gethin Prosser",
        "Lucía Arteche",
        "Tendai Mukwara",
        "Yuki Hanabusa",
      ],
      bolehUlang: true,
      kenapaSalah: [
        "Ia hanya mengatakan bahwa metode ini bisa dipakai lebih awal kalau para ahli lumut kerak berbicara dengan pengurus kesehatan masyarakat; tidak ada pernyataan soal yang berisi pendapat itu.",
        "",
        "",
        "",
        "",
      ],
      soal: [
        {
          no: 18,
          tanya:
            "Better air quality will not necessarily restore the species that used to grow in a place.",
          kunci: 2,
          bukti:
            "Some of the lost lichens spread poorly, and where the nearest survivors are far away, a fall in pollution may not be enough to bring them back.",
          bahas:
            "Arteche tidak yakin campuran jenis yang asli akan segera kembali, karena “a fall in pollution may not be enough to bring them back”. “A fall in pollution” menjadi “better air quality”, dan “bring them back” menjadi “restore”.",
        },
        {
          no: 19,
          tanya:
            "Lichens are useful for choosing the locations where other measurements will be made.",
          kunci: 4,
          bukti:
            "she uses them to decide which districts should receive the costly instruments that can provide firm figures",
          bahas:
            "Hanabusa memakai lumut kerak “to decide which districts should receive the costly instruments”. “Decide which districts” sama dengan “choosing the locations”, dan alat itulah yang melakukan “other measurements”.",
        },
        {
          no: 20,
          tanya:
            "Studying lichens can make members of the public more concerned about the air.",
          kunci: 1,
          bukti:
            "people who have spent a morning peering at bark through a magnifying glass start asking what they are breathing",
          bahas:
            "Menurut Prosser, orang yang sudah mengamati kulit pohon dengan kaca pembesar “start asking what they are breathing”. Artinya, mereka mulai peduli pada udara di sekitarnya.",
        },
        {
          no: 21,
          tanya:
            "Lichens can help to show which of several possible sources is responsible for pollution.",
          kunci: 3,
          bukti:
            "it may point to a particular factory rather than the busy road beside it",
          bahas:
            "Mukwara menilai metode ini bisa “settle arguments about blame”, karena campuran logamnya dapat menunjuk satu pabrik, bukan jalan di sebelahnya. “Blame” sejalan dengan “responsible”.",
        },
        {
          no: 22,
          tanya:
            "The way in which people select what to examine can make results too favourable.",
          kunci: 1,
          bukti:
            "beginners are drawn to trunks with rich growth and ignore bare ones, which makes a district look healthier than it is",
          bahas:
            "Prosser khawatir karena pemula memilih batang yang banyak lumutnya dan melewatkan yang kosong. Akibatnya, daerah itu “look healthier than it is”, atau hasilnya “too favourable”.",
        },
      ],
    },
    {
      bentuk: "isian",
      jenis: "Ringkasan",
      perintah: "Complete the summary.",
      batas: { kata: 2, angka: false },
      isi: [
        { tipe: "judul", teks: "Carrying out a lichen survey" },
        {
          tipe: "paragraf",
          teks: "Volunteers place a small ___ on the tree and note how widely each type of lichen is spread across it. Trees that are ___ are not suitable for this purpose. Comparing the results is not easy. Different trees have different bark, and its acidity can be reduced by material that the wind carries from ___. Mistakes in identifying a lichen are not considered serious, because ___ can be studied afterwards by a specialist.",
        },
      ],
      soal: [
        {
          no: 23,
          jawaban: ["wire ladder", "ladder"],
          bukti:
            "A volunteer holds a small wire ladder, divided into five squares, against a trunk",
          bahas:
            "Relawan memegang “a small wire ladder” dan menempelkannya “against a trunk”. “Holds ... against a trunk” diparafrasekan menjadi “place ... on the tree”.",
        },
        {
          no: 24,
          jawaban: ["leaning"],
          bukti:
            "Leaning trunks are left out, because rain runs mainly down one side.",
          bahas:
            "Batang yang miring (“leaning trunks”) tidak ikut didata. “Are left out” diparafrasekan menjadi “are not suitable for this purpose”. Batang yang kosong (“bare”) bukan jawabannya: pemula memang melewatkannya, tetapi itu justru kesalahan.",
        },
        {
          no: 25,
          jawaban: ["ploughed fields", "plowed fields", "fields"],
          bukti:
            "chalky dust blowing off ploughed fields can make either less acidic",
          bahas:
            "“Chalky dust blowing off ploughed fields” diparafrasekan menjadi “material that the wind carries from ...”. “Make either less acidic” sama dengan “its acidity can be reduced”.",
        },
        {
          no: 26,
          jawaban: ["dried fragments", "fragments"],
          bukti:
            "is not troubled when a species is wrongly named, since an expert can correct this later from dried fragments",
          bahas:
            "“Wrongly named” sama dengan “mistakes in identifying”, dan “an expert” menjadi “a specialist”. Ahli itu memperbaiki kesalahannya “from dried fragments”.",
        },
      ],
    },
  ],
};

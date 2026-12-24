import type { PartBaca } from "@/lib/simulasi/ielts.types";

// Academic Reading Part 3, soal 27–40: tiruan di museum. Psikolog yang dikutip
// di teks ini dan percobaannya karangan; museum, gua, dan tahunnya nyata.

export const A3: PartBaca = {
  teks: [
    {
      judul: "Not the real thing",
      berhuruf: true,
      isi: [
        "In 1873 the South Kensington Museum in London, now the Victoria and Albert, opened two vast halls in which almost nothing was what it seemed. Visitors could stroll from a Spanish cathedral doorway to Trajan’s Column, because the exhibits were plaster casts. The column had been cut in two to fit beneath the roof, but it was none the worse for that: some upper carvings stood much nearer to visitors than in Rome. Nobody felt cheated by the plaster. Such collections were then the pride of museums across Europe and America, since they let people who would never travel study the finest sculpture in the world. Within a few decades, taste had turned. Curators began to compete for originals, and casts came to look like an embarrassment. Some were put into storage, others were given away, and a good many were smashed. The plaster had not deteriorated; what had altered was the idea of what a museum was for.",
        "We like to think that we have outgrown such things, yet we accept copies more often than we admit. The dinosaur that towers over a museum hall may well be a cast, wholly or in part, since few skeletons are found complete and the real bones are heavy, fragile and wanted by researchers. Families gaze up at it with delight, even when a label states plainly what it is. Put a plaster athlete in the next gallery, however, and the same people may feel short-changed. It is often said in their defence that a skeleton is merely information, whereas a statue is art. I am not persuaded. Many of the ‘Greek’ marbles that we admire as art are themselves Roman versions of lost bronzes, and nobody asks for them to be removed. Our standards, it appears, change from one room to the next.",
        "Nor is a copy simply an original with something missing. A blind visitor can run her hands over a cast, and a child can try on a replica helmet. A cast can be painted in the bright colours that Greek marbles wore when they were new, an experiment that nobody would dare to carry out on the stone itself. It can reunite the pieces of a monument that are scattered among several countries. Strangest of all, it may preserve more than its model does. The London version of Trajan’s Column, made in the 1860s, records details that polluted air has since worn from the marble in Rome, and scholars consult it for that reason. Digital scanning now allows copies to be made more exactly, and without pressing a mould against a delicate surface.",
        "Then there is the awkward fact that looking does damage. The painted cave at Lascaux, in south-western France, was closed to the public in 1963, after the breath of its many visitors and the lighting installed for them had allowed algae and mineral deposits to form on the walls. A replica of two of its chambers opened nearby twenty years later and has drawn crowds ever since. By the time the Chauvet cave was discovered, in 1994, the lesson had been learnt: ordinary visitors have never been admitted, and are shown a reconstruction instead. Humbler things suffer too. Drawings and textiles fade in the light, so a museum may show a sheet for a few months and then shut it away for years. A good facsimile could hang there in the meantime; a bare wall protects the drawing equally well, but teaches nobody anything.",
        "What, then, is lost? Something, certainly. Ottilie Farrant, a psychologist, showed two groups of visitors the same carved box, without saying what it had been used for. Those told that it was a modern reproduction admired the workmanship as warmly as those who believed it to be medieval, and later they could list just as many of its details. What they seldom did was wonder whose hands it had passed through. That, to me, is the heart of the matter. An original is a survivor: it was there, and to stand before it is to share a room with the past. No technique, however exact, can manufacture that meeting. Even so, the thrill comes from the label rather than from anything the eye can detect. Those who defend originals most fiercely might also admit how briefly most of them are looked at.",
        "None of this excuses deceit. In 2007 a museum in Hamburg discovered that the terracotta warriors it was showing as ancient were nothing of the kind, and offered visitors their money back. Their anger was justified, but a refund was the wrong answer to it: what they were owed was an explanation. The offence lay in the claim, not in the clay. A replica that announces itself takes nothing from anyone, and museums should go beyond small print and say who made it, how and why. Once that is done, they can afford to be bolder. A carving taken from a community that holds it sacred could go home, leaving a copy behind if its owners agreed. Small museums, which may spend years pleading for the loan of one minor original, would serve their public better with a roomful of excellent copies of major ones. The Victorians, for all their plaster, were on to something.",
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
        "Harm done by admirers",
        "New techniques for making copies",
        "Different rules for different exhibits",
        "A requirement to be met first",
        "A shortage of complete skeletons",
        "A fall from favour",
        "An encounter that cannot be reproduced",
        "Handing objects back to their owners",
        "Ways in which a copy may outdo its model",
      ],
      bolehUlang: false,
      kenapaSalah: [
        "",
        "Pemindaian digital hanya disebut di kalimat terakhir paragraf tentang kelebihan tiruan.",
        "",
        "",
        "Kerangka yang jarang lengkap hanya satu alasan mengapa museum memakai cetakan dinosaurus, bukan gagasan utama paragrafnya.",
        "",
        "",
        "Ukiran yang dikembalikan hanya satu contoh di paragraf tentang kejujuran museum.",
        "",
      ],
      soal: [
        {
          no: 27,
          tanya: "Paragraph A",
          kunci: 5,
          bukti:
            "Curators began to compete for originals, and casts came to look like an embarrassment.",
          bahas:
            "Cetakan gips dulu menjadi “the pride of museums”, lalu dianggap “an embarrassment” dan banyak yang dihancurkan. Perubahan dari dibanggakan menjadi tidak disukai itulah “a fall from favour”.",
        },
        {
          no: 28,
          tanya: "Paragraph B",
          kunci: 2,
          bukti: "Our standards, it appears, change from one room to the next.",
          bahas:
            "Pengunjung senang melihat dinosaurus tiruan, tetapi bisa kecewa melihat patung tiruan. “Our standards ... change from one room to the next” diparafrasekan menjadi “different rules for different exhibits”.",
        },
        {
          no: 29,
          tanya: "Paragraph C",
          kunci: 8,
          bukti: "it may preserve more than its model does",
          bahas:
            "Paragraf ini mendaftar hal yang bisa dilakukan tiruan tetapi tidak bisa dilakukan benda aslinya: disentuh, dicat, disatukan, bahkan “preserve more than its model does”. Itulah arti “outdo its model”.",
        },
        {
          no: 30,
          tanya: "Paragraph D",
          kunci: 0,
          bukti: "Then there is the awkward fact that looking does damage.",
          bahas:
            "Kalimat pertamanya memberi gagasan utama: “looking does damage”. “Damage” sama dengan “harm”, dan “admirers” adalah orang yang datang melihat, misalnya pengunjung gua Lascaux.",
        },
        {
          no: 31,
          tanya: "Paragraph E",
          kunci: 6,
          bukti: "No technique, however exact, can manufacture that meeting.",
          bahas:
            "Paragraf ini membahas apa yang hilang kalau bendanya tiruan, yaitu pertemuan dengan masa lalu. “Meeting” sama dengan “encounter”, dan “no technique ... can manufacture” sama dengan “cannot be reproduced”.",
        },
        {
          no: 32,
          tanya: "Paragraph F",
          kunci: 3,
          bukti: "Once that is done, they can afford to be bolder.",
          bahas:
            "Museum harus jujur dulu bahwa bendanya tiruan dan menjelaskan siapa pembuatnya. “Once that is done” (setelah itu dilakukan), barulah mereka boleh “be bolder”, yaitu memakai tiruan lebih banyak. Jadi kejujuran itu adalah “a requirement to be met first” (syarat yang harus dipenuhi dulu).",
        },
      ],
    },
    {
      bentuk: "cocok",
      jenis: "Kotak kata",
      perintah: "Complete the summary using the list of words, A–H.",
      pilihan: [
        "age",
        "beauty",
        "condition",
        "craftsmanship",
        "materials",
        "owners",
        "purpose",
        "value",
      ],
      bolehUlang: false,
      kenapaSalah: [
        "",
        "Yang dikagumi kedua kelompok adalah mutu pengerjaannya (“the workmanship”), bukan keindahannya.",
        "Teks tidak menyebut apakah kotak itu masih utuh atau sudah rusak.",
        "",
        "Teks tidak menyebut kotak itu dibuat dari bahan apa.",
        "",
        "",
        "Teks tidak menyebut harga atau nilai kotak itu; yang jarang dipikirkan satu kelompok adalah siapa yang pernah memegangnya.",
      ],
      isi: [
        { tipe: "judul", teks: "An experiment with a carved box" },
        {
          tipe: "paragraf",
          teks: "Ottilie Farrant asked two groups of visitors to look at a carved box. The writer points out that neither group was told about its ___. What the visitors believed about its ___, however, depended on which group they were in. Both groups expressed equal admiration for its ___, and they were equally good at recalling details. The contrast between them lay in how much thought they gave to its ___.",
        },
      ],
      soal: [
        {
          no: 33,
          tanya: "",
          kunci: 6,
          bukti: "without saying what it had been used for",
          bahas:
            "Kotak itu ditunjukkan kepada kedua kelompok “without saying what it had been used for”. “What it had been used for” berarti kegunaannya, atau “purpose”.",
        },
        {
          no: 34,
          tanya: "",
          kunci: 0,
          bukti:
            "Those told that it was a modern reproduction admired the workmanship as warmly as those who believed it to be medieval",
          bahas:
            "Satu kelompok mengira kotak itu “modern”, kelompok lain mengira “medieval” (dari Abad Pertengahan). Jadi yang berbeda adalah anggapan mereka tentang umurnya, atau “age”.",
        },
        {
          no: 35,
          tanya: "",
          kunci: 3,
          bukti: "admired the workmanship as warmly as those who believed",
          bahas:
            "Kedua kelompok sama-sama “admired the workmanship”. “Workmanship” berarti mutu pengerjaan, sama dengan “craftsmanship”.",
        },
        {
          no: 36,
          tanya: "",
          kunci: 5,
          bukti:
            "What they seldom did was wonder whose hands it had passed through.",
          bahas:
            "Kelompok yang mengira kotak itu tiruan jarang “wonder whose hands it had passed through”. “Whose hands” menunjuk ke orang-orang yang pernah memilikinya, jadi jawabannya “owners”.",
        },
      ],
    },
    {
      bentuk: "benar",
      jenis: "Yes/No",
      perintah:
        "Do the following statements agree with the views of the writer in the text? Choose Yes if the statement agrees with the views of the writer, No if the statement contradicts the views of the writer, or Not given if it is impossible to say what the writer thinks about this.",
      soal: [
        {
          no: 37,
          tanya:
            "Cutting the cast of Trajan’s Column in two made its carvings harder to appreciate.",
          kunci: 1,
          bukti:
            "it was none the worse for that: some upper carvings stood much nearer to visitors than in Rome",
          bahas:
            "Menurut penulis, tiang itu “none the worse for that” (tidak jadi lebih buruk karena dipotong). Sebagian ukiran atasnya malah “much nearer to visitors” (jauh lebih dekat ke pengunjung) daripada di Roma. Ini kebalikan dari “harder to appreciate”.",
        },
        {
          no: 38,
          tanya: "Museums have been slow to make use of digital scanning.",
          kunci: 2,
          bukti: "",
          bahas:
            "Penulis hanya menyebut kelebihan “digital scanning”: hasilnya lebih tepat dan tidak perlu menekan cetakan ke benda yang rapuh. Ia tidak bilang apakah museum lambat atau cepat memakainya.",
        },
        {
          no: 39,
          tanya:
            "Offering visitors a refund was a suitable response from the museum in Hamburg.",
          kunci: 1,
          bukti:
            "a refund was the wrong answer to it: what they were owed was an explanation",
          bahas:
            "Penulis setuju pengunjung pantas marah, tetapi menurutnya “a refund was the wrong answer” (mengembalikan uang adalah jawaban yang salah). Yang seharusnya diberikan adalah penjelasan. Ini kebalikan dari “a suitable response”.",
        },
        {
          no: 40,
          tanya:
            "Small museums should show fine copies of important works rather than try to borrow a less important original.",
          kunci: 0,
          bukti:
            "Small museums, which may spend years pleading for the loan of one minor original, would serve their public better with a roomful of excellent copies of major ones.",
          bahas:
            "Penulis bilang museum kecil “would serve their public better” dengan “excellent copies of major ones” daripada bertahun-tahun meminta pinjaman “one minor original”. “Minor” sama dengan “less important”, dan “major” sama dengan “important”.",
        },
      ],
    },
  ],
};

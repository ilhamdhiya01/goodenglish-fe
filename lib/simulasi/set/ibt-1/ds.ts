import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const DS: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "sr1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "How come nobody told me the study session had been moved to the library?",
      },
    ],
    soal: [
      {
        no: 33,
        pilihan: [
          "I thought you'd returned it on Monday.",
          "I had no idea you'd moved.",
          "I must have studied the wrong chapter.",
          "I figured somebody already had.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini untuk barang yang dipinjam, misalnya buku perpustakaan, bukan sesi belajar yang dipindah.",
          "“You'd moved” berarti pria itu pindah rumah, padahal yang pindah adalah tempat sesi belajarnya.",
          "Ini alasan untuk hasil tes yang jelek, bukan alasan ia tidak diberi tahu.",
          "",
        ],
        bukti: "How come nobody told me",
        bahas:
          "“How come” berarti “kenapa”: pria itu mengeluh karena tidak diberi tahu. “I figured somebody already had” berarti “kukira sudah ada yang memberi tahu kamu”; setelah “had”, kata “told you” tidak diulang.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "sr2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Want to grab a seat up front before the guest speaker starts?",
      },
    ],
    soal: [
      {
        no: 34,
        pilihan: [
          "She spoke for nearly an hour.",
          "I parked my car right out front.",
          "Yes, it started right on time.",
          "I might have to slip out early.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini untuk ceramah yang sudah selesai, padahal acaranya belum mulai.",
          "“Out front” di sini tempat parkir di depan gedung, bukan kursi depan.",
          "“Started” menunjukkan acaranya sudah berlangsung, padahal wanita itu mengajak sebelum mulai.",
          "",
        ],
        bukti: "Want to grab a seat up front",
        bahas:
          "Wanita itu mengajak duduk di depan (“grab a seat up front”). “I might have to slip out early” menolak dengan halus: ia mungkin harus keluar lebih awal, jadi kursi depan kurang cocok.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "sr3.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I've read Professor Okada's comments three times, and I still don't know what she wants changed.",
      },
    ],
    soal: [
      {
        no: 35,
        pilihan: [
          "Yes, she moved it back to Tuesday.",
          "The changes took effect last fall.",
          "Her office hours start at two.",
          "Thanks, I'm glad you enjoyed it.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini tentang jadwal yang diubah, bukan komentar yang sulit dipahami.",
          "“Changes” di sini perubahan yang sudah berlaku, bukan perbaikan yang diminta dosen.",
          "",
          "Ini membalas pujian, padahal pria itu sedang bingung.",
        ],
        bukti: "I still don't know what she wants changed",
        bahas:
          "Pria itu bingung dengan komentar dosennya (“I still don't know what she wants changed”). “Her office hours start at two” secara tidak langsung menyarankan ia bertanya langsung ke dosen itu.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "sc1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Professor, about my paper. I'm thinking of advertising and how it changed American life.",
      },
      {
        oleh: "Woman",
        teks: "All of it? That's a bookshelf, not a ten-page paper.",
      },
      {
        oleh: "Man",
        teks: "I was afraid of that. What if I stick to the nineteen fifties?",
      },
      {
        oleh: "Woman",
        teks: "Better, but that's still thousands of ads. What got you interested in the first place?",
      },
      {
        oleh: "Man",
        teks: "My grandmother, actually. She saved dozens of cereal boxes from back then, and nearly all of them are aimed at kids.",
      },
      {
        oleh: "Woman",
        teks: "Well, there's your paper. Nobody else in the class has those boxes.",
      },
      {
        oleh: "Man",
        teks: "Should I interview her?",
      },
      {
        oleh: "Woman",
        teks: "Maybe later. See what the boxes tell you first.",
      },
      {
        oleh: "Man",
        teks: "Okay. I'll see her on Saturday. I could borrow a few, or photograph them all.",
      },
      {
        oleh: "Woman",
        teks: "There's time for that. This weekend, just count. How many offer a toy? How many have a cartoon on the front? Then send me one question you want them to answer.",
      },
    ],
    soal: [
      {
        no: 36,
        tanya: "Why does the professor mention a bookshelf?",
        pilihan: [
          "To show that the topic covers too much",
          "To recommend some further reading",
          "To explain where a source is kept",
          "To suggest that the subject is popular",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ia tidak menyuruh membaca buku lain; “bookshelf” hanya perumpamaan.",
          "Tidak ada sumber yang sedang dicari; “bookshelf” bukan rak sungguhan.",
          "Ia menyoroti luasnya topik itu, bukan banyaknya orang yang menyukainya.",
        ],
        bukti: "All of it? That's a bookshelf, not a ten-page paper.",
        bahas:
          "“That's a bookshelf, not a ten-page paper” berarti topik itu bisa memenuhi satu rak buku, jadi terlalu luas untuk makalah sepuluh halaman.",
      },
      {
        no: 37,
        tanya: "What does the professor want the man to do on Saturday?",
        pilihan: [
          "Borrow part of a collection",
          "Interview one of his relatives",
          "Count items of certain kinds",
          "Photograph a set of old items",
        ],
        kunci: 2,
        kenapaSalah: [
          "Meminjam beberapa kotak adalah usul pria itu, dan dosennya menjawab “There's time for that”.",
          "Soal wawancara dengan neneknya, dosennya menjawab “Maybe later”.",
          "",
          "Memotret adalah usul pria itu; menurut dosennya itu bisa dilakukan nanti.",
        ],
        bukti: "This weekend, just count.",
        bahas:
          "Pria itu akan menemui neneknya hari Sabtu, dan dosennya berkata “This weekend, just count”. Yang dihitung adalah kotak sereal yang menawarkan mainan dan yang bergambar kartun, jadi barang dengan ciri tertentu.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "sc2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "So, four of us, four sections. Everybody takes one, and we paste them together on Sunday. Easy.",
      },
      {
        oleh: "Man",
        teks: "That's how we did it in biology last term. It read like four different reports.",
      },
      {
        oleh: "Woman",
        teks: "Okay, so what would you do?",
      },
      {
        oleh: "Man",
        teks: "Split it by job instead. Two people dig up the sources, one checks them, and one gets the whole weekend to write.",
      },
      {
        oleh: "Woman",
        teks: "And guess who. I type fast, so every group I'm in makes me the writer.",
      },
      {
        oleh: "Man",
        teks: "Fair enough. We'll each draft a section, then. But once they're all in one file, I want to read the whole thing out loud to everybody. You can hear it when the style jumps.",
      },
      {
        oleh: "Woman",
        teks: "All fifteen pages? I'll make tea.",
      },
      {
        oleh: "Man",
        teks: "Please. And who's putting the file together?",
      },
      {
        oleh: "Woman",
        teks: "I can do that. Get me your section by Friday, and I'll let the other two know.",
      },
    ],
    soal: [
      {
        no: 38,
        tanya: "Why does the woman reject the man's first idea?",
        pilihan: [
          "She would probably become the writer",
          "The writer would not have enough time",
          "The sections might not fit together",
          "It did not work in her biology class",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Menurut usul itu, penulisnya mendapat “the whole weekend”, dan wanita itu tidak mempersoalkan waktunya.",
          "Itu keberatan pria itu terhadap rencana si wanita, bukan sebaliknya.",
          "Yang bercerita tentang kelas biologi adalah pria itu, dan yang dipakai di sana adalah cara lain.",
        ],
        bukti: "I type fast, so every group I'm in makes me the writer.",
        bahas:
          "Pria itu mengusulkan tugas dibagi per pekerjaan (“Split it by job”), dengan satu orang yang menulis. Wanita itu menjawab “every group I'm in makes me the writer”: ia menduga dirinya lagi yang akan disuruh menulis.",
      },
      {
        no: 39,
        tanya: "What does the man offer to do?",
        pilihan: [
          "Check the sources in each section",
          "Put the sections into a single file",
          "Explain the plan to the other two",
          "Read the report aloud to the group",
        ],
        kunci: 3,
        kenapaSalah: [
          "Memeriksa sumber adalah tugas satu orang di usul pertamanya, yang akhirnya tidak dipakai.",
          "Yang akan menggabungkan bagiannya adalah wanita itu (“I can do that”).",
          "Yang akan mengabari dua anggota lain adalah wanita itu (“I'll let the other two know”).",
          "",
        ],
        bukti: "I want to read the whole thing out loud to everybody.",
        bahas:
          "Pria itu berkata “I want to read the whole thing out loud to everybody”, supaya terdengar kalau gaya tulisannya berubah. “Out loud” sama dengan “aloud”, dan “the whole thing” adalah seluruh laporannya.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "st1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "At my first symphony concert, the orchestra finished the opening part, or movement, and I clapped. Alone. The people in front of me turned around. The man beside me didn't frown or whisper. He just held up his program and put his finger on the number four. Four movements, and we'd heard one. These days, you wait until the very end. But in the seventeen hundreds, that rule would have seemed strange.",
      },
      {
        oleh: "Woman",
        teks: "Take a letter that Mozart wrote to his father in seventeen seventy-eight, after a new symphony of his was played in Paris. In the middle of the first movement, he said, there was a passage he was sure people would like. They did, and they clapped right there, over the music. He'd expected it, so he'd brought the passage back near the end, and they clapped again.",
      },
      {
        oleh: "Woman",
        teks: "The last movement began with just the violins, very softly, and people told each other to hush. Then the whole orchestra came in, and they started clapping right away. Mozart knew exactly what he was doing.",
      },
      {
        oleh: "Woman",
        teks: "So when did we all go quiet? Think of men's hats. Most men used to wear one every time they left the house. Nobody passed a law against them. You just saw fewer of them every year. It was the same with clapping. Over the next century or so, people came to think of a symphony as one complete work, something serious, and any noise in the middle began to feel like an interruption.",
      },
      {
        oleh: "Woman",
        teks: "Now, on Friday we're all going to hear a symphony, by Brahms this time. Please follow the rule. You don't have to count the movements. I'll clap first, and you can join in. And never mind the people around you. Just put a small mark on your program wherever you'd have clapped if you'd been in that audience in Paris.",
      },
    ],
    soal: [
      {
        no: 40,
        tanya: "What is the talk mainly about?",
        pilihan: [
          "How Paris audiences differed from others",
          "How concerts became open to everyone",
          "How composers learned to surprise audiences",
          "How audiences' habits at concerts changed",
        ],
        kunci: 3,
        kenapaSalah: [
          "Paris hanya contoh; penontonnya tidak dibandingkan dengan penonton di kota lain.",
          "Siapa yang boleh menonton konser tidak dibahas.",
          "Kejutan Mozart hanya satu contoh, dan cara komposer lain tidak dibahas.",
          "",
        ],
        bukti: "So when did we all go quiet?",
        bahas:
          "Dosen membandingkan penonton dulu, yang bertepuk tangan di tengah musik, dengan penonton sekarang, yang menunggu sampai akhir. Pertanyaannya “So when did we all go quiet?” menunjukkan topiknya: kebiasaan penonton yang berubah.",
      },
      {
        no: 41,
        tanya: "What did the man sitting beside the professor do?",
        pilihan: [
          "He whispered a few words of advice",
          "He pointed to part of his program",
          "He frowned at her in surprise",
          "He turned around to look at her",
        ],
        kunci: 1,
        kenapaSalah: [
          "Dosen berkata pria itu tidak berbisik (“didn't frown or whisper”).",
          "",
          "Pria itu juga tidak mengerutkan dahi (“didn't frown or whisper”).",
          "Yang menoleh adalah orang-orang di depannya, bukan pria di sebelahnya.",
        ],
        bukti:
          "He just held up his program and put his finger on the number four.",
        bahas:
          "Pria itu mengangkat buku acaranya dan “put his finger on the number four”. Jadi ia menunjuk satu bagian di buku acara itu, untuk memberi tahu bahwa simfoninya punya empat bagian.",
      },
      {
        no: 42,
        tanya: "Why does the professor mention men's hats?",
        pilihan: [
          "To describe how concertgoers dressed",
          "To give another example of a strict rule",
          "To show that something happened gradually",
          "To point out a common cause of complaints",
        ],
        kunci: 2,
        kenapaSalah: [
          "Topi itu dipakai setiap keluar rumah; pakaian penonton konser tidak dibahas.",
          "Dosen justru berkata tidak ada aturan yang melarangnya (“Nobody passed a law against them”).",
          "",
          "Tidak ada yang disebut mengeluh soal topi.",
        ],
        bukti: "You just saw fewer of them every year.",
        bahas:
          "Topi pria tidak hilang sekaligus: “You just saw fewer of them every year”. Lalu dosen berkata “It was the same with clapping”, jadi tepuk tangan di tengah musik juga hilang sedikit demi sedikit.",
      },
      {
        no: 43,
        tanya: "What does the professor want students to do on Friday?",
        pilihan: [
          "Keep count of the movements",
          "Mark the parts they enjoy most",
          "Watch how the other listeners react",
          "Listen for a tune by Mozart",
        ],
        kunci: 1,
        kenapaSalah: [
          "Dosen berkata mereka tidak perlu menghitungnya (“You don't have to count the movements”).",
          "",
          "Dosen berkata “never mind the people around you”, jadi orang lain tidak perlu diperhatikan.",
          "Simfoni hari Jumat karya Brahms, bukan Mozart.",
        ],
        bukti:
          "Just put a small mark on your program wherever you'd have clapped if you'd been in that audience in Paris.",
        bahas:
          "Mahasiswa diminta memberi tanda “wherever you'd have clapped” seandainya mereka penonton di Paris. Penonton di Paris bertepuk tangan saat menyukai musiknya, jadi yang ditandai adalah bagian yang paling mereka nikmati.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "st2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I'm passing around a gray block. Go ahead, scratch it with a key. It looks Roman, but one of my students made it four years ago, from lime, volcanic ash, and chunks of rock. She packed the mixture in a wooden box and set it in a tank of seawater, the way Roman builders packed theirs into frames in the sea. Two weeks later, I could still push my thumb into it. I told her to throw it out. Luckily, she didn't.",
      },
      {
        oleh: "Man",
        teks: "On the coast of Italy, blocks of the real thing have been sitting in the sea for about two thousand years, and many of them are still solid. A modern pier often needs major repairs within about fifty. So what's the secret?",
      },
      {
        oleh: "Man",
        teks: "Part of it is the recipe, and part of it is the sea. Concrete has tiny spaces in it, and over the years, seawater worked its way in. You'd expect that to do damage. Instead, the water dissolved some of the ash, and new crystals slowly grew in the gaps, so small cracks had trouble spreading.",
      },
      {
        oleh: "Man",
        teks: "So should we all go back to the Roman way? Well, my first apartment came with a beautiful old iron frying pan. It took ten minutes to heat up, and I could hardly lift it. Most nights, I used the microwave. Roman concrete is a bit like that. It needs far more time to gain strength, and it isn't as strong as what we pour today.",
      },
      {
        oleh: "Man",
        teks: "I have a friend who designs bridges. I expected her to complain about that, or about the price. But no, it was the crystals. She couldn't believe the stuff was still changing. She wants her concrete to sit still. For a sea wall, though, where nobody's in a hurry and repairs cost a fortune, I think I could talk her into it.",
      },
    ],
    soal: [
      {
        no: 44,
        tanya: "What does the professor say about the block he passes around?",
        pilihan: [
          "It was found in an old Roman harbor",
          "It was made by one of his students",
          "It was once part of a modern pier",
          "It was borrowed from a museum",
        ],
        kunci: 1,
        kenapaSalah: [
          "Baloknya hanya terlihat seperti buatan Romawi; yang asli ada di laut di pantai Italia.",
          "",
          "Dermaga modern disebut sebagai perbandingan, bukan asal balok itu.",
          "Museum tidak disebut; baloknya buatan mahasiswanya sendiri.",
        ],
        bukti: "one of my students made it four years ago",
        bahas:
          "Dosen berkata “It looks Roman, but one of my students made it four years ago”. Jadi balok yang diedarkan itu buatan mahasiswanya, bukan peninggalan Romawi.",
      },
      {
        no: 45,
        tanya: "What did the professor think of the block at first?",
        pilihan: [
          "It ought to be in a museum",
          "It was stronger than he expected",
          "It was not worth keeping",
          "It should go back in the water",
        ],
        kunci: 2,
        kenapaSalah: [
          "Awalnya ia malah menyuruh membuang balok itu.",
          "Setelah dua minggu baloknya masih lunak: jempolnya bisa menekannya.",
          "",
          "Baloknya memang pernah direndam di air laut, tetapi ia tidak menyuruh merendamnya lagi.",
        ],
        bukti: "I told her to throw it out.",
        bahas:
          "Setelah dua minggu baloknya masih lunak, lalu dosen itu berkata “I told her to throw it out”. Jadi awalnya ia merasa balok itu tidak perlu disimpan. “Luckily, she didn't” menunjukkan ia kemudian berubah pikiran.",
      },
      {
        no: 46,
        tanya: "Why does the professor mention an iron frying pan?",
        pilihan: [
          "To suggest that old ways can be impractical",
          "To show that old tools can last for generations",
          "To explain how heat makes concrete harder",
          "To compare the weight of two materials",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Wajannya memang tua, tetapi yang diceritakan adalah repotnya memakai wajan itu, bukan awetnya.",
          "Yang dipanaskan adalah wajannya; pengaruh panas pada beton tidak dibahas.",
          "Wajannya memang berat, tetapi berat beton tidak dibandingkan dengan apa pun.",
        ],
        bukti: "It took ten minutes to heat up, and I could hardly lift it.",
        bahas:
          "Wajan itu bagus, tetapi lama panasnya dan berat, jadi dosen itu lebih sering memakai microwave. Lalu ia berkata “Roman concrete is a bit like that”: cara lama itu bagus, tetapi tidak selalu praktis.",
      },
      {
        no: 47,
        tanya: "What bothers the professor's friend about Roman concrete?",
        pilihan: [
          "It costs too much to make",
          "It does not stay the same",
          "It takes too long to harden",
          "It is too weak for a bridge",
        ],
        kunci: 1,
        kenapaSalah: [
          "Dosen mengira temannya akan mengeluhkan harganya, tetapi ternyata tidak (“But no”).",
          "",
          "Betonnya memang lama menjadi kuat, tetapi bukan itu yang dikeluhkan temannya.",
          "Betonnya memang tidak sekuat beton sekarang, tetapi bukan itu yang dikeluhkan temannya.",
        ],
        bukti: "She couldn't believe the stuff was still changing.",
        bahas:
          "Yang mengganggu temannya adalah kristalnya: “She couldn't believe the stuff was still changing”. Ia ingin betonnya “sit still”, artinya tidak berubah lagi setelah jadi.",
      },
    ],
  },
];

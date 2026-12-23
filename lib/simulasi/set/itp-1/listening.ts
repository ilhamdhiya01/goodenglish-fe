import type { Rekaman } from "@/lib/simulasi/simulasi.types";

export const LISTENING: Rekaman[] = [
  {
    part: "A",
    audio: "a01.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I heard you dropped the statistics course. Was it really that hard?",
      },
      {
        oleh: "Woman",
        teks: "Not at all. It met at the same time as my lab, and the lab is required.",
      },
    ],
    soal: [
      {
        no: 1,
        kunci: 2,
        jenis: "Maksud",
        bahas:
          "Mata kuliah itu “met at the same time as my lab”, jadi dia tidak bisa mengikuti keduanya dan memilih lab yang wajib.",
        tanya: "What does the woman mean?",
        audio: "q01.mp3",
        pilihan: [
          "She found the course too difficult.",
          "She was doing poorly in her lab work.",
          "She could not take both classes.",
          "She had already met the requirement.",
        ],
        kenapaSalah: [
          "Dia menjawab “Not at all” saat ditanya apakah sulit.",
          "Lab hanya disebut karena waktunya sama, bukan karena nilainya buruk.",
          "",
          "“Met” di sini soal jam kelasnya, bukan syarat yang sudah dipenuhi.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a02.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Professor Dalton's lecture on coral reefs ran way over. Did you stay for all of it?",
      },
      {
        oleh: "Man",
        teks: "I did, and I could have listened for another hour.",
      },
    ],
    soal: [
      {
        no: 2,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“I could have listened for another hour” berarti dia masih betah mendengarkan, jadi dia sangat menikmati kuliahnya.",
        tanya: "What does the man mean?",
        audio: "q02.mp3",
        pilihan: [
          "He left before the lecture ended.",
          "He enjoyed the lecture very much.",
          "He had trouble hearing the lecture.",
          "He had another lecture an hour later.",
        ],
        kenapaSalah: [
          "Dia menjawab “I did”, artinya dia tinggal sampai selesai.",
          "",
          "Kata “listened” tidak menunjukkan masalah pendengaran.",
          "“Another hour” berarti satu jam lagi, bukan kuliah lain.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a03.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "My printer just ran out of ink, and this paper is due at noon.",
      },
      {
        oleh: "Woman",
        teks: "The computer lab in Harris Hall is open. Why not just use one of theirs?",
      },
    ],
    soal: [
      {
        no: 3,
        kunci: 1,
        jenis: "Saran",
        bahas:
          "“Why not just use one of theirs?” adalah saran untuk memakai printer milik lab komputer.",
        tanya: "What does the woman suggest the man do?",
        audio: "q03.mp3",
        pilihan: [
          "Ask his professor for more time",
          "Take his work to a computer lab",
          "Borrow a printer from his roommate",
          "Buy some more ink before noon",
        ],
        kenapaSalah: [
          "Tidak ada saran untuk meminta tambahan waktu.",
          "",
          "“One of theirs” adalah printer milik lab, bukan milik teman sekamar.",
          "Tintanya memang habis, tetapi dia tidak menyarankan membelinya.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a04.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Are you going to the hockey game tonight?",
      },
      {
        oleh: "Man",
        teks: "If I hadn't promised to help my roommate move, I'd be the first one in line.",
      },
    ],
    soal: [
      {
        no: 4,
        kunci: 3,
        jenis: "Maksud",
        bahas:
          "“If I hadn't promised …, I'd be the first one in line” adalah pengandaian. Kenyataannya dia sudah berjanji membantu, jadi tidak bisa menonton.",
        tanya: "What does the man mean?",
        audio: "q04.mp3",
        pilihan: [
          "He was the first to buy a ticket.",
          "He is going to the game with his roommate.",
          "He promised to save a place in line.",
          "He is unable to go to the game.",
        ],
        kenapaSalah: [
          "“First one in line” hanya pengandaian, bukan kejadian nyata.",
          "Teman sekamarnya akan pindahan, bukan menonton.",
          "Janjinya adalah membantu pindahan, bukan menjaga antrean.",
          "",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a05.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Have you seen the new schedule? They've put our seminar at seven thirty in the morning.",
      },
      {
        oleh: "Woman",
        teks: "Seven thirty? You can't be serious!",
      },
    ],
    soal: [
      {
        no: 5,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "Dia mengulang “Seven thirty?” lalu berkata “You can't be serious!”, tanda kaget karena seminarnya sepagi itu.",
        tanya: "What does the woman mean?",
        audio: "q05.mp3",
        pilihan: [
          "She did not expect such an early class.",
          "She has another class at that hour.",
          "She has already seen the new schedule.",
          "She is glad to have a morning class.",
        ],
        kenapaSalah: [
          "",
          "Dia hanya kaget soal jamnya; kelas lain tidak disebut.",
          "Dia kaget mendengar jamnya, jadi kabar itu baru baginya.",
          "Nadanya kaget dan tidak percaya, bukan senang.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a06.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Did Kevin ever return the calculator you lent him?",
      },
      {
        oleh: "Man",
        teks: "He finally did, but only after I'd reminded him half a dozen times.",
      },
    ],
    soal: [
      {
        no: 6,
        kunci: 1,
        jenis: "Kesimpulan",
        bahas:
          "“Finally” dan “only after I'd reminded him half a dozen times” menunjukkan Kevin lama sekali mengembalikannya.",
        tanya: "What does the man imply about Kevin?",
        audio: "q06.mp3",
        pilihan: [
          "He has lost the calculator.",
          "He was slow to return the calculator.",
          "He needs the calculator again.",
          "He has several calculators of his own.",
        ],
        kenapaSalah: [
          "Kalkulatornya sudah kembali: “He finally did”.",
          "",
          "Tidak ada kabar bahwa Kevin mau meminjam lagi.",
          "“Half a dozen” adalah jumlah pengingat, bukan kalkulator.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a07.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I can't make heads or tails of this chemistry chapter.",
      },
      {
        oleh: "Woman",
        teks: "Neither could I, until I went to the review session. There's another one on Thursday.",
      },
    ],
    soal: [
      {
        no: 7,
        kunci: 1,
        jenis: "Saran",
        bahas:
          "Dia baru paham setelah ikut “the review session”, lalu memberi tahu “There's another one on Thursday”. Artinya, si pria sebaiknya ikut juga.",
        tanya: "What does the woman suggest the man do?",
        audio: "q07.mp3",
        pilihan: [
          "Meet with the professor on Thursday",
          "Go to an extra class session",
          "Study the chapter with her",
          "Read the chapter a second time",
        ],
        kenapaSalah: [
          "Hari Kamis adalah jadwal sesinya, bukan janji dengan dosen.",
          "",
          "Dia menceritakan pengalamannya, bukan mengajak belajar bersama.",
          "“Another one” adalah sesi berikutnya, bukan membaca sekali lagi.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a08.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "The food in the cafeteria has gotten so much better since they hired the new cook.",
      },
      {
        oleh: "Man",
        teks: "You can say that again!",
      },
    ],
    soal: [
      {
        no: 8,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“You can say that again!” adalah ungkapan yang berarti sangat setuju, bukan permintaan untuk mengulang.",
        tanya: "What does the man mean?",
        audio: "q08.mp3",
        pilihan: [
          "He agrees with the woman.",
          "He did not hear the woman.",
          "He has not met the new cook.",
          "He would like some more food.",
        ],
        kenapaSalah: [
          "",
          "Ungkapan ini bukan permintaan agar ucapannya diulang.",
          "Dia tidak bicara soal pernah bertemu atau tidak.",
          "“Again” bagian dari ungkapan, bukan minta tambah makanan.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a09.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "How did your presentation go? You looked so nervous this morning.",
      },
      {
        oleh: "Woman",
        teks: "I was. But once I got started, the words just flowed.",
      },
    ],
    soal: [
      {
        no: 9,
        kunci: 2,
        jenis: "Maksud",
        bahas:
          "“Once I got started, the words just flowed” berarti setelah mulai, kata-katanya keluar begitu saja. Jadi presentasinya lancar.",
        tanya: "What does the woman mean?",
        audio: "q09.mp3",
        pilihan: [
          "She forgot part of what she had to say.",
          "She felt calm before she began.",
          "She found it easy to speak.",
          "She spoke longer than she had planned.",
        ],
        kenapaSalah: [
          "“The words just flowed” justru berarti kata-katanya mudah keluar.",
          "Dia menjawab “I was”, artinya tadi pagi memang gugup.",
          "",
          "“Flowed” berarti lancar, bukan terlalu lama.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a10.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "The bookstore is out of the biology text, and we have a quiz on Monday.",
      },
      {
        oleh: "Man",
        teks: "Not to worry. I've got a copy, and I've already finished studying.",
      },
    ],
    soal: [
      {
        no: 10,
        kunci: 3,
        jenis: "Kesimpulan",
        bahas:
          "“Not to worry. I've got a copy” dan dia sudah selesai belajar, jadi si wanita boleh memakai bukunya.",
        tanya: "What does the man imply?",
        audio: "q10.mp3",
        pilihan: [
          "The quiz will not be difficult.",
          "The bookstore has one more copy.",
          "He will study with the woman on Monday.",
          "The woman can borrow his book.",
        ],
        kenapaSalah: [
          "“Not to worry” soal bukunya, bukan mudahnya kuis.",
          "Buku itu miliknya sendiri; di toko sudah habis.",
          "Dia sudah selesai belajar, dan Senin adalah hari kuis.",
          "",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a11.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Should we take the campus shuttle to the art museum?",
      },
      {
        oleh: "Woman",
        teks: "On a beautiful day like this? It's only ten minutes on foot.",
      },
    ],
    soal: [
      {
        no: 11,
        kunci: 1,
        jenis: "Saran",
        bahas:
          "Cuacanya bagus dan jaraknya “only ten minutes on foot”, jadi dia mengajak berjalan kaki.",
        tanya: "What does the woman suggest they do?",
        audio: "q11.mp3",
        pilihan: [
          "Visit the museum on another day",
          "Walk to the museum",
          "Wait ten minutes for the shuttle",
          "Spend the day on campus",
        ],
        kenapaSalah: [
          "“A beautiful day like this” justru alasan untuk pergi sekarang.",
          "",
          "Sepuluh menit adalah waktu berjalan kaki, bukan menunggu.",
          "Dia tetap mau ke museum, hanya tidak naik shuttle.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a12.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Congratulations on the essay prize! You must have known you had a good chance.",
      },
      {
        oleh: "Man",
        teks: "Are you kidding? I almost didn't bother to enter.",
      },
    ],
    soal: [
      {
        no: 12,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“Are you kidding?” menolak anggapan bahwa dia yakin menang; dia bahkan hampir tidak ikut lomba.",
        tanya: "What does the man mean?",
        audio: "q12.mp3",
        pilihan: [
          "He did not expect to win.",
          "He forgot to enter the contest.",
          "He was not told about the prize.",
          "He does not think the prize is important.",
        ],
        kenapaSalah: [
          "",
          "“Almost didn't” berarti hampir tidak ikut, tetapi akhirnya ikut.",
          "Dia tidak mengatakan belum diberi tahu soal hadiahnya.",
          "Yang dia ragukan peluangnya, bukan pentingnya hadiah.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a13.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I've been trying to reach Professor Lin all week about my research proposal.",
      },
      {
        oleh: "Woman",
        teks: "She's at a conference until the end of the month. Doctor Ortega is advising her students while she's away.",
      },
    ],
    soal: [
      {
        no: 13,
        kunci: 3,
        jenis: "Saran",
        bahas:
          "“Doctor Ortega is advising her students while she's away” menyiratkan si pria sebaiknya menemui Doctor Ortega.",
        tanya: "What does the woman imply the man should do?",
        audio: "q13.mp3",
        pilihan: [
          "Revise his proposal by next week",
          "Wait for Professor Lin to return",
          "Leave a message for Professor Lin",
          "Take his questions to someone else",
        ],
        kenapaSalah: [
          "Isi proposalnya tidak dipermasalahkan.",
          "Dia tidak perlu menunggu, karena sudah ada penggantinya.",
          "Professor Lin sedang pergi, dan meninggalkan pesan tidak disebut.",
          "",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a14.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "It's so stuffy in here. Would it bother you if I opened a window?",
      },
      {
        oleh: "Man",
        teks: "Not a bit. I was just about to get up and do it myself.",
      },
    ],
    soal: [
      {
        no: 14,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“Not a bit” berarti dia sama sekali tidak keberatan. Dia bahkan baru mau membuka jendela sendiri, jadi dia juga ingin udara segar.",
        tanya: "What does the man mean?",
        audio: "q14.mp3",
        pilihan: [
          "He is feeling a little cold.",
          "He wants some fresh air, too.",
          "He has just opened a window.",
          "He was about to leave the room.",
        ],
        kenapaSalah: [
          "“Not a bit” berarti tidak keberatan, bukan sedikit kedinginan.",
          "",
          "“Just about to” berarti baru akan membukanya, belum dilakukan.",
          "Dia mau bangun untuk membuka jendela, bukan untuk pergi.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a15.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Is Anita still planning to major in music? She seemed so sure about it.",
      },
      {
        oleh: "Woman",
        teks: "This week it's economics. Ask me again next week.",
      },
    ],
    soal: [
      {
        no: 15,
        kunci: 2,
        jenis: "Kesimpulan",
        bahas:
          "“This week it's economics. Ask me again next week” menyindir bahwa pilihan Anita bisa berubah lagi minggu depan.",
        tanya: "What does the woman imply about Anita?",
        audio: "q15.mp3",
        pilihan: [
          "She plans to study both subjects.",
          "She is too busy to talk this week.",
          "She changes her mind often.",
          "She is doing well in economics.",
        ],
        kenapaSalah: [
          "Economics menggantikan music, bukan diambil bersamaan.",
          "“This week” soal pilihan jurusannya, bukan kesibukannya.",
          "",
          "Nilai atau kemampuannya tidak disebut.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a16.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "The library's about to close, and I still have two journal articles to read.",
      },
      {
        oleh: "Man",
        teks: "They'll let you check out journals overnight, as long as they're back by nine.",
      },
    ],
    soal: [
      {
        no: 16,
        kunci: 3,
        jenis: "Maksud",
        bahas:
          "“Check out journals overnight” berarti meminjam jurnal semalam, jadi dia bisa membacanya di rumah.",
        tanya: "What does the man mean?",
        audio: "q16.mp3",
        pilihan: [
          "The library will stay open until nine.",
          "The articles are not worth reading.",
          "The woman has kept the journals too long.",
          "The woman can take the journals home.",
        ],
        kenapaSalah: [
          "Pukul sembilan adalah batas pengembalian, bukan jam tutup.",
          "Dia tidak menilai isi artikelnya.",
          "Jurnalnya belum dia pinjam, jadi tidak mungkin terlambat kembali.",
          "",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a17.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Weren't we supposed to turn in our lab reports today?",
      },
      {
        oleh: "Woman",
        teks: "We were, but so many people complained that Professor Haines gave us until Monday.",
      },
    ],
    soal: [
      {
        no: 17,
        kunci: 2,
        jenis: "Maksud",
        bahas:
          "“Gave us until Monday” berarti batas pengumpulannya diundur ke hari Senin, jadi mereka masih punya waktu untuk mengerjakannya.",
        tanya: "What does the woman mean?",
        audio: "q17.mp3",
        pilihan: [
          "They have to hand in their reports today.",
          "They will get their reports back on Monday.",
          "They can still work on their reports.",
          "They will have to do their reports over.",
        ],
        kenapaSalah: [
          "“We were, but …” berarti rencana hari ini sudah berubah.",
          "Hari Senin adalah batas pengumpulan, bukan hari laporan dikembalikan.",
          "",
          "Yang mengeluh adalah mahasiswa; dosennya tidak meminta laporan diulang.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a18.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I have to be at the airport by six. Could you possibly give me a ride?",
      },
      {
        oleh: "Man",
        teks: "I would if I could, but my car's been in the shop since Tuesday.",
      },
    ],
    soal: [
      {
        no: 18,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“I would if I could, but …” adalah penolakan halus: mobilnya “in the shop”, artinya sedang di bengkel.",
        tanya: "What does the man mean?",
        audio: "q18.mp3",
        pilihan: [
          "His car is being repaired.",
          "He has other plans at six.",
          "He needs to buy something first.",
          "He has lent his car to a friend.",
        ],
        kenapaSalah: [
          "",
          "Pukul enam adalah waktu si wanita harus di bandara.",
          "“In the shop” berarti di bengkel, bukan berbelanja.",
          "Mobilnya ada di bengkel, bukan dipinjam teman.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a19.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "That was quite a storm last night. Did it keep you up?",
      },
      {
        oleh: "Woman",
        teks: "I hardly slept a wink, and I've got an exam at ten.",
      },
    ],
    soal: [
      {
        no: 19,
        kunci: 2,
        jenis: "Maksud",
        bahas:
          "“I hardly slept a wink” berarti hampir tidak tidur sama sekali, jadi dia terjaga hampir semalaman.",
        tanya: "What does the woman mean?",
        audio: "q19.mp3",
        pilihan: [
          "She slept through the storm.",
          "She stayed up to study for an exam.",
          "She was awake most of the night.",
          "She woke up too late for her exam.",
        ],
        kenapaSalah: [
          "“Hardly slept” justru berarti hampir tidak tidur.",
          "Yang membuatnya terjaga adalah badai, bukan belajar.",
          "",
          "Ujiannya baru akan mulai pukul sepuluh.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a20.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I'm thinking of signing up for Professor Reed's poetry class. What's it like?",
      },
      {
        oleh: "Man",
        teks: "I took it last spring. I hope you like writing a paper every week.",
      },
    ],
    soal: [
      {
        no: 20,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "“I hope you like writing a paper every week” memperingatkan bahwa tugas di kelas itu banyak.",
        tanya: "What does the man imply about the class?",
        audio: "q20.mp3",
        pilihan: [
          "The assignments take a lot of time.",
          "The poems are difficult to understand.",
          "The professor grades papers strictly.",
          "The class fills up early every spring.",
        ],
        kenapaSalah: [
          "",
          "Dia membahas makalah mingguan, bukan sulitnya puisi.",
          "Yang disebut seringnya menulis makalah, bukan cara menilainya.",
          "Musim semi hanya waktu dia mengambil kelas itu.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a21.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "We're heading out for pizza. Want to come along?",
      },
      {
        oleh: "Woman",
        teks: "I'm right in the middle of a math problem. Give me half an hour, and save me a seat.",
      },
    ],
    soal: [
      {
        no: 21,
        kunci: 1,
        jenis: "Kesimpulan",
        bahas:
          "Dia minta waktu “half an hour” untuk soal matematikanya dan “save me a seat”, jadi dia menyusul setelah selesai.",
        tanya: "What will the woman probably do?",
        audio: "q21.mp3",
        pilihan: [
          "Eat by herself after she studies",
          "Meet the others a little later",
          "Have the man bring her some pizza",
          "Go along now and finish her work later",
        ],
        kenapaSalah: [
          "“Save me a seat” berarti dia mau makan bersama mereka, bukan sendirian.",
          "",
          "Dia minta disisakan kursi, bukan dibawakan pizza.",
          "Dia menyelesaikan soalnya dulu, baru pergi.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a22.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Paul's upset. The concert is sold out, and he really wanted to go.",
      },
      {
        oleh: "Man",
        teks: "You mean he never got a ticket? He told me weeks ago he was on his way to buy one.",
      },
    ],
    soal: [
      {
        no: 22,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "“You mean he never got a ticket?” menunjukkan si pria heran, karena mengira Paul sudah membelinya.",
        tanya: "What had the man assumed about Paul?",
        audio: "q22.mp3",
        pilihan: [
          "He already had a ticket.",
          "He had sold his ticket.",
          "He did not care for concerts.",
          "He was going to be in the concert.",
        ],
        kenapaSalah: [
          "",
          "“Sold out” berarti tiketnya habis, bukan Paul menjual tiket.",
          "Paul justru dulu bilang mau membeli tiket.",
          "Paul ingin menonton, bukan tampil.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a23.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "If you want that package to go out today, the campus post office closes at noon.",
      },
      {
        oleh: "Woman",
        teks: "At noon? Then I'd better get going.",
      },
    ],
    soal: [
      {
        no: 23,
        kunci: 3,
        jenis: "Kesimpulan",
        bahas:
          "Setelah tahu kantor pos tutup siang itu, dia berkata “I'd better get going”, artinya dia segera berangkat ke sana.",
        tanya: "What will the woman probably do next?",
        audio: "q23.mp3",
        pilihan: [
          "Have lunch with the man",
          "Telephone the post office",
          "Wait for a package to arrive",
          "Take a package to be mailed",
        ],
        kenapaSalah: [
          "“Noon” adalah jam tutup, bukan ajakan makan siang.",
          "Dia mau berangkat, bukan menelepon.",
          "Paketnya akan dikirim, bukan diterima.",
          "",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a24.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "My pictures from the geology trip came out so dark. Yours are terrific!",
      },
      {
        oleh: "Man",
        teks: "I can't take any credit for them. I left my camera on the bus, so my lab partner used hers.",
      },
    ],
    soal: [
      {
        no: 24,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“I can't take any credit for them” berarti itu bukan hasil karyanya; “my lab partner used hers”, jadi temannya yang memotret.",
        tanya: "What does the man mean?",
        audio: "q24.mp3",
        pilihan: [
          "His pictures were also too dark.",
          "Someone else took the pictures.",
          "He borrowed a camera for the trip.",
          "He did not get credit for the course.",
        ],
        kenapaSalah: [
          "Si wanita memuji fotonya “terrific”, dan itu tidak dibantah.",
          "",
          "Temannya memakai kameranya sendiri; dia tidak meminjamnya.",
          "“Credit” di sini berarti pujian, bukan nilai kuliah.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a25.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "The heat in my dorm room has been off since Sunday. I guess I should tell someone.",
      },
      {
        oleh: "Woman",
        teks: "Since Sunday? You should have called the housing office right away.",
      },
    ],
    soal: [
      {
        no: 25,
        kunci: 3,
        jenis: "Maksud",
        bahas:
          "“You should have called … right away” berarti seharusnya dia melapor sejak awal, tetapi dia menunda.",
        tanya: "What does the woman mean?",
        audio: "q25.mp3",
        pilihan: [
          "The housing office was closed on Sunday.",
          "The man ought to move to another room.",
          "The housing office already knows about it.",
          "The man waited too long to report the problem.",
        ],
        kenapaSalah: [
          "Minggu adalah hari pemanasnya mati, bukan hari tutup kantor.",
          "Dia menyuruh melapor, bukan pindah kamar.",
          "Si pria belum memberi tahu siapa pun.",
          "",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a26.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Are you still running five miles every morning?",
      },
      {
        oleh: "Man",
        teks: "I used to. These days I'm lucky if I make it to the gym once a week.",
      },
    ],
    soal: [
      {
        no: 26,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“I used to” berarti dulu, dan sekarang ke gym seminggu sekali pun sudah untung. Jadi olahraganya berkurang.",
        tanya: "What does the man mean?",
        audio: "q26.mp3",
        pilihan: [
          "He exercises less than he did before.",
          "He is used to getting up early.",
          "He now runs at the gym every morning.",
          "He feels lucky to live near the gym.",
        ],
        kenapaSalah: [
          "",
          "“I used to” berarti dulu melakukannya, bukan terbiasa.",
          "Ke gym saja paling banyak seminggu sekali.",
          "“I'm lucky if” soal jarangnya ke gym, bukan jaraknya.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a27.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "We still need a poster for the play. Why don't we ask Martin to design one?",
      },
      {
        oleh: "Woman",
        teks: "Martin? He can barely draw a straight line!",
      },
    ],
    soal: [
      {
        no: 27,
        kunci: 2,
        jenis: "Kesimpulan",
        bahas:
          "“He can barely draw a straight line” berarti Martin hampir tidak bisa menggambar, jadi tidak cocok membuat poster.",
        tanya: "What does the woman imply about Martin?",
        audio: "q27.mp3",
        pilihan: [
          "He has too much to do already.",
          "He is not interested in the play.",
          "He has little talent for art.",
          "He has almost finished a design.",
        ],
        kenapaSalah: [
          "Yang diragukan kemampuannya, bukan waktunya.",
          "Minat Martin pada drama itu tidak disebut.",
          "",
          "“Barely” berarti hampir tidak bisa, bukan hampir selesai.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a28.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I can't decide between the apartment on Elm Street and the one by the river.",
      },
      {
        oleh: "Man",
        teks: "They'll both still be there tomorrow. If I were you, I'd sleep on it.",
      },
    ],
    soal: [
      {
        no: 28,
        kunci: 1,
        jenis: "Saran",
        bahas:
          "“Sleep on it” berarti menunda keputusan sampai besok supaya bisa dipikirkan dulu. Itu aman, karena kata si pria, “They'll both still be there tomorrow”.",
        tanya: "What does the man suggest the woman do?",
        audio: "q28.mp3",
        pilihan: [
          "Take the apartment by the river",
          "Choose between them tomorrow",
          "Visit both apartments again",
          "Keep looking for a better one",
        ],
        kenapaSalah: [
          "Dia tidak memilihkan salah satu apartemen.",
          "",
          "“Still be there tomorrow” berarti tidak perlu buru-buru, bukan harus dilihat lagi.",
          "Dia tidak menyarankan mencari apartemen lain.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a29.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I stood in line for almost an hour just to get a parking permit.",
      },
      {
        oleh: "Woman",
        teks: "You're not the only one. I missed half of my history class.",
      },
    ],
    soal: [
      {
        no: 29,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“You're not the only one” berarti dia mengalami hal yang sama: antre lama sampai ketinggalan setengah kelas.",
        tanya: "What does the woman mean?",
        audio: "q29.mp3",
        pilihan: [
          "She also had a long wait.",
          "She was the only person in line.",
          "She could not find a place to park.",
          "She has only one class today.",
        ],
        kenapaSalah: [
          "",
          "“Not the only one” berarti ada orang lain yang mengalaminya.",
          "Yang dibahas antrean izin parkir, bukan mencari tempat parkir.",
          "“Only one” merujuk pada orang, bukan jumlah kelas.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a30.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Have you done all the reading for tomorrow's history seminar?",
      },
      {
        oleh: "Man",
        teks: "All but the last chapter.",
      },
      {
        oleh: "Woman",
        teks: "Then you're way ahead of me.",
      },
    ],
    soal: [
      {
        no: 30,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "Si pria tinggal satu bab, dan “you're way ahead of me” berarti si wanita jauh tertinggal. Jadi bab yang belum dia baca masih beberapa.",
        tanya: "What does the woman imply?",
        audio: "q30.mp3",
        pilihan: [
          "She still has several chapters to read.",
          "She has just one more chapter to read.",
          "She finished the reading very early.",
          "She forgot about the reading.",
        ],
        kenapaSalah: [
          "",
          "Yang tinggal satu bab adalah si pria.",
          "Yang lebih maju membacanya adalah si pria, bukan dia.",
          "Dia sendiri yang menanyakan bacaan itu, jadi dia ingat.",
        ],
      },
    ],
  },
  {
    part: "B",
    audio: "b1.mp3",
    naskah: [
      {
        oleh: "Narrator",
        teks: "Questions 31 through 34. Listen to a conversation between two students.",
      },
      {
        oleh: "Man",
        teks: "Hi, Carol. I haven't seen you at dinner all week. Where have you been?",
      },
      {
        oleh: "Woman",
        teks: "At the campus radio station. They've given me the Tuesday and Thursday evening program.",
      },
      {
        oleh: "Man",
        teks: "You're on the air? I didn't know you'd studied broadcasting.",
      },
      {
        oleh: "Woman",
        teks: "I haven't. In September I stopped by to drop off an announcement for the chess club, and the manager asked if I'd like to read the news. They train you for three weeks, and then you're on your own.",
      },
      {
        oleh: "Man",
        teks: "So you read the news?",
      },
      {
        oleh: "Woman",
        teks: "Just for the first few minutes. After that I play folk music, mostly old recordings from the station's collection. They have thousands, and nobody's ever made a proper list. I have to go in two hours early just to find what I want.",
      },
      {
        oleh: "Man",
        teks: "That's a lot of work for no pay.",
      },
      {
        oleh: "Woman",
        teks: "It is, but it's been good for me. I used to shake whenever I had to talk in front of a class. Last week I gave a history report, and I was perfectly calm.",
      },
      {
        oleh: "Man",
        teks: "I could use some of that. I have to give a talk to the whole economics department next month.",
      },
      {
        oleh: "Woman",
        teks: "Then come by on Thursday. They're looking for someone to do the weather on weekends.",
      },
      {
        oleh: "Man",
        teks: "Me, on the radio? Well, I suppose it wouldn't hurt to look around.",
      },
    ],
    soal: [
      {
        no: 31,
        kunci: 2,
        jenis: "Topik",
        bahas:
          "Dari awal sampai akhir mereka membahas kegiatan si wanita “at the campus radio station”: cara mulai, acaranya, dan manfaatnya.",
        tanya: "What are the students mainly discussing?",
        audio: "q31.mp3",
        pilihan: [
          "The woman's course in broadcasting",
          "The woman's plans for a career in radio",
          "The woman's evenings at a radio station",
          "The woman's first day at a radio station",
        ],
        kenapaSalah: [
          "Dia menjawab “I haven't” soal pernah belajar penyiaran.",
          "Rencana kariernya tidak disebut; dia bercerita tentang kegiatannya sekarang.",
          "",
          "Kunjungan pertamanya hanya disebut sebentar; dia sudah rutin siaran.",
        ],
      },
      {
        no: 32,
        kunci: 1,
        jenis: "Rincian",
        bahas:
          "Dia mampir “to drop off an announcement for the chess club”, lalu manajernya menawari dia membaca berita.",
        tanya: "Why did the woman first go to the station?",
        audio: "q32.mp3",
        pilihan: [
          "To ask about a part-time job",
          "To leave a notice for a club",
          "To sign up for training",
          "To borrow some recordings",
        ],
        kenapaSalah: [
          "Tawaran itu datang dari manajer; dia tidak datang untuk mencari kerja.",
          "",
          "Pelatihannya baru ada setelah dia ditawari membaca berita.",
          "Rekaman itu dia cari untuk acaranya sekarang, bukan saat pertama datang.",
        ],
      },
      {
        no: 33,
        kunci: 3,
        jenis: "Rincian",
        bahas:
          "Koleksi rekamannya ribuan tanpa daftar, jadi dia datang dua jam lebih awal “just to find what I want”.",
        tanya: "Why does the woman arrive early for her program?",
        audio: "q33.mp3",
        pilihan: [
          "To practice reading the news",
          "To train new announcers",
          "To prepare the weather report",
          "To look for recordings to play",
        ],
        kenapaSalah: [
          "Berita hanya beberapa menit; latihannya tidak disebut.",
          "Dia dulu yang dilatih, bukan yang melatih.",
          "Cuaca adalah lowongan akhir pekan, bukan tugasnya.",
          "",
        ],
      },
      {
        no: 34,
        kunci: 1,
        jenis: "Rincian",
        bahas:
          "Dulu dia gemetar bicara di depan kelas, tetapi minggu lalu “I was perfectly calm”. Jadi dia lebih tenang berbicara.",
        tanya:
          "According to the woman, how has she benefited from the experience?",
        audio: "q34.mp3",
        pilihan: [
          "She manages her time better.",
          "She is less nervous in class.",
          "She has made friends at the station.",
          "She gets better grades in history.",
        ],
        kenapaSalah: [
          "Dia datang dua jam lebih awal untuk mencari rekaman, bukan karena pandai mengatur waktu.",
          "",
          "Teman baru di stasiun itu tidak disebut.",
          "Laporan sejarah hanya contoh saat dia tampil tenang; nilainya tidak disebut.",
        ],
      },
    ],
  },
  {
    part: "B",
    audio: "b2.mp3",
    naskah: [
      {
        oleh: "Narrator",
        teks: "Questions 35 through 37. Listen to a conversation between a student and a librarian.",
      },
      {
        oleh: "Man",
        teks: "Excuse me. I'm looking for local newspapers from the spring of nineteen thirteen, but the shelves downstairs only go back to nineteen fifty.",
      },
      {
        oleh: "Woman",
        teks: "The older ones are on microfilm, because the paper was falling apart. What are you working on?",
      },
      {
        oleh: "Man",
        teks: "A history paper. There was a big flood here that year, and I want to know how ordinary people got through it.",
      },
      {
        oleh: "Woman",
        teks: "Then the local paper may disappoint you. Water got into the printing plant, and not a single issue came out for almost two weeks.",
      },
      {
        oleh: "Man",
        teks: "But that's exactly the period I'm writing about.",
      },
      {
        oleh: "Woman",
        teks: "Don't give up yet. We also have letters that people in town wrote to their relatives that spring. A family donated them a few years ago, and hardly anyone has looked at them.",
      },
      {
        oleh: "Man",
        teks: "That sounds perfect. Can I check them out?",
      },
      {
        oleh: "Woman",
        teks: "I'm afraid not. They have to stay in the special collections room on the third floor, and it doesn't open until one. In the meantime, I could show you how to use the microfilm reader. The papers from nearby cities covered the flood, so they might give you some background.",
      },
      {
        oleh: "Man",
        teks: "Good idea. I've got an hour before lunch, so let's start with that.",
      },
    ],
    soal: [
      {
        no: 35,
        kunci: 3,
        jenis: "Topik",
        bahas:
          "Dia ingin tahu “how ordinary people got through it”, yaitu bagaimana warga melewati banjir besar itu.",
        tanya: "What is the man writing about?",
        audio: "q35.mp3",
        pilihan: [
          "How a newspaper was started",
          "How old documents are preserved",
          "How a wealthy family helped a town",
          "How people lived through a flood",
        ],
        kenapaSalah: [
          "Koran hanya sumber yang dia cari, bukan topiknya.",
          "Mikrofilm hanya cara perpustakaan menyimpan koran.",
          "Keluarga itu hanya menyumbangkan surat ke perpustakaan.",
          "",
        ],
      },
      {
        no: 36,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Percetakannya kemasukan air, dan “not a single issue came out for almost two weeks”, tepat di masa yang dia teliti.",
        tanya: "Why might the local newspaper be of little help to the man?",
        audio: "q36.mp3",
        pilihan: [
          "It has not been copied onto microfilm.",
          "It is kept in a library in another city.",
          "It was not published for part of that time.",
          "It printed mostly letters from its readers.",
        ],
        kenapaSalah: [
          "Koran lama justru sudah ada “on microfilm”.",
          "Kota lain disebut soal koran mereka, bukan tempat menyimpan.",
          "",
          "Surat-surat itu untuk kerabat, bukan untuk koran.",
        ],
      },
      {
        no: 37,
        kunci: 2,
        jenis: "Kesimpulan",
        bahas:
          "Pustakawan menawarkan mengajari memakai “the microfilm reader” untuk membaca koran dari kota-kota terdekat, dan si pria menjawab “let's start with that”.",
        tanya: "What will the man probably do next?",
        audio: "q37.mp3",
        pilihan: [
          "Read letters from people in town",
          "Visit a library in a nearby city",
          "Read papers from nearby cities",
          "Take a break and have lunch",
        ],
        kenapaSalah: [
          "Ruang tempat surat-surat itu baru buka pukul satu.",
          "Koran kota lain bisa dibaca di perpustakaan ini juga.",
          "",
          "Makan siangnya masih satu jam lagi.",
        ],
      },
    ],
  },
  {
    part: "C",
    audio: "c1.mp3",
    naskah: [
      {
        oleh: "Narrator",
        teks: "Questions 38 through 41. Listen to part of a lecture in a biology class.",
      },
      {
        oleh: "Woman",
        teks: "Last time we saw how bats use echoes to catch insects in the dark. That system is remarkably precise, but it has a weakness. The high-pitched calls that bats make fade quickly in the air, so the echoes can tell a bat only about things that are fairly close. Yet some bats fly many kilometers from their roost every night, and they still get back before dawn. Today I want to look at how they manage that. One possibility is that they use the earth's magnetic field, the way we use a compass. To test this idea, researchers in the United States worked with big brown bats. Around sunset, they placed some of the bats inside an artificial magnetic field that was turned ninety degrees from the natural one. Other bats experienced only the normal field. Then all of them were taken twenty kilometers north of their roost, fitted with tiny radio transmitters, and released. The bats from the normal field headed south, straight toward home. But the others went off to the east or to the west, depending on which way their field had been turned. It seems that these bats had set a kind of internal compass at sunset, and now it was giving them a false reading. What I find most interesting is what happened next. Some of the bats that were off course turned around and made it home anyway. Their compass was still wrong, so something else must have told them that they were off course. Perhaps they recognized features of the landscape. In any case, the compass can't be the whole story. And that brings us to our next topic, which is what bats can actually see. For Wednesday, please read the chapter on vision.",
      },
    ],
    soal: [
      {
        no: 38,
        kunci: 3,
        jenis: "Topik",
        bahas:
          "Setelah menyebut kelelawar yang terbang “many kilometers from their roost” dan tetap pulang, dosen berkata “Today I want to look at how they manage that”.",
        tanya: "What is the lecture mainly about?",
        audio: "q38.mp3",
        pilihan: [
          "How bats use sound in the dark",
          "How far bats fly in one night",
          "Why bats move to a new roost",
          "How bats get back to their roost",
        ],
        kenapaSalah: [
          "Gema adalah bahan kuliah sebelumnya dan hanya disebut sebagai pembuka.",
          "Jarak terbangnya hanya disebut sekilas sebagai latar.",
          "Kelelawar itu kembali ke sarang yang sama, bukan pindah.",
          "",
        ],
      },
      {
        no: 39,
        kunci: 1,
        jenis: "Rincian",
        bahas:
          "Suaranya “fade quickly in the air”, jadi gema hanya memberi tahu tentang benda “that are fairly close”.",
        tanya: "What weakness of echoes does the professor mention?",
        audio: "q39.mp3",
        pilihan: [
          "They do not reveal small objects.",
          "They are useful only at short range.",
          "They warn insects of danger.",
          "They are confused by magnetic fields.",
        ],
        kenapaSalah: [
          "Sistem ini disebut “remarkably precise” dan dipakai menangkap serangga.",
          "",
          "Reaksi serangga terhadap suara itu tidak disebut.",
          "Medan magnet memengaruhi arah terbang, bukan gema.",
        ],
      },
      {
        no: 40,
        kunci: 0,
        jenis: "Rincian",
        bahas:
          "Rumahnya di selatan, tetapi kelompok ini “went off to the east or to the west”, sesuai arah medan magnet yang diputar.",
        tanya:
          "What happened to the bats that had been placed in the artificial field?",
        audio: "q40.mp3",
        pilihan: [
          "They flew off to the east or west.",
          "They flew farther to the north.",
          "They circled the place of release.",
          "They headed south at once.",
        ],
        kenapaSalah: [
          "",
          "Utara adalah letak tempat pelepasan, bukan arah terbang mereka.",
          "Mereka langsung terbang menjauh, tidak berputar di tempat.",
          "Yang langsung ke selatan adalah kelompok medan magnet normal.",
        ],
      },
      {
        no: 41,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "Kompasnya masih salah, tetapi sebagian tetap pulang. Jadi “something else must have told them”: ada petunjuk lain selain medan magnet.",
        tanya:
          "What does the professor conclude from the bats that changed course?",
        audio: "q41.mp3",
        pilihan: [
          "They had more than one guide.",
          "Their inner compass was working again.",
          "They had followed the other bats.",
          "They had heard echoes from their roost.",
        ],
        kenapaSalah: [
          "",
          "Dosen berkata “Their compass was still wrong”, jadi kompasnya belum pulih.",
          "Dosen tidak menyebut mereka mengikuti kelelawar lain.",
          "Gema hanya berguna untuk benda yang dekat, sedangkan sarangnya jauh.",
        ],
      },
    ],
  },
  {
    part: "C",
    audio: "c2.mp3",
    naskah: [
      {
        oleh: "Narrator",
        teks: "Questions 42 through 46. Listen to a talk given in an American history class.",
      },
      {
        oleh: "Man",
        teks: "When New York State began digging the Erie Canal in eighteen seventeen, it was attempting something far bigger than any canal in the country. The canal would run more than three hundred and sixty miles through forest and swamp. And here's the surprising part. There was hardly a trained engineer in the United States. The men put in charge knew how to survey land, but they had never built a canal. They had to learn as they went along. Take the question of where to start. You might expect them to begin at one end. Instead, they started near the middle, at the town of Rome. The land there was so level that they could dig for miles without building a single lock. That gave them time to gain experience. They also needed faster ways to work. To clear the forest, they used a machine with enormous wheels that let a small crew pull dozens of tree stumps out of the ground in a day. Then there was the problem of the locks, which were made of stone. Ordinary mortar went soft under water, and anything better had to come from Europe at great expense. A young assistant named Canvass White solved that one. He had studied canals in England, and he showed that a type of limestone found right there in New York could be made into cement that hardened under water. The canal opened in eighteen twenty-five, and you've all read about what it did for trade. But I'd like you to remember another result. Many of the men who learned their trade on the Erie went on to build other canals, and later railroads. That's why it's often called America's first school of engineering.",
      },
    ],
    soal: [
      {
        no: 42,
        kunci: 1,
        jenis: "Topik",
        bahas:
          "Pembicara menjelaskan bagaimana para pembangun “had to learn as they went along”: memilih titik awal, mencabut tunggul, dan membuat semen.",
        tanya: "What is the talk mainly about?",
        audio: "q42.mp3",
        pilihan: [
          "How the canal changed life in New York",
          "How the canal's builders did their work",
          "How the canal was planned and paid for",
          "How Europeans helped to build the canal",
        ],
        kenapaSalah: [
          "Dampaknya pada perdagangan hanya disinggung sebagai hal yang sudah dibaca.",
          "",
          "Biaya dan pendanaan kanal tidak dijelaskan.",
          "Eropa hanya disebut soal semen mahal dan tempat White belajar.",
        ],
      },
      {
        no: 43,
        kunci: 3,
        jenis: "Rincian",
        bahas:
          "Pembicara berkata mereka “knew how to survey land”, artinya sudah bisa mengukur tanah, walaupun belum pernah membangun kanal.",
        tanya:
          "What does the speaker say about the men in charge of the project?",
        audio: "q43.mp3",
        pilihan: [
          "They had studied engineering in Europe.",
          "They had built roads for the state.",
          "They knew how to work with stone.",
          "They knew how to measure land.",
        ],
        kenapaSalah: [
          "Yang pernah belajar di Inggris adalah asisten bernama Canvass White, bukan para pemimpinnya.",
          "Pengalaman membangun jalan tidak disebut; yang disebut hanya mengukur tanah.",
          "Batu disebut sebagai bahan pintu air, bukan sebagai keahlian mereka.",
          "",
        ],
      },
      {
        no: 44,
        kunci: 3,
        jenis: "Rincian",
        bahas:
          "Tanah di Rome “was so level” sehingga mereka bisa menggali jauh tanpa membuat satu pun pintu air.",
        tanya: "Why did the work begin near the town of Rome?",
        audio: "q44.mp3",
        pilihan: [
          "Limestone was plentiful there.",
          "The forest there had been cleared.",
          "Most of the workers lived there.",
          "The ground there was flat.",
        ],
        kenapaSalah: [
          "Batu kapur dibahas untuk semen, bukan alasan titik awal.",
          "Hutan dibersihkan pekerja; tidak disebut sudah terbuka di Rome.",
          "Tempat tinggal pekerja tidak disebut.",
          "",
        ],
      },
      {
        no: 45,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Dengan mesin beroda besar itu, beberapa pekerja saja bisa “pull dozens of tree stumps out of the ground in a day”. Jadi gunanya mencabut tunggul pohon.",
        tanya: "What was the machine with enormous wheels used for?",
        audio: "q45.mp3",
        pilihan: [
          "Lifting blocks of stone",
          "Digging through swamps",
          "Removing tree stumps",
          "Carrying away earth",
        ],
        kenapaSalah: [
          "Batu dibahas untuk pintu air, bukan untuk mesin ini.",
          "Rawa hanya disebut sebagai medan yang dilewati kanal.",
          "",
          "Yang ditarik mesin itu tunggul pohon; mengangkut tanah tidak disebut.",
        ],
      },
      {
        no: 46,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Kuliahnya menyebut White “had studied canals in England” sebelum menemukan semen dari batu New York.",
        tanya: "Where did Canvass White go to study canals?",
        audio: "q46.mp3",
        pilihan: ["In Virginia", "In France", "In England", "In New York"],
        kenapaSalah: [
          "Virginia tidak disebut di kuliahnya.",
          "Yang disebut hanya Eropa secara umum dan Inggris, bukan Prancis.",
          "",
          "New York adalah tempat batunya ditemukan, bukan tempat dia belajar.",
        ],
      },
    ],
  },
  {
    part: "C",
    audio: "c3.mp3",
    naskah: [
      {
        oleh: "Narrator",
        teks: "Questions 47 through 50. Listen to a talk given to a group of new students.",
      },
      {
        oleh: "Woman",
        teks: "Good morning, and welcome. I'm Janet Price, from the office of campus transportation. If you drove here this weekend, you already know how hard it is to park. This fall it'll be even harder, because the lot behind the science building is closed for repairs until January. So before you buy a parking permit, I'd like to tell you about something that may suit you better. Starting this month, students can borrow a bicycle from the university for an entire semester. There's no rental fee. We do ask you to leave forty dollars with us, but you'll get it all back when you return the bicycle in good condition. A lock and a light are included. Now, we have only two hundred bicycles, and there are nearly two thousand of you, so here's how it's going to work. There's no need to run over to our office and stand in line. Just fill out one of the cards on the table by the door and drop it in the box before Friday. On Monday, we'll mix up the cards and draw two hundred of them. If yours isn't one of them, don't lose heart. We'll be adding more bicycles in the spring. If you do get one, please keep it off the brick paths in the central garden. Those are for people on foot, and the campus police will stop you. And if anything breaks, don't try to fix it yourself. Bring it to the basement of Grant Hall, where we have student mechanics on duty every afternoon. They won't charge you a thing. A few of the bicycles are lined up just outside, and I'll be out there for the next half hour if you'd like to take a look.",
      },
    ],
    soal: [
      {
        no: 47,
        kunci: 0,
        jenis: "Topik",
        bahas:
          "Inti pembicaraannya: “students can borrow a bicycle from the university for an entire semester”, lalu cara ikut dan aturannya.",
        tanya: "What is the main purpose of the talk?",
        audio: "q47.mp3",
        pilihan: [
          "To describe a new service for students",
          "To explain how to get a parking permit",
          "To announce the closing of a building",
          "To find students to work as mechanics",
        ],
        kenapaSalah: [
          "",
          "Dia justru menawarkan pilihan lain sebelum membeli izin parkir.",
          "Yang ditutup tempat parkir, dan itu hanya pembuka.",
          "Mekaniknya sudah ada; dia tidak mencari yang baru.",
        ],
      },
      {
        no: 48,
        kunci: 0,
        jenis: "Rincian",
        bahas:
          "Mahasiswa menitipkan empat puluh dolar, “but you'll get it all back” saat sepedanya kembali dalam keadaan baik.",
        tanya: "What does the speaker say about the forty dollars?",
        audio: "q48.mp3",
        pilihan: [
          "It will be returned to the students.",
          "It must be paid every month.",
          "It covers the cost of a lock and a light.",
          "It is used to pay for repairs.",
        ],
        kenapaSalah: [
          "",
          "Uangnya dititipkan sekali; tidak ada biaya sewa.",
          "Gembok dan lampu sudah termasuk, dan uangnya kembali semua.",
          "Perbaikan gratis: “They won't charge you a thing”.",
        ],
      },
      {
        no: 49,
        kunci: 3,
        jenis: "Rincian",
        bahas:
          "“We'll mix up the cards and draw two hundred of them” berarti penerimanya diundi.",
        tanya: "How will the university decide who receives a bicycle?",
        audio: "q49.mp3",
        pilihan: [
          "By asking who lives farthest away",
          "By serving those who come first",
          "By interviewing those who apply",
          "By choosing names at random",
        ],
        kenapaSalah: [
          "Jarak tempat tinggal tidak disebut.",
          "Dia bilang tidak perlu buru-buru datang dan antre.",
          "Mahasiswa hanya mengisi kartu, tanpa wawancara.",
          "",
        ],
      },
      {
        no: 50,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Kalau ada yang rusak, “Bring it to the basement of Grant Hall”, tempat mekanik mahasiswa bertugas.",
        tanya: "What should students do if a bicycle needs to be repaired?",
        audio: "q50.mp3",
        pilihan: [
          "Take it to Janet Price's office",
          "Take it to the campus police",
          "Take it to Grant Hall",
          "Take it to the science building",
        ],
        kenapaSalah: [
          "Janet Price hanya pembicaranya; kantornya bukan tempat perbaikan.",
          "Polisi kampus hanya menjaga jalur pejalan kaki.",
          "",
          "Gedung sains hanya disebut soal parkir yang ditutup.",
        ],
      },
    ],
  },
];

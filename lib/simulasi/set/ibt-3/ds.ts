import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const DS: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "sr1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Do you know if the bookstore takes back textbooks once you've written in them?",
      },
    ],
    soal: [
      {
        no: 33,
        pilihan: [
          "They took mine, coffee stains and all.",
          "I wrote most of mine by hand.",
          "I'd take the stairs if I were you.",
          "I'll be back by three, or maybe a bit later.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ini tentang cara menulis sesuatu, misalnya makalah, bukan tentang mengembalikan buku.",
          "“Take the stairs” berarti lewat tangga, bukan menerima buku kembali.",
          "Ini menjawab jam berapa penjawab kembali, bukan apakah toko itu menerima bukunya.",
        ],
        bukti: "Do you know if the bookstore takes back textbooks",
        bahas:
          "Wanita itu ingin tahu apakah toko buku mau menerima kembali buku yang sudah dicoret (“takes back textbooks”). “They took mine, coffee stains and all” berarti bukunya diterima walaupun ada noda kopinya, jadi buku yang dicoret mungkin diterima juga.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "sr2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I burned the rice again, and everybody's going to be here in twenty minutes.",
      },
    ],
    soal: [
      {
        no: 34,
        pilihan: [
          "Sure, I'd love a second helping of rice.",
          "The noodle place on the corner is fast.",
          "Don't worry, we'll save you a seat.",
          "Sorry, I went to the wrong address.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini menerima tawaran tambah nasi, padahal nasinya gosong dan tidak ditawarkan.",
          "",
          "Ini untuk orang yang akan datang terlambat, padahal pria itu tuan rumahnya.",
          "Ini alasan tamu yang terlambat, padahal tamunya baru datang dua puluh menit lagi.",
        ],
        bukti: "I burned the rice again",
        bahas:
          "Nasinya gosong dan tamunya datang “in twenty minutes”. “The noodle place on the corner is fast” secara tidak langsung menyarankan membeli mi di dekat sana, karena waktunya masih cukup.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "sr3.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Who's supposed to lock up the studio when rehearsal ends tonight?",
      },
    ],
    soal: [
      {
        no: 35,
        pilihan: [
          "Isn't that a little small for two?",
          "Can't your roommate let you in?",
          "Isn't it your turn this week?",
          "Hasn't she practiced enough today?",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini untuk orang yang mau menyewa “studio”, yaitu apartemen satu ruangan, bukan yang bertanya siapa yang mengunci studio.",
          "Ini untuk orang yang tidak bisa masuk karena kuncinya tertinggal, bukan yang bertanya siapa yang mengunci studio.",
          "",
          "Ini untuk orang yang bercerita bahwa seseorang masih terus berlatih, bukan yang menanyakan petugasnya.",
        ],
        bukti: "Who's supposed to lock up the studio",
        bahas:
          "“Who's supposed to lock up” menanyakan siapa yang bertugas mengunci studio. “Isn't it your turn this week?” menjawab dengan pertanyaan: menurutnya, minggu ini giliran wanita itu sendiri.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "sc1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Professor, I got the internship at the water lab! It's every weekday, all summer.",
      },
      {
        oleh: "Man",
        teks: "Congratulations! Are you here about getting credit for it?",
      },
      {
        oleh: "Woman",
        teks: "No, that's all set. It's statistics. Your seminar requires it, and the only summer section meets in the mornings.",
      },
      {
        oleh: "Man",
        teks: "And you'd like me to look the other way.",
      },
      {
        oleh: "Woman",
        teks: "Not quite. I was hoping to take them both in the fall, side by side.",
      },
      {
        oleh: "Man",
        teks: "People have tried. By week three they were lost, and I was teaching two classes.",
      },
      {
        oleh: "Woman",
        teks: "So I should turn the lab down?",
      },
      {
        oleh: "Man",
        teks: "Did I say that? Take the seminar in the spring. You'll show up with real data. Just don't fill your fall yet. See if the lab can use you past August.",
      },
    ],
    soal: [
      {
        no: 36,
        tanya: "What does the woman want permission to do?",
        pilihan: [
          "Skip a required course",
          "Get credit for an internship",
          "Put off a seminar until the spring",
          "Take two courses in the same term",
        ],
        kunci: 3,
        kenapaSalah: [
          "Dosennya mengira begitu (“look the other way”), tetapi wanita itu menjawab “Not quite”.",
          "Soal kredit untuk magangnya sudah beres (“that's all set”).",
          "Mengambil seminar di musim semi adalah saran dosennya, bukan permintaan wanita itu.",
          "",
        ],
        bukti: "I was hoping to take them both in the fall, side by side.",
        bahas:
          "Wanita itu berkata “I was hoping to take them both in the fall, side by side”. “Them both” adalah statistika dan seminar dosen itu, jadi ia ingin mengambil dua mata kuliah di semester yang sama.",
      },
      {
        no: 37,
        tanya: "What does the professor tell the woman to do next?",
        pilihan: [
          "Turn down the summer position",
          "Bring some data to his seminar",
          "Ask about staying on at the lab",
          "Choose more classes for the fall",
        ],
        kunci: 2,
        kenapaSalah: [
          "Itu dugaan wanita itu, dan dosennya membantah dengan “Did I say that?”.",
          "Data itu baru akan ia punya saat ikut seminarnya di musim semi, jadi bukan langkah berikutnya.",
          "",
          "Dosennya justru berkata “don't fill your fall yet”, jadi jadwalnya jangan diisi dulu.",
        ],
        bukti: "See if the lab can use you past August.",
        bahas:
          "Dosennya berkata “See if the lab can use you past August”. Artinya, wanita itu disuruh menanyakan apakah ia bisa tetap bekerja di lab setelah magang musim panasnya selesai.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "sc2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "We can't build a whole paper about the strike on one man's diary.",
      },
      {
        oleh: "Man",
        teks: "Why not? The newspaper's reporter never got past the gate. This man was inside the factory every day.",
      },
      {
        oleh: "Woman",
        teks: "Until March. Then he moved away, and the strike went on until June.",
      },
      {
        oleh: "Man",
        teks: "Well, you won't like the newspaper, either. The editor was the owner's nephew.",
      },
      {
        oleh: "Woman",
        teks: "Okay, so what about the workers? Didn't the union keep records?",
      },
      {
        oleh: "Man",
        teks: "They were lost in a flood. But the museum taped interviews with the strikers. They're all online.",
      },
      {
        oleh: "Woman",
        teks: "Taped when?",
      },
      {
        oleh: "Man",
        teks: "About forty years later.",
      },
      {
        oleh: "Woman",
        teks: "I can't remember what I had for lunch on Monday.",
      },
      {
        oleh: "Man",
        teks: "Neither can I. But you'd remember a strike. Just play one tonight before you say no.",
      },
    ],
    soal: [
      {
        no: 38,
        tanya: "What problem does the woman see with the diary?",
        pilihan: [
          "Its writer never got inside the factory",
          "Its writer missed part of the strike",
          "Its writer was related to the owner",
          "Its writer waited years to begin it",
        ],
        kunci: 1,
        kenapaSalah: [
          "Yang tidak pernah masuk pabrik adalah wartawan koran; penulis buku harian itu ada di dalam setiap hari.",
          "",
          "Yang masih keluarga pemilik pabrik adalah editor koran (“The editor was the owner's nephew”).",
          "Yang dibuat puluhan tahun kemudian adalah wawancara museum, bukan buku harian itu.",
        ],
        bukti: "Then he moved away, and the strike went on until June.",
        bahas:
          "Pria itu berkata penulisnya ada di pabrik setiap hari, lalu wanita itu menjawab “Until March”. Setelah itu penulisnya pindah, padahal “the strike went on until June”. Jadi ia tidak melihat bagian akhir pemogokan itu.",
      },
      {
        no: 39,
        tanya: "What does the man want the woman to do?",
        pilihan: [
          "Read more of the diary",
          "Search for the union's records",
          "Visit the museum in town",
          "Listen to an old interview",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ia membela buku harian itu, tetapi tidak menyuruhnya membaca lebih banyak.",
          "Catatan serikat pekerja sudah hilang karena banjir (“lost in a flood”).",
          "Wawancara dari museum itu ada di internet (“They're all online”), jadi tidak perlu ke sana.",
          "",
        ],
        bukti: "Just play one tonight before you say no.",
        bahas:
          "Museum merekam wawancara dengan para pekerja yang mogok, lalu pria itu berkata “Just play one tonight”. “One” adalah satu wawancara, jadi ia ingin wanita itu mendengarkannya dulu.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "st1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "In my twenties, I rented a little house in the far north. The walls were thin, the rent was high, and it was an hour from my job, but it had the biggest stove I'd ever seen. Then I dropped an orange in the kitchen, and it rolled into the bedroom. I put bricks under one end of the bed, and I complained to my landlord. He got out a saw and took an inch off two legs of the dinner table. After that, at least the soup stayed in the bowl.",
      },
      {
        oleh: "Man",
        teks: "I blamed the builder. But the same man had put up a shed next door, the same summer as the house, out of the same wood. Nobody had ever heated it, and it stood perfectly straight.",
      },
      {
        oleh: "Man",
        teks: "Here's what was going on. Much of the ground up there is permafrost, meaning it stays frozen for at least two years in a row, and often for thousands. Frozen solid, it'll hold up almost anything. But there can be a lot of ice mixed into that soil. A warm house slowly melts it, and the ground sinks, a little more in one corner than another. You may have read that warmer summers are thawing the north, and they are. My stove didn't need any help.",
      },
      {
        oleh: "Man",
        teks: "So these days, many houses there stand on posts, with an open space underneath. The winter wind blows through and carries the heat away. A neighbor of mine had a house like that, and his floor was always cold, so he nailed boards all around the bottom. He had a very cozy winter. A few years later, his front door wouldn't open.",
      },
      {
        oleh: "Man",
        teks: "I live in one now, too. I've bought thick socks, and I don't own a hammer.",
      },
    ],
    soal: [
      {
        no: 40,
        tanya: "What did the professor like about the house he rented?",
        pilihan: [
          "It had thick walls",
          "It had a big stove",
          "It had a low rent",
          "It was near his job",
        ],
        kunci: 1,
        kenapaSalah: [
          "Dinding rumah itu justru tipis (“The walls were thin”).",
          "",
          "Sewanya justru mahal (“the rent was high”).",
          "Rumah itu satu jam dari tempat kerjanya (“an hour from my job”).",
        ],
        bukti: "but it had the biggest stove I'd ever seen",
        bahas:
          "Dosen menyebut tiga kekurangan rumah itu dulu, lalu berkata “but it had the biggest stove I'd ever seen”. “But” menunjukkan kelebihannya, yaitu kompor pemanasnya yang besar.",
      },
      {
        no: 41,
        tanya: "What did the landlord do about the professor's complaint?",
        pilihan: [
          "He raised one end of a bed",
          "He repaired the front door",
          "He cut some wood off a table",
          "He nailed boards to the house",
        ],
        kunci: 2,
        kenapaSalah: [
          "Yang mengganjal tempat tidur dengan bata adalah dosen itu sendiri (“I put bricks under one end of the bed”).",
          "Pintu depan yang bermasalah ada di rumah tetangganya, dan tidak disebut diperbaiki.",
          "",
          "Yang memasang papan di rumahnya adalah tetangga dosen itu, bukan pemilik rumah sewaannya.",
        ],
        bukti:
          "He got out a saw and took an inch off two legs of the dinner table.",
        bahas:
          "Pemilik rumah itu mengambil gergaji (“a saw”) dan “took an inch off two legs of the dinner table”. Artinya, dua kaki meja makan ia potong sedikit, supaya mejanya datar di lantai yang miring.",
      },
      {
        no: 42,
        tanya: "What does the professor say about the shed?",
        pilihan: [
          "It was as old as the house",
          "It was built by the landlord",
          "It was made of lighter wood",
          "It leaned more than the house",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Gudang itu dibuat oleh tukang yang membangun rumahnya (“the same man”), bukan oleh pemilik rumah.",
          "Kayunya sama dengan kayu rumah itu (“out of the same wood”).",
          "Gudang itu tidak miring, tetapi berdiri lurus (“it stood perfectly straight”).",
        ],
        bukti:
          "the same man had put up a shed next door, the same summer as the house",
        bahas:
          "Gudang itu dibangun “the same summer as the house”, jadi umurnya sama dengan rumah itu. Tukang dan kayunya juga sama, tetapi hanya rumahnya yang miring. Karena itu dosen sadar bahwa penyebabnya bukan tukangnya.",
      },
      {
        no: 43,
        tanya:
          "What would the professor probably advise a homeowner in the north to do?",
        pilihan: [
          "Put up with a cold floor",
          "Keep the wind from getting underneath",
          "Set the house low to the ground",
          "Choose a more careful builder",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Tetangganya melakukan itu dengan memasang papan, dan beberapa tahun kemudian pintunya tidak bisa dibuka.",
          "Rumah di sana justru dibuat di atas tiang, dengan ruang terbuka di bawahnya.",
          "Tukangnya ternyata bukan penyebab masalah di rumah sewaan itu.",
        ],
        bukti: "I've bought thick socks, and I don't own a hammer.",
        bahas:
          "Tetangganya menutup bagian bawah rumah supaya lantainya hangat, lalu rumahnya rusak. Dosen itu memilih “thick socks” dan tidak punya “hammer”, artinya ia menerima lantai yang dingin dan tidak memasang papan.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "st2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "A few years ago, an aquarium let me feed one of its octopuses, a big female. I'd been told she might squirt water at me, and I'd taken off my watch, just in case. I lowered a crab on a string, and she followed it with her eyes. Meanwhile, one long arm was feeling around inside my jacket pocket. Nobody had warned me about pockets.",
      },
      {
        oleh: "Woman",
        teks: "An octopus has a brain, of course. But most of its nerve cells aren't in there. They're in the arms, and so are a lot of the decisions. Imagine sending eight kids into a grocery store. You tell them to find something sweet. You don't say which aisle, and you don't hear about every shelf they check. You just see who comes back with cookies. That's roughly how an octopus hunts among the rocks. Each arm pokes into its own crack, and the suckers can taste whatever they touch.",
      },
      {
        oleh: "Woman",
        teks: "So why don't they all end up in a knot? An arm will grab almost anything, but it usually won't grab octopus skin. Something in the skin itself seems to stop it, so the brain doesn't have to keep track.",
      },
      {
        oleh: "Woman",
        teks: "But the brain can step in. In one experiment, octopuses had to send one arm through a clear maze to get some food. Part of the way was above the water, so the arm couldn't taste where to go. Most of the animals learned to do it, by keeping an eye on the arm.",
      },
      {
        oleh: "Woman",
        teks: "My friends say the octopus at the aquarium must have known me, or was playing a trick on me. I'd love to think so. But remember where she was looking.",
      },
    ],
    soal: [
      {
        no: 44,
        tanya: "What is the talk mainly about?",
        pilihan: [
          "How an octopus identifies objects",
          "How an octopus learns new tasks",
          "How an octopus behaves around people",
          "How an octopus controls its movements",
        ],
        kunci: 3,
        kenapaSalah: [
          "Dosen hanya menyebut sekilas bahwa pengisapnya bisa merasakan; cara gurita mengenali benda tidak dijelaskan.",
          "Belajar hanya disebut di percobaan labirin, dan yang ditekankan di sana adalah otak yang ikut mengatur lengan.",
          "Pertemuan di akuarium hanya cerita pembuka dan penutup; bagian lainnya bukan tentang manusia.",
          "",
        ],
        bukti: "They're in the arms, and so are a lot of the decisions.",
        bahas:
          "Dosen menjelaskan bahwa banyak keputusan dibuat di lengan (“so are a lot of the decisions”), tetapi otaknya bisa ikut mengatur (“the brain can step in”). Jadi topiknya adalah bagaimana gerakan gurita diatur.",
      },
      {
        no: 45,
        tanya: "What did the octopus do while the professor was feeding it?",
        pilihan: [
          "It squirted water at her",
          "It searched her jacket",
          "It pulled off her watch",
          "It looked away from the crab",
        ],
        kunci: 1,
        kenapaSalah: [
          "Dosen hanya diperingatkan bahwa itu mungkin terjadi (“she might squirt water at me”).",
          "",
          "Jam tangannya sudah ia lepas sendiri sebelumnya (“I'd taken off my watch”).",
          "Gurita itu justru mengikuti kepitingnya dengan mata (“she followed it with her eyes”).",
        ],
        bukti: "one long arm was feeling around inside my jacket pocket",
        bahas:
          "Saat kepitingnya diturunkan, “one long arm was feeling around inside my jacket pocket”. “Feeling around” berarti meraba-raba mencari sesuatu, jadi lengan itu menggeledah saku jaketnya.",
      },
      {
        no: 46,
        tanya:
          "In the professor's grocery store example, what would you find out?",
        pilihan: [
          "Which of the kids were successful",
          "Which shelves each of the kids checked",
          "Which aisle the cookies were in",
          "Which of the kids worked together",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Dosen berkata kita tidak diberi tahu semua rak yang mereka periksa (“you don't hear about every shelf”).",
          "Kita hanya melihat kuenya dibawa kembali, bukan dari lorong mana kue itu diambil.",
          "Dosen tidak menyebut anak yang bekerja sama; yang terlihat hanya siapa yang membawa kue.",
        ],
        bukti: "You just see who comes back with cookies.",
        bahas:
          "Anak-anak itu disuruh mencari yang manis, lalu “You just see who comes back with cookies”. Yang membawa kue adalah yang berhasil, dan “just” berarti hanya itu yang kita ketahui. Otak gurita juga begitu: ia tidak mengikuti semua yang dilakukan lengannya.",
      },
      {
        no: 47,
        tanya:
          "What does the professor think her friends overlook about the octopus?",
        pilihan: [
          "It had already been fed that day",
          "It did the same thing to other visitors",
          "It had smelled food in her pocket",
          "Its attention was on its meal",
        ],
        kunci: 3,
        kenapaSalah: [
          "Dosen tidak berkata gurita itu sudah makan; ia sendiri sedang memberinya kepiting.",
          "Pengunjung lain tidak disebut, dan tidak ada yang memperingatkan dosen itu soal saku (“Nobody had warned me about pockets”).",
          "Dosen tidak menyebut ada makanan di sakunya, dan yang ia ingatkan adalah arah mata gurita itu.",
          "",
        ],
        bukti: "But remember where she was looking.",
        bahas:
          "Menurut teman-temannya, gurita itu mengenal dosen itu atau sedang bercanda. Dosen menjawab “But remember where she was looking”: matanya mengikuti kepiting, yaitu makanannya. Jadi gurita itu mungkin tidak memperhatikan lengannya yang meraba saku.",
      },
    ],
  },
];

import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const D1: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "r1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Where did you end up finding your calculus notebook?",
      },
    ],
    soal: [
      {
        no: 1,
        pilihan: [
          "Not until the night before the exam.",
          "I'm taking it to the lost and found.",
          "Under a pile of laundry.",
          "Yes, and all my notes were still in it.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini menjawab “kapan”, bukan “di mana”.",
          "Ini rencana untuk barang milik orang lain, padahal yang ditemukan adalah bukunya sendiri.",
          "",
          "Pertanyaan “where” tidak dijawab dengan “yes”, dan tempatnya tidak disebut.",
        ],
        bukti: "Where did you end up finding your calculus notebook?",
        bahas:
          "“Where did you end up finding” menanyakan tempat buku itu akhirnya ditemukan. “Under a pile of laundry” menyebut tempatnya, yaitu di bawah tumpukan cucian.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r2.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "Some of us are going bowling tonight. Do you want to join us?",
      },
    ],
    soal: [
      {
        no: 2,
        pilihan: [
          "The bowls are in the kitchen cabinet.",
          "They joined about two years ago.",
          "It was a really close game.",
          "I've got a paper due in the morning.",
        ],
        kunci: 3,
        kenapaSalah: [
          "“Bowls” adalah mangkuk, bukan permainan “bowling”.",
          "Ini tentang kapan orang lain bergabung, bukan jawaban untuk ajakan.",
          "Ini untuk permainan yang sudah selesai, padahal acaranya baru nanti malam.",
          "",
        ],
        bukti: "Do you want to join us?",
        bahas:
          "Pria itu mengajak bermain bowling malam ini (“Do you want to join us?”). “I've got a paper due in the morning” menolak secara halus, karena ada tugas yang harus dikumpulkan besok pagi.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r3.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Woman",
        teks: "The people upstairs were moving furniture until two in the morning again.",
      },
    ],
    soal: [
      {
        no: 3,
        pilihan: [
          "Maybe you should leave them a note.",
          "I could help you with the heavy boxes.",
          "Then let's start a little earlier next time.",
          "Maybe she'll give you an extension.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ini untuk orang yang mau pindahan, padahal yang memindahkan perabot adalah tetangganya.",
          "Ini untuk kegiatan bersama yang selesai terlalu malam, padahal wanita itu tidak ikut memindahkan perabot.",
          "Ini untuk orang yang tugasnya belum selesai, padahal wanita itu mengeluh soal tetangga.",
        ],
        bukti: "moving furniture until two in the morning again",
        bahas:
          "Wanita itu mengeluh karena tetangga di atas berisik sampai jam dua pagi. “Maybe you should leave them a note” memberi saran untuk masalah itu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r4.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Are you still planning to drive home for the long weekend?",
      },
    ],
    soal: [
      {
        no: 4,
        pilihan: [
          "It went by much too quickly.",
          "You have a beautiful home.",
          "The plans for the new gym look great.",
          "Not if this snow keeps up.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini untuk akhir pekan yang sudah lewat, padahal pria itu menanyakan rencana.",
          "Ini memuji rumah orang lain, bukan menjawab soal rencana pulang.",
          "“Plans” di sini berarti rancangan gedung, bukan rencana untuk akhir pekan.",
          "",
        ],
        bukti: "Are you still planning to drive home",
        bahas:
          "Pria itu bertanya apakah rencana pulangnya masih jadi. “Not if this snow keeps up” berarti tidak jadi kalau saljunya terus turun.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r5.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Could you let Professor Mercado know I'll be ten minutes late?",
      },
    ],
    soal: [
      {
        no: 5,
        pilihan: [
          "Yes, she let me in.",
          "Sure, I'm on my way there now.",
          "It took me about ten or fifteen minutes.",
          "No, I never knew that.",
        ],
        kunci: 1,
        kenapaSalah: [
          "“Let me in” berarti mengizinkan masuk, bukan menyampaikan pesan.",
          "",
          "Ini menjawab “berapa lama”, padahal wanita itu meminta tolong.",
          "Ini berarti baru tahu sesuatu, bukan menjawab permintaan.",
        ],
        bukti: "Could you let Professor Mercado know",
        bahas:
          "“Could you let Professor Mercado know” adalah permintaan untuk menyampaikan pesan. “Sure, I'm on my way there now” menyanggupi, karena ia memang sedang menuju ke sana.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r6.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "What was the pianist like at last night's concert?",
      },
    ],
    soal: [
      {
        no: 6,
        pilihan: [
          "I couldn't get a ticket, actually.",
          "She'd like a glass of water, please.",
          "It was about two hours, with a break.",
          "He likes the piano in the lounge.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "“She'd like” berarti “ia ingin”, bukan jawaban tentang seperti apa pianisnya.",
          "Ini menjawab lama konsernya, bukan seperti apa pianisnya.",
          "“Likes” di sini berarti “suka”, padahal “what was … like” berarti “seperti apa”.",
        ],
        bukti: "What was the pianist like",
        bahas:
          "“What was the pianist like” menanyakan pendapat tentang pianisnya. “I couldn't get a ticket” berarti orang itu tidak menonton, jadi ia tidak bisa menilai.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r7.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I just found out I got the internship at the hospital!",
      },
    ],
    soal: [
      {
        no: 7,
        pilihan: [
          "I hope you feel better soon.",
          "Where did you lose it?",
          "When do you start?",
          "Which doctor did you see?",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini untuk orang sakit, padahal wanita itu akan magang di rumah sakit.",
          "“Found out” berarti baru tahu, bukan menemukan barang yang hilang.",
          "",
          "Ini untuk orang yang berobat, bukan yang diterima magang.",
        ],
        bukti: "I got the internship at the hospital",
        bahas:
          "Wanita itu membawa kabar baik: “I got the internship”. Pertanyaan “When do you start?” wajar, karena menanyakan kapan magangnya mulai.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r8.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "You took Introduction to Astronomy last year, didn't you?",
      },
    ],
    soal: [
      {
        no: 8,
        pilihan: [
          "Why? Are you thinking of taking it?",
          "Yes, he took all of them home.",
          "No, it only lasts about an hour.",
          "Sure, I'll introduce you after class.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "“Took” di sini membawa pulang barang, dan orangnya “he”, bukan yang ditanya.",
          "Ini menjawab lamanya sesuatu, bukan apakah ia pernah ikut kelas itu.",
          "“Introduce” berarti memperkenalkan orang, sedangkan “Introduction” di sini nama kelas.",
        ],
        bukti: "You took Introduction to Astronomy last year, didn't you?",
        bahas:
          "Pria itu memastikan apakah temannya pernah mengambil kelas astronomi. “Are you thinking of taking it?” menebak alasan ia bertanya, yaitu mungkin ia sendiri ingin ikut kelas itu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r9.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I'm never going to finish this poster by tomorrow on my own.",
      },
    ],
    soal: [
      {
        no: 9,
        pilihan: [
          "Yes, I saw it in the hallway.",
          "The post office is closed.",
          "I'm free after dinner tonight.",
          "I lived on my own last year.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Poster itu belum selesai, jadi belum bisa dilihat di lorong.",
          "“Post office” adalah kantor pos, tidak ada hubungannya dengan poster.",
          "",
          "“On my own” di sini berarti tinggal sendiri tahun lalu, bukan mengerjakan poster sendirian.",
        ],
        bukti: "I'm never going to finish this poster",
        bahas:
          "Wanita itu merasa tidak sanggup menyelesaikan posternya sendirian (“on my own”). “I'm free after dinner tonight” adalah tawaran bantuan yang tidak langsung.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r10.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Why don't we split the cost of the chemistry textbook?",
      },
    ],
    soal: [
      {
        no: 10,
        pilihan: [
          "We each paid about forty dollars.",
          "My sister is giving me her copy.",
          "I split my time between two labs.",
          "I already have plans that evening.",
        ],
        kunci: 1,
        kenapaSalah: [
          "“Paid” berarti sudah dibayar, padahal pria itu baru mengusulkan patungan.",
          "",
          "“Split” di sini berarti membagi waktu kerja di dua lab, bukan membagi biaya buku.",
          "Ini menolak ajakan pergi di malam hari, bukan usul untuk membeli buku bersama.",
        ],
        bukti: "Why don't we split the cost of the chemistry textbook?",
        bahas:
          "“Why don't we split the cost” adalah usul untuk patungan membeli buku. “My sister is giving me her copy” menolak secara tidak langsung, karena ia akan mendapat buku dari kakaknya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r11.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Woman",
        teks: "How long can I keep this laptop if I check it out today?",
      },
    ],
    soal: [
      {
        no: 11,
        pilihan: [
          "I've had mine since high school.",
          "Keep it away from the water.",
          "Only until the library closes.",
          "It took me almost an hour.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini tentang laptop milik penjawab sendiri, bukan batas waktu meminjam.",
          "“Keep” di sini berarti menjauhkan dari air, bukan lamanya meminjam.",
          "",
          "Ini tentang lama kegiatan yang sudah lewat, bukan batas waktu meminjam.",
        ],
        bukti: "How long can I keep this laptop",
        bahas:
          "“How long can I keep” menanyakan berapa lama laptopnya boleh dipinjam. “Only until the library closes” memberi batas waktunya, yaitu sampai perpustakaan tutup.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r12.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "Would you rather present first or go after the other group?",
      },
    ],
    soal: [
      {
        no: 12,
        pilihan: [
          "Thank you, it's a lovely present.",
          "I'd just like to get it over with.",
          "It was my first time there.",
          "The other group has four people.",
        ],
        kunci: 1,
        kenapaSalah: [
          "“Present” di sini berarti hadiah, bukan melakukan presentasi.",
          "",
          "“First time” berarti pertama kali datang ke suatu tempat, bukan urutan tampil.",
          "Ini tentang jumlah anggota kelompok lain, bukan pilihan urutannya.",
        ],
        bukti: "present first or go after the other group",
        bahas:
          "Pria itu menawarkan dua pilihan: tampil dulu atau setelah kelompok lain. “Get it over with” berarti ingin cepat selesai, jadi ia memilih tampil dulu.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi. I lost my student card over the weekend. I checked with the gym and the library, and nobody's turned it in. Can I get a new one here?",
      },
      {
        oleh: "Man",
        teks: "Normally, yes, and it takes about five minutes. But our card printer broke down this morning, and it won't be fixed until tomorrow.",
      },
      {
        oleh: "Woman",
        teks: "Oh, no. I can't even get into my dorm without it.",
      },
      {
        oleh: "Man",
        teks: "I can give you a paper pass for tonight. Just show it at the front desk of your building. Do you have any other identification?",
      },
      {
        oleh: "Woman",
        teks: "My driver's license, but it's in my car.",
      },
      {
        oleh: "Man",
        teks: "That'll work. Go get it, and I'll start the paperwork.",
      },
      {
        oleh: "Woman",
        teks: "Great. Do I pay the fifteen dollars now?",
      },
      {
        oleh: "Man",
        teks: "No, tomorrow, when you pick up the card.",
      },
    ],
    soal: [
      {
        no: 13,
        tanya: "Why can't the woman get a new card today?",
        pilihan: [
          "She has no other identification.",
          "She has not paid the fee yet.",
          "The library still has her old one.",
          "The office printer is not working.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ia punya SIM (“driver's license”) di mobilnya.",
          "Biayanya memang belum dibayar, tetapi baru perlu dibayar besok saat kartunya diambil.",
          "Ia sudah bertanya ke perpustakaan, dan kartunya tidak ada di sana.",
          "",
        ],
        bukti: "our card printer broke down this morning",
        bahas:
          "Petugas berkata “our card printer broke down this morning” dan baru diperbaiki besok. Jadi kartunya belum bisa dicetak hari ini.",
      },
      {
        no: 14,
        tanya: "What will the woman probably do next?",
        pilihan: [
          "Go to her car",
          "Call the gym again",
          "Pay fifteen dollars",
          "Return to her dorm",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ia sudah menanyakannya ke gym sebelum datang.",
          "Petugas berkata pembayarannya besok, saat kartunya diambil.",
          "Ia baru bisa masuk asrama setelah mendapat “paper pass”, dan untuk itu ia harus mengambil SIM dulu.",
        ],
        bukti: "My driver's license, but it's in my car.",
        bahas:
          "SIM-nya ada di mobil (“it's in my car”), lalu petugas berkata “Go get it”. Jadi ia akan pergi ke mobilnya.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Are you signing up for any clubs next semester? I want to pick one, but just one.",
      },
      {
        oleh: "Woman",
        teks: "I'm thinking about the debate team. You'd be great at it. You argue with me all the time.",
      },
      {
        oleh: "Man",
        teks: "Very funny. My sister was on a debate team. She traveled almost every weekend.",
      },
      {
        oleh: "Woman",
        teks: "I work weekends, so that's out for me. What about the beekeeping club? They meet on Wednesdays, and you get to take honey home.",
      },
      {
        oleh: "Man",
        teks: "In January? There won't be much to take home.",
      },
      {
        oleh: "Woman",
        teks: "True. Well, the cooking club meets indoors, and it's only twice a month.",
      },
      {
        oleh: "Man",
        teks: "Now you're talking. Is it expensive?",
      },
      {
        oleh: "Woman",
        teks: "I'm not sure about the price. They have a table at the club fair tomorrow. Let's ask there.",
      },
      {
        oleh: "Man",
        teks: "OK, but after lunch. I've got class until noon.",
      },
    ],
    soal: [
      {
        no: 15,
        tanya: "Why does the man mention his sister?",
        pilihan: [
          "To explain why he likes to argue",
          "To recommend an activity to the woman",
          "To suggest someone who could join them",
          "To point out a problem with a club",
        ],
        kunci: 3,
        kenapaSalah: [
          "Yang berkata ia suka berdebat adalah wanita itu, dan itu bukan alasan ia menyebut kakaknya.",
          "Ceritanya justru membuat wanita itu batal memilih klub debat.",
          "Kakaknya dulu ikut tim debat; ia tidak diajak bergabung sekarang.",
          "",
        ],
        bukti: "She traveled almost every weekend.",
        bahas:
          "Kakaknya di tim debat “traveled almost every weekend”. Ini menunjukkan kekurangan klub itu, dan wanita itu langsung berkata “that's out for me”.",
      },
      {
        no: 16,
        tanya: "Why is the man doubtful about the beekeeping club?",
        pilihan: [
          "He is busy on Wednesdays.",
          "He is usually away on weekends.",
          "He expects to get little honey.",
          "He is nervous around bees.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Klubnya memang bertemu hari Rabu, tetapi ia tidak berkata sibuk di hari itu.",
          "Yang sering bepergian di akhir pekan adalah kakaknya, dulu dengan tim debat.",
          "",
          "Ia tidak berkata takut lebah; yang ia ragukan adalah hasil madunya.",
        ],
        bukti: "In January? There won't be much to take home.",
        bahas:
          "Wanita itu berkata anggota klub boleh membawa pulang madu. Pria itu menjawab “In January? There won't be much to take home”, jadi menurutnya madunya hanya sedikit di bulan itu.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c3.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "Hi. I live on the second floor, and I'd like to switch rooms, if that's possible.",
      },
      {
        oleh: "Woman",
        teks: "It might be. Is there a problem with your roommate?",
      },
      {
        oleh: "Man",
        teks: "No, he's great. We stay up too late talking, if anything. It's the carpet. I've been sneezing since the day I moved in, and my doctor says it's the dust.",
      },
      {
        oleh: "Woman",
        teks: "I'm sorry to hear that. Well, there's a single upstairs with a wood floor. It's pretty small, though, and it faces the parking lot.",
      },
      {
        oleh: "Man",
        teks: "Noise doesn't bother me. When could I move?",
      },
      {
        oleh: "Woman",
        teks: "As early as Saturday. But go up and see it before you say yes. The last two students turned it down.",
      },
      {
        oleh: "Man",
        teks: "OK. Is it open now?",
      },
      {
        oleh: "Woman",
        teks: "No, but here's the key. Just bring it back by five.",
      },
    ],
    soal: [
      {
        no: 17,
        tanya: "Why does the man want to change rooms?",
        pilihan: [
          "He wants a room with more space.",
          "He does not like his roommate.",
          "His room is too noisy at night.",
          "His room is causing a health problem.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Kamar barunya malah kecil (“pretty small”), dan ia tidak meminta kamar yang lebih luas.",
          "Ia berkata teman sekamarnya “great”.",
          "Suara bising tidak mengganggunya (“Noise doesn't bother me”).",
          "",
        ],
        bukti: "I've been sneezing since the day I moved in",
        bahas:
          "Karpet di kamarnya berdebu, dan ia “sneezing since the day I moved in”. Dokternya juga berkata penyebabnya debu, jadi masalahnya kesehatan.",
      },
      {
        no: 18,
        tanya: "What does the woman tell the man to do?",
        pilihan: [
          "Move in before Saturday",
          "Speak with his roommate",
          "Visit an empty room",
          "Return a key the next day",
        ],
        kunci: 2,
        kenapaSalah: [
          "Paling cepat ia bisa pindah hari Sabtu, bukan sebelumnya.",
          "Teman sekamarnya hanya ditanyakan; pria itu tidak disuruh berbicara dengannya.",
          "",
          "Kuncinya harus dikembalikan paling lambat jam lima hari itu juga (“by five”), bukan besoknya.",
        ],
        bukti: "But go up and see it before you say yes.",
        bahas:
          "Wanita itu menyuruhnya “go up and see it” sebelum setuju, lalu memberikan kuncinya. “It” adalah kamar kosong di lantai atas.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good morning, everyone. This is a message from the campus transportation office. Starting next Monday, the Blue Line will run every ten minutes instead of every twenty, but only between seven and ten in the morning. That's when most of you are trying to get to class, and the buses have been packed. For the rest of the day, nothing changes. To make this possible, we're ending the late-night route to the stadium, which hardly anyone was using. One more thing. The new times aren't on the signs at the bus stops yet, and the campus app won't show them until Friday. If you need them today, pick up a printed schedule at the library's front desk. The drivers don't have any copies. Thanks, and have a great week.",
      },
    ],
    soal: [
      {
        no: 19,
        tanya: "What is the main purpose of the announcement?",
        pilihan: [
          "To announce more frequent morning buses",
          "To explain why some buses have been late",
          "To introduce a new route to the stadium",
          "To encourage students to use night buses",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Busnya disebut penuh (“packed”), bukan terlambat.",
          "Rute ke stadion justru dihentikan.",
          "Bus malam ke stadion dihentikan karena hampir tidak ada yang memakainya.",
        ],
        bukti:
          "the Blue Line will run every ten minutes instead of every twenty",
        bahas:
          "Mulai Senin depan, Blue Line datang “every ten minutes instead of every twenty” antara jam tujuh dan sepuluh pagi. Jadi bus paginya lebih sering.",
      },
      {
        no: 20,
        tanya: "Where can students get the details today?",
        pilihan: [
          "On the campus app",
          "At the library desk",
          "From signs at the bus stops",
          "From the bus drivers",
        ],
        kunci: 1,
        kenapaSalah: [
          "Aplikasinya baru menampilkan jam yang baru hari Jumat (“won't show them until Friday”).",
          "",
          "Papan di halte belum memuat jam yang baru.",
          "Sopir busnya tidak punya salinan jadwalnya (“don't have any copies”).",
        ],
        bukti:
          "If you need them today, pick up a printed schedule at the library's front desk.",
        bahas:
          "Pembicara berkata “If you need them today, pick up a printed schedule at the library's front desk”. “Them” adalah jam bus yang baru, jadi hari ini jadwalnya bisa diambil di meja depan perpustakaan.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Before you go, a few words about Thursday. We won't meet here. You'll go straight to the city museum and wait just inside the main doors at half past one. Admission is free. Now, I know I promised you a museum guide, but she's out sick, and I'll be away at a conference. So Julia, one of our graduate students, is going to show you around. After that, here's what I'd like you to do. Pick one piece of furniture, and spend twenty minutes drawing it. It doesn't have to be pretty. I want you to notice how it was put together. So bring a pencil and some paper. Pens aren't allowed near the exhibits. On Monday, a local artist will join us in class to talk about your drawings.",
      },
    ],
    soal: [
      {
        no: 21,
        tanya: "Who will show the students around the museum?",
        pilihan: [
          "A museum guide",
          "Their professor",
          "A local artist",
          "A graduate student",
        ],
        kunci: 3,
        kenapaSalah: [
          "Pemandu museumnya sedang sakit (“out sick”).",
          "Dosennya sedang pergi ke konferensi hari itu.",
          "Senimannya datang ke kelas hari Senin untuk membahas gambar, bukan ke museum.",
          "",
        ],
        bukti:
          "So Julia, one of our graduate students, is going to show you around.",
        bahas:
          "Pemandunya sakit dan dosennya pergi, jadi “Julia, one of our graduate students, is going to show you around”. “Show you around” berarti mengajak berkeliling, dan Julia adalah mahasiswa pascasarjana.",
      },
      {
        no: 22,
        tanya: "What could a student choose to draw?",
        pilihan: [
          "A chair or a table",
          "A statue or a vase",
          "The museum's main doors",
          "A painting or a photograph",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Patung dan vas bukan perabot, padahal yang diminta “one piece of furniture”.",
          "Pintu utama adalah tempat berkumpul, bukan benda yang digambar.",
          "Lukisan dan foto bukan perabot, dan keduanya tidak disebut.",
        ],
        bukti:
          "Pick one piece of furniture, and spend twenty minutes drawing it.",
        bahas:
          "Dosen berkata “Pick one piece of furniture, and spend twenty minutes drawing it”. “Furniture” berarti perabot, misalnya kursi atau meja.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a3.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "OK, everybody, before I unlock the door, let's go over a few things. This is our first day in the lab, and I'd like all of us to leave it in one piece. Goggles stay on the whole time, even if you're only watching. If your hair is long, tie it back. If something spills, don't clean it up yourself. Call me, even if it looks like plain water. Last year a student used a paper towel and burned his hand. Your partner's name is on the list by the sink. And it's crowded in there, so please put your backpacks on the shelves in the hall before you come in.",
      },
    ],
    soal: [
      {
        no: 23,
        tanya: "Why does the speaker mention a student from last year?",
        pilihan: [
          "To explain why students must wear goggles",
          "To show why spills should be left alone",
          "To point out why long hair is a danger",
          "To warn students about hot equipment",
        ],
        kunci: 1,
        kenapaSalah: [
          "“Goggles” dibahas lebih dulu, dan cerita itu tentang tangan, bukan mata.",
          "",
          "Rambut panjang adalah aturan lain; cerita ini menyusul aturan tentang tumpahan.",
          "Tangannya terluka karena mengelap tumpahan, bukan karena memegang alat panas.",
        ],
        bukti: "Last year a student used a paper towel and burned his hand.",
        bahas:
          "Pembicara melarang mahasiswa membersihkan tumpahan sendiri, walaupun terlihat seperti air biasa. Mahasiswa tahun lalu mengelapnya dan “burned his hand”, jadi cerita itu menunjukkan alasan larangannya.",
      },
      {
        no: 24,
        tanya: "Where will students find the name of their lab partner?",
        pilihan: [
          "On the lab door",
          "On a shelf in the hall",
          "Beside the sink",
          "On the box of goggles",
        ],
        kunci: 2,
        kenapaSalah: [
          "Pintu lab hanya disebut karena masih terkunci; daftarnya tidak ada di sana.",
          "Rak di lorong adalah tempat menaruh ransel.",
          "",
          "“Goggles” harus dipakai terus, tetapi tidak ada nama di kotaknya.",
        ],
        bukti: "Your partner's name is on the list by the sink.",
        bahas:
          "Pembicara berkata “Your partner's name is on the list by the sink”. “By the sink” berarti di dekat wastafel, sama dengan “beside the sink”.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "t1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Look out the window at the lawn in front of the library. There's a sidewalk all the way around it, and there's also a strip of bare dirt running straight across. Nobody planned that strip. Thousands of feet made it. Planners sometimes call it a desire path. You'd think it would be a great shortcut, but I timed it last week, and it saved me six seconds.",
      },
      {
        oleh: "Woman",
        teks: "The usual response is to fight it. In the nineteen nineties, this college put up a little fence there. Within a month, people had worn a new path around the end of the fence, so now there were two bare strips instead of one. The college gave up and took the fence down.",
      },
      {
        oleh: "Woman",
        teks: "So some planners ask a different question. What if the walkers know something we don't? That strip is like a survey nobody had to fill out. If I ask how you'd like to get to class, you may tell me you'd love to stroll through the rose garden. Then you wake up ten minutes late, and your shoes give me a more honest answer.",
      },
      {
        oleh: "Woman",
        teks: "You may have heard of campuses that went even further. They planted grass between their new buildings and waited. Months later, they paved the lines people had worn into it. It's a lovely story, but I've called four of those colleges, and not one could show me a plan or a photograph.",
      },
      {
        oleh: "Woman",
        teks: "And even if the story's true, should we pave every path we find? I'd be careful. A path only tells you about the people who were able to use it. Someone in a wheelchair probably won't leave a track up a muddy slope. A person who's afraid to cross a dark field at night won't leave one, either. So before you call in the paving crew, ask who isn't in the picture.",
      },
    ],
    soal: [
      {
        no: 25,
        tanya: "What did the professor find out about the strip of dirt?",
        pilihan: [
          "It appeared within a month.",
          "It saves very little time.",
          "It is older than the library.",
          "It is used mostly at night.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Yang muncul dalam sebulan adalah jalur kedua, di ujung pagar.",
          "",
          "Jalurnya ada di depan perpustakaan, tetapi umur keduanya tidak dibandingkan.",
          "Malam hari hanya disebut di contoh orang yang takut melewati lapangan gelap.",
        ],
        bukti: "I timed it last week, and it saved me six seconds",
        bahas:
          "Dosen mengukur sendiri waktunya: “I timed it last week, and it saved me six seconds”. Jalur itu terlihat seperti jalan pintas, tetapi hanya menghemat enam detik.",
      },
      {
        no: 26,
        tanya: "What happened after the college put up a fence?",
        pilihan: [
          "Students soon pulled the fence down.",
          "Most people returned to the sidewalk.",
          "The grass grew back within a month.",
          "More of the lawn turned to dirt.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Pagarnya dibongkar oleh pihak kampus, bukan oleh mahasiswa.",
          "Orang tidak kembali ke trotoar; mereka berjalan memutari ujung pagar.",
          "Dalam sebulan yang muncul adalah jalur baru, bukan rumput baru.",
          "",
        ],
        bukti: "so now there were two bare strips instead of one",
        bahas:
          "Orang membuat jalur baru di ujung pagar, “so now there were two bare strips instead of one”. Jalur tanahnya bertambah, jadi rumput yang rusak makin luas.",
      },
      {
        no: 27,
        tanya:
          "What does the professor say about the campuses that waited to build paths?",
        pilihan: [
          "They waited too long to start paving.",
          "Their idea was copied by other schools.",
          "Their students complained about the mud.",
          "Their stories are difficult to confirm.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Mereka menunggu beberapa bulan (“Months later”), dan dosen tidak berkata itu terlalu lama.",
          "Dosen menelepon kampus yang disebut di cerita itu; kampus lain yang meniru tidak disebut.",
          "Lumpur hanya disebut di contoh pengguna kursi roda, bukan sebagai keluhan mahasiswa.",
          "",
        ],
        bukti:
          "I've called four of those colleges, and not one could show me a plan or a photograph",
        bahas:
          "Dosen menyebutnya “a lovely story”, tetapi dari empat kampus yang ia telepon, “not one could show me a plan or a photograph”. Tidak ada buktinya, jadi cerita itu sulit dipastikan.",
      },
      {
        no: 28,
        tanya:
          "According to the professor, what should planners do before paving a path?",
        pilihan: [
          "Consider who is unable to use it",
          "Measure how wide it has become",
          "Ask people which route they prefer",
          "Wait to see whether the grass returns",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Lebar jalurnya tidak dibahas.",
          "Menurut dosen, ucapan orang kurang jujur dibandingkan jejak sepatunya.",
          "Kampus yang menunggu ingin melihat jalur yang terbentuk, bukan rumput yang tumbuh lagi.",
        ],
        bukti:
          "So before you call in the paving crew, ask who isn't in the picture.",
        bahas:
          "Jalur hanya menunjukkan orang yang bisa memakainya; pengguna kursi roda, misalnya, tidak meninggalkan jejak. Karena itu dosen berkata “ask who isn't in the picture”, yaitu pikirkan siapa yang tidak bisa lewat sana.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "t2.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "Last Saturday I went to the supermarket for a carton of milk, and I came home with milk and a twelve-dollar piece of cheese. Somebody had handed me a cube of it on a toothpick. I'd never heard of it, I saw the price, and to be honest, it tasted like soap. So why did I buy it?",
      },
      {
        oleh: "Man",
        teks: "The usual explanation for free samples is risk. A new product is a gamble, and one bite tells you whether it's worth your money. But that should have sent me the other way.",
      },
      {
        oleh: "Man",
        teks: "There's a second idea here, called reciprocity. When someone does something nice for us, we feel we should do something nice in return. And it isn't always an even trade. Say a neighbor brings you a bowl of soup. The next morning she's moving out, and you end up carrying her sofa down three flights of stairs. I wasn't any smarter. I got one cube of cheese, and I gave back twelve dollars.",
      },
      {
        oleh: "Man",
        teks: "Now, the woman with the toothpicks wasn't a friend. A stranger works just as well. And a second cube wouldn't have made much difference. What does matter is timing, because the feeling wears off. If I'd finished my shopping first, I probably would have gone home with just the milk.",
      },
      {
        oleh: "Man",
        teks: "It also takes a person. When a store just leaves a bowl of crackers on a table, shoppers may simply take some and move on. They don't feel they owe anything to a bowl. So if you ever run a shop and money is tight, buy cheaper crackers. Just don't get rid of the person holding the tray.",
      },
    ],
    soal: [
      {
        no: 29,
        tanya: "What does the professor say about the cheese he bought?",
        pilihan: [
          "He did not like the taste.",
          "He had been meaning to try it.",
          "He bought some for a neighbor.",
          "He did not notice the price.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ia belum pernah mendengar tentang keju itu dan datang hanya untuk membeli susu.",
          "Tetangga hanya ada di contoh tentang sup, bukan di cerita kejunya.",
          "Ia melihat harganya (“I saw the price”) dan tetap membelinya.",
        ],
        bukti: "it tasted like soap",
        bahas:
          "Dosen berkata kejunya “tasted like soap”, yaitu rasanya seperti sabun. Jadi ia tidak suka rasanya, dan karena itu ia heran kenapa tetap membelinya.",
      },
      {
        no: 30,
        tanya:
          "What point does the professor make with the example of a neighbor?",
        pilihan: [
          "People remember favors for a long time.",
          "People do more for friends than for strangers.",
          "People may give back more than they get.",
          "People may be too proud to ask for help.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Di contoh ini bantuannya dibalas besok paginya; ingatan yang lama tidak dibahas.",
          "Menurut dosen, orang asing sama saja pengaruhnya (“A stranger works just as well”).",
          "",
          "Contohnya tentang membalas kebaikan, bukan tentang orang yang malu meminta tolong.",
        ],
        bukti: "And it isn't always an even trade.",
        bahas:
          "“It isn't always an even trade” berarti balasannya tidak selalu seimbang. Tetangga itu hanya memberi semangkuk sup, tetapi dibalas dengan mengangkat sofanya menuruni tiga lantai, jadi balasannya lebih besar.",
      },
      {
        no: 31,
        tanya:
          "What does the professor say about the feeling of owing something?",
        pilihan: [
          "It grows with each new gift.",
          "It disappears fairly soon.",
          "It is strongest between friends.",
          "It lasts until we return the favor.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Menurut dosen, potongan keju kedua tidak akan banyak berpengaruh.",
          "",
          "Wanita yang membagikan keju bukan temannya, dan orang asing sama saja pengaruhnya.",
          "Perasaan itu bisa hilang sebelum dibalas; kalau belanja dulu, ia mungkin pulang tanpa keju.",
        ],
        bukti: "What does matter is timing, because the feeling wears off.",
        bahas:
          "“The feeling wears off” berarti perasaan itu berkurang lalu hilang. Contohnya, kalau dosen menyelesaikan belanjanya dulu, ia mungkin pulang “with just the milk”.",
      },
      {
        no: 32,
        tanya: "What does the professor advise future shop owners to do?",
        pilihan: [
          "Let shoppers help themselves to food",
          "Give away food that costs less",
          "Give samples of their newest products",
          "Hand out samples on the weekend",
        ],
        kunci: 1,
        kenapaSalah: [
          "Kalau makanannya hanya ditaruh di meja, pembeli tidak merasa berutang apa-apa.",
          "",
          "Produk baru disebut di penjelasan yang umum, bukan sebagai saran untuk pemilik toko.",
          "Hari Sabtu hanya waktu dosen itu berbelanja, bukan sarannya.",
        ],
        bukti:
          "So if you ever run a shop and money is tight, buy cheaper crackers.",
        bahas:
          "Kalau uangnya terbatas, dosen menyarankan “buy cheaper crackers”, tetapi orang yang membagikannya tetap ada. Jadi yang dihemat adalah makanannya.",
      },
    ],
  },
];

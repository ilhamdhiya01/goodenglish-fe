import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const D1: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "r1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Who's picking your parents up from the airport this afternoon?",
      },
    ],
    soal: [
      {
        no: 1,
        pilihan: [
          "They're staying for about a week.",
          "The flight was only an hour long.",
          "I picked it up on my way home.",
          "My brother has the day off.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini menjawab berapa lama orang tuanya menginap, bukan siapa yang menjemput.",
          "Ini tentang lama penerbangannya, bukan orang yang menjemput.",
          "“Picked it up” di sini berarti mengambil barang, bukan menjemput orang.",
          "",
        ],
        bukti: "Who's picking your parents up from the airport",
        bahas:
          "“Who's picking your parents up” menanyakan siapa yang menjemput. “My brother has the day off” berarti saudaranya sedang libur, jadi dialah yang akan menjemput.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Did the professor say whether we can use a calculator on this Friday's quiz?",
      },
    ],
    soal: [
      {
        no: 2,
        pilihan: [
          "It's due at the start of class.",
          "The grades went up last night.",
          "We're supposed to bring our own.",
          "It covers the first three chapters.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini menjawab kapan tugas harus dikumpulkan, bukan boleh tidaknya memakai kalkulator saat kuis.",
          "Ini tentang nilai yang sudah keluar, padahal kuisnya baru hari Jumat nanti.",
          "",
          "Ini menjawab bahan kuisnya, padahal yang ditanyakan boleh tidaknya memakai kalkulator.",
        ],
        bukti: "whether we can use a calculator on this Friday's quiz",
        bahas:
          "Wanita itu bertanya apakah kalkulator boleh dipakai (“whether we can use a calculator”). “We're supposed to bring our own” berarti boleh, dan tiap orang harus membawa miliknya sendiri.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r3.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "My bike has been making a weird clicking noise ever since that rainstorm.",
      },
    ],
    soal: [
      {
        no: 3,
        pilihan: [
          "Sorry, I'll turn it down a little.",
          "The shop near campus fixed mine.",
          "Did you ask them to be quieter?",
          "It's supposed to stop raining by noon.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini untuk orang yang terganggu musik keras, padahal bunyinya berasal dari sepeda pria itu sendiri.",
          "",
          "“Them” adalah orang yang berisik, padahal yang berbunyi adalah sepeda.",
          "Ini tentang hujan yang belum berhenti, padahal hujan badainya sudah lewat.",
        ],
        bukti: "My bike has been making a weird clicking noise",
        bahas:
          "Pria itu mengeluh sepedanya berbunyi aneh (“a weird clicking noise”). “The shop near campus fixed mine” secara tidak langsung menyarankan bengkel; “mine” berarti sepeda milik orang itu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r4.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Woman",
        teks: "How about we take the stairs? This elevator takes forever.",
      },
    ],
    soal: [
      {
        no: 4,
        pilihan: [
          "Sure, take as many as you like.",
          "It took me forever to find parking.",
          "My knee's still a little sore.",
          "She was staring at her phone.",
        ],
        kunci: 2,
        kenapaSalah: [
          "“Take” di sini berarti mengambil barang, bukan naik tangga.",
          "Ini alasan untuk orang yang datang terlambat, bukan jawaban untuk ajakan naik tangga.",
          "",
          "“Staring” berarti menatap; bunyinya hanya mirip “stairs”, dan ini tidak menanggapi ajakannya.",
        ],
        bukti: "How about we take the stairs?",
        bahas:
          "“How about we take the stairs?” adalah ajakan naik tangga. “My knee's still a little sore” menolak secara tidak langsung, karena lututnya masih sakit.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r5.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Can you help me carry this couch up to my apartment on Saturday?",
      },
    ],
    soal: [
      {
        no: 5,
        pilihan: [
          "Thanks, it's really comfortable to sit on.",
          "I'll see if my cousin can come, too.",
          "We only carry them in gray.",
          "I moved in there last September.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini untuk orang yang memuji sofanya, bukan yang minta tolong mengangkatnya.",
          "",
          "“Carry” di sini berarti menjual barang di toko, bukan mengangkat.",
          "Ini menjawab kapan seseorang pindah ke sana, padahal pria itu minta tolong.",
        ],
        bukti: "Can you help me carry this couch up to my apartment",
        bahas:
          "Pria itu minta tolong mengangkat sofa hari Sabtu (“Can you help me carry this couch”). “I'll see if my cousin can come, too” berarti ia mau membantu, dan akan mengajak sepupunya juga.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r6.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I finally heard back from the summer program in Spain this morning.",
      },
    ],
    soal: [
      {
        no: 6,
        pilihan: [
          "How long were you over there?",
          "Did they offer you a spot?",
          "Did they find your suitcase?",
          "Have you tried calling them?",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini untuk orang yang baru pulang dari Spanyol, padahal wanita itu baru mendapat balasan dari sana.",
          "",
          "Ini untuk orang yang mendapat kabar dari maskapai tentang kopernya, bukan dari program musim panas.",
          "Ini untuk orang yang belum mendapat balasan, padahal ia sudah mendapatnya.",
        ],
        bukti: "I finally heard back from the summer program in Spain",
        bahas:
          "“Heard back” berarti sudah mendapat balasan, tetapi wanita itu belum menyebut hasilnya. Karena itu wajar kalau orang lain bertanya “Did they offer you a spot?”, yaitu apakah ia diterima; “spot” di sini berarti tempat di program itu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r7.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Isn't the computer lab supposed to be open until eight?",
      },
    ],
    soal: [
      {
        no: 7,
        pilihan: [
          "I was up until two, actually.",
          "Yes, I locked it before I left.",
          "It usually lasts about an hour and a half.",
          "Only when classes are in session.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini tentang jam tidur seseorang, bukan jam buka lab komputer.",
          "Ini untuk orang yang khawatir pintunya belum dikunci, bukan yang bertanya soal jam buka.",
          "Ini menjawab lama sebuah acara, bukan sampai jam berapa labnya buka.",
          "",
        ],
        bukti: "supposed to be open until eight",
        bahas:
          "Pria itu mengira labnya buka sampai jam delapan (“open until eight”). “Only when classes are in session” menjelaskan bahwa jam itu hanya berlaku saat ada kuliah, jadi sekarang tidak.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r8.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I can't believe I left my gloves at the coffee shop again.",
      },
    ],
    soal: [
      {
        no: 8,
        pilihan: [
          "I could stop by on my way home.",
          "I didn't believe him, either.",
          "My sister left for college last fall.",
          "I'll just have a small cup of tea, thanks.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ini tentang cerita seseorang yang tidak dipercaya; “I can't believe” di sini hanya menunjukkan rasa kesal.",
          "“Left” di sini berarti pergi untuk kuliah, bukan meninggalkan barang di suatu tempat.",
          "Ini untuk orang yang menawarkan minuman, bukan yang barangnya tertinggal.",
        ],
        bukti: "I left my gloves at the coffee shop again",
        bahas:
          "Sarung tangan wanita itu tertinggal di kedai kopi (“I left my gloves”). “I could stop by on my way home” menawarkan untuk mampir ke sana dan mengambilnya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r9.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "When are you going to give your landlord an answer about the apartment?",
      },
    ],
    soal: [
      {
        no: 9,
        pilihan: [
          "For about a year and a half.",
          "Right across from the train station.",
          "As soon as I talk to my roommate.",
          "I got most of the answers right.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini menjawab “berapa lama”, padahal yang ditanyakan “kapan”.",
          "Ini menjawab letak apartemennya, bukan kapan ia memberi jawaban.",
          "",
          "“Answers” di sini berarti jawaban di kuis atau ujian, bukan keputusan untuk pemilik apartemennya.",
        ],
        bukti: "When are you going to give your landlord an answer",
        bahas:
          "“When are you going to give your landlord an answer” menanyakan waktu. “As soon as I talk to my roommate” menjawabnya: segera setelah ia berbicara dengan teman sekamarnya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r10.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Woman",
        teks: "I can drive you to the dentist tomorrow if you need a ride.",
      },
    ],
    soal: [
      {
        no: 10,
        pilihan: [
          "They moved my appointment to Friday.",
          "The drive took us almost all day.",
          "Thanks, I really enjoyed the ride.",
          "You should have that tooth looked at.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ini tentang perjalanan yang sudah selesai, padahal tawarannya untuk besok.",
          "Ini ucapan setelah diantar, padahal wanita itu baru menawarkan tumpangan.",
          "Ini saran untuk orang yang sakit gigi, padahal yang akan ke dokter gigi bukan wanita itu.",
        ],
        bukti: "I can drive you to the dentist tomorrow",
        bahas:
          "Wanita itu menawarkan tumpangan ke dokter gigi besok (“I can drive you to the dentist tomorrow”). “They moved my appointment to Friday” berarti tumpangan besok tidak diperlukan, karena janjinya pindah ke hari Jumat.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r11.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "What happened to all the chairs in the student lounge?",
      },
    ],
    soal: [
      {
        no: 11,
        pilihan: [
          "Nothing much. How about you?",
          "About thirty, if you count the stools.",
          "I usually sit over by the window.",
          "They're being cleaned this week.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini jawaban untuk orang yang menanyakan kabar, bukan yang mencari kursi.",
          "Ini menjawab “berapa”, padahal pria itu bertanya kursinya ke mana.",
          "Ini tentang tempat duduk kesukaan seseorang, bukan kenapa kursinya tidak ada.",
          "",
        ],
        bukti: "What happened to all the chairs",
        bahas:
          "“What happened to all the chairs” berarti kursinya tidak ada dan pria itu ingin tahu sebabnya. “They're being cleaned this week” menjelaskan bahwa kursinya sedang dibersihkan.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r12.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I have to give a speech at my sister's wedding, and I'm terrified.",
      },
    ],
    soal: [
      {
        no: 12,
        pilihan: [
          "I'd love to, but I'll be out of town.",
          "Just keep it short and funny.",
          "The food was the best part.",
          "Did everyone remember to sign the card?",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini menolak undangan, padahal wanita itu tidak sedang mengundang.",
          "",
          "Ini untuk pesta yang sudah lewat, padahal pernikahannya belum berlangsung.",
          "Ini tentang kartu ucapan dari banyak orang, bukan pidato yang ia takutkan.",
        ],
        bukti: "I have to give a speech at my sister's wedding",
        bahas:
          "Wanita itu takut karena harus berpidato (“I have to give a speech”). “Just keep it short and funny” memberi saran; “it” adalah pidatonya.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Coach, do you have a minute? I need to miss practice on Thursday.",
      },
      {
        oleh: "Woman",
        teks: "Is it your ankle again? Or an exam?",
      },
      {
        oleh: "Man",
        teks: "Neither one. I play trumpet in the jazz band, and they've added an extra rehearsal. It's at four, the same time as practice.",
      },
      {
        oleh: "Woman",
        teks: "Hmm. We're learning the new plays that day, and I'm worried about Saturday's game.",
      },
      {
        oleh: "Man",
        teks: "I could come for the first half hour.",
      },
      {
        oleh: "Woman",
        teks: "Then you wouldn't get much out of either one. Just go to your rehearsal.",
      },
      {
        oleh: "Man",
        teks: "Thanks. Should I ask one of the guys to teach me the plays?",
      },
      {
        oleh: "Woman",
        teks: "They'll get them wrong. I'm filming the whole thing, so take a look at it on Friday. Then come and find me if anything isn't clear.",
      },
      {
        oleh: "Man",
        teks: "I will. Thank you, Coach.",
      },
    ],
    soal: [
      {
        no: 13,
        tanya: "Why does the man want to miss practice?",
        pilihan: [
          "He has to rehearse with a band.",
          "He needs to study for an exam.",
          "He has hurt his ankle again.",
          "He is worried about Saturday's game.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ujian hanya tebakan pelatihnya, dan ia menjawab “Neither one”.",
          "Pergelangan kaki juga hanya tebakan pelatihnya, dan ia menjawab “Neither one”.",
          "Yang khawatir soal pertandingan hari Sabtu adalah pelatihnya.",
        ],
        bukti:
          "I play trumpet in the jazz band, and they've added an extra rehearsal.",
        bahas:
          "Pria itu berkata “I play trumpet in the jazz band, and they've added an extra rehearsal”. Latihan bandnya bersamaan dengan latihan tim, jadi ia minta izin.",
      },
      {
        no: 14,
        tanya: "What does the woman tell the man to do?",
        pilihan: [
          "Watch a video on Friday",
          "Rest his ankle for a few days",
          "Learn the plays from a teammate",
          "Come to part of the practice",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Pergelangan kakinya hanya ditanyakan di awal, dan itu bukan masalahnya sekarang.",
          "Itu usul pria itu, tetapi menurut pelatihnya “They'll get them wrong”.",
          "Itu juga usul pria itu, tetapi pelatihnya menyuruhnya ke latihan band saja (“Just go to your rehearsal”).",
        ],
        bukti: "I'm filming the whole thing, so take a look at it on Friday.",
        bahas:
          "Pelatihnya merekam latihan itu (“I'm filming the whole thing”), lalu berkata “take a look at it on Friday”. “It” adalah rekaman videonya.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I looked up trains to the beach for Saturday. There's one at eight and one at half past ten.",
      },
      {
        oleh: "Man",
        teks: "Let's take the early one. I don't mind getting up, and it's never crowded.",
      },
      {
        oleh: "Woman",
        teks: "I'd like that, too, but it doesn't allow bikes. The later one does.",
      },
      {
        oleh: "Man",
        teks: "Do we really need them?",
      },
      {
        oleh: "Woman",
        teks: "The beach is three miles from the station. Last time I took a taxi, and it cost more than the train.",
      },
      {
        oleh: "Man",
        teks: "OK, half past ten, then. Should I get the tickets tonight?",
      },
      {
        oleh: "Woman",
        teks: "No, they never sell out. And I'll pack lunch. But there's no shade out there, and I burn easily.",
      },
      {
        oleh: "Man",
        teks: "My roommate has a big umbrella. I'll talk to him when I get home.",
      },
    ],
    soal: [
      {
        no: 15,
        tanya: "Why do the speakers choose the later train?",
        pilihan: [
          "It is less crowded.",
          "It costs less.",
          "It allows bicycles.",
          "It lets them sleep in.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Yang tidak pernah penuh adalah kereta pagi (“it's never crowded”).",
          "Yang mahal adalah taksinya; harga kedua kereta tidak dibandingkan.",
          "",
          "Pria itu tidak keberatan bangun pagi (“I don't mind getting up”).",
        ],
        bukti: "it doesn't allow bikes. The later one does.",
        bahas:
          "Kereta pagi “doesn't allow bikes”, sedangkan “The later one does”. Sepeda mereka perlukan karena pantainya jauh dari stasiun.",
      },
      {
        no: 16,
        tanya: "What does the man say he will do?",
        pilihan: [
          "Pack a lunch for both of them",
          "Buy the tickets in advance",
          "Speak with his roommate",
          "Find the price of a taxi",
        ],
        kunci: 2,
        kenapaSalah: [
          "Yang akan menyiapkan makan siang adalah wanita itu (“I'll pack lunch”).",
          "Ia menawarkannya, tetapi wanita itu menjawab tidak perlu karena tiketnya tidak pernah habis.",
          "",
          "Taksi hanya disebut dari perjalanan wanita itu sebelumnya, dan mereka tidak akan memakainya.",
        ],
        bukti: "I'll talk to him when I get home.",
        bahas:
          "Di pantai tidak ada tempat teduh, dan teman sekamar pria itu punya payung besar. Ia berkata “I'll talk to him when I get home”; “him” adalah teman sekamarnya.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c3.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi. I can't get into my campus laptop. It keeps telling me my password's wrong.",
      },
      {
        oleh: "Man",
        teks: "That happens a lot. Did you forget it?",
      },
      {
        oleh: "Woman",
        teks: "No, I'm sure of it. I changed it on the website last night, and it works fine on my phone.",
      },
      {
        oleh: "Man",
        teks: "Ah. Then your account's fine. The laptop just hasn't heard about the change.",
      },
      {
        oleh: "Woman",
        teks: "So should I change it back?",
      },
      {
        oleh: "Man",
        teks: "No, don't. Plug it into the campus network with a cable, just once, and it'll catch up.",
      },
      {
        oleh: "Woman",
        teks: "Can I leave it here while I take a quiz? I turned my paper in already, so I don't need it for that. But I'm interviewing a farmer in Peru at three.",
      },
      {
        oleh: "Man",
        teks: "I'm afraid that won't help. We only have Wi-Fi in this building. But there are cables in the practice rooms at the music building, and it only takes a minute.",
      },
    ],
    soal: [
      {
        no: 17,
        tanya: "What does the woman need her laptop for today?",
        pilihan: [
          "Taking a quiz online",
          "Doing an interview",
          "Finishing a paper",
          "Calling her family",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ia ingin meninggalkan laptopnya selama kuis (“while I take a quiz”), jadi kuisnya tidak memakai laptop.",
          "",
          "Makalahnya sudah dikumpulkan, jadi laptopnya tidak diperlukan untuk itu.",
          "Yang akan ia hubungi di Peru adalah seorang petani untuk diwawancarai, bukan keluarganya.",
        ],
        bukti: "But I'm interviewing a farmer in Peru at three.",
        bahas:
          "Wanita itu tidak perlu laptop untuk makalahnya, lalu berkata “But I'm interviewing a farmer in Peru at three”. “But” menunjukkan bahwa untuk wawancara itulah laptopnya diperlukan.",
      },
      {
        no: 18,
        tanya: "What does the man suggest the woman do?",
        pilihan: [
          "Log in again on her phone",
          "Leave the laptop with him",
          "Go back to her old password",
          "Go to a different building",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ponselnya sudah berfungsi; yang bermasalah laptopnya.",
          "Itu pertanyaan wanita itu, dan petugas menjawab “that won't help”.",
          "Wanita itu bertanya apakah kata sandinya perlu diganti lagi, dan petugas menjawab “No, don't”.",
          "",
        ],
        bukti:
          "But there are cables in the practice rooms at the music building",
        bahas:
          "Laptopnya harus disambungkan ke jaringan kampus dengan kabel, tetapi di gedung itu hanya ada Wi-Fi. Petugas lalu berkata “there are cables in the practice rooms at the music building”, jadi ia menyarankan membawa laptopnya ke gedung lain.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi, everyone. You've probably seen the posters for the library's writing contest. Stories were due this Friday, but we're keeping the contest open until the end of the month. We've got our judges, and we already have more than forty stories. The trouble is, the e-mail address on the posters is missing a letter, so some of yours never reached us. If you haven't heard from me, please send it again. The prize is still two hundred dollars. If you haven't started, the subject is the old photograph by the front desk, the one with a man carrying a ladder across a frozen river. He was our first librarian, and his sister took the picture in eighteen ninety-six. What nobody can tell us is where he was going. So you tell us.",
      },
    ],
    soal: [
      {
        no: 19,
        tanya: "Why is the contest staying open longer?",
        pilihan: [
          "Few stories have come in.",
          "Some judges are not available.",
          "The prize has been raised.",
          "The posters had a mistake.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ceritanya sudah banyak (“more than forty stories”).",
          "Jurinya sudah ada (“We've got our judges”).",
          "Hadiahnya tidak berubah (“still two hundred dollars”).",
          "",
        ],
        bukti: "the e-mail address on the posters is missing a letter",
        bahas:
          "Pembicara berkata “the e-mail address on the posters is missing a letter”, jadi alamat email di posternya salah tulis. Akibatnya sebagian cerita tidak sampai, dan penulisnya diberi waktu untuk mengirim lagi.",
      },
      {
        no: 20,
        tanya: "What should the stories explain about the photograph?",
        pilihan: [
          "Where the man was going",
          "What the man did for a living",
          "Who took the picture",
          "When the picture was taken",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Pekerjaannya sudah diketahui (“He was our first librarian”).",
          "Yang memotret sudah diketahui, yaitu saudara perempuannya (“his sister took the picture”).",
          "Tahunnya sudah diketahui (“in eighteen ninety-six”).",
        ],
        bukti: "What nobody can tell us is where he was going.",
        bahas:
          "Pembicara berkata “What nobody can tell us is where he was going”, lalu “So you tell us”. Jadi ceritanya harus menjelaskan ke mana pria di foto itu pergi.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Before we stop, let me tell you about next Tuesday. I won't be doing the talking. Doctor Elena Marsh has agreed to visit us. She's spent twelve winters in Alaska counting wolves. We have plenty of seats, and she can stay for the whole hour. But she rarely gives talks, so please be on time. I was going to give you the quiz that day, but it can wait until Thursday. And you can skip chapter six for now. Instead, I've posted a radio program about her work. Listen to it before she comes. Don't bother writing out questions in advance. She likes to walk around the room and ask them herself.",
      },
    ],
    soal: [
      {
        no: 21,
        tanya: "Why does the professor ask students to be on time?",
        pilihan: [
          "The guest has to leave early.",
          "The quiz will be given first.",
          "The guest seldom gives talks.",
          "The room will be crowded.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Tamunya bisa tinggal sampai kelas selesai (“she can stay for the whole hour”).",
          "Kuisnya diundur ke hari Kamis, jadi tidak ada kuis hari Selasa.",
          "",
          "Kursinya cukup banyak (“We have plenty of seats”).",
        ],
        bukti: "But she rarely gives talks, so please be on time.",
        bahas:
          "Dosen berkata “she rarely gives talks, so please be on time”. “So” menghubungkan alasan dengan permintaannya, dan “seldom” sama artinya dengan “rarely”, yaitu jarang.",
      },
      {
        no: 22,
        tanya: "What does the professor ask students to do before Tuesday?",
        pilihan: [
          "Read the next chapter",
          "Hear a radio program",
          "Write some questions",
          "Study for a quiz",
        ],
        kunci: 1,
        kenapaSalah: [
          "Bab enam boleh dilewati dulu (“you can skip chapter six for now”).",
          "",
          "Dosen berkata pertanyaan tidak perlu ditulis sebelumnya (“Don't bother writing out questions”).",
          "Kuisnya diundur ke hari Kamis.",
        ],
        bukti:
          "Instead, I've posted a radio program about her work. Listen to it before she comes.",
        bahas:
          "Dosen sudah membagikan “a radio program” dan berkata “Listen to it before she comes”. Tamunya datang hari Selasa, jadi acara radio itu harus didengar sebelumnya.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a3.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Woman",
        teks: "Hello, runners. This is about Sunday's run for the children's hospital. You've all paid, and you've all got your T-shirts, but forget the map on the back. The bridge by the stadium has been closed, so we can't cross the river. Instead, turn left at the library and go twice around the lake. It's the same distance, and it's flatter, too. We still start at nine at the fountain, and we'll have water at every mile. Now, the path gets narrow behind the hospital, so please don't stop there. But look up. The children will be at their windows. They can't hear you through the glass, so put your arms up high and say hello that way. Some of them have been asking about you all week.",
      },
    ],
    soal: [
      {
        no: 23,
        tanya: "What does the speaker say about the new route?",
        pilihan: [
          "It is a little shorter.",
          "It has fewer hills.",
          "It goes over the river.",
          "It starts in a new place.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Jaraknya sama dengan rute lama (“It's the same distance”).",
          "",
          "Jembatannya ditutup, jadi pelari tidak bisa menyeberangi sungai.",
          "Tempat mulainya tetap di air mancur (“We still start at nine at the fountain”).",
        ],
        bukti: "It's the same distance, and it's flatter, too.",
        bahas:
          "Pembicara membandingkan rute baru dengan rute lama: “It's the same distance, and it's flatter, too”. “Flatter” berarti lebih datar, jadi tanjakannya lebih sedikit.",
      },
      {
        no: 24,
        tanya: "What are runners asked to do when they pass the hospital?",
        pilihan: [
          "Wave to the children",
          "Call out to the children",
          "Stop for some water",
          "Keep their voices down",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Percuma memanggil mereka, karena suaranya tidak terdengar (“They can't hear you through the glass”).",
          "Jalannya sempit di sana, jadi pelari diminta tidak berhenti (“please don't stop there”).",
          "Suara pelari tidak terdengar dari balik kaca, dan mereka tidak diminta tenang.",
        ],
        bukti: "so put your arms up high and say hello that way",
        bahas:
          "Anak-anak akan melihat dari jendela, dan pelari diminta “put your arms up high and say hello that way”. Menyapa dengan tangan terangkat berarti melambaikan tangan.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "t1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "My sister once went out to buy a toothbrush. After forty minutes, she didn't walk out, and she didn't grab the cheapest one. She sent me a photo and told me to pick. Psychologists call that choice overload. When there are too many options, we get stuck, or we give up.",
      },
      {
        oleh: "Man",
        teks: "You may have read about the jam study. Researchers set up a tasting table in a California grocery store. Sometimes it had six kinds of jam, and sometimes it had twenty-four. More people stopped at the big display, but the small one sold far more jam.",
      },
      {
        oleh: "Man",
        teks: "It's a great story. But when other researchers ran similar experiments, the results were mixed. Often, a longer list made no difference, and sometimes it even helped. So the real question is when it hurts.",
      },
      {
        oleh: "Man",
        teks: "Take my father. The diner near his house has a menu twelve pages long, and he orders in three seconds. He wants a grilled cheese sandwich. He wanted it before he sat down. Now hand me that menu. I have no idea what I'm in the mood for, and half the dishes sound alike. I'm still reading when his sandwich arrives.",
      },
      {
        oleh: "Man",
        teks: "That's when choice hurts: we don't know what we want, and the options are hard to tell apart. The cure isn't always fewer options. There's a bookstore near campus with a wall of mystery novels. The owner didn't remove any or put up a list of best sellers. She just sorted them by mood, funny ones here and scary ones there. Now, she says, people choose faster. I certainly did. On Friday I went straight to the scary ones, asked nobody for help, and finished the book that same night. I didn't dare turn off the light.",
      },
    ],
    soal: [
      {
        no: 25,
        tanya: "What did the professor's sister do about the toothbrush?",
        pilihan: [
          "She went home without one.",
          "She bought the cheapest one.",
          "She went back the next day.",
          "She let her brother choose.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Setelah empat puluh menit pun ia tidak keluar dari toko (“she didn't walk out”).",
          "Dosen berkata ia tidak mengambil yang paling murah (“she didn't grab the cheapest one”).",
          "Dosen tidak menyebut kunjungan kedua; urusannya selesai lewat foto yang ia kirim dari toko.",
          "",
        ],
        bukti: "She sent me a photo and told me to pick.",
        bahas:
          "Kakak atau adik dosen itu “sent me a photo and told me to pick”. “Me” adalah dosen itu sendiri, seorang pria, jadi yang memilih sikat giginya adalah saudara laki-lakinya.",
      },
      {
        no: 26,
        tanya: "What did the bookstore owner do with the mystery novels?",
        pilihan: [
          "She arranged them by the feeling they give.",
          "She reduced the number of titles on display.",
          "She moved them closer to the front door.",
          "She made a list of the ones that sell best.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Tidak ada novel yang dikurangi (“didn't remove any”).",
          "Dosen hanya berkata novelnya memenuhi satu dinding, bukan dipindah ke dekat pintu.",
          "Dosen berkata pemiliknya tidak memasang daftar buku terlaris.",
        ],
        bukti:
          "She just sorted them by mood, funny ones here and scary ones there.",
        bahas:
          "Pemilik toko itu “just sorted them by mood”: yang lucu di satu tempat, yang seram di tempat lain. “Mood” di sini adalah perasaan yang ditimbulkan ceritanya, jadi novelnya disusun menurut perasaan itu.",
      },
      {
        no: 27,
        tanya: "Why does the professor mention his father?",
        pilihan: [
          "To show a case where a long list is harmless",
          "To show how a long list slows people down",
          "To show why regular customers get faster service",
          "To show that hungry people choose more quickly",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ayahnya justru memesan dalam tiga detik (“he orders in three seconds”); yang lambat adalah dosen itu sendiri.",
          "Yang cepat adalah ayahnya saat memilih, bukan pelayanan restorannya.",
          "Ayahnya cepat karena sudah tahu yang ia mau; rasa lapar tidak disebut.",
        ],
        bukti: "He wanted it before he sat down.",
        bahas:
          "Menunya dua belas halaman, tetapi ayahnya “orders in three seconds” karena sudah tahu mau makan apa. Jadi ia contoh bahwa daftar yang panjang tidak selalu menjadi masalah.",
      },
      {
        no: 28,
        tanya: "What does the professor imply about the book he chose?",
        pilihan: [
          "He has not finished it yet.",
          "The owner helped him find it.",
          "It scared him quite a bit.",
          "It was not worth the money.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Bukunya selesai dibaca malam itu juga (“finished the book that same night”).",
          "Ia mencarinya sendiri (“asked nobody for help”).",
          "",
          "Harga bukunya tidak disebut, dan ia tidak berkata kecewa.",
        ],
        bukti: "I didn't dare turn off the light.",
        bahas:
          "Dosen memilih novel seram, lalu berkata “I didn't dare turn off the light”. “Didn't dare” berarti tidak berani, jadi ia ketakutan setelah membaca buku itu.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "t2.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Woman",
        teks: "Find a zipper, everyone. A jacket, a backpack, anything. Open it, and close it again. Nothing to it, right? I'd show you on this coat, but it's all buttons, and it's brand-new. Well, the people who invented that little machine spent decades trying to sell it.",
      },
      {
        oleh: "Woman",
        teks: "In the eighteen nineties, an American named Whitcomb Judson patented a new fastener for shoes. High boots had long rows of buttons, and he wanted to close them with one quick pull. He showed it at the World's Fair in Chicago, and hardly anyone was interested. No wonder. It jammed, and it had a habit of popping open.",
      },
      {
        oleh: "Woman",
        teks: "About twenty years later, an engineer at his company, Gideon Sundback, fixed that. He used more teeth, set closer together, and they held. You'd think clothing makers would rush to buy it. They didn't. I once sat down on a folding chair, and it folded. That was fifteen years ago, and I still choose the other kind.",
      },
      {
        oleh: "Woman",
        teks: "So the good fastener started small. It went into money belts for sailors, and later into tobacco pouches. My great-grandfather was a sailor, and he wore one of those belts. There was hardly ever any money in it, and he never saved letters. He kept a picture of my great-grandmother in there. Then, in the nineteen twenties, a company put it on rubber boots and called the boots Zippers. The name stuck.",
      },
      {
        oleh: "Woman",
        teks: "Everyday clothes took even longer. In the nineteen thirties, ads told parents that with a zipper, a small child could get dressed alone. So a working machine wasn't enough. It had to find a job that buttons couldn't do. And the ads weren't lying. My son's four. This morning he zipped up his jacket all by himself, grabbed his lunch, and was at the door before I'd found my keys. We were halfway to school before I noticed the pajamas underneath.",
      },
    ],
    soal: [
      {
        no: 29,
        tanya: "What does the professor say about her coat?",
        pilihan: [
          "Its zipper is broken.",
          "It closes with buttons.",
          "It is several years old.",
          "She left it in her office.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Mantelnya tidak punya ritsleting yang bisa rusak, karena semuanya kancing (“it's all buttons”).",
          "",
          "Mantelnya masih baru sekali (“it's brand-new”).",
          "Mantelnya ada bersamanya di kelas (“this coat”).",
        ],
        bukti: "I'd show you on this coat, but it's all buttons",
        bahas:
          "Dosen meminta mahasiswa membuka dan menutup ritsleting, lalu berkata “I'd show you on this coat, but it's all buttons”. Ia tidak bisa mencontohkannya, karena mantelnya ditutup dengan kancing.",
      },
      {
        no: 30,
        tanya:
          "What did the professor's great-grandfather usually keep in his belt?",
        pilihan: [
          "Some of his savings",
          "Some loose tobacco",
          "A picture of his wife",
          "A letter from home",
        ],
        kunci: 2,
        kenapaSalah: [
          "Sabuknya memang untuk uang, tetapi hampir tidak pernah ada uang di dalamnya.",
          "Tembakau disimpan di kantong lain yang memakai alat yang sama, bukan di sabuknya.",
          "",
          "Dosen berkata ia tidak pernah menyimpan surat (“he never saved letters”).",
        ],
        bukti: "He kept a picture of my great-grandmother in there",
        bahas:
          "Dosen berkata “He kept a picture of my great-grandmother in there”. “In there” adalah di dalam sabuknya, dan “great-grandmother” dosen itu adalah istri pelaut tersebut.",
      },
      {
        no: 31,
        tanya: "Why does the professor mention a folding chair?",
        pilihan: [
          "To describe another useful invention",
          "To compare old and new furniture",
          "To explain how the fastener was improved",
          "To show that people remember failures",
        ],
        kunci: 3,
        kenapaSalah: [
          "Kursi itu diceritakan karena terlipat saat diduduki, bukan karena berguna.",
          "Ia memang memilih kursi jenis lain, tetapi perabot lama dan baru tidak dibandingkan.",
          "Alat itu diperbaiki dengan gigi yang lebih banyak dan rapat; kursinya tidak ada hubungannya dengan itu.",
          "",
        ],
        bukti: "That was fifteen years ago, and I still choose the other kind.",
        bahas:
          "Kursinya pernah terlipat saat diduduki, dan setelah lima belas tahun ia “still choose the other kind”. Contoh ini menjelaskan sikap pembuat baju: alat yang dulu macet tetap tidak dipercaya, walaupun sudah diperbaiki.",
      },
      {
        no: 32,
        tanya: "What does the professor imply her son did not do this morning?",
        pilihan: [
          "Zip up his jacket",
          "Take his lunch along",
          "Get to the door on time",
          "Change his clothes",
        ],
        kunci: 3,
        kenapaSalah: [
          "Jaketnya ia tutup sendiri (“all by himself”).",
          "Bekalnya ia bawa (“grabbed his lunch”).",
          "Ia justru sudah di pintu saat ibunya masih mencari kunci.",
          "",
        ],
        bukti:
          "We were halfway to school before I noticed the pajamas underneath.",
        bahas:
          "Dosen berkata “We were halfway to school before I noticed the pajamas underneath”. Di balik jaketnya anak itu masih memakai baju tidur, jadi ia belum berganti pakaian.",
      },
    ],
  },
];

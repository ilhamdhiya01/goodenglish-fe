import type { Rekaman } from "@/lib/simulasi/simulasi.types";

export const LISTENING: Rekaman[] = [
  {
    part: "A",
    audio: "a01.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Did you remember to sign us up for the tennis court?",
      },
      {
        oleh: "Woman",
        teks: "Oh no, it completely slipped my mind. I'll stop by the gym this afternoon.",
      },
    ],
    soal: [
      {
        no: 1,
        kunci: 2,
        jenis: "Maksud",
        bahas:
          "“It completely slipped my mind” berarti dia benar-benar lupa, jadi lapangannya belum dipesan.",
        tanya: "What does the woman mean?",
        audio: "q01.mp3",
        pilihan: [
          "She was hurt while playing tennis.",
          "She cannot play this afternoon.",
          "She forgot to reserve a court.",
          "She no longer wants to play.",
        ],
        kenapaSalah: [
          "“Slipped” di sini bagian dari ungkapan, bukan terpeleset.",
          "Sore ini dia mau mampir ke gym untuk mendaftar.",
          "",
          "Dia masih mau mendaftar, jadi dia tetap ingin bermain.",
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
        teks: "Did you make the six o'clock train last night?",
      },
      {
        oleh: "Man",
        teks: "By the skin of my teeth. They were already closing the doors.",
      },
    ],
    soal: [
      {
        no: 2,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“By the skin of my teeth” adalah ungkapan yang berarti nyaris gagal. Pintunya sudah mulai ditutup, jadi dia naik tepat sebelum keretanya berangkat.",
        tanya: "What does the man mean?",
        audio: "q02.mp3",
        pilihan: [
          "He got there just after the train left.",
          "He got on just before the train left.",
          "He had to stand because the train was full.",
          "He had to wait because the train was late.",
        ],
        kenapaSalah: [
          "Ungkapannya berarti dia berhasil naik, walaupun nyaris terlambat.",
          "",
          "Penuh atau tidaknya kereta tidak disebut.",
          "Yang nyaris terlambat adalah dia, bukan keretanya.",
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
        teks: "Every evening I sit down with my reading, and every evening I fall asleep over it.",
      },
      {
        oleh: "Woman",
        teks: "Have you thought of getting it out of the way before breakfast?",
      },
    ],
    soal: [
      {
        no: 3,
        kunci: 2,
        jenis: "Saran",
        bahas:
          "“Getting it out of the way before breakfast” berarti menyelesaikan bacaan itu pagi-pagi, sebelum sarapan. Jadi waktunya dipindah dari malam ke pagi.",
        tanya: "What does the woman suggest the man do?",
        audio: "q03.mp3",
        pilihan: [
          "Take a short nap before he reads",
          "Have something to eat before he reads",
          "Read at a different time of day",
          "Read for a shorter time each day",
        ],
        kenapaSalah: [
          "Tertidur adalah keluhan si pria; tidur sebentar tidak disarankan.",
          "Membacanya justru sebelum sarapan, bukan sesudah makan.",
          "",
          "Yang diubah jamnya, bukan lama membacanya.",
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
        teks: "How did you do on the history midterm?",
      },
      {
        oleh: "Man",
        teks: "Not badly. But if I'd read the last question more carefully, I'd have had a perfect paper.",
      },
    ],
    soal: [
      {
        no: 4,
        kunci: 3,
        jenis: "Maksud",
        bahas:
          "“If I'd read the last question more carefully, I'd have had a perfect paper” adalah pengandaian. Kenyataannya, dia salah di soal terakhir itu.",
        tanya: "What does the man mean?",
        audio: "q04.mp3",
        pilihan: [
          "He did not have time to finish the test.",
          "He did not study enough for the test.",
          "He did not think the test was fair.",
          "He did not get every answer right.",
        ],
        kenapaSalah: [
          "Masalahnya kurang teliti membaca soal, bukan kehabisan waktu.",
          "Hasilnya “not badly”; yang kurang adalah ketelitian, bukan belajarnya.",
          "Dia menyalahkan dirinya sendiri, bukan tesnya.",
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
        teks: "I don't think the new registration system is any faster than the old one.",
      },
      {
        oleh: "Woman",
        teks: "Neither do I. If anything, I had to wait longer this time.",
      },
    ],
    soal: [
      {
        no: 5,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“Neither do I” berarti dia setuju sistem barunya tidak lebih cepat. “If anything, I had to wait longer” malah berarti lebih lambat.",
        tanya: "What does the woman mean?",
        audio: "q05.mp3",
        pilihan: [
          "The new system is harder to use than the old one.",
          "The new system is no quicker than the old one.",
          "The new system costs more to run than the old one.",
          "The new system is much better than the old one.",
        ],
        kenapaSalah: [
          "Yang dibahas lamanya menunggu, bukan sulitnya memakai sistem.",
          "",
          "Biaya sistemnya tidak disebut.",
          "“Neither do I” berarti dia setuju dengan keluhan si pria.",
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
        teks: "Do you think Roger has found out about his surprise party?",
      },
      {
        oleh: "Man",
        teks: "Well, I told Linda not to say a word to him. But you know Linda.",
      },
    ],
    soal: [
      {
        no: 6,
        kunci: 1,
        jenis: "Kesimpulan",
        bahas:
          "Linda sudah diminta “not to say a word”, tetapi “But you know Linda” menyiratkan dia mungkin tetap membocorkannya.",
        tanya: "What does the man imply about Linda?",
        audio: "q06.mp3",
        pilihan: [
          "She does not know Roger very well.",
          "She has trouble keeping a secret.",
          "She is too busy to go to the party.",
          "She was not told about the party.",
        ],
        kenapaSalah: [
          "“You know Linda” soal sifat Linda, bukan hubungannya dengan Roger.",
          "",
          "Kesibukan Linda tidak disebut.",
          "Dia diminta diam, jadi dia sudah tahu soal pestanya.",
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
        teks: "My lab partner never shows up on time, and I end up doing most of the work.",
      },
      {
        oleh: "Woman",
        teks: "If it were me, I'd take it up with the instructor before the next experiment.",
      },
    ],
    soal: [
      {
        no: 7,
        kunci: 3,
        jenis: "Saran",
        bahas:
          "“Take it up with the instructor” berarti membicarakan masalah itu dengan dosennya.",
        tanya: "What does the woman suggest the man do?",
        audio: "q07.mp3",
        pilihan: [
          "Look for a different lab partner",
          "Start the next experiment early",
          "Divide the work more evenly",
          "Discuss the problem with his teacher",
        ],
        kenapaSalah: [
          "Dia tidak menyarankan mengganti teman lab.",
          "“Before the next experiment” adalah batas waktu untuk bicara.",
          "Pembagian kerja adalah keluhannya, bukan saran si wanita.",
          "",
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
        teks: "I've finally worked out a plan for our chemistry presentation. Do you have a minute?",
      },
      {
        oleh: "Man",
        teks: "For that? Go ahead, I'm all ears.",
      },
    ],
    soal: [
      {
        no: 8,
        kunci: 2,
        jenis: "Maksud",
        bahas:
          "“I'm all ears” adalah ungkapan yang berarti siap mendengarkan baik-baik, dan “Go ahead” mempersilakan si wanita bercerita.",
        tanya: "What does the man mean?",
        audio: "q08.mp3",
        pilihan: [
          "He would rather talk about it later.",
          "He has already heard about her plan.",
          "He has time to listen to her now.",
          "He thinks that her plan will work.",
        ],
        kenapaSalah: [
          "“Go ahead” berarti silakan mulai sekarang, bukan nanti.",
          "Dia baru siap mendengar; rencananya belum diceritakan.",
          "",
          "Dia belum tahu isi rencananya, jadi belum bisa menilai.",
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
        teks: "So, what did Professor Whitman say about your design for the theater?",
      },
      {
        oleh: "Woman",
        teks: "He said it wasn't bad. Coming from him, that's like winning a medal.",
      },
    ],
    soal: [
      {
        no: 9,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "“It wasn't bad” saja sudah “like winning a medal” kalau datang dari dia. Artinya, dosen itu jarang sekali memuji.",
        tanya: "What does the woman imply about Professor Whitman?",
        audio: "q09.mp3",
        pilihan: [
          "He seldom praises students' work.",
          "He has won prizes for his designs.",
          "He expects students to work quickly.",
          "He did not look at her design closely.",
        ],
        kenapaSalah: [
          "",
          "“Winning a medal” hanya perumpamaan untuk pujiannya.",
          "Kecepatan mengerjakan tugas tidak disebut.",
          "Dia sudah memberi pendapat; ketelitiannya tidak diragukan.",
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
        teks: "Is it true that you've joined the rock-climbing club?",
      },
      {
        oleh: "Man",
        teks: "I signed up, but now that I've seen the cliff, I'm having second thoughts.",
      },
    ],
    soal: [
      {
        no: 10,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“I'm having second thoughts” adalah ungkapan yang berarti mulai ragu dengan keputusannya. Setelah melihat tebingnya, dia tidak yakin lagi mau memanjat.",
        tanya: "What does the man mean?",
        audio: "q10.mp3",
        pilihan: [
          "He is not sure he wants to climb.",
          "He has been climbing once before.",
          "He forgot to sign up for the club.",
          "He hopes to climb a higher cliff.",
        ],
        kenapaSalah: [
          "",
          "“Second” bagian dari ungkapan, bukan berarti kedua kalinya.",
          "Dia berkata “I signed up”, jadi dia sudah mendaftar.",
          "Tebing yang ini saja sudah membuatnya ragu.",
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
        teks: "I've rewritten this opening paragraph six times, and it still isn't right.",
      },
      {
        oleh: "Woman",
        teks: "Maybe you should leave it for last. Once the rest is done, you'll know what to say.",
      },
    ],
    soal: [
      {
        no: 11,
        kunci: 2,
        jenis: "Saran",
        bahas:
          "“Leave it for last” berarti paragraf pembuka dikerjakan paling akhir, setelah “the rest is done”. Jadi untuk sementara paragraf itu ditinggalkan dulu.",
        tanya: "What does the woman suggest the man do?",
        audio: "q11.mp3",
        pilihan: [
          "Ask someone to read the paragraph",
          "Move the paragraph to the end",
          "Put the paragraph aside for now",
          "Get some rest before trying again",
        ],
        kenapaSalah: [
          "Meminta orang lain membacanya tidak disebut.",
          "Yang terakhir adalah waktu menulisnya, bukan letak paragrafnya.",
          "",
          "“The rest” di sini berarti bagian lainnya, bukan istirahat.",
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
        teks: "I hear you're running for president of the student council.",
      },
      {
        oleh: "Man",
        teks: "That's news to me! I've never even been to one of their meetings.",
      },
    ],
    soal: [
      {
        no: 12,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“That's news to me!” berarti dia sendiri baru mendengar kabar itu. Dia bahkan belum pernah ikut rapatnya, jadi kabar itu tidak benar.",
        tanya: "What does the man mean?",
        audio: "q12.mp3",
        pilihan: [
          "He has not prepared his speech yet.",
          "He is not a candidate for the office.",
          "He was late for the council meeting.",
          "He would like the woman to vote for him.",
        ],
        kenapaSalah: [
          "Pidato tidak disebut; dia bahkan tidak merasa ikut pemilihan.",
          "",
          "Dia belum pernah datang ke rapatnya, bukan terlambat.",
          "Dia membantah kabarnya, bukan meminta dukungan.",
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
        teks: "I'm going down to the snack bar. Can I bring you anything?",
      },
      {
        oleh: "Woman",
        teks: "Hold on, let me get my coat. I've been at this desk so long my legs are stiff.",
      },
    ],
    soal: [
      {
        no: 13,
        kunci: 3,
        jenis: "Kesimpulan",
        bahas:
          "“Hold on, let me get my coat” berarti dia minta ditunggu karena mau ikut, sekalian menggerakkan kakinya yang kaku.",
        tanya: "What will the woman probably do next?",
        audio: "q13.mp3",
        pilihan: [
          "Go on working at her desk",
          "Give the man some money",
          "Go home to get some rest",
          "Go downstairs with the man",
        ],
        kenapaSalah: [
          "Dia sudah terlalu lama duduk dan mau mengambil mantelnya.",
          "Dia tidak menitip apa pun, jadi tidak memberi uang.",
          "“Hold on” berarti minta ditunggu, bukan pamit pulang.",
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
        teks: "You saw the spring play, didn't you? Twelve dollars seems like a lot for a student show.",
      },
      {
        oleh: "Man",
        teks: "I'd gladly have paid twice that.",
      },
    ],
    soal: [
      {
        no: 14,
        kunci: 3,
        jenis: "Maksud",
        bahas:
          "“I'd gladly have paid twice that” berarti dia rela membayar dua kali lipat, jadi harga dua belas dolar itu tidak masalah baginya.",
        tanya: "What does the man mean?",
        audio: "q14.mp3",
        pilihan: [
          "He was able to get a cheaper ticket.",
          "He agrees that the ticket cost too much.",
          "He went to see the play two times.",
          "He did not mind what the ticket cost.",
        ],
        kenapaSalah: [
          "Dia bicara soal rela membayar lebih, bukan dapat harga murah.",
          "Yang merasa kemahalan adalah si wanita.",
          "“Twice” soal harga, bukan menonton dua kali.",
          "",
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
        teks: "There's one piece of pie left. Don't you want it?",
      },
      {
        oleh: "Woman",
        teks: "It's delicious, but I couldn't eat another bite.",
      },
    ],
    soal: [
      {
        no: 15,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“I couldn't eat another bite” berarti satu gigitan pun sudah tidak muat lagi, jadi dia sudah kenyang.",
        tanya: "What does the woman mean?",
        audio: "q15.mp3",
        pilihan: [
          "She has had enough to eat.",
          "She did not like the pie.",
          "She would like a smaller piece.",
          "She is trying to lose weight.",
        ],
        kenapaSalah: [
          "",
          "Dia berkata “It's delicious”, artinya pienya enak.",
          "“Another bite” menolak tambahan apa pun, termasuk potongan kecil.",
          "Dia menolak karena kenyang; berat badan tidak disebut.",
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
        teks: "I'm going to ask Mark to help me move this bookcase at nine on Saturday.",
      },
      {
        oleh: "Man",
        teks: "Nine? Good luck getting him out of bed before noon.",
      },
    ],
    soal: [
      {
        no: 16,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "“Good luck getting him out of bed before noon” adalah sindiran bahwa Mark biasa bangun siang di hari Sabtu.",
        tanya: "What does the man imply about Mark?",
        audio: "q16.mp3",
        pilihan: [
          "He sleeps late on Saturdays.",
          "He has a job on Saturdays.",
          "He is not strong enough to help.",
          "He has not been feeling well.",
        ],
        kenapaSalah: [
          "",
          "Dia masih di tempat tidur, bukan bekerja.",
          "Yang diragukan jam bangunnya, bukan tenaganya.",
          "Di tempat tidur karena suka bangun siang, bukan sakit.",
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
        teks: "How are things working out with your new roommate?",
      },
      {
        oleh: "Woman",
        teks: "We get along beautifully, provided nobody brings up politics.",
      },
      {
        oleh: "Man",
        teks: "I know what you mean. My brother and I are the same way.",
      },
    ],
    soal: [
      {
        no: 17,
        kunci: 2,
        jenis: "Kesimpulan",
        bahas:
          "Mereka akur “provided nobody brings up politics”, artinya asalkan politik tidak dibahas. Jadi ada satu hal yang tidak mereka sepakati, yaitu politik.",
        tanya: "What does the woman imply about her roommate and herself?",
        audio: "q17.mp3",
        pilihan: [
          "They are majoring in the same subject.",
          "They are seldom home at the same time.",
          "They do not agree on every subject.",
          "They do not share the housework equally.",
        ],
        kenapaSalah: [
          "Politik adalah topik yang mereka hindari, bukan jurusan mereka.",
          "Dia membahas keakraban mereka, bukan jadwal di rumah.",
          "",
          "Satu-satunya masalah yang disebut adalah politik, bukan pekerjaan rumah.",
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
        teks: "I need ten copies of this handout. I suppose the copy machine is broken again.",
      },
      {
        oleh: "Man",
        teks: "Would you believe it's been running perfectly all month?",
      },
    ],
    soal: [
      {
        no: 18,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“It's been running perfectly all month” berarti mesinnya baik-baik saja sebulan ini. “Would you believe” hanya menandai bahwa itu mengherankan.",
        tanya: "What does the man mean?",
        audio: "q18.mp3",
        pilihan: [
          "The machine was fixed this morning.",
          "The machine has had no recent problems.",
          "He does not think the machine can be fixed.",
          "He did not know the machine was broken.",
        ],
        kenapaSalah: [
          "Mesinnya sudah lancar sebulan penuh, bukan baru pagi ini.",
          "",
          "“Would you believe” menandai kabar mengejutkan, bukan keraguannya.",
          "Mesinnya tidak rusak; itu hanya dugaan si wanita.",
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
        teks: "Did you see that the campus bookstore is hiring? You ought to apply.",
      },
      {
        oleh: "Woman",
        teks: "They want someone who's free every morning. With my schedule, what would be the point?",
      },
    ],
    soal: [
      {
        no: 19,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "Toko itu butuh orang yang kosong tiap pagi, dan “With my schedule, what would be the point?” berarti percuma melamar karena jadwalnya tidak cocok.",
        tanya: "What does the woman imply?",
        audio: "q19.mp3",
        pilihan: [
          "She does not intend to apply.",
          "She has already been hired.",
          "She would like to work mornings.",
          "She did not know about the job.",
        ],
        kenapaSalah: [
          "",
          "Dia merasa percuma melamar, jadi belum bekerja di sana.",
          "Jadwalnya justru tidak kosong di pagi hari.",
          "Dia tahu syaratnya, jadi sudah tahu ada lowongan.",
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
        teks: "Are you going to be on that computer much longer?",
      },
      {
        oleh: "Man",
        teks: "I'm just wrapping up. Let me save this, and it's all yours.",
      },
    ],
    soal: [
      {
        no: 20,
        kunci: 1,
        jenis: "Maksud",
        bahas:
          "“I'm just wrapping up” berarti hampir selesai, dan “it's all yours” berarti komputernya segera bisa dipakai si wanita.",
        tanya: "What does the man mean?",
        audio: "q20.mp3",
        pilihan: [
          "The woman should come back in an hour.",
          "The woman will not have to wait long.",
          "The woman can use the computer next to his.",
          "The woman should sign up for a turn.",
        ],
        kenapaSalah: [
          "Dia sudah hampir selesai dan tinggal menyimpan pekerjaannya.",
          "",
          "“It's all yours” berarti komputer yang dia pakai, bukan yang lain.",
          "Komputernya langsung dia serahkan; mendaftar tidak disebut.",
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
        teks: "I need to practice my speech out loud, but my roommate's always in our room.",
      },
      {
        oleh: "Woman",
        teks: "The practice rooms in the music building are usually empty after five.",
      },
    ],
    soal: [
      {
        no: 21,
        kunci: 2,
        jenis: "Saran",
        bahas:
          "Dia memberi tahu bahwa ruang latihan di gedung musik “are usually empty after five”. Artinya, si pria bisa berlatih pidato di sana.",
        tanya: "What does the woman suggest the man do?",
        audio: "q21.mp3",
        pilihan: [
          "Practice in front of his roommate",
          "Ask his roommate to go out for a while",
          "Use an empty room in another building",
          "Record his speech and listen to it",
        ],
        kenapaSalah: [
          "Teman sekamarnya justru alasan dia butuh tempat lain.",
          "Dia menawarkan tempat lain, bukan menyuruh temannya keluar.",
          "",
          "Merekam pidato tidak disebut; gedung musik hanya tempatnya.",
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
        teks: "Are you coming to Julie's piano recital on Friday?",
      },
      {
        oleh: "Man",
        teks: "Julie plays the piano? And here I thought she never looked up from her physics books!",
      },
    ],
    soal: [
      {
        no: 22,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "“And here I thought she never looked up from her physics books!” berarti selama ini dia mengira Julie hanya sibuk dengan fisika.",
        tanya: "What had the man thought about Julie?",
        audio: "q22.mp3",
        pilihan: [
          "She spent all her time on physics.",
          "She had given up playing the piano.",
          "She was having trouble with physics.",
          "She had already given her recital.",
        ],
        kenapaSalah: [
          "",
          "Dia tidak tahu sama sekali bahwa Julie bermain piano.",
          "Dia mengira Julie rajin, bukan kesulitan.",
          "Dia baru tahu soal piano itu sekarang.",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a23.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Wouldn't you know it, the elevator's out, and I have to get this box to the fourth floor.",
      },
      {
        oleh: "Man",
        teks: "Here, leave it to me. I'm on my way up there anyway.",
      },
    ],
    soal: [
      {
        no: 23,
        kunci: 1,
        jenis: "Kesimpulan",
        bahas:
          "“Leave it to me” berarti biar dia yang mengurus, dan dia memang “on my way up there”. Jadi dia akan membawakan kotaknya ke atas.",
        tanya: "What will the man probably do?",
        audio: "q23.mp3",
        pilihan: [
          "Wait downstairs for the woman",
          "Take something upstairs for the woman",
          "Help the woman pack some boxes",
          "Keep something in his room for the woman",
        ],
        kenapaSalah: [
          "Dia sendiri sedang menuju ke atas, bukan menunggu di bawah.",
          "",
          "Kotaknya tinggal dibawa ke lantai empat, bukan diisi.",
          "“Leave it to me” berarti dia yang mengurus, bukan menyimpan.",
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
        teks: "Don't you think that new sculpture in front of the library is awful?",
      },
      {
        oleh: "Man",
        teks: "I did at first, but it's growing on me.",
      },
    ],
    soal: [
      {
        no: 24,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“It's growing on me” adalah ungkapan yang berarti lama-lama dia menyukainya. “I did at first” berarti awalnya dia juga menganggap patung itu jelek.",
        tanya: "What does the man mean?",
        audio: "q24.mp3",
        pilihan: [
          "He likes the sculpture more than he did.",
          "He is getting tired of the sculpture.",
          "He agrees that the sculpture is ugly.",
          "He liked the sculpture from the start.",
        ],
        kenapaSalah: [
          "",
          "Perasaannya berubah ke arah suka, bukan bosan.",
          "“I did at first” berarti itu pendapatnya dulu, bukan sekarang.",
          "Awalnya dia juga menganggap patung itu jelek.",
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
        teks: "I ran all the way across campus, and Professor Webb isn't even here yet.",
      },
      {
        oleh: "Woman",
        teks: "You could have taken your time. She never starts before ten after.",
      },
    ],
    soal: [
      {
        no: 25,
        kunci: 0,
        jenis: "Maksud",
        bahas:
          "“You could have taken your time” berarti sebenarnya dia bisa berjalan santai saja. Dia sudah berlari padahal tidak perlu, karena dosennya tidak pernah mulai sebelum lewat sepuluh menit.",
        tanya: "What does the woman mean?",
        audio: "q25.mp3",
        pilihan: [
          "The man could have walked to class.",
          "The man should have left home earlier.",
          "The man may have come to the wrong room.",
          "The man has missed part of the lecture.",
        ],
        kenapaSalah: [
          "",
          "Dia tidak terlambat, jadi tidak perlu berangkat lebih awal.",
          "Dosennya memang biasa mulai lambat; ruangannya tidak salah.",
          "Dosennya belum datang, jadi kuliahnya belum mulai.",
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
        teks: "Could you watch my things while I run downstairs and make a phone call?",
      },
      {
        oleh: "Man",
        teks: "Sure, but my ride's coming at three, so don't be too long.",
      },
    ],
    soal: [
      {
        no: 26,
        kunci: 2,
        jenis: "Kesimpulan",
        bahas:
          "“My ride's coming at three” berarti dia dijemput pukul tiga, jadi dia hanya bisa menjaga barangnya sampai saat itu.",
        tanya: "What does the man imply?",
        audio: "q26.mp3",
        pilihan: [
          "He would like a ride home.",
          "He is expecting a phone call.",
          "He has to leave at three o'clock.",
          "He is too busy to help the woman.",
        ],
        kenapaSalah: [
          "Dia sudah punya jemputan, jadi tidak butuh tumpangan.",
          "Yang mau menelepon adalah si wanita.",
          "",
          "Dia menjawab “Sure”, artinya dia mau membantu.",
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
        teks: "I'm going to rent that room over the bakery. It's cheap, and it always smells so good.",
      },
      {
        oleh: "Woman",
        teks: "You do know they turn on those big mixers at four in the morning?",
      },
    ],
    soal: [
      {
        no: 27,
        kunci: 1,
        jenis: "Kesimpulan",
        bahas:
          "Kamarnya tepat di atas toko roti, dan “they turn on those big mixers at four in the morning”. Suara mesin sepagi itu bisa membuat kamarnya berisik.",
        tanya: "What does the woman imply?",
        audio: "q27.mp3",
        pilihan: [
          "The room may get hot in the summer.",
          "The room may be noisy at times.",
          "The room may cost more than he thinks.",
          "The room may be far from his classes.",
        ],
        kenapaSalah: [
          "Yang dia sebut mesin pengaduk, bukan panas dari toko roti.",
          "",
          "Dia tidak mempermasalahkan harga sewanya.",
          "Jarak kamar ke kampus tidak disebut.",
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
        teks: "I'd love to go to Spain with the language club, but it's more than I can afford.",
      },
      {
        oleh: "Man",
        teks: "You know, the department has travel grants, and hardly anyone ever asks for one.",
      },
    ],
    soal: [
      {
        no: 28,
        kunci: 0,
        jenis: "Saran",
        bahas:
          "Jurusan punya “travel grants” dan “hardly anyone ever asks for one”. Artinya, si wanita sebaiknya mengajukan bantuan dana itu.",
        tanya: "What does the man suggest the woman do?",
        audio: "q28.mp3",
        pilihan: [
          "Request money from the department",
          "Look for a job to pay for the trip",
          "Go to Spain with the club next year",
          "Ask the club for a lower price",
        ],
        kenapaSalah: [
          "",
          "Yang dia sebut dana dari jurusan, bukan bekerja.",
          "Dia tidak menyarankan menunda perjalanannya.",
          "Bantuan itu dari jurusan, bukan dari klubnya.",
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
        teks: "The forecast says this rain will be gone in time for the soccer game.",
      },
      {
        oleh: "Woman",
        teks: "They said that last week, too. I'll believe it when I see it.",
      },
    ],
    soal: [
      {
        no: 29,
        kunci: 3,
        jenis: "Maksud",
        bahas:
          "“I'll believe it when I see it” berarti dia tidak percaya sebelum melihat buktinya, jadi dia ragu hujannya akan berhenti.",
        tanya: "What does the woman mean?",
        audio: "q29.mp3",
        pilihan: [
          "She does not want to sit in the rain.",
          "She thinks the game should be canceled.",
          "She was not at the game last week.",
          "She is not sure the weather will improve.",
        ],
        kenapaSalah: [
          "Dia hanya meragukan ramalannya; mau menonton atau tidak, tidak disebut.",
          "Dia tidak meminta pertandingannya dibatalkan.",
          "Minggu lalu yang disebut adalah ramalannya, bukan pertandingannya.",
          "",
        ],
      },
    ],
  },
  {
    part: "A",
    audio: "a30.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "That summer program in Alaska wrote back to me.",
      },
      {
        oleh: "Woman",
        teks: "And? Did you get in?",
      },
      {
        oleh: "Man",
        teks: "I did. Now comes the hard part, breaking it to my parents.",
      },
    ],
    soal: [
      {
        no: 30,
        kunci: 3,
        jenis: "Maksud",
        bahas:
          "“Breaking it to my parents” berarti menyampaikan kabar yang mungkin tidak mereka sukai. “Now comes the hard part” menunjukkan hal itu belum dia lakukan.",
        tanya: "What does the man mean?",
        audio: "q30.mp3",
        pilihan: [
          "He was not accepted by the program.",
          "He is going to take the summer off.",
          "He has borrowed money from his parents.",
          "He has not told his parents the news.",
        ],
        kenapaSalah: [
          "Dia menjawab “I did” saat ditanya apakah diterima.",
          "“Breaking” di sini soal menyampaikan kabar, bukan beristirahat.",
          "Orang tuanya disebut karena harus diberi tahu, bukan soal uang.",
          "",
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
        teks: "Diane, how did the film club do on Friday? I meant to come, but I was stuck in the chemistry lab until nine.",
      },
      {
        oleh: "Woman",
        teks: "You'd have had plenty of room. We put out a hundred chairs, and eleven people showed up.",
      },
      {
        oleh: "Man",
        teks: "Eleven? What did you show? Something in a foreign language?",
      },
      {
        oleh: "Woman",
        teks: "No, an old Buster Keaton comedy. The people who were there laughed from beginning to end. And we didn't even sell tickets. Anybody could walk in.",
      },
      {
        oleh: "Man",
        teks: "Then maybe nobody knew about it.",
      },
      {
        oleh: "Woman",
        teks: "Oh, they knew. We'd put up posters everywhere. But the posters said Miller Hall, and at the last minute the school moved us over to the engineering building. The next day I kept meeting people who'd sat in Miller for half an hour, wondering where everybody was.",
      },
      {
        oleh: "Man",
        teks: "What a shame. So is that the end of the club?",
      },
      {
        oleh: "Woman",
        teks: "Not at all. We're trying again in two weeks, and this time I've got the room in writing. But now I need something extra to get people to give us another chance.",
      },
      {
        oleh: "Man",
        teks: "How about popcorn? The dining hall has a machine that just sits there between football games. I work in the kitchen, you know.",
      },
      {
        oleh: "Woman",
        teks: "Would they let us have it for a night?",
      },
      {
        oleh: "Man",
        teks: "That's up to Mrs. Warren. She runs the kitchen, and she's always been good to me. I start work at five today, so I'll see what she says.",
      },
      {
        oleh: "Woman",
        teks: "Tell her we'll bring it back cleaner than we found it.",
      },
    ],
    soal: [
      {
        no: 31,
        kunci: 3,
        jenis: "Topik",
        bahas:
          "Dari seratus kursi, hanya “eleven people showed up”. Mereka membahas penyebabnya, lalu cara supaya lebih banyak orang datang.",
        tanya: "What are the students mainly discussing?",
        audio: "q31.mp3",
        pilihan: [
          "The complaints about a film",
          "The choice of a film for a club",
          "The move of a club to a new room",
          "The low attendance at a film",
        ],
        kenapaSalah: [
          "Tidak ada yang mengeluhkan filmnya; penontonnya malah tertawa terus.",
          "Judul filmnya hanya disebut sebentar; mereka tidak sedang memilih film.",
          "Yang dipindah hanya satu pemutaran film, dan itu cuma penyebab sepinya penonton.",
          "",
        ],
      },
      {
        no: 32,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Dia berkata “we didn't even sell tickets. Anybody could walk in”, artinya menonton film itu gratis.",
        tanya: "What does the woman say about the film?",
        audio: "q32.mp3",
        pilihan: [
          "It had been shown there before.",
          "It was in a foreign language.",
          "There was no charge to see it.",
          "The audience did not enjoy it.",
        ],
        kenapaSalah: [
          "Filmnya memang lama, tetapi tidak disebut pernah diputar di sana.",
          "Dia menjawab “No” saat ditanya soal bahasa asing.",
          "",
          "Penontonnya “laughed from beginning to end”, jadi mereka senang.",
        ],
      },
      {
        no: 33,
        kunci: 1,
        jenis: "Rincian",
        bahas:
          "Posternya menyebut Miller Hall, padahal filmnya dipindah ke gedung teknik. Akibatnya ada yang “sat in Miller for half an hour”.",
        tanya: "According to the woman, why did some students miss the film?",
        audio: "q33.mp3",
        pilihan: [
          "They did not care for old films.",
          "They went to the wrong building.",
          "They had not seen any posters.",
          "They thought it was on another day.",
        ],
        kenapaSalah: [
          "Dia tidak menyebut orang yang tidak suka film lama.",
          "",
          "Posternya ada di mana-mana: “Oh, they knew”.",
          "Mereka datang di malam yang benar; hanya gedungnya yang salah.",
        ],
      },
      {
        no: 34,
        kunci: 3,
        jenis: "Kesimpulan",
        bahas:
          "Boleh tidaknya mesin popcorn dipinjam “up to Mrs. Warren”, yang memimpin dapur tempat dia bekerja. “I'll see what she says” berarti dia akan memintanya kepada atasannya itu.",
        tanya: "What will the man probably do later today?",
        audio: "q34.mp3",
        pilihan: [
          "Put up posters for the club",
          "Buy some snacks for the club",
          "Look for a larger room",
          "Ask his boss for a favor",
        ],
        kenapaSalah: [
          "Posternya sudah dipasang untuk film yang lalu, bukan olehnya.",
          "Dia mau meminjam mesin popcorn, bukan membeli makanan.",
          "Ruangan berikutnya sudah dipastikan oleh si wanita.",
          "",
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
        teks: "Questions 35 through 37. Listen to a conversation between a student and an employee in the housing office.",
      },
      {
        oleh: "Man",
        teks: "Hello. I live in Baker Hall, and I'd like to stay in my room over the Thanksgiving vacation. Is there a form to fill out?",
      },
      {
        oleh: "Woman",
        teks: "There is, but most students can't wait to get away. Don't you have any plans?",
      },
      {
        oleh: "Man",
        teks: "My roommate's asked me home with him to New Orleans, and I'd love to go. But I'm growing beans for a botany experiment, and somebody has to water and measure them every day. If I skip a week, I'll have to start all over.",
      },
      {
        oleh: "Woman",
        teks: "I see. Well, I'm afraid Baker's out of the question. They're replacing the pipes that week, so you couldn't even wash your hands in there. But we're keeping part of Lawson Hall open for the swimming team, and there are four or five empty rooms. You'd have to bring your own sheets and blankets.",
      },
      {
        oleh: "Man",
        teks: "That's no trouble. It's even closer to the greenhouse. What does it cost?",
      },
      {
        oleh: "Woman",
        teks: "Nothing, if you're staying for academic reasons. All I need is a note from your professor that explains the experiment. Once I have that, I can give you a key.",
      },
      {
        oleh: "Man",
        teks: "She's usually in her lab until four. If I hurry, I can still catch her.",
      },
      {
        oleh: "Woman",
        teks: "Good. I'm here until five, and I'll hold a room for you until then.",
      },
    ],
    soal: [
      {
        no: 35,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Dia menanam kacang untuk percobaan botani, dan “somebody has to water and measure them every day”.",
        tanya: "Why does the man want to stay on campus during the vacation?",
        audio: "q35.mp3",
        pilihan: [
          "He has to practice with his team.",
          "He has to feed some laboratory animals.",
          "He has to look after some plants.",
          "He has to work at a job on campus.",
        ],
        kenapaSalah: [
          "Tim renang hanya penghuni lain di Lawson Hall.",
          "Yang dia rawat tanaman kacang, bukan hewan.",
          "",
          "Dia tinggal karena percobaan kuliah, bukan pekerjaan.",
        ],
      },
      {
        no: 36,
        kunci: 1,
        jenis: "Rincian",
        bahas:
          "Pipa di Baker Hall sedang diganti, sampai “you couldn't even wash your hands in there”. Jadi gedungnya tidak ada air.",
        tanya: "Why can't the man stay in his own room?",
        audio: "q36.mp3",
        pilihan: [
          "The room is needed for an athlete.",
          "The building will have no water.",
          "The building will not be heated.",
          "The room is going to be painted.",
        ],
        kenapaSalah: [
          "Atletnya tinggal di Lawson Hall, bukan di kamarnya.",
          "",
          "Yang diganti pipa airnya; pemanas tidak disebut.",
          "Perbaikannya soal pipa, bukan pengecatan.",
        ],
      },
      {
        no: 37,
        kunci: 1,
        jenis: "Kesimpulan",
        bahas:
          "Petugas butuh “a note from your professor”, dan si pria berkata “If I hurry, I can still catch her”. Jadi dia langsung menemui dosennya.",
        tanya: "What will the man probably do next?",
        audio: "q37.mp3",
        pilihan: [
          "Go to look at another room",
          "Go to speak to a professor",
          "Go to get sheets and blankets",
          "Go to find his roommate",
        ],
        kenapaSalah: [
          "Kamarnya baru diberikan setelah suratnya ada.",
          "",
          "Seprai dan selimut baru dibutuhkan saat liburan.",
          "Teman sekamarnya hanya disebut soal ajakan ke New Orleans.",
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
        teks: "Questions 38 through 41. Listen to part of a lecture in a geology class.",
      },
      {
        oleh: "Man",
        teks: "On Saturday we're driving out to the Mojave Desert, and I want you to understand what you'll be walking on. In many dry regions the ground is covered with small stones, fitted together so closely that it looks like a street somebody paved. There's only one layer of them. For a long time the explanation seemed obvious. The ground was once a mixture of stones and finer material. Wind carried the fine material off, the stones were too heavy to move, and eventually they were all that was left. But take out a shovel and you run into trouble. Under the stones there's usually a layer of dusty soil, and there's hardly a stone in it. If the wind had simply been digging down through a mixture, that isn't what you'd expect to find. So geologists went to an old lava flow in the Mojave. They used a method that tells how long a rock has been exposed to the sky, and they tested the loose stones as well as the solid lava nearby. The results were about the same. In other words, those stones had been lying on top the whole time. What changed was the ground below them. Dust blew in, settled between the stones, and was washed down by the rain, and little by little the stones were lifted on a growing cushion of soil. So the wind did play a part, but it was bringing material in, not taking it away. One more thing. On Saturday, please walk only where I walk. The army trained in that desert in the nineteen forties, and in places you can still see where its tanks crossed the stones.",
      },
    ],
    soal: [
      {
        no: 38,
        kunci: 3,
        jenis: "Topik",
        bahas:
          "Dosen membandingkan dua penjelasan tentang tanah gurun yang tertutup batu “fitted together so closely”: penjelasan lama dan hasil penelitian yang lebih baru.",
        tanya: "What is the lecture mainly about?",
        audio: "q38.mp3",
        pilihan: [
          "How volcanoes once shaped a desert",
          "How desert soil is lost to the wind",
          "How the age of desert rocks is measured",
          "How stones came to cover desert ground",
        ],
        kenapaSalah: [
          "Aliran lava hanya tempat para ahli menguji batunya.",
          "Itu penjelasan lama; ternyata angin justru membawa debu masuk.",
          "Metode pengukurannya hanya dipakai sebagai bukti.",
          "",
        ],
      },
      {
        no: 39,
        kunci: 1,
        jenis: "Rincian",
        bahas:
          "Di bawah batu ada “a layer of dusty soil, and there's hardly a stone in it”, artinya tanah halus yang hampir tanpa batu.",
        tanya: "What is usually found just under the layer of stones?",
        audio: "q39.mp3",
        pilihan: [
          "A bed of larger stones",
          "Fine soil with few stones",
          "Solid rock from a lava flow",
          "An even mixture of sand and stones",
        ],
        kenapaSalah: [
          "Di bawahnya hampir tidak ada batu, apalagi yang lebih besar.",
          "",
          "Lava padat hanya disebut sebagai pembanding di dekatnya.",
          "Campuran itu dugaan penjelasan lama, bukan yang ditemukan.",
        ],
      },
      {
        no: 40,
        kunci: 0,
        jenis: "Rincian",
        bahas:
          "Hasil uji batu dan lava padat “about the same”, jadi batu-batu itu “had been lying on top the whole time”.",
        tanya: "What did the tests show about the stones on the lava flow?",
        audio: "q40.mp3",
        pilihan: [
          "They had always been at the surface.",
          "They had been carried there by water.",
          "They were much younger than the lava.",
          "They had once been deeply buried.",
        ],
        kenapaSalah: [
          "",
          "Air hujan membawa debu ke bawah, bukan membawa batunya.",
          "Hasil uji batu dan lava justru hampir sama.",
          "Batunya selalu di atas; tidak pernah tertimbun.",
        ],
      },
      {
        no: 41,
        kunci: 2,
        jenis: "Kesimpulan",
        bahas:
          "Dosen baru saja meminta mahasiswa “walk only where I walk”. Jejak tank dari tahun empat puluhan yang masih terlihat adalah alasannya: permukaan yang rusak lama sekali pulih.",
        tanya: "Why does the professor mention the army?",
        audio: "q41.mp3",
        pilihan: [
          "To warn the students of a danger to them",
          "To explain how the area was first studied",
          "To give the reason for a request he makes",
          "To explain why part of the area is closed",
        ],
        kenapaSalah: [
          "Yang perlu dijaga permukaan gurunnya, bukan keselamatan mahasiswa.",
          "Tentara berlatih di sana, bukan meneliti daerahnya.",
          "",
          "Tidak ada bagian gurun yang disebut ditutup.",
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
        teks: "Questions 42 through 46. Listen to a talk given in a music history class.",
      },
      {
        oleh: "Woman",
        teks: "If you had lived in a New England village around seventeen seventy and wanted to learn to read music, you'd have waited for the singing master, a teacher who went from town to town. He would rent a room, sometimes in a tavern, collect a fee from each student, and hold classes in the evening for a few weeks. Then he'd move on. With so little time, he needed a shortcut. Singers in those days called the notes by just four syllables: fa, sol, la, and mi. The hard part was knowing which note was which, because that changed with every key. In eighteen oh one, William Little and William Smith published The Easy Instructor, which solved the problem with a simple device. They gave each syllable its own shape. The note for fa had a head like a triangle, sol was round, la was square, and mi was a diamond. How long to hold a note was still shown in the usual way. But now a farmer who knew nothing about keys could look at a note and know at once what to call it. In the cities of the East, though, leading music teachers soon turned against the shapes. They didn't claim that the shapes didn't work. They simply thought that Americans ought to learn music the way it was taught in Europe. So the shapes moved south and west, and that's where they lasted. The best-known collection, The Sacred Harp, was put together by two Georgia men and published in eighteen forty-four, and people still gather to sing from it. If you go, don't expect a concert. There are no instruments, and it isn't done for an audience. The singers form a square, looking in toward the center, and they sing the names of the notes first and then the words.",
      },
    ],
    soal: [
      {
        no: 42,
        kunci: 3,
        jenis: "Topik",
        bahas:
          "Pembicara menjelaskan not yang diberi bentuk, “each syllable its own shape”, supaya orang biasa cepat bisa membaca musik, lalu perjalanan cara itu.",
        tanya: "What is the talk mainly about?",
        audio: "q42.mp3",
        pilihan: [
          "A way of preparing singers for concerts",
          "A way of teaching young children to sing",
          "A way of writing songs for instruments",
          "A way of helping singers read music",
        ],
        kenapaSalah: [
          "Nyanyian ini tidak dibuat untuk penonton: “don't expect a concert”.",
          "Yang belajar warga desa dan petani; anak kecil tidak disebut.",
          "Notnya untuk penyanyi; “There are no instruments”.",
          "",
        ],
      },
      {
        no: 43,
        kunci: 3,
        jenis: "Rincian",
        bahas:
          "Guru keliling itu mengajar “for a few weeks”, “Then he'd move on”. Jadi kelasnya hanya sebentar.",
        tanya: "What does the speaker say about the singing master's classes?",
        audio: "q43.mp3",
        pilihan: [
          "They were free of charge.",
          "They were held mainly in cities.",
          "They met early in the morning.",
          "They lasted only a short time.",
        ],
        kenapaSalah: [
          "Dia memungut bayaran: “collect a fee from each student”.",
          "Dia berkeliling “from town to town” dan mengajar di desa.",
          "Kelasnya diadakan “in the evening”.",
          "",
        ],
      },
      {
        no: 44,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Tiap suku kata punya bentuk sendiri, jadi orang bisa melihat not dan “know at once what to call it”.",
        tanya: "What did the shape of a note tell the singer?",
        audio: "q44.mp3",
        pilihan: ["Its length", "Its loudness", "Its name", "Its key"],
        kenapaSalah: [
          "Panjang not masih ditunjukkan “in the usual way”.",
          "Keras lembutnya suara tidak disebut.",
          "",
          "Orang yang “knew nothing about keys” pun bisa membacanya; bentuknya tidak menunjukkan “key”.",
        ],
      },
      {
        no: 45,
        kunci: 0,
        jenis: "Rincian",
        bahas:
          "Mereka berpendapat orang Amerika harus belajar musik “the way it was taught in Europe”.",
        tanya: "Why did music teachers in eastern cities oppose the system?",
        audio: "q45.mp3",
        pilihan: [
          "They preferred European methods.",
          "They found it hard to understand.",
          "They thought the books cost too much.",
          "They believed that it did not work.",
        ],
        kenapaSalah: [
          "",
          "Cara ini justru mudah; guru-guru itu tidak mengeluh sulit.",
          "Harga buku tidak disebut.",
          "Mereka tidak pernah bilang cara itu gagal: “They didn't claim that”.",
        ],
      },
      {
        no: 46,
        kunci: 0,
        jenis: "Rincian",
        bahas:
          "Mereka “sing the names of the notes first and then the words”, jadi di awal lagu kata-katanya belum dinyanyikan.",
        tanya: "What is said about people who sing from The Sacred Harp?",
        audio: "q46.mp3",
        pilihan: [
          "They begin a song without the words.",
          "They give a concert once a year.",
          "They sing along with a small band.",
          "They all face in the same direction.",
        ],
        kenapaSalah: [
          "",
          "“Don't expect a concert”; mereka tidak bernyanyi untuk penonton.",
          "Pembicara berkata “There are no instruments”.",
          "Mereka membentuk persegi dan menghadap ke tengah, jadi arah hadapnya berbeda-beda.",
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
        teks: "Questions 47 through 50. Listen to a talk given to a group of college students.",
      },
      {
        oleh: "Man",
        teks: "Hello, everyone. I'm Frank Ellis, from the career planning office. A lot of you have told me that you know what you'd like to be, but you have no idea what people in that line of work do all day. That's why we run what we call the Shadow Program. During the first week of January, before classes start again, you can spend two days with one of our graduates, following that person around at work. We have graduates who'll take you to a newspaper, a bank, a courtroom, and even a weather station. It isn't a job, you won't be paid, and it won't give you any course credit. You're there to look, listen, and ask questions. Is it worth two days of your vacation? Last year one young woman, who had wanted to be an animal doctor since she was six, went to an animal hospital. By the second afternoon she knew it wasn't for her. She came back and thanked me. Better to find that out in two days, she said, than after years of study. Now, a few practical points. Some of these places are a long way from here. You'll have to get there on your own, and you'll pay for your own ticket and your own lunches. But you won't need a hotel. Nearly all of our graduates have offered to put students up in their homes. And please don't ask them for a letter of recommendation. Two days isn't long enough for anyone to judge what you can do. Afterward, there's no report to write. But within a week, you must write to the person you visited and say thank you. After all, these people are giving us their time. If you're interested, stop by my office before the end of November, and we'll go through the list of graduates together.",
      },
    ],
    soal: [
      {
        no: 47,
        kunci: 1,
        jenis: "Topik",
        bahas:
          "Pembicara mengenalkan “the Shadow Program”: selama dua hari di masa liburan, mahasiswa mengikuti seorang lulusan di tempat kerjanya.",
        tanya: "What is the main purpose of the talk?",
        audio: "q47.mp3",
        pilihan: [
          "To help students find work for the summer",
          "To tell students about a vacation program",
          "To prepare students for job interviews",
          "To invite students to tour other colleges",
        ],
        kenapaSalah: [
          "Programnya bulan Januari, dan “It isn't a job”.",
          "",
          "Mahasiswa datang untuk melihat dan bertanya, bukan melamar kerja.",
          "Yang dikunjungi tempat kerja para lulusan, bukan kampus lain.",
        ],
      },
      {
        no: 48,
        kunci: 0,
        jenis: "Kesimpulan",
        bahas:
          "Sejak umur enam tahun dia ingin jadi dokter hewan, tetapi setelah dua hari dia sadar pekerjaan itu “wasn't for her”. Jadi rencananya berubah.",
        tanya: "What does the speaker say about last year's student?",
        audio: "q48.mp3",
        pilihan: [
          "She changed her plans for a career.",
          "She was offered a job after her visit.",
          "She became surer of her career plans.",
          "She went back for a longer visit.",
        ],
        kenapaSalah: [
          "",
          "Dia merasa pekerjaan itu tidak cocok; tawaran kerja tidak disebut.",
          "Dia justru sadar pekerjaan impiannya tidak cocok.",
          "Dua hari sudah cukup baginya; kunjungan lain tidak disebut.",
        ],
      },
      {
        no: 49,
        kunci: 3,
        jenis: "Rincian",
        bahas:
          "Hampir semua lulusan “have offered to put students up in their homes”, artinya mahasiswa boleh menginap di rumah mereka.",
        tanya: "What will most of the graduates provide for the students?",
        audio: "q49.mp3",
        pilihan: [
          "A ride from the campus",
          "A letter of recommendation",
          "Money for their meals",
          "A place to stay",
        ],
        kenapaSalah: [
          "Mahasiswa harus “get there on your own” dan membeli tiket sendiri.",
          "Pembicara justru melarang mereka meminta surat itu.",
          "Makan siang dibayar sendiri oleh mahasiswa.",
          "",
        ],
      },
      {
        no: 50,
        kunci: 2,
        jenis: "Rincian",
        bahas:
          "Dalam seminggu mereka “must write to the person you visited and say thank you”, jadi wajib mengirim surat terima kasih.",
        tanya: "What must students do after they take part in the program?",
        audio: "q50.mp3",
        pilihan: [
          "Turn in a report on their visit",
          "Talk to other students about it",
          "Send a note to the person they visited",
          "Meet with the speaker in his office",
        ],
        kenapaSalah: [
          "Pembicara berkata “there's no report to write”.",
          "Bercerita kepada mahasiswa lain tidak diminta.",
          "",
          "Mereka datang ke kantornya untuk mendaftar, sebelum program dimulai.",
        ],
      },
    ],
  },
];

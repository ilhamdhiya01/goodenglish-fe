import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const DS: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "sr1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Didn't you say the washing machine downstairs was working again?",
      },
    ],
    soal: [
      {
        no: 33,
        pilihan: [
          "No, I've never worked in an office.",
          "Yes, she's back at work now.",
          "It was when I left last night.",
          "I said I'd probably be late.",
        ],
        kunci: 2,
        kenapaSalah: [
          "“Worked” di sini tentang pengalaman kerja, bukan mesin yang berfungsi.",
          "“She” adalah orang yang sudah masuk kerja lagi, padahal yang ditanyakan sebuah mesin.",
          "",
          "Ini tentang datang terlambat, bukan ucapannya soal mesin cuci.",
        ],
        bukti: "the washing machine downstairs was working again",
        bahas:
          "Wanita itu heran karena mesin cucinya ternyata tidak jalan. “It was when I left last night” berarti “it was working”: tadi malam mesinnya masih jalan, jadi rusaknya baru setelah itu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "sr2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I don't suppose you'd have time to read my scholarship essay tonight.",
      },
    ],
    soal: [
      {
        no: 34,
        pilihan: [
          "I've already looked under the desk.",
          "What time did you finally get home?",
          "How many pages are we talking about?",
          "Thanks, I thought yours was great, too.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini untuk orang yang mencari barang hilang, padahal esainya tidak hilang.",
          "Ini menanyakan malam yang sudah lewat, padahal pria itu meminta tolong untuk nanti malam.",
          "",
          "Ini membalas pujian, padahal pria itu tidak memuji apa-apa.",
        ],
        bukti: "I don't suppose you'd have time to read my scholarship essay",
        bahas:
          "“I don't suppose you'd have time to …” adalah cara halus untuk meminta tolong. “How many pages are we talking about?” menanyakan panjang esainya dulu, sebelum menyanggupi atau menolak.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "sr3.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "The art department just canceled the only evening section of photography.",
      },
    ],
    soal: [
      {
        no: 35,
        pilihan: [
          "It was over by nine, I think.",
          "But I work until five every day.",
          "The photos did come out nicely.",
          "Don't worry, they'll never notice it.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini tentang acara yang sudah selesai, padahal kelasnya dibatalkan.",
          "",
          "Ini menilai hasil foto, padahal kabarnya tentang kelas fotografi yang dibatalkan.",
          "Ini menenangkan orang yang membuat kesalahan kecil, bukan menanggapi kabar kelas.",
        ],
        bukti: "canceled the only evening section of photography",
        bahas:
          "“Section” di sini berarti kelas pada jam tertentu, dan satu-satunya kelas malam dibatalkan. “But I work until five every day” berarti ia tidak bisa ikut kelas siang, jadi kabar itu masalah baginya.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "sc1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Professor, I think my ant experiment's a disaster.",
      },
      {
        oleh: "Man",
        teks: "What happened?",
      },
      {
        oleh: "Woman",
        teks: "I set out three dishes, sugar water, salt water, and plain water. The sugar? Hardly touched. They crowded around the plain one like it was a soda machine. Could I just throw out Tuesday's numbers?",
      },
      {
        oleh: "Man",
        teks: "Tuesday. Wasn't that the day our air conditioning died?",
      },
      {
        oleh: "Woman",
        teks: "Yeah, it was ninety-six outside. Why?",
      },
      {
        oleh: "Man",
        teks: "Well, what did you want that afternoon? I doubt it was candy.",
      },
      {
        oleh: "Woman",
        teks: "Oh. So maybe they were just thirsty. Should I move the dishes into the shade? Or there's a bigger nest behind the gym.",
      },
      {
        oleh: "Man",
        teks: "Then you'd never know what made the difference. Same nest, same spot, same three dishes. Just let this heat wave pass first.",
      },
      {
        oleh: "Woman",
        teks: "And Tuesday?",
      },
      {
        oleh: "Man",
        teks: "That stays in the report. It's your best clue.",
      },
    ],
    soal: [
      {
        no: 36,
        tanya: "What surprised the woman about the ants?",
        pilihan: [
          "They stayed away from every dish",
          "They seemed to prefer the salt water",
          "They mostly chose the plain water",
          "They went to all the dishes equally",
        ],
        kunci: 2,
        kenapaSalah: [
          "Yang hampir tidak disentuh hanya air gula; semutnya tetap mendatangi cawan lain.",
          "Air asin hanya disebut sebagai isi salah satu cawan, bukan yang paling ramai.",
          "",
          "Semutnya tidak terbagi rata: satu cawan ramai, dan air gulanya hampir tidak disentuh.",
        ],
        bukti: "They crowded around the plain one",
        bahas:
          "Air gulanya “hardly touched”, tetapi semutnya “crowded around the plain one”. “The plain one” adalah cawan berisi air biasa, dan karena itu ia menyebut percobaannya “a disaster”.",
      },
      {
        no: 37,
        tanya: "What does the professor want the woman to do?",
        pilihan: [
          "Move the dishes into the shade",
          "Try a nest in another place",
          "Wait for cooler weather",
          "Set out a few more dishes",
        ],
        kunci: 2,
        kenapaSalah: [
          "Tempat teduh adalah usul wanita itu, tetapi dosennya ingin tempatnya tetap (“same spot”).",
          "Sarang di belakang gym adalah usul wanita itu, tetapi dosennya ingin sarangnya tetap (“Same nest”).",
          "",
          "Dosennya ingin jumlah cawannya tetap tiga (“same three dishes”).",
        ],
        bukti: "Just let this heat wave pass first.",
        bahas:
          "“Heat wave” adalah beberapa hari yang sangat panas, dan “let this heat wave pass first” berarti menunggu sampai udaranya lebih sejuk. Hari Selasa itu suhunya “ninety-six”, yaitu derajat Fahrenheit, sekitar 36°C, jadi semutnya mungkin hanya haus. Sarang, tempat, dan cawannya harus tetap sama.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "sc2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "So? Be honest.",
      },
      {
        oleh: "Woman",
        teks: "Eleven minutes, so you're safe there. The graphs were clear, and for once you didn't rush.",
      },
      {
        oleh: "Man",
        teks: "But?",
      },
      {
        oleh: "Woman",
        teks: "But the pigeon that rides the subway shows up in the last thirty seconds. By then, half the class will be on their phones.",
      },
      {
        oleh: "Man",
        teks: "I was saving him for a big finish.",
      },
      {
        oleh: "Woman",
        teks: "Put him on slide one.",
      },
      {
        oleh: "Man",
        teks: "Ouch. Okay. Could you run the slides for me tomorrow?",
      },
      {
        oleh: "Woman",
        teks: "You've got a remote. What you need is a face to look at. You gave that whole talk to the ceiling. I'll be in the front row, right in the middle.",
      },
      {
        oleh: "Man",
        teks: "Fine. But no questions afterward. And don't hold up your watch.",
      },
      {
        oleh: "Woman",
        teks: "Relax. The professor has a bell for that.",
      },
    ],
    soal: [
      {
        no: 38,
        tanya: "What does the woman think is wrong with the presentation?",
        pilihan: [
          "It runs over the time limit",
          "Its graphs are difficult to read",
          "It moves along too quickly",
          "Its best part comes too late",
        ],
        kunci: 3,
        kenapaSalah: [
          "Lamanya sebelas menit, dan menurut wanita itu waktunya aman (“you're safe there”).",
          "Menurut wanita itu grafiknya jelas (“The graphs were clear”).",
          "Wanita itu justru berkata kali ini ia tidak terburu-buru (“you didn't rush”).",
          "",
        ],
        bukti: "shows up in the last thirty seconds",
        bahas:
          "Cerita merpati yang naik kereta bawah tanah baru muncul “in the last thirty seconds”, saat separuh kelas sudah melihat HP. Wanita itu menyuruhnya “Put him on slide one”, jadi bagian paling menarik itu datang terlalu lambat.",
      },
      {
        no: 39,
        tanya: "What will the woman probably do tomorrow?",
        pilihan: [
          "Sit where the man can see her",
          "Change the slides for the man",
          "Signal when his time is up",
          "Ask the man the first question",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Pria itu memintanya, tetapi wanita itu menolak halus karena pria itu punya “remote”.",
          "Yang memberi tanda waktu adalah dosennya, dengan bel.",
          "Pria itu justru meminta “no questions afterward”, dan wanita itu menjawab “Relax”.",
        ],
        bukti: "I'll be in the front row, right in the middle.",
        bahas:
          "Pria itu tadi berbicara sambil melihat langit-langit, padahal ia butuh “a face to look at”. Karena itu wanita itu akan duduk “in the front row, right in the middle”, supaya pria itu bisa melihat ke arahnya.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "st1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I inherited my grandmother's cookbook. She bought it new the week she got married, she never lent it to anyone, and I doubt she ever wiped a page. My aunt writes phone numbers in hers, my neighbor hides money in his, and I once bought a used one with a flower pressed inside. My grandmother's had one other job. It held the kitchen window open. For years, she told everybody that fish soup was the best thing she made. Well, that page is spotless. The one for lemon cake is brown with butter. So what did she really cook?",
      },
      {
        oleh: "Man",
        teks: "An art historian once asked that kind of question about prayer books from the fourteen hundreds. People held them by the bottom corners, day after day, and their fingers left dirt behind. It's hard to judge that by eye. But print shops have a little device that checks whether the ink is going on dark enough. She used one to measure the books, corner by corner.",
      },
      {
        oleh: "Man",
        teks: "Prayers about the reader's own troubles were often dirtier than prayers for other people. And one long prayer was meant for the middle of the night. Its first few pages were dirty, and the rest were nearly clean. Her guess is that people dozed off. Nobody would put that in a letter. But dirt doesn't care how you look.",
      },
      {
        oleh: "Man",
        teks: "Be careful with the clean pages, though. Nearly everyone back then could say a few prayers without looking, so they had little reason to turn to them. That sent me back to my own kitchen. My grandmother made that soup every Friday, and I can't remember the book ever being open. The lemon cake was just for my birthday, and I suppose she had to look it up every time. I think I owe her an apology.",
      },
    ],
    soal: [
      {
        no: 40,
        tanya:
          "What else did the professor's grandmother use her cookbook for?",
        pilihan: [
          "Writing down phone numbers",
          "Hiding a little extra money",
          "Drying flowers from the garden",
          "Keeping a window open",
        ],
        kunci: 3,
        kenapaSalah: [
          "Yang menulis nomor telepon di buku resepnya adalah bibi dosen itu.",
          "Yang menyembunyikan uang di buku resepnya adalah tetangga dosen itu.",
          "Bunga kering itu ada di buku bekas yang pernah dibeli dosen, bukan di buku neneknya.",
          "",
        ],
        bukti: "It held the kitchen window open.",
        bahas:
          "Dosen menyebut beberapa buku resep, dan tiap pemiliknya memakainya untuk hal lain. Buku neneknya “had one other job”, artinya punya satu kegunaan lain: “It held the kitchen window open”. Jadi buku itu dipakai untuk mengganjal jendela dapur supaya tetap terbuka.",
      },
      {
        no: 41,
        tanya: "What did the professor's grandmother tell everybody?",
        pilihan: [
          "That fish soup was her best dish",
          "That her cookbook was a gift",
          "That lemon cake was easy to make",
          "That friends could borrow her book",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Buku itu ia beli sendiri di minggu pernikahannya (“She bought it new”).",
          "Kue lemon hanya disebut karena halamannya penuh noda mentega; mudah atau sulitnya tidak disebut.",
          "Dosen berkata neneknya tidak pernah meminjamkan buku itu (“she never lent it to anyone”).",
        ],
        bukti: "she told everybody that fish soup was the best thing she made",
        bahas:
          "Neneknya “told everybody that fish soup was the best thing she made”. “The best thing she made” di sini berarti masakan terbaiknya. Dosen sempat ragu karena halaman resep itu bersih (“spotless”).",
      },
      {
        no: 42,
        tanya: "Why does the professor mention print shops?",
        pilihan: [
          "To explain what a tool was designed for",
          "To describe how old books were produced",
          "To show why a tool was hard to find",
          "To compare old ink with modern ink",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Cara membuat buku doa itu tidak dibahas; yang diukur adalah kotoran di sudutnya.",
          "Dosen hanya berkata percetakan punya alat itu, bukan bahwa alatnya sulit dicari.",
          "Tinta lama dan baru tidak dibandingkan; tinta disebut karena itulah yang biasanya diperiksa alat itu.",
        ],
        bukti:
          "But print shops have a little device that checks whether the ink is going on dark enough.",
        bahas:
          "Percetakan memakai alat kecil untuk memeriksa “whether the ink is going on dark enough”. Itulah kegunaan aslinya. Peneliti itu memakainya untuk hal lain, yaitu mengukur seberapa kotor sudut halaman buku.",
      },
      {
        no: 43,
        tanya:
          "What does the professor finally suggest about his grandmother's lemon cake?",
        pilihan: [
          "She was never quite happy with it",
          "She never learned it by heart",
          "She made it more than anything else",
          "She baked it mainly for visitors",
        ],
        kunci: 1,
        kenapaSalah: [
          "Dosen tidak berkata neneknya kecewa dengan kue itu; yang ia duga hanya bahwa resepnya harus dilihat lagi.",
          "",
          "Kue itu hanya dibuat saat dosen berulang tahun, sedangkan sup ikannya dibuat tiap Jumat.",
          "Kue itu dibuat untuk ulang tahun dosen (“just for my birthday”), bukan untuk tamu.",
        ],
        bukti: "I suppose she had to look it up every time",
        bahas:
          "Awalnya halaman kue lemon yang penuh mentega membuat dosen curiga bahwa kue itulah yang sering dibuat neneknya. Di akhir, ia ingat kue itu “just for my birthday”, dan menduga neneknya “had to look it up every time”, artinya harus melihat resepnya setiap kali. Jadi halamannya kotor karena neneknya tidak hafal resep itu; “by heart” berarti hafal di luar kepala.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "st2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "I took my first lab job because the ad had a sea turtle on it. It paid almost nothing, and I never saw a turtle. I spent that June on my knees in shallow water, pushing plastic tubes into the mud under a seagrass meadow. Seagrass is a flowering plant, not a seaweed. One night I opened a tube, and it smelled like rotten eggs. I checked the label, the cap, my map, and everybody's lunch. Finally, I figured the tubes had spoiled in the sun, and I offered to start over. My supervisor took one sniff and smiled. That's just what we want, he said.",
      },
      {
        oleh: "Woman",
        teks: "That smell means there's almost no oxygen in the mud. In a forest, tiny living things break down a dead leaf, and within a few years most of its carbon is back in the air. In that mud, they can hardly work. So dead leaves and roots just sit there, sometimes for hundreds of years.",
      },
      {
        oleh: "Woman",
        teks: "But when we tested the mud, a lot of the carbon hadn't come from seagrass at all. There's a hedge in front of my house. I don't own a single tree, and every November that hedge is stuffed with leaves. A meadow is the same. Its blades slow the water down, and whatever was floating by sinks and gets buried.",
      },
      {
        oleh: "Woman",
        teks: "Now, my brother isn't careful with his motorboat. When he hits the bottom, he blames the signs, the tide, and the bigger boats. Besides, he says, the grass grows back. Well, he may be right about that much. In ten years, you'd never know he'd been there. But his propeller doesn't stop at the grass. It digs. Some of what it stirs up was buried long before there were motorboats, and now the rotting can start again. He looks down and sees a lawn. I see the lid on an old jar.",
      },
    ],
    soal: [
      {
        no: 44,
        tanya: "Why did the professor take her first lab job?",
        pilihan: [
          "She needed to earn some money",
          "She wanted to study seagrass",
          "Her brother had told her about it",
          "She hoped to work with turtles",
        ],
        kunci: 3,
        kenapaSalah: [
          "Gajinya hampir tidak ada (“It paid almost nothing”), jadi bukan uang alasannya.",
          "Lamun adalah yang akhirnya ia kerjakan; yang membuatnya tertarik adalah gambar penyu di iklannya.",
          "Saudaranya hanya disebut soal perahu motor; pekerjaan itu ia ketahui dari iklan.",
          "",
        ],
        bukti: "I took my first lab job because the ad had a sea turtle on it.",
        bahas:
          "“Ad” berarti iklan. Dosen menerima pekerjaan itu “because the ad had a sea turtle on it”, jadi ia berharap akan bekerja dengan penyu. Ternyata ia “never saw a turtle” dan malah mengambil lumpur di padang lamun.",
      },
      {
        no: 45,
        tanya: "Why did the professor offer to start over?",
        pilihan: [
          "She thought she had mislabeled some tubes",
          "She thought one of the caps had come loose",
          "She thought she had worked in the wrong spot",
          "She thought the sun had ruined her samples",
        ],
        kunci: 3,
        kenapaSalah: [
          "Labelnya sudah ia periksa, dan bukan itu yang akhirnya ia anggap penyebabnya.",
          "Tutup tabungnya juga sudah ia periksa sebelum ia menyimpulkan penyebab yang lain.",
          "Ia memeriksa petanya, tetapi akhirnya tidak menyalahkan tempat pengambilannya.",
          "",
        ],
        bukti:
          "Finally, I figured the tubes had spoiled in the sun, and I offered to start over.",
        bahas:
          "Karena tabungnya berbau telur busuk, dosen itu memeriksa beberapa hal. Akhirnya ia “figured the tubes had spoiled in the sun”; “figured” berarti mengira, dan “spoiled” berarti rusak atau busuk. Karena itu ia menawarkan untuk mengulang, padahal menurut pembimbingnya lumpur itu justru yang mereka cari.",
      },
      {
        no: 46,
        tanya: "Why does the professor mention the hedge at her house?",
        pilihan: [
          "To show how a meadow collects things",
          "To compare the growth of two plants",
          "To show how roots hold soil in place",
          "To explain when seagrass loses its leaves",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Kecepatan tumbuh pagar tanaman dan lamun tidak dibahas.",
          "Yang diceritakan adalah daun yang tersangkut di pagar itu, bukan akarnya.",
          "November adalah saat daun dari pohon orang lain tersangkut di pagarnya, bukan saat lamun menggugurkan daun.",
        ],
        bukti: "whatever was floating by sinks and gets buried",
        bahas:
          "Pagar tanamannya penuh daun, padahal ia tidak punya pohon. Lalu dosen berkata “A meadow is the same”: padang lamun juga menangkap benda dari tempat lain, karena “whatever was floating by sinks and gets buried”.",
      },
      {
        no: 47,
        tanya: "What does the professor think her brother may be right about?",
        pilihan: [
          "The lack of clear signs",
          "The recovery of the grass",
          "The effect of the tide",
          "The harm from bigger boats",
        ],
        kunci: 1,
        kenapaSalah: [
          "Saudaranya memang menyalahkan rambu, tetapi dosen hanya membenarkan ucapan terakhirnya.",
          "",
          "Pasang surut air hanya alasan saudaranya, dan dosen tidak membenarkannya.",
          "Saudaranya juga menyalahkan perahu yang lebih besar, tetapi bukan itu yang dibenarkan dosen.",
        ],
        bukti: "Well, he may be right about that much.",
        bahas:
          "Ucapan terakhir saudaranya adalah “the grass grows back”, lalu dosen berkata “he may be right about that much”. “That much” berarti hanya bagian itu. Dalam sepuluh tahun rumputnya mungkin pulih, tetapi lumpur di bawahnya sudah telanjur teraduk.",
      },
    ],
  },
];

import type { RekamanToeic } from "@/lib/simulasi/toeic.types";

export const PART3: RekamanToeic[] = [
  {
    rujukan: "conversation",
    audio: "p3-01.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi, this is Priya Raman from Pine Hollow Pharmacy. We ordered twenty green work shirts last week. Is it too late to change something?",
      },
      {
        oleh: "Man",
        teks: "The cloth's been cut, but nothing's sewn yet. What did you have in mind?",
      },
      {
        oleh: "Woman",
        teks: "Our staff would like somewhere to keep a pen. Could you put a pocket on the front?",
      },
      {
        oleh: "Man",
        teks: "Sure. That'd be three dollars more per shirt, and they'd be ready on the eighteenth.",
      },
      {
        oleh: "Woman",
        teks: "Hmm. Our second store welcomes its first customers on the fifteenth, and the eight people there will need theirs by then.",
      },
      {
        oleh: "Man",
        teks: "Then I'll finish those eight first. I'm e-mailing you a page with the new total now. Please sign it and send it back so we can get started.",
      },
      {
        oleh: "Woman",
        teks: "I will. Thanks so much.",
      },
    ],
    soal: [
      {
        no: 32,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the woman want to change about the shirts?",
        audio: "q32.mp3",
        pilihan: ["The color", "The design", "The sizes", "The quantity"],
        bahas:
          "Wanita itu bertanya “Could you put a pocket on the front?”. Menambah saku berarti mengubah model kemejanya.",
        kenapaSalah: [
          "Warna hijau disebut, tetapi tidak diminta berubah.",
          "",
          "Ukuran kemeja tidak disebut.",
          "Jumlahnya tetap dua puluh; delapan hanya diselesaikan lebih dulu.",
        ],
      },
      {
        no: 33,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What will happen on the fifteenth?",
        audio: "q33.mp3",
        pilihan: [
          "A sale will begin.",
          "A manager will visit.",
          "A staff meeting will be held.",
          "A store will open.",
        ],
        bahas:
          "Kata wanita itu, “Our second store welcomes its first customers on the fifteenth”. Artinya toko keduanya mulai buka hari itu.",
        kenapaSalah: [
          "Potongan harga tidak disebut.",
          "Kunjungan manajer tidak disebut.",
          "Karyawan disebut karena butuh kemeja, bukan karena ada rapat.",
          "",
        ],
      },
      {
        no: 34,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the man ask the woman to do?",
        audio: "q34.mp3",
        pilihan: [
          "Pay a deposit",
          "Mail a sample",
          "Confirm an address",
          "Sign a document",
        ],
        bahas:
          "Pria itu mengirim “a page with the new total” dan berkata “Please sign it and send it back”. Jadi wanita itu diminta menandatangani dokumen.",
        kenapaSalah: [
          "Harga baru disebut, tetapi uang muka tidak diminta.",
          "Yang dikirim kembali adalah surat, bukan contoh kemeja.",
          "Alamat tidak dibicarakan.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-02.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Excuse me. That big screen has gone blank. When's the next bus to Carverton?",
      },
      {
        oleh: "Woman",
        teks: "One fifteen, but every seat's been sold. There's a three-day music festival there, so everybody's heading that way. After that, there's one at three forty.",
      },
      {
        oleh: "Man",
        teks: "That's too late. My sister's meeting me at three, and then she has to go to work.",
      },
      {
        oleh: "Woman",
        teks: "Well, you could take the one o'clock to Elmsford and change to a local bus there. You'd be in Carverton by two forty-five.",
      },
      {
        oleh: "Man",
        teks: "Perfect. One ticket, please.",
      },
      {
        oleh: "Woman",
        teks: "Here you are. It's good for both buses. With a suitcase that size, I'd get to gate six by twelve forty. The space underneath fills up fast, and the driver won't let you keep it by your seat.",
      },
    ],
    soal: [
      {
        no: 35,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What problem does the man mention?",
        audio: "q35.mp3",
        pilihan: [
          "A display is not working.",
          "A bus has broken down.",
          "A schedule is incorrect.",
          "A ticket was misplaced.",
        ],
        bahas:
          "Pria itu berkata “That big screen has gone blank”. Layar jadwalnya mati, jadi dia harus bertanya.",
        kenapaSalah: [
          "",
          "Busnya penuh, bukan rusak.",
          "Layarnya kosong; jadwal yang salah tidak disebut.",
          "Dia baru membeli tiket; tidak ada yang hilang.",
        ],
      },
      {
        no: 36,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What is taking place in Carverton?",
        audio: "q36.mp3",
        pilihan: [
          "A music event",
          "A sports event",
          "A business conference",
          "A food fair",
        ],
        bahas:
          "Busnya habis terjual karena “There's a three-day music festival there”. Jadi di Carverton sedang ada acara musik.",
        kenapaSalah: [
          "",
          "Pertandingan olahraga tidak disebut.",
          "Yang disebut festival, bukan pertemuan bisnis.",
          "Makanan tidak disebut.",
        ],
      },
      {
        no: 37,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the woman advise the man to do?",
        audio: "q37.mp3",
        pilihan: [
          "Wait for a later bus",
          "Call his sister",
          "Carry his bag on board",
          "Go to a gate early",
        ],
        bahas:
          "Busnya berangkat pukul satu, tetapi wanita itu berkata “I'd get to gate six by twelve forty”, karena tempat koper cepat penuh. Jadi dia menyarankan datang lebih awal.",
        kenapaSalah: [
          "Bus pukul tiga empat puluh terlalu lambat baginya.",
          "Saudarinya memang disebut, tetapi tidak disarankan untuk ditelepon.",
          "Sopir justru tidak mengizinkan koper di dekat kursi.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "conversation with three speakers",
    audio: "p3-03.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Thanks for coming in early. The summer dishes go away on Monday, so I'd like you both to taste what's replacing them. Let's start with the pumpkin soup.",
      },
      {
        oleh: "Woman",
        teks: "Mmm, delicious! Is there cream in it? Every single night, somebody at my tables wants something with no milk or cheese in it.",
      },
      {
        oleh: "Woman 2",
        teks: "At mine, too. I usually end up offering them a plain salad. And what about the peach pie? Is that staying?",
      },
      {
        oleh: "Man",
        teks: "I'll try the soup with coconut milk, then. And no, the farm has picked its last peaches. We'll have baked apples with walnuts instead.",
      },
      {
        oleh: "Woman",
        teks: "That'll sell. Everyone loves apples in the fall.",
      },
      {
        oleh: "Man",
        teks: "I hope so. Rosa, you have such neat handwriting. Would you put the new dishes on the board by the front door?",
      },
      {
        oleh: "Woman 2",
        teks: "I'd be happy to.",
      },
    ],
    soal: [
      {
        no: 38,
        kunci: 2,
        jenis: "Topik",
        tanya: "What is the purpose of the meeting?",
        audio: "q38.mp3",
        pilihan: [
          "To plan a private party",
          "To review some complaints",
          "To sample some new dishes",
          "To go over a work schedule",
        ],
        bahas:
          "Menu musim panas diganti, dan pria itu berkata “I'd like you both to taste what's replacing them”. Jadi mereka berkumpul untuk mencicipi hidangan baru.",
        kenapaSalah: [
          "Pesta tidak disebut.",
          "Permintaan tamu hanya muncul saat membahas supnya.",
          "",
          "Hari Senin adalah hari ganti menu, bukan jadwal kerja.",
        ],
      },
      {
        no: 39,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What do the women say customers often ask for?",
        audio: "q39.mp3",
        pilihan: [
          "Dishes without meat",
          "Dishes without nuts",
          "Dishes without sugar",
          "Dishes without dairy",
        ],
        bahas:
          "Seorang wanita berkata tiap malam ada tamu yang mau “something with no milk or cheese in it”, dan wanita satunya menjawab “At mine, too”. Susu dan keju termasuk “dairy”.",
        kenapaSalah: [
          "Daging tidak disebut.",
          "Kacang kenari hanya disebut sebagai bahan hidangan penutup.",
          "Gula tidak disebut.",
          "",
        ],
      },
      {
        no: 40,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the man ask one of the women to do?",
        audio: "q40.mp3",
        pilihan: [
          "Change a recipe",
          "Write on a sign",
          "Suggest a dessert",
          "Survey some guests",
        ],
        bahas:
          "Tulisan tangan Rosa rapi, jadi pria itu bertanya “Would you put the new dishes on the board by the front door?”. Artinya dia diminta menulis di papan.",
        kenapaSalah: [
          "Pria itu sendiri yang akan mencoba supnya dengan santan.",
          "",
          "Hidangan penutupnya sudah dipilih pria itu, yaitu apel panggang.",
          "Permintaan tamu diceritakan para wanita; mereka tidak diminta menanyai tamu.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-04.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Open Trail Magazine, this is Nadia.",
      },
      {
        oleh: "Man",
        teks: "Hi. My subscription runs out next month, and I'd like to keep it going. I cut hair for a living, and my customers love reading it while they wait.",
      },
      {
        oleh: "Woman",
        teks: "That's nice to hear! If you renew for two years instead of one, we'll send you our hiking maps of six national parks for free.",
      },
      {
        oleh: "Man",
        teks: "Let's do that. I should mention, though, that the last two copies showed up with the covers torn.",
      },
      {
        oleh: "Woman",
        teks: "I'm so sorry. We've had several calls about that. Starting with the next issue, every copy will be mailed in a heavy envelope. Now, could you read me the customer number above your name on the label?",
      },
      {
        oleh: "Man",
        teks: "Sure. Let me go and get one.",
      },
    ],
    soal: [
      {
        no: 41,
        kunci: 2,
        jenis: "Kesimpulan",
        tanya: "Where does the man most likely work?",
        audio: "q41.mp3",
        pilihan: [
          "At a dental clinic",
          "At a travel agency",
          "At a barbershop",
          "At a sporting goods store",
        ],
        bahas:
          "Pria itu berkata “I cut hair for a living”, dan pelanggannya membaca majalah sambil menunggu. Jadi dia bekerja di tempat potong rambut.",
        kenapaSalah: [
          "Pelanggannya menunggu giliran potong rambut, bukan periksa gigi.",
          "Peta taman nasional adalah hadiah majalah, bukan pekerjaannya.",
          "",
          "Mendaki adalah isi peta hadiahnya, bukan barang jualannya.",
        ],
      },
      {
        no: 42,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What will the man receive with a two-year subscription?",
        audio: "q42.mp3",
        pilihan: ["A discount", "A tote bag", "Some maps", "An extra issue"],
        bahas:
          "Kalau berlangganan dua tahun, “we'll send you our hiking maps … for free”, dan pria itu menjawab “Let's do that”. Jadi dia mendapat peta.",
        kenapaSalah: [
          "Yang gratis adalah hadiahnya; potongan harga tidak disebut.",
          "Tas tidak disebut.",
          "",
          "Tambahan edisi tidak ditawarkan.",
        ],
      },
      {
        no: 43,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the man say about the last two issues?",
        audio: "q43.mp3",
        pilihan: [
          "They arrived late.",
          "They were damaged.",
          "They had missing pages.",
          "They were sent to a wrong address.",
        ],
        bahas:
          "Dua majalah terakhir datang “with the covers torn”. Sampulnya sobek, jadi majalahnya rusak.",
        kenapaSalah: [
          "Keterlambatan tidak disebut.",
          "",
          "Yang sobek sampulnya; halaman yang hilang tidak disebut.",
          "Majalahnya sampai kepadanya.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-05.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Bettina, the rain's getting in above row twelve. There must be a hole in the roof.",
      },
      {
        oleh: "Woman",
        teks: "Oh, no. Is our stock all right?",
      },
      {
        oleh: "Man",
        teks: "Mostly. I took the forklift and drove the pet food over to the loading dock, so that's safe. But two stacks of paper towels are ruined.",
      },
      {
        oleh: "Woman",
        teks: "Those were supposed to go to Lakeside Grocery this afternoon!",
      },
      {
        oleh: "Man",
        teks: "I know. Luckily, our Dunmore warehouse has plenty, and they're sending us some by two. The roof will have to wait until tomorrow, though. The roofers won't climb up there while it's pouring.",
      },
      {
        oleh: "Woman",
        teks: "Of course not. Meanwhile, I don't want anyone slipping in that row. I'll get some tape and cones from the front office and close it off.",
      },
    ],
    soal: [
      {
        no: 44,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the man say he has done?",
        audio: "q44.mp3",
        pilihan: [
          "Called a customer",
          "Covered some shelves",
          "Repaired a forklift",
          "Moved some products",
        ],
        bahas:
          "Pria itu “drove the pet food over to the loading dock” supaya tidak basah. Jadi dia sudah memindahkan sebagian barang.",
        kenapaSalah: [
          "Toko Lakeside disebut, tetapi dia tidak berkata sudah meneleponnya.",
          "Menutup rak tidak disebut.",
          "Dia memakai forklift, bukan memperbaikinya.",
          "",
        ],
      },
      {
        no: 45,
        kunci: 2,
        jenis: "Rincian",
        tanya: "Why will the roof not be repaired today?",
        audio: "q45.mp3",
        pilihan: [
          "Some materials have not arrived.",
          "The roofers are fully booked.",
          "The work would be unsafe.",
          "The cost has not been approved.",
        ],
        bahas:
          "Tukang atap “won't climb up there while it's pouring”. “Pouring” berarti hujan deras, jadi naik ke atap hari ini berbahaya.",
        kenapaSalah: [
          "Yang masih ditunggu adalah tisu dari gudang lain, bukan bahan atap.",
          "Mereka menunggu hujan reda, bukan sibuk di tempat lain.",
          "",
          "Biaya perbaikan tidak disebut.",
        ],
      },
      {
        no: 46,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What will the woman do next?",
        audio: "q46.mp3",
        pilihan: [
          "Contact a customer",
          "Inspect some damage",
          "Get some supplies",
          "Call a repair crew",
        ],
        bahas:
          "Wanita itu berkata “I'll get some tape and cones from the front office”. Pita pembatas dan kerucut itu perlengkapan untuk menutup baris yang basah.",
        kenapaSalah: [
          "Dia menyebut toko Lakeside, tetapi tidak berkata akan menghubunginya.",
          "Kerusakannya sudah dilaporkan pria itu; dia tidak berkata akan memeriksanya.",
          "",
          "Tukang atap sudah dijadwalkan datang besok; dia tidak berkata akan menelepon mereka.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-06.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good morning. I'm Anton Reyes. I'm seeing Ms. Sung at ten, and it's my first time here.",
      },
      {
        oleh: "Woman",
        teks: "Welcome, Mr. Reyes. What's been bothering you?",
      },
      {
        oleh: "Man",
        teks: "My right shoulder. I paint houses all day, and by evening I can barely lift my arm above my head.",
      },
      {
        oleh: "Woman",
        teks: "Ms. Sung has helped a lot of people with that. Did you bring your X-rays?",
      },
      {
        oleh: "Man",
        teks: "My doctor promised to send them to you last week.",
      },
      {
        oleh: "Woman",
        teks: "Hmm, they're not in our system. I'll call his office. While I do that, please answer the questions on these two pages. And Ms. Sung will want you to move around, so you may be more comfortable out of that stiff jacket. There are loose T-shirts in the changing room that you're welcome to use today.",
      },
      {
        oleh: "Man",
        teks: "Thanks. I'll do that.",
      },
    ],
    soal: [
      {
        no: 47,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What is the man's occupation?",
        audio: "q47.mp3",
        pilihan: [
          "A delivery driver",
          "A carpenter",
          "A gardener",
          "A painter",
        ],
        bahas:
          "Pria itu berkata “I paint houses all day”. Jadi pekerjaannya tukang cat.",
        kenapaSalah: [
          "Mengantar barang tidak disebut.",
          "Dia mengecat rumah; mengolah kayu tidak disebut.",
          "Pekerjaan di kebun tidak disebut.",
          "",
        ],
      },
      {
        no: 48,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the woman say the office has not received?",
        audio: "q48.mp3",
        pilihan: [
          "Some medical images",
          "Some insurance papers",
          "Some exercise equipment",
          "Some prescription medicine",
        ],
        bahas:
          "Wanita itu menanyakan “your X-rays”, lalu berkata “they're not in our system”. Foto rontgen adalah gambar medis.",
        kenapaSalah: [
          "",
          "Asuransi tidak disebut.",
          "Dia akan diminta bergerak, tetapi alat olahraga tidak disebut.",
          "Dokternya mengirim foto rontgen, bukan obat.",
        ],
      },
      {
        no: 49,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the woman say the man can borrow?",
        audio: "q49.mp3",
        pilihan: ["Some clothing", "A pen", "A towel", "A locker"],
        bahas:
          "Di ruang ganti ada “loose T-shirts … that you're welcome to use today”. Jadi pria itu boleh meminjam pakaian.",
        kenapaSalah: [
          "",
          "Dia diminta mengisi dua halaman, tetapi pena tidak disebut.",
          "Handuk tidak disebut.",
          "Ruang ganti disebut, tetapi lemari penyimpanan tidak.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-07.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Well, that was the last interview. Who's your first choice?",
      },
      {
        oleh: "Man",
        teks: "Mr. Adeyemi, I think. He's spent ten years doing exactly this kind of work.",
      },
      {
        oleh: "Woman",
        teks: "He was impressive. But he's had four jobs in that time. What if he walks out on us, too?",
      },
      {
        oleh: "Man",
        teks: "Three of those companies don't exist anymore.",
      },
      {
        oleh: "Woman",
        teks: "Oh, I see. That doesn't worry me, then. Still, he can't start until March, and we need somebody right away. What about Ms. Lund? She lives nearby, and she stayed so calm when I pretended to be an angry customer.",
      },
      {
        oleh: "Man",
        teks: "She did. She hasn't used our software before, but she could pick that up in a week. All right, let's go with her. First, though, I'll call her old boss this afternoon and ask what she was like to work with. We can make her an offer tomorrow.",
      },
    ],
    soal: [
      {
        no: 50,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the man say about Mr. Adeyemi?",
        audio: "q50.mp3",
        pilihan: [
          "He learns quickly.",
          "He lives nearby.",
          "He asked good questions.",
          "He knows the work well.",
        ],
        bahas:
          "Menurut pria itu, Mr. Adeyemi “spent ten years doing exactly this kind of work”. Jadi dia sudah sangat mengenal pekerjaannya.",
        kenapaSalah: [
          "Yang dianggap bisa cepat belajar adalah Ms. Lund.",
          "Yang rumahnya dekat adalah Ms. Lund.",
          "Pertanyaan dari Mr. Adeyemi tidak disebut.",
          "",
        ],
      },
      {
        no: 51,
        kunci: 2,
        jenis: "Maksud ucapan",
        tanya:
          'What does the man mean when he says, "Three of those companies don\'t exist anymore"?',
        audio: "q51.mp3",
        pilihan: [
          "A candidate is available immediately.",
          "A candidate's references are hard to check.",
          "A candidate is not likely to quit.",
          "A candidate's experience is out of date.",
        ],
        bahas:
          "Wanita itu takut Mr. Adeyemi berhenti lagi: “What if he walks out on us, too?”. Pria itu menjelaskan bahwa tiga perusahaan lamanya sudah tutup, jadi dia pindah bukan karena suka berhenti. Wanita itu pun menjawab “That doesn't worry me, then”.",
        kenapaSalah: [
          "Dia baru bisa mulai bulan Maret.",
          "Yang dikhawatirkan wanita itu dia berhenti, bukan cara mengecek referensinya.",
          "",
          "Pria itu justru memuji pengalamannya selama sepuluh tahun.",
        ],
      },
      {
        no: 52,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What will the man do this afternoon?",
        audio: "q52.mp3",
        pilihan: [
          "Offer someone a job",
          "Hold another interview",
          "Make a phone call",
          "Send some e-mails",
        ],
        bahas:
          "Pria itu berkata “I'll call her old boss this afternoon”. Jadi sore ini dia akan menelepon atasan lama Ms. Lund.",
        kenapaSalah: [
          "Tawaran kerja baru diberikan besok.",
          "Wawancara terakhir sudah selesai.",
          "",
          "Dia akan menelepon; e-mail tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-08.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Good morning. Are you dropping that suit off?",
      },
      {
        oleh: "Man",
        teks: "Yes. I spilled coffee on the sleeve, and I need to look presentable on Thursday. I'll be at my company's booth in Chicago, showing our new ovens to buyers from all over the country.",
      },
      {
        oleh: "Woman",
        teks: "Oh, dear. Suits normally take until Friday. For eight dollars extra, though, I can have it ready by four o'clock on Wednesday.",
      },
      {
        oleh: "Man",
        teks: "That's worth it. It's the only suit I own.",
      },
      {
        oleh: "Woman",
        teks: "I'll put a rush tag on it, then. This button's about to fall off, so we'll sew it back on tight. There's no charge for that. Oh, and I can feel something in the inside pocket.",
      },
      {
        oleh: "Man",
        teks: "Really? Oh, that's my bus pass! I've been looking for it since last week. I was about to buy a new one.",
      },
    ],
    soal: [
      {
        no: 53,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What will the man do on Thursday?",
        audio: "q53.mp3",
        pilihan: [
          "Attend a trade show",
          "Pick up a clean suit",
          "Go to a job interview",
          "Shop for new clothes",
        ],
        bahas:
          "Hari Kamis dia ada di “my company's booth in Chicago” dan menunjukkan oven baru kepada “buyers from all over the country”. Menjaga stan dan menemui pembeli seperti itu terjadi di pameran dagang.",
        kenapaSalah: [
          "",
          "Jasnya sudah siap hari Rabu, sebelum dia pergi.",
          "Dia ingin tampil rapi di depan pembeli, bukan untuk melamar kerja.",
          "Itu satu-satunya jas miliknya, tetapi dia tidak berkata akan membeli baju baru.",
        ],
      },
      {
        no: 54,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the woman offer to do for free?",
        audio: "q54.mp3",
        pilihan: [
          "Deliver the suit",
          "Fix a loose button",
          "Remove a stain",
          "Shorten the sleeves",
        ],
        bahas:
          "Ada kancing yang “about to fall off”, dan wanita itu berkata “we'll sew it back on tight. There's no charge for that”. Jadi yang gratis adalah membetulkan kancing.",
        kenapaSalah: [
          "Pengantaran tidak ditawarkan.",
          "",
          "Noda kopinya bagian dari cucian yang dibayar.",
          "Lengan jasnya terkena kopi; memendekkannya tidak disebut.",
        ],
      },
      {
        no: 55,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What did the man leave in the suit?",
        audio: "q55.mp3",
        pilihan: ["A key", "A transit pass", "A receipt", "Some cash"],
        bahas:
          "Di saku dalam ada sesuatu, dan pria itu berkata “that's my bus pass!”. Kartu bus termasuk “transit pass”.",
        kenapaSalah: [
          "Kunci tidak disebut.",
          "",
          "Struk tidak disebut.",
          "Uang hanya disebut sebagai biaya, bukan isi sakunya.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation with three speakers",
    audio: "p3-09.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "The bazaar's only ten days away. Are people still bringing things for us to sell?",
      },
      {
        oleh: "Man",
        teks: "Every day! The back room's full of books and toys. What bothers me is that only six people have offered to work that Saturday.",
      },
      {
        oleh: "Man 2",
        teks: "That bothers me as well. We had fifteen last year, and nobody even got a lunch break.",
      },
      {
        oleh: "Woman",
        teks: "I'll ask the college. Their students helped us clean up the park in April. What else?",
      },
      {
        oleh: "Man 2",
        teks: "The things nobody buys. Last year they sat in my garage for months.",
      },
      {
        oleh: "Woman",
        teks: "Not this time, Omar. The shelter on Pike Street is sending a van at five that day to take whatever's left. Now, these signs just came from the printer. Could you hang some in shop windows downtown?",
      },
      {
        oleh: "Man 2",
        teks: "Sure, on my way home.",
      },
    ],
    soal: [
      {
        no: 56,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What are the men concerned about?",
        audio: "q56.mp3",
        pilihan: [
          "How many people will help",
          "How many people will come",
          "How much money will be raised",
          "What the weather will be like",
        ],
        bahas:
          "Seorang pria khawatir karena “only six people have offered to work”, dan pria satunya berkata “That bothers me as well”. Jadi mereka kekurangan orang yang membantu.",
        kenapaSalah: [
          "",
          "Angka enam adalah orang yang mau bekerja, bukan jumlah pengunjung.",
          "Jumlah uang yang terkumpul tidak disebut.",
          "Cuaca tidak disebut.",
        ],
      },
      {
        no: 57,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What will happen at five o'clock on the day of the event?",
        audio: "q57.mp3",
        pilihan: [
          "Unsold items will be picked up.",
          "Some prices will be reduced.",
          "A prize winner will be announced.",
          "A meal will be served.",
        ],
        bahas:
          "Sebuah tempat penampungan “is sending a van at five that day to take whatever's left”. Artinya barang yang tidak laku akan diambil.",
        kenapaSalah: [
          "",
          "Penurunan harga tidak disebut.",
          "Hadiah atau pemenang tidak disebut.",
          "Makan siang hanya disebut dalam cerita tahun lalu.",
        ],
      },
      {
        no: 58,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the woman ask one of the men to do?",
        audio: "q58.mp3",
        pilihan: [
          "Set up some tables",
          "Put up some signs",
          "Clean up a park",
          "Pick up some books",
        ],
        bahas:
          "Wanita itu menunjukkan “these signs” lalu bertanya “Could you hang some in shop windows downtown?”. Jadi Omar diminta memasang tanda pengumuman.",
        kenapaSalah: [
          "Menata meja tidak disebut.",
          "",
          "Taman dibersihkan para mahasiswa bulan April.",
          "Buku-bukunya sudah ada di ruang belakang.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-10.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Dario, are we ready for Ms. Petrakis? She'll be here at eight tomorrow morning to make sure we're following all the state safety rules.",
      },
      {
        oleh: "Man",
        teks: "I think so. The crew repainted the yellow lines on the factory floor, and I tested the fire alarms myself.",
      },
      {
        oleh: "Woman",
        teks: "Excellent. She'll have questions about the equipment, too. Would you walk around with the two of us and answer them?",
      },
      {
        oleh: "Man",
        teks: "Renata set up most of those machines.",
      },
      {
        oleh: "Woman",
        teks: "Good point. Could you ask her to join us at eight, then?",
      },
      {
        oleh: "Man",
        teks: "Sure. One more thing. Last year we spent an hour hunting for everyone's training certificates while our visitor waited.",
      },
      {
        oleh: "Woman",
        teks: "I remember! I'll pull them out of the files before I leave today and put them all in one folder.",
      },
    ],
    soal: [
      {
        no: 59,
        kunci: 0,
        jenis: "Kesimpulan",
        tanya: "Who most likely is Ms. Petrakis?",
        audio: "q59.mp3",
        pilihan: [
          "A government official",
          "A prospective client",
          "An equipment technician",
          "A newly hired manager",
        ],
        bahas:
          "Ms. Petrakis datang “to make sure we're following all the state safety rules”. Memeriksa apakah pabrik mematuhi aturan negara bagian adalah tugas petugas pemerintah.",
        kenapaSalah: [
          "",
          "Dia datang untuk memeriksa aturan keselamatan, bukan untuk membeli.",
          "Dia akan bertanya tentang mesinnya, bukan memperbaikinya.",
          "Dia tamu yang memeriksa pabrik, bukan pimpinan baru.",
        ],
      },
      {
        no: 60,
        kunci: 3,
        jenis: "Maksud ucapan",
        tanya: 'Why does the man say, "Renata set up most of those machines"?',
        audio: "q60.mp3",
        pilihan: [
          "To praise a coworker's efforts",
          "To blame a coworker for a problem",
          "To report a coworker's progress",
          "To recommend a coworker for a task",
        ],
        bahas:
          "Pria itu diminta ikut berkeliling dan menjawab pertanyaan tentang mesin. Renata yang memasang mesinnya, jadi dia lebih cocok, dan wanita itu setuju: “Could you ask her to join us at eight, then?”.",
        kenapaSalah: [
          "Dia menjawab permintaan wanita itu, bukan sedang memuji hasil kerja.",
          "Tidak ada masalah pada mesinnya.",
          "Pemasangan mesinnya sudah selesai; kemajuan kerja tidak dibahas.",
          "",
        ],
      },
      {
        no: 61,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the woman say she will do before she leaves today?",
        audio: "q61.mp3",
        pilihan: [
          "Clean a work area",
          "Call a technician",
          "Gather some documents",
          "Post a work schedule",
        ],
        bahas:
          "Tentang “training certificates”, wanita itu berkata “I'll pull them out of the files … and put them all in one folder”. Jadi dia akan mengumpulkan dokumen.",
        kenapaSalah: [
          "Garis lantai sudah dicat; membersihkan tempat tidak disebut.",
          "Renata akan diajak oleh pria itu, bukan oleh wanita itu.",
          "",
          "Jadwal kerja tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation and schedule",
    audio: "p3-11.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Simone, you handle the room reservations, don't you? I'm showing the sales team how to use our new ordering system on Thursday, and I need somewhere to do it.",
      },
      {
        oleh: "Woman",
        teks: "Sure. What time?",
      },
      {
        oleh: "Man",
        teks: "From two to three. There'll be ten of us, counting me.",
      },
      {
        oleh: "Woman",
        teks: "Let me pull up the schedule. Here's one that's free then and big enough. I'll put your name on it.",
      },
      {
        oleh: "Man",
        teks: "Thanks. It has a screen, right? I want everyone to see each step.",
      },
      {
        oleh: "Woman",
        teks: "They all do. But the cables keep disappearing, so take one with you from the supply room. And I'm afraid you can't serve coffee. We just had new carpet put in.",
      },
      {
        oleh: "Man",
        teks: "That's fine. We'll only be there for an hour.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Meeting Rooms: Thursday" },
      {
        tipe: "tabel",
        kolom: ["Room", "Seats", "Reserved"],
        baris: [
          ["Birch", "6", "9:00 A.M.–10:00 A.M."],
          ["Cedar", "12", "1:00 P.M.–3:30 P.M."],
          ["Maple", "12", "9:00 A.M.–11:30 A.M."],
          ["Willow", "20", "1:00 P.M.–4:00 P.M."],
        ],
      },
    ],
    soal: [
      {
        no: 62,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What is the man planning to do on Thursday?",
        audio: "q62.mp3",
        pilihan: [
          "Interview a job applicant",
          "Meet with a client",
          "Present a budget",
          "Train some employees",
        ],
        bahas:
          "Pria itu berkata “I'm showing the sales team how to use our new ordering system”. Jadi dia akan melatih karyawan.",
        kenapaSalah: [
          "Pelamar kerja tidak disebut.",
          "Yang hadir tim penjualan sendiri, bukan klien.",
          "Anggaran tidak disebut.",
          "",
        ],
      },
      {
        no: 63,
        kunci: 2,
        jenis: "Grafik",
        tanya: "Look at the graphic. Which room will the man most likely use?",
        audio: "q63.mp3",
        pilihan: ["Birch", "Cedar", "Maple", "Willow"],
        bahas:
          "Dia butuh ruang “From two to three” untuk “ten of us”. Yang kosong pukul 2:00 sampai 3:00 dan cukup untuk 10 orang hanya Maple (12 kursi).",
        kenapaSalah: [
          "Kosong pukul 2:00, tetapi kursinya hanya 6.",
          "Kursinya cukup, tetapi dipakai sampai pukul 3:30.",
          "",
          "Kursinya cukup, tetapi dipakai sampai pukul 4:00.",
        ],
      },
      {
        no: 64,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the woman tell the man to do?",
        audio: "q64.mp3",
        pilihan: [
          "Arrive early",
          "Bring a cable",
          "Order some coffee",
          "Lock the door afterward",
        ],
        bahas:
          "Kabel di ruangan sering hilang, jadi wanita itu berkata “take one with you from the supply room”. Artinya dia harus membawa kabel.",
        kenapaSalah: [
          "Datang lebih awal tidak disebut.",
          "",
          "Kopi justru tidak boleh disajikan di sana.",
          "Mengunci pintu tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation and price list",
    audio: "p3-12.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi, is this Ridgeline Internet? My design company is leaving its old building and moving to Mill Street next month, so we'll need service there. I'm looking at your plans, and I was thinking of Standard.",
      },
      {
        oleh: "Man",
        teks: "That depends. How many devices will you have?",
      },
      {
        oleh: "Woman",
        teks: "There are six of us, and we each use a laptop and a phone. Oh, and we share one printer.",
      },
      {
        oleh: "Man",
        teks: "Then you can save some money. You won't need a plan that big.",
      },
      {
        oleh: "Woman",
        teks: "Wonderful. I'll follow your advice. How soon can you connect us?",
      },
      {
        oleh: "Man",
        teks: "Within a week. We'll have to drill a small hole in an outside wall, though, and some landlords won't allow it. Could you check with yours first?",
      },
      {
        oleh: "Woman",
        teks: "Of course. I'll phone her right now.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Ridgeline Internet: Office Plans" },
      {
        tipe: "tabel",
        kolom: ["Plan", "Number of devices", "Monthly price"],
        baris: [
          ["Starter", "Up to 15", "$45"],
          ["Standard", "Up to 30", "$60"],
          ["Plus", "Up to 60", "$85"],
          ["Premium", "Up to 100", "$120"],
        ],
      },
    ],
    soal: [
      {
        no: 65,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the woman say about her company?",
        audio: "q65.mp3",
        pilihan: [
          "It is hiring more staff.",
          "It is changing locations.",
          "It was founded recently.",
          "It has several offices.",
        ],
        bahas:
          "Perusahaannya “is leaving its old building and moving to Mill Street”. Jadi perusahaannya pindah tempat.",
        kenapaSalah: [
          "Karyawannya enam orang; penambahan tidak disebut.",
          "",
          "Yang baru tempatnya; waktu berdirinya tidak disebut.",
          "Kantor lamanya ditinggalkan, bukan ditambah cabang.",
        ],
      },
      {
        no: 66,
        kunci: 0,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. Which plan will the woman most likely choose?",
        audio: "q66.mp3",
        pilihan: ["Starter", "Standard", "Plus", "Premium"],
        bahas:
          "Enam orang masing-masing memakai “a laptop and a phone”, ditambah satu printer, jadi 13 perangkat. Itu cukup dengan Starter (sampai 15), dan pria itu berkata “You won't need a plan that big”.",
        kenapaSalah: [
          "",
          "Ini pilihan awalnya, tetapi terlalu besar untuk 13 perangkat.",
          "Untuk 60 perangkat, jauh di atas kebutuhannya.",
          "Ini paket terbesar, padahal perangkatnya hanya 13.",
        ],
      },
      {
        no: 67,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What will the woman most likely do next?",
        audio: "q67.mp3",
        pilihan: [
          "Measure a wall",
          "Sign a contract",
          "Contact a property owner",
          "Make a payment",
        ],
        bahas:
          "Dinding luar harus dilubangi, dan “some landlords won't allow it”. Wanita itu akan bertanya dulu ke pemilik gedung: “I'll phone her right now”.",
        kenapaSalah: [
          "Dindingnya akan dilubangi, tetapi tidak diminta diukur.",
          "Kontrak tidak disebut.",
          "",
          "Harga dibahas, tetapi dia belum diminta membayar.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation and price list",
    audio: "p3-13.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Whitcomb Art Museum, this is Jonas.",
      },
      {
        oleh: "Woman",
        teks: "Hello. I'm the president of the Fairmont Garden Club, and we'd like to see your flower paintings on May third.",
      },
      {
        oleh: "Man",
        teks: "What a nice idea! How many of you will there be?",
      },
      {
        oleh: "Woman",
        teks: "We've rented a bus with twenty-two seats, and every one of them is taken. Could someone show us around? Eleven o'clock would be ideal, because then we could have lunch in your café.",
      },
      {
        oleh: "Man",
        teks: "I'll arrange a guide for eleven. There's no extra charge for that. One thing, though. Our lockers are being replaced that week, and we don't allow backpacks in the galleries. It'd be best if people left theirs on the bus.",
      },
      {
        oleh: "Woman",
        teks: "That's no trouble. I'll tell everyone before we go. Do we pay when we arrive?",
      },
      {
        oleh: "Man",
        teks: "Yes, at the ticket window.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Whitcomb Art Museum: Admission" },
      {
        tipe: "tabel",
        kolom: ["Group size", "Price per person"],
        baris: [
          ["1–9 people", "$20"],
          ["10–24 people", "$16"],
          ["25–49 people", "$13"],
          ["50 or more people", "$10"],
        ],
      },
    ],
    soal: [
      {
        no: 68,
        kunci: 0,
        jenis: "Rincian",
        tanya: "Who will the woman bring to the museum?",
        audio: "q68.mp3",
        pilihan: [
          "Members of a club",
          "Employees of a company",
          "Students at a college",
          "Guests at a hotel",
        ],
        bahas:
          "Wanita itu memperkenalkan diri sebagai “president of the Fairmont Garden Club” dan berkata “we'd like to see your flower paintings”. Jadi dia datang bersama anggota klubnya.",
        kenapaSalah: [
          "",
          "“President” di sini ketua klub, bukan pimpinan perusahaan.",
          "Mahasiswa tidak disebut.",
          "Hotel tidak disebut.",
        ],
      },
      {
        no: 69,
        kunci: 1,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. How much will each person in the group pay?",
        audio: "q69.mp3",
        pilihan: ["$20", "$16", "$13", "$10"],
        bahas:
          "Busnya punya “twenty-two seats, and every one of them is taken”, jadi rombongannya 22 orang. Di daftar, 10–24 orang membayar $16 per orang.",
        kenapaSalah: [
          "Ini harga untuk paling banyak 9 orang.",
          "",
          "Harga ini baru berlaku mulai 25 orang.",
          "Harga ini baru berlaku mulai 50 orang.",
        ],
      },
      {
        no: 70,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the man suggest?",
        audio: "q70.mp3",
        pilihan: [
          "Eating before a tour",
          "Leaving bags on a bus",
          "Paying in advance",
          "Arriving before eleven",
        ],
        bahas:
          "Tas punggung tidak boleh masuk ruang pameran dan lokernya sedang diganti. Karena itu “It'd be best if people left theirs on the bus”.",
        kenapaSalah: [
          "Mereka justru ingin makan siang setelah tur.",
          "",
          "Pembayarannya di loket saat mereka tiba.",
          "Turnya pukul sebelas; datang lebih awal tidak disarankan.",
        ],
      },
    ],
  },
];

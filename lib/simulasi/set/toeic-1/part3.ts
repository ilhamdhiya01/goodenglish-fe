import type { RekamanToeic } from "@/lib/simulasi/toeic.types";

export const PART3: RekamanToeic[] = [
  {
    rujukan: "conversation",
    audio: "p3-01.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi, Tomas. Have you been up to the fourth floor yet? The ceiling in the big conference room was dripping all night, and the carpet is soaked.",
      },
      {
        oleh: "Man",
        teks: "Oh, no. I'm leading the budget meeting in there at ten. Is anything else open?",
      },
      {
        oleh: "Woman",
        teks: "Not until two o'clock. I've already checked the booking system.",
      },
      {
        oleh: "Man",
        teks: "Two is fine for me, but Ms. Okafor from the Denver office flies home at one thirty, and we can't decide anything without her.",
      },
      {
        oleh: "Woman",
        teks: "Then why not hold it tomorrow and have her join by video? There's a free room on the second floor all morning.",
      },
      {
        oleh: "Man",
        teks: "Good thinking. I'll write to everyone now and explain the change.",
      },
      {
        oleh: "Woman",
        teks: "Great. And I'll tell the maintenance crew they can start on the ceiling today.",
      },
    ],
    soal: [
      {
        no: 32,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What problem does the woman report?",
        audio: "q32.mp3",
        pilihan: [
          "A door will not open.",
          "A projector is broken.",
          "An elevator is out of service.",
          "A ceiling is leaking.",
        ],
        bahas:
          "Wanita itu berkata “The ceiling … was dripping all night” dan karpetnya “soaked” (basah kuyup). Artinya langit-langitnya bocor.",
        kenapaSalah: [
          "Tidak ada pintu yang disebut macet atau terkunci.",
          "Proyektor tidak disebut sama sekali.",
          "Lantai empat disebut, tetapi liftnya tidak.",
          "",
        ],
      },
      {
        no: 33,
        kunci: 2,
        jenis: "Rincian",
        tanya: "Why is two o'clock not a good time for the meeting?",
        audio: "q33.mp3",
        pilihan: [
          "The man has another appointment.",
          "All of the rooms are reserved.",
          "A colleague will be traveling.",
          "A report will not be ready.",
        ],
        bahas:
          "Ms. Okafor “flies home at one thirty”, padahal rapatnya butuh dia. Jadi pukul dua dia sudah dalam perjalanan.",
        kenapaSalah: [
          "Pria itu berkata “Two is fine for me”.",
          "Ruangan justru mulai kosong pukul dua.",
          "",
          "Tidak ada laporan yang disebut belum siap.",
        ],
      },
      {
        no: 34,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What will the man do next?",
        audio: "q34.mp3",
        pilihan: [
          "Call a maintenance crew",
          "Check a booking system",
          "Contact the participants",
          "Print a new agenda",
        ],
        bahas:
          "Pria itu berkata “I'll write to everyone now and explain the change”. Dia akan mengabari semua peserta rapat.",
        kenapaSalah: [
          "Yang akan menghubungi petugas perawatan adalah wanita itu.",
          "Wanita itu sudah memeriksanya sebelum percakapan ini.",
          "",
          "Mencetak agenda tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-02.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Thanks for calling Blue Kettle Catering. How can I help you?",
      },
      {
        oleh: "Man",
        teks: "Hi. My accounting firm is holding a workshop next Thursday, and we'd like lunch delivered for about thirty people.",
      },
      {
        oleh: "Woman",
        teks: "We'd be happy to do that. Our sandwich trays are popular, and so is our hot pasta buffet.",
      },
      {
        oleh: "Man",
        teks: "Sandwiches, please. There's nowhere in the room to plug in food warmers.",
      },
      {
        oleh: "Woman",
        teks: "That makes sense. Does anyone in your group avoid certain foods?",
      },
      {
        oleh: "Man",
        teks: "A few people don't eat meat, but I'm not sure how many. I'd have to ask around.",
      },
      {
        oleh: "Woman",
        teks: "Please do, and let me know by Monday. That's when we buy our ingredients. In the meantime, I'll e-mail you a price estimate so your manager can look it over.",
      },
    ],
    soal: [
      {
        no: 35,
        kunci: 1,
        jenis: "Rincian",
        tanya: "Where does the man work?",
        audio: "q35.mp3",
        pilihan: [
          "At a catering company",
          "At an accounting firm",
          "At a conference center",
          "At a software company",
        ],
        bahas:
          "Pria itu menyebut “My accounting firm is holding a workshop”. Jadi dia bekerja di kantor akuntan.",
        kenapaSalah: [
          "Yang bekerja di perusahaan katering adalah wanita itu.",
          "",
          "“Workshop” itu acara kantornya sendiri; gedung pertemuan tidak disebut.",
          "Perusahaan perangkat lunak tidak disebut.",
        ],
      },
      {
        no: 36,
        kunci: 3,
        jenis: "Kesimpulan",
        tanya: "Why does the man prefer the sandwiches?",
        audio: "q36.mp3",
        pilihan: [
          "They can be eaten during a session.",
          "They do not have to be put on plates.",
          "They come with meatless choices.",
          "They do not have to be kept warm.",
        ],
        bahas:
          "Di ruangannya “nowhere … to plug in food warmers”, jadi makanan panas tidak cocok. Roti lapis tidak perlu dihangatkan.",
        kenapaSalah: [
          "Makan sambil mengikuti acara tidak disebut.",
          "Piring tidak disebut sama sekali.",
          "Soal daging baru dibahas setelah dia memilih roti lapis.",
          "",
        ],
      },
      {
        no: 37,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the woman ask the man to do by Monday?",
        audio: "q37.mp3",
        pilihan: [
          "Make an advance payment",
          "Decide on a delivery time",
          "Ask about food restrictions",
          "Approve a final price",
        ],
        bahas:
          "Pria itu harus bertanya dulu berapa orang yang “don't eat meat”. Wanita itu menjawab “Please do, and let me know by Monday”.",
        kenapaSalah: [
          "Pembayaran di muka tidak diminta.",
          "Jam pengiriman tidak dibicarakan.",
          "",
          "Perkiraan harga akan dikirim, tetapi tanpa batas waktu persetujuan.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation with three speakers",
    audio: "p3-03.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Good morning, Leila. This is Marcus Hale, our new inventory clerk. It's his first day in the warehouse.",
      },
      {
        oleh: "Woman 2",
        teks: "Welcome, Marcus! I run the receiving area, so we'll be working together a lot.",
      },
      {
        oleh: "Man",
        teks: "Nice to meet you. At my last job we tracked everything on paper, so I'm a little nervous about your scanners.",
      },
      {
        oleh: "Woman 2",
        teks: "Don't be. I'll show you how they work this morning, and you'll have it down within an hour.",
      },
      {
        oleh: "Woman",
        teks: "Before that, though, he'll need safety boots. Nobody's allowed on the floor without them. Marcus, I'll walk you to the supply closet now so you can try some on.",
      },
      {
        oleh: "Man",
        teks: "Thanks. Should I fill out my payroll form first?",
      },
      {
        oleh: "Woman",
        teks: "That can wait until this afternoon. Leila, we'll be back in about fifteen minutes.",
      },
    ],
    soal: [
      {
        no: 38,
        kunci: 0,
        jenis: "Topik",
        tanya: "Why is the man at the warehouse?",
        audio: "q38.mp3",
        pilihan: [
          "He is starting a new job.",
          "He is making a delivery.",
          "He is training some employees.",
          "He is inspecting a work area.",
        ],
        bahas:
          "Marcus dikenalkan sebagai “our new inventory clerk”, dan ini “his first day”. Jadi dia baru mulai bekerja di sana.",
        kenapaSalah: [
          "",
          "Dia tidak membawa kiriman apa pun.",
          "Justru dia yang akan diajari.",
          "Dia pegawai baru, bukan pemeriksa.",
        ],
      },
      {
        no: 39,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What is the man worried about?",
        audio: "q39.mp3",
        pilihan: [
          "Operating some equipment",
          "Getting injured at work",
          "Completing some paperwork",
          "Remembering safety rules",
        ],
        bahas:
          "Dia “a little nervous about your scanners”, karena di tempat lamanya semua dicatat di kertas. Jadi yang dia khawatirkan adalah memakai alat pemindai.",
        kenapaSalah: [
          "",
          "Sepatu pelindung adalah aturan gudang, dan dia tidak berkata takut cedera.",
          "Dia hanya bertanya kapan formulirnya diisi, bukan khawatir.",
          "Aturan sepatu disebut salah satu wanita, bukan kekhawatiran pria itu.",
        ],
      },
      {
        no: 40,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What will the man do next?",
        audio: "q40.mp3",
        pilihan: [
          "Fill out a payroll form",
          "Watch a demonstration",
          "Get some protective footwear",
          "Unload a delivery truck",
        ],
        bahas:
          "Dia butuh “safety boots”, dan salah satu wanita berkata “I'll walk you to the supply closet now”. Jadi berikutnya dia mengambil sepatu pelindung.",
        kenapaSalah: [
          "Formulir itu “can wait until this afternoon”.",
          "Contoh pemakaian alat baru diberikan setelah sepatunya ada.",
          "",
          "Membongkar muatan truk tidak disebut.",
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
        teks: "Hello. Are you here to return something?",
      },
      {
        oleh: "Man",
        teks: "To exchange it, actually. I bought these running shoes on Saturday. They felt fine in the store, but after a long walk they were rubbing against my heels.",
      },
      {
        oleh: "Woman",
        teks: "I'm sorry to hear that. Do you have the receipt?",
      },
      {
        oleh: "Man",
        teks: "I can't find it, I'm afraid, but I'm a member of your rewards program.",
      },
      {
        oleh: "Woman",
        teks: "Then I can look it up. What's your phone number?",
      },
      {
        oleh: "Man",
        teks: "It's five five five, zero one four two.",
      },
      {
        oleh: "Woman",
        teks: "Here we are. We have the same shoe in a wider cut, though only in gray. It normally costs more, but it's marked down this week, so you won't owe anything. I'll bring out a pair for you to try.",
      },
    ],
    soal: [
      {
        no: 41,
        kunci: 1,
        jenis: "Rincian",
        tanya: "When did the man notice a problem with the shoes?",
        audio: "q41.mp3",
        pilihan: [
          "While trying them on",
          "After taking a long walk",
          "During a long shift at work",
          "While going for a run",
        ],
        bahas:
          "Pria itu berkata “after a long walk they were rubbing against my heels”. Masalahnya baru terasa setelah dia berjalan jauh.",
        kenapaSalah: [
          "Di toko sepatunya terasa baik-baik saja.",
          "",
          "Pekerjaannya tidak disebut dalam percakapan.",
          "Sepatunya memang sepatu lari, tetapi dia memakainya berjalan jauh.",
        ],
      },
      {
        no: 42,
        kunci: 1,
        jenis: "Rincian",
        tanya: "How does the woman find a record of the purchase?",
        audio: "q42.mp3",
        pilihan: [
          "By reading a receipt",
          "By using a phone number",
          "By scanning a membership card",
          "By checking a label on a box",
        ],
        bahas:
          "Wanita itu berkata “I can look it up. What's your phone number?”, lalu “Here we are”. Dia menemukannya lewat nomor telepon.",
        kenapaSalah: [
          "Pria itu tidak bisa menemukan struknya.",
          "",
          "Dia memang anggota, tetapi kartunya tidak dipindai.",
          "Kotak sepatunya tidak disebut.",
        ],
      },
      {
        no: 43,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the woman say about the gray shoes?",
        audio: "q43.mp3",
        pilihan: [
          "They arrived this week.",
          "They are the last pair.",
          "They are sold only online.",
          "They are currently on sale.",
        ],
        bahas:
          "Sepatu abu-abu itu “marked down this week”, artinya harganya sedang diturunkan.",
        kenapaSalah: [
          "“This week” menjelaskan potongan harganya, bukan kedatangannya.",
          "Hanya warnanya yang terbatas, jumlahnya tidak disebut.",
          "Dia akan mengambil sepasang di toko itu.",
          "",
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
        teks: "Good afternoon. I'm Dev, from Brightline Office Services. You called about a printer that keeps jamming?",
      },
      {
        oleh: "Woman",
        teks: "Yes, thanks for coming so quickly. It's been stopping every few pages, and we have invoices to send out today.",
      },
      {
        oleh: "Man",
        teks: "Let me open the back. Has anything changed recently?",
      },
      {
        oleh: "Woman",
        teks: "Well, we rolled it over here from the copy room yesterday so the sales team could use it.",
      },
      {
        oleh: "Man",
        teks: "That explains it. This roller has slipped out of place. I can push it back in right now.",
      },
      {
        oleh: "Woman",
        teks: "Wonderful. Is there anything we can do to keep this from happening again?",
      },
      {
        oleh: "Man",
        teks: "Your paper is awfully thin, and thin sheets tend to stick together. Once you finish this box, I'd switch to something heavier.",
      },
    ],
    soal: [
      {
        no: 44,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the woman say her office needs to do today?",
        audio: "q44.mp3",
        pilihan: [
          "Meet with a sales team",
          "Order some paper",
          "Bill some customers",
          "Empty a copy room",
        ],
        bahas:
          "Wanita itu berkata “we have invoices to send out today”. “Invoices” adalah tagihan, jadi kantornya harus menagih pelanggan hari ini.",
        kenapaSalah: [
          "Tim penjualan disebut karena memakai printernya, bukan untuk rapat.",
          "Kertas baru dibahas pria itu, dan tidak harus dibeli hari ini.",
          "",
          "Ruang fotokopi hanya tempat printernya sebelum dipindahkan.",
        ],
      },
      {
        no: 45,
        kunci: 3,
        jenis: "Rincian",
        tanya: "According to the woman, what happened yesterday?",
        audio: "q45.mp3",
        pilihan: [
          "A machine was cleaned.",
          "A machine was replaced.",
          "A machine was delivered.",
          "A machine was moved.",
        ],
        bahas:
          "Wanita itu berkata “we rolled it over here from the copy room yesterday”. Jadi printernya dipindahkan kemarin.",
        kenapaSalah: [
          "Membersihkan mesin tidak disebut.",
          "Printernya tetap sama, hanya tempatnya yang berubah.",
          "Printernya sudah ada di kantor itu, bukan barang kiriman.",
          "",
        ],
      },
      {
        no: 46,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the man recommend?",
        audio: "q46.mp3",
        pilihan: [
          "Cleaning a machine weekly",
          "Using thicker paper",
          "Printing fewer pages",
          "Ordering a spare part",
        ],
        bahas:
          "Kertasnya “awfully thin”, jadi pria itu menyarankan “switch to something heavier”, yaitu kertas yang lebih tebal.",
        kenapaSalah: [
          "Membersihkan mesin tidak disarankan.",
          "",
          "Dia tidak meminta mereka mengurangi cetakan.",
          "“Roller” cukup dipasang lagi, tidak perlu suku cadang.",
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
        teks: "Welcome to Larkspur Car Rental. Do you have a reservation?",
      },
      {
        oleh: "Woman",
        teks: "Yes, under Nakamura. I booked a compact car for three days. My flight landed two hours late, so I'm glad you're still open.",
      },
      {
        oleh: "Man",
        teks: "We're here until midnight. Unfortunately, our last compact went out an hour ago. I can give you a larger car at no extra charge.",
      },
      {
        oleh: "Woman",
        teks: "That's kind of you, but won't it burn a lot more gas? I'll be visiting clients all over the valley.",
      },
      {
        oleh: "Man",
        teks: "This model is a hybrid, so you shouldn't notice much difference.",
      },
      {
        oleh: "Woman",
        teks: "All right, I'll take it. Should I bring it back here on Thursday?",
      },
      {
        oleh: "Man",
        teks: "Yes, but please come in through the north gate. The main one will be closed for roadwork that day. Now, may I see your driver's license?",
      },
    ],
    soal: [
      {
        no: 47,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What problem does the man mention?",
        audio: "q47.mp3",
        pilihan: [
          "A type of car is not available.",
          "A reservation has the wrong date.",
          "A car has not been refueled.",
          "A car is being repaired.",
        ],
        bahas:
          "Pria itu berkata “our last compact went out an hour ago”. Mobil kecil yang dipesan wanita itu sudah habis.",
        kenapaSalah: [
          "",
          "Tanggal pesanannya tidak dipermasalahkan.",
          "Bensin disebut wanita itu karena boros atau tidaknya, bukan karena belum diisi.",
          "Mobil kecilnya sedang disewa orang lain, bukan diperbaiki.",
        ],
      },
      {
        no: 48,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What is the woman concerned about?",
        audio: "q48.mp3",
        pilihan: [
          "The amount of fuel needed",
          "The price of insurance",
          "The size of parking spaces",
          "The condition of the roads",
        ],
        bahas:
          "Dia bertanya “won't it burn a lot more gas?”. Dia khawatir mobil yang lebih besar menghabiskan lebih banyak bensin.",
        kenapaSalah: [
          "",
          "Asuransi tidak disebut.",
          "Tempat parkir tidak disebut.",
          "Perbaikan jalan disebut pria itu, bukan kekhawatiran wanita itu.",
        ],
      },
      {
        no: 49,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What should the woman do when she returns the car?",
        audio: "q49.mp3",
        pilihan: [
          "Fill up the tank",
          "Use a certain entrance",
          "Leave the keys in a box",
          "Show her driver's license",
        ],
        bahas:
          "Pria itu meminta “please come in through the north gate”, karena gerbang utama ditutup hari itu.",
        kenapaSalah: [
          "Dia tidak diminta mengisi bensin.",
          "",
          "Cara menyerahkan kunci tidak disebut.",
          "SIM diminta sekarang, bukan saat mobil dikembalikan.",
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
        teks: "Hi, Victor. I'm putting together the next issue for the staff, and I still have one empty page. Would you write something about your new testing lab?",
      },
      {
        oleh: "Man",
        teks: "Me? I'm an engineer. I've never been any good at writing.",
      },
      {
        oleh: "Woman",
        teks: "Paula said the same thing last spring. And people still tell me how much they enjoyed her story on the night shift.",
      },
      {
        oleh: "Man",
        teks: "Really? Well, I suppose I could try. How long should it be?",
      },
      {
        oleh: "Woman",
        teks: "Three hundred words is plenty, and I won't need it until the twentieth.",
      },
      {
        oleh: "Man",
        teks: "All right. Should I send pictures, too? The ones on my phone came out pretty dark.",
      },
      {
        oleh: "Woman",
        teks: "Don't worry about that. I'll stop by the lab tomorrow with my camera.",
      },
    ],
    soal: [
      {
        no: 50,
        kunci: 2,
        jenis: "Topik",
        tanya: "What are the speakers mainly discussing?",
        audio: "q50.mp3",
        pilihan: [
          "A training manual",
          "A sales brochure",
          "A staff newsletter",
          "A company Web site",
        ],
        bahas:
          "Wanita itu menyusun “the next issue for the staff” dan meminta tulisan untuk satu halaman kosong. “Issue” berarti terbitan, jadi ini buletin karyawan.",
        kenapaSalah: [
          "Yang diminta cerita tentang lab, bukan petunjuk kerja.",
          "Pembacanya karyawan sendiri, bukan calon pembeli.",
          "",
          "“Next issue” berarti terbitan berikutnya, bukan situs web.",
        ],
      },
      {
        no: 51,
        kunci: 0,
        jenis: "Maksud ucapan",
        tanya:
          'Why does the woman say, "Paula said the same thing last spring"?',
        audio: "q51.mp3",
        pilihan: [
          "To give the man confidence",
          "To criticize a coworker's idea",
          "To report a repeated complaint",
          "To support the man's opinion",
        ],
        bahas:
          "Pria itu merasa tidak pandai menulis. Paula dulu juga merasa begitu, tetapi orang-orang “enjoyed her story”. Jadi wanita itu meyakinkan dia bahwa dia juga bisa.",
        kenapaSalah: [
          "",
          "Tulisan Paula justru disukai banyak orang.",
          "Paula ragu pada kemampuannya, bukan mengeluhkan sesuatu.",
          "Dia tidak setuju bahwa pria itu tidak bisa menulis.",
        ],
      },
      {
        no: 52,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the woman say she will do?",
        audio: "q52.mp3",
        pilihan: [
          "Extend a deadline",
          "Take some photographs",
          "Check some facts",
          "Suggest a title",
        ],
        bahas:
          "Foto dari ponsel pria itu gelap, jadi wanita itu akan datang ke lab “with my camera”. Artinya dia sendiri yang akan memotret.",
        kenapaSalah: [
          "Tanggal dua puluh adalah batas awalnya, bukan perpanjangan.",
          "",
          "Memeriksa isi tulisan tidak disebut.",
          "Judul tulisan tidak dibahas.",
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
        teks: "Hello, Mr. Alvarez? This is Grace from Dr. Lindqvist's dental office. The doctor has to attend a training course on Thursday, so we can't see you then as planned. Could you come on Friday instead?",
      },
      {
        oleh: "Man",
        teks: "I'm giving a presentation that day. And all next week I'll be at our factory in Mexico.",
      },
      {
        oleh: "Woman",
        teks: "I see. Is the tooth still bothering you?",
      },
      {
        oleh: "Man",
        teks: "Only when I drink something cold, but I'd hoped to have it fixed before I leave.",
      },
      {
        oleh: "Woman",
        teks: "Of course. Well, people often cancel at the last minute. I could put your name on our waiting list and phone you if a time opens up.",
      },
      {
        oleh: "Man",
        teks: "Please do. I work just around the corner, so I can be there in ten minutes.",
      },
    ],
    soal: [
      {
        no: 53,
        kunci: 1,
        jenis: "Topik",
        tanya: "Why is the woman calling?",
        audio: "q53.mp3",
        pilihan: [
          "To confirm an appointment",
          "To change an appointment",
          "To offer an earlier appointment",
          "To follow up after an appointment",
        ],
        bahas:
          "Dokternya tidak ada hari Kamis, jadi wanita itu bertanya “Could you come on Friday instead?”. Dia ingin memindah jadwal janji.",
        kenapaSalah: [
          "Janji hari Kamis justru tidak bisa dilakukan.",
          "",
          "Hari Jumat yang ditawarkan lebih lambat dari hari Kamis.",
          "Janji yang dibicarakan belum berlangsung; dia menelepon untuk memindahnya.",
        ],
      },
      {
        no: 54,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What will the man do next week?",
        audio: "q54.mp3",
        pilihan: [
          "Attend a training course",
          "Give a presentation",
          "Start a new job",
          "Go on a business trip",
        ],
        bahas:
          "Pria itu berkata “all next week I'll be at our factory in Mexico”. Jadi dia pergi untuk urusan pekerjaan.",
        kenapaSalah: [
          "Yang ikut pelatihan adalah dokternya.",
          "Presentasinya hari Jumat minggu ini.",
          "Dia pergi ke pabrik perusahaannya, bukan pindah kerja.",
          "",
        ],
      },
      {
        no: 55,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the woman offer to do?",
        audio: "q55.mp3",
        pilihan: [
          "Send the man a reminder",
          "Refer the man to another office",
          "Add the man's name to a list",
          "Open the office early for the man",
        ],
        bahas:
          "Dia menawarkan “put your name on our waiting list”. Jadi nama pria itu dimasukkan ke daftar tunggu, lalu dia ditelepon kalau ada jadwal kosong.",
        kenapaSalah: [
          "Teleponnya untuk kabar jadwal kosong, bukan pengingat.",
          "Klinik lain tidak disebut.",
          "",
          "Jam buka kliniknya tidak diubah.",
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
        teks: "Thanks for coming. As you saw when you walked in, this space looks old, and we'd like to update it before summer. Guests keep telling us there's nowhere to sit while they wait for their rooms or a taxi.",
      },
      {
        oleh: "Man",
        teks: "We could take out that big fountain and put sofas along the window.",
      },
      {
        oleh: "Man 2",
        teks: "That's easy enough. My crew would also replace the floor, which takes about two weeks.",
      },
      {
        oleh: "Woman",
        teks: "Two weeks? But people have to get to the front desk to check in.",
      },
      {
        oleh: "Man 2",
        teks: "They still could. We'd finish one half first and keep the other half open.",
      },
      {
        oleh: "Man",
        teks: "That's what I'd do, too. It worked well at the last hotel we did together.",
      },
      {
        oleh: "Woman",
        teks: "All right. Could you send me a written estimate by Friday?",
      },
    ],
    soal: [
      {
        no: 56,
        kunci: 2,
        jenis: "Kesimpulan",
        tanya: "What area do the speakers want to renovate?",
        audio: "q56.mp3",
        pilihan: [
          "The restaurant",
          "The banquet hall",
          "The lobby",
          "The coffee shop",
        ],
        bahas:
          "Tempat itu terlihat “when you walked in”, ada “front desk”, dan tamu menunggu kamar atau taksi di sana. Itu lobi hotel.",
        kenapaSalah: [
          "Tamu di sana menunggu kamar atau taksi, bukan makan.",
          "Pesta atau acara besar tidak disebut.",
          "",
          "Di sana ada “front desk” untuk “check in”, bukan tempat minum kopi.",
        ],
      },
      {
        no: 57,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What do guests complain about?",
        audio: "q57.mp3",
        pilihan: [
          "A lack of seating",
          "Poor lighting",
          "Loud music",
          "Worn carpets",
        ],
        bahas:
          "Kata wanita itu, tamu sering bilang “there's nowhere to sit”. Artinya tempat duduknya kurang.",
        kenapaSalah: [
          "",
          "Pencahayaan tidak disebut.",
          "Suara atau musik tidak disebut.",
          "Lantainya akan diganti, tetapi tamu tidak mengeluhkannya.",
        ],
      },
      {
        no: 58,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What do the men recommend?",
        audio: "q58.mp3",
        pilihan: [
          "Doing the work in two stages",
          "Doing the noisy work at night",
          "Closing the area for two weeks",
          "Waiting until the summer is over",
        ],
        bahas:
          "Seorang pria mengusulkan “finish one half first and keep the other half open”, dan pria satunya setuju: “That's what I'd do, too”.",
        kenapaSalah: [
          "",
          "Bekerja pada malam hari tidak disebut.",
          "Pekerjaannya memang dua minggu, tetapi separuh tempatnya tetap dibuka.",
          "Wanita itu ingin selesai sebelum musim panas, dan para pria tidak menyarankan menunggu.",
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
        teks: "Hi, Rahul. All the other budget reports are in, but I don't see yours.",
      },
      {
        oleh: "Man",
        teks: "I know, and I'm sorry. The Boston branch hasn't told us what it spent on travel, so I can't work out the totals.",
      },
      {
        oleh: "Woman",
        teks: "When do you expect to hear from them?",
      },
      {
        oleh: "Man",
        teks: "By five today. I could stay and finish it tonight, but it might be close to midnight.",
      },
      {
        oleh: "Woman",
        teks: "The building closes at nine.",
      },
      {
        oleh: "Man",
        teks: "Oh, I forgot about that. Then I'll come in early tomorrow and have it on your desk by eight thirty.",
      },
      {
        oleh: "Woman",
        teks: "That's fine. The directors don't meet until ten. One more thing. Last year they had trouble following all those columns of numbers. Could you put in a simple graph that shows how our spending has changed?",
      },
    ],
    soal: [
      {
        no: 59,
        kunci: 1,
        jenis: "Rincian",
        tanya: "Why is the man's report late?",
        audio: "q59.mp3",
        pilihan: [
          "He was away on a business trip.",
          "Some figures have not arrived.",
          "Some totals had to be corrected.",
          "He was busy with another project.",
        ],
        bahas:
          "Cabang Boston “hasn't told us what it spent on travel”, jadi totalnya belum bisa dihitung. Masih ada angka yang belum diterima.",
        kenapaSalah: [
          "“Travel” di sini biaya perjalanan cabang Boston, bukan perjalanan pria itu.",
          "",
          "Totalnya belum bisa dihitung, bukan salah hitung.",
          "Pekerjaan lain tidak disebut.",
        ],
      },
      {
        no: 60,
        kunci: 3,
        jenis: "Maksud ucapan",
        tanya:
          'What does the woman mean when she says, "The building closes at nine"?',
        audio: "q60.mp3",
        pilihan: [
          "The man still has enough time.",
          "The man should ask for a key.",
          "The man ought to leave now.",
          "The man's plan will not work.",
        ],
        bahas:
          "Pria itu menawarkan lembur sampai “close to midnight”, padahal gedungnya tutup pukul sembilan. Jadi rencananya tidak bisa dijalankan, dan dia memilih datang lebih pagi besok.",
        kenapaSalah: [
          "Dia butuh waktu sampai hampir tengah malam, jadi tidak cukup.",
          "Kunci tidak dibahas, dan pria itu memilih datang besok pagi.",
          "Pria itu masih menunggu data sampai pukul lima.",
          "",
        ],
      },
      {
        no: 61,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the woman ask the man to add?",
        audio: "q61.mp3",
        pilihan: ["A summary", "A list of vendors", "A signature", "A chart"],
        bahas:
          "Dia meminta “put in a simple graph” supaya perubahan pengeluaran mudah dilihat. “Graph” sama dengan “chart”.",
        kenapaSalah: [
          "Ringkasan tertulis tidak diminta.",
          "Daftar pemasok tidak disebut.",
          "Tanda tangan tidak disebut.",
          "",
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
        teks: "Fatima, are you ready for Weston tomorrow? The client wants to walk us through the place where the new store will be built.",
      },
      {
        oleh: "Woman",
        teks: "Almost. Which train are we catching?",
      },
      {
        oleh: "Man",
        teks: "I was thinking of the one at eight fifty.",
      },
      {
        oleh: "Woman",
        teks: "Could we leave a little later? I have to pick up the floor plans at the main office first, and it doesn't open until eight thirty.",
      },
      {
        oleh: "Man",
        teks: "No problem. Let's take the next one instead, then. We'd still get there before noon, so we can have a quick lunch before the tour.",
      },
      {
        oleh: "Woman",
        teks: "That would be great. Do we need to reserve seats?",
      },
      {
        oleh: "Man",
        teks: "Yes, the morning trains fill up. I'll pay for both of us online tonight, and the company can pay me back.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Morning Trains to Weston" },
      {
        tipe: "tabel",
        kolom: ["Train", "Departs", "Arrives"],
        baris: [
          ["Train 210", "7:15 A.M.", "9:35 A.M."],
          ["Train 214", "8:05 A.M.", "10:25 A.M."],
          ["Train 218", "8:50 A.M.", "11:10 A.M."],
          ["Train 222", "9:30 A.M.", "11:50 A.M."],
        ],
      },
    ],
    soal: [
      {
        no: 62,
        kunci: 1,
        jenis: "Topik",
        tanya: "What is the purpose of the trip?",
        audio: "q62.mp3",
        pilihan: [
          "To attend a conference",
          "To see a building site",
          "To interview a job candidate",
          "To train some store employees",
        ],
        bahas:
          "Klien ingin mengajak mereka melihat “the place where the new store will be built”. Itu lokasi pembangunan.",
        kenapaSalah: [
          "Konferensi tidak disebut.",
          "",
          "Tidak ada pelamar kerja yang akan ditemui.",
          "Tokonya belum dibangun, jadi belum ada pegawainya.",
        ],
      },
      {
        no: 63,
        kunci: 3,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. Which train will the speakers most likely take?",
        audio: "q63.mp3",
        pilihan: ["Train 210", "Train 214", "Train 218", "Train 222"],
        bahas:
          "Rencana awalnya kereta pukul 8:50, lalu diganti “the next one”. Di jadwal, kereta sesudah 8:50 berangkat 9:30, yaitu Train 222.",
        kenapaSalah: [
          "Kereta ini berangkat sebelum kantor pusat buka.",
          "Kereta ini juga terlalu pagi untuk wanita itu.",
          "Ini rencana awal yang kemudian diganti.",
          "",
        ],
      },
      {
        no: 64,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the man offer to do?",
        audio: "q64.mp3",
        pilihan: [
          "Make an online purchase",
          "Pick up some documents",
          "Drive the woman to the station",
          "Tell a client when they will arrive",
        ],
        bahas:
          "Soal tempat duduk kereta, pria itu berkata “I'll pay for both of us online tonight”. Jadi dia akan membelinya lewat internet.",
        kenapaSalah: [
          "",
          "Yang mengambil denah adalah wanita itu.",
          "Cara mereka pergi ke stasiun tidak dibicarakan.",
          "Dia menyebut klien, tetapi tidak menawarkan untuk menghubunginya.",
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
        teks: "Cobalt Print Shop, Ingrid speaking.",
      },
      {
        oleh: "Man",
        teks: "Hello, this is Samuel from Fernway. We sell plants and garden tools, and we need brochures for our spring sale.",
      },
      {
        oleh: "Woman",
        teks: "Certainly. Do you have our price list?",
      },
      {
        oleh: "Man",
        teks: "Yes, I'm looking at it now. Last year we ordered two hundred fifty, but they were gone in one weekend. I'd like twice as many this time.",
      },
      {
        oleh: "Woman",
        teks: "Good idea. Would black and white be all right? It's quite a bit cheaper.",
      },
      {
        oleh: "Man",
        teks: "I don't think so. They're full of flower photos, and those need color.",
      },
      {
        oleh: "Woman",
        teks: "I agree. Your file came through this morning, so I'll run off a single copy today. Could you stop by tomorrow and make sure everything looks right before we print the rest?",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Cobalt Print Shop: Brochure Prices" },
      {
        tipe: "tabel",
        kolom: ["Quantity", "Black and white", "Color"],
        baris: [
          ["100", "$40", "$65"],
          ["250", "$75", "$130"],
          ["500", "$120", "$210"],
          ["1,000", "$190", "$350"],
        ],
      },
    ],
    soal: [
      {
        no: 65,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the man's company sell?",
        audio: "q65.mp3",
        pilihan: [
          "Furniture",
          "Sports equipment",
          "Garden supplies",
          "Children's clothing",
        ],
        bahas:
          "Pria itu berkata “We sell plants and garden tools”. Jadi perusahaannya menjual perlengkapan kebun.",
        kenapaSalah: [
          "Perabot tidak disebut.",
          "Alat olahraga tidak disebut.",
          "",
          "Pakaian anak tidak disebut.",
        ],
      },
      {
        no: 66,
        kunci: 2,
        jenis: "Grafik",
        tanya: "Look at the graphic. How much will the man's order cost?",
        audio: "q66.mp3",
        pilihan: ["$120", "$130", "$210", "$350"],
        bahas:
          "Tahun lalu 250 lembar, sekarang “twice as many”, jadi 500. Fotonya “need color”, dan harga 500 lembar berwarna adalah $210.",
        kenapaSalah: [
          "Ini harga 500 lembar hitam putih, padahal dia mau berwarna.",
          "Ini harga 250 lembar berwarna, jumlah pesanan tahun lalu.",
          "",
          "Ini harga 1.000 lembar berwarna, empat kali pesanan lama.",
        ],
      },
      {
        no: 67,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What is the man asked to do tomorrow?",
        audio: "q67.mp3",
        pilihan: [
          "Visit the print shop",
          "Send a design file",
          "Confirm a quantity",
          "Choose a delivery date",
        ],
        bahas:
          "Wanita itu bertanya “Could you stop by tomorrow”, supaya dia bisa melihat satu contoh cetakan dulu. “Stop by” artinya mampir, jadi dia diminta datang ke percetakan.",
        kenapaSalah: [
          "",
          "File-nya sudah diterima pagi ini.",
          "Jumlahnya sudah dia sebutkan di telepon ini.",
          "Tanggal pengiriman tidak dibicarakan.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation and seating chart",
    audio: "p3-13.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Thank you for calling the Copper Lantern. How can I help you?",
      },
      {
        oleh: "Man",
        teks: "I'd like to book a dinner for October ninth. Our office manager will stop working that week after thirty years with us, and we want to thank her.",
      },
      {
        oleh: "Woman",
        teks: "How nice! How many guests should I expect?",
      },
      {
        oleh: "Man",
        teks: "It was going to be fourteen, but three people from our Toronto branch have just decided to join us.",
      },
      {
        oleh: "Woman",
        teks: "All right. And would you like to eat outside?",
      },
      {
        oleh: "Man",
        teks: "No, it'll be too cold by then. Also, a few of us are giving short speeches. Will everyone be able to hear?",
      },
      {
        oleh: "Woman",
        teks: "Don't worry. We have a microphone and speakers you can borrow for free. Let me find an area that's big enough for your group.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "The Copper Lantern: Group Seating" },
      {
        tipe: "tabel",
        kolom: ["Area", "Maximum number of guests"],
        baris: [
          ["Front Window", "8"],
          ["Fireplace Room", "14"],
          ["Garden Patio", "30"],
          ["Upstairs Room", "20"],
        ],
      },
    ],
    soal: [
      {
        no: 68,
        kunci: 1,
        jenis: "Kesimpulan",
        tanya: "What type of event is the man planning?",
        audio: "q68.mp3",
        pilihan: [
          "A birthday party",
          "A retirement dinner",
          "A client dinner",
          "An awards ceremony",
        ],
        bahas:
          "Manajer kantornya “will stop working … after thirty years with us”, dan mereka ingin berterima kasih. Itu makan malam untuk orang yang pensiun.",
        kenapaSalah: [
          "“Thirty years” adalah lama bekerja, bukan umur.",
          "",
          "Tamunya rekan kerja sendiri, bukan klien.",
          "Tidak ada penghargaan yang dibagikan.",
        ],
      },
      {
        no: 69,
        kunci: 3,
        jenis: "Grafik",
        tanya:
          "Look at the graphic. Where will the man's group most likely sit?",
        audio: "q69.mp3",
        pilihan: [
          "Front Window",
          "Fireplace Room",
          "Garden Patio",
          "Upstairs Room",
        ],
        bahas:
          "Tamunya 14 ditambah 3, jadi 17 orang, dan mereka tidak mau makan di luar. Area dalam ruangan yang cukup hanya Upstairs Room (20 orang).",
        kenapaSalah: [
          "Area ini hanya muat 8 orang.",
          "Muat 14 orang, padahal tamunya sekarang 17.",
          "Cukup besar, tetapi letaknya di luar.",
          "",
        ],
      },
      {
        no: 70,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the woman say the man can use?",
        audio: "q70.mp3",
        pilihan: [
          "Some sound equipment",
          "A slide projector",
          "A group discount",
          "Some parking spaces",
        ],
        bahas:
          "Wanita itu menawarkan “a microphone and speakers you can borrow for free”. Itu peralatan suara.",
        kenapaSalah: [
          "",
          "Yang dipinjamkan mikrofon dan pengeras suara, bukan proyektor.",
          "Yang gratis adalah pinjaman alatnya, bukan potongan harga.",
          "Tempat parkir tidak disebut.",
        ],
      },
    ],
  },
];

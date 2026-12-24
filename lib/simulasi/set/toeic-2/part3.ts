import type { RekamanToeic } from "@/lib/simulasi/toeic.types";

export const PART3: RekamanToeic[] = [
  {
    rujukan: "conversation",
    audio: "p3-01.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hello, this is Olga Brennan at Stanhope Insurance. The air conditioner on our second floor is running, but all it blows out is warm air. It's almost ninety degrees up here.",
      },
      {
        oleh: "Man",
        teks: "That sounds uncomfortable. I could send a technician on Wednesday, first thing in the morning.",
      },
      {
        oleh: "Woman",
        teks: "Wednesday's difficult. We're showing some important customers around all day, and I don't want ladders and tools everywhere.",
      },
      {
        oleh: "Man",
        teks: "Then how about tomorrow at four? The job usually takes about two hours.",
      },
      {
        oleh: "Woman",
        teks: "That works. I'll be here until seven, so I can let the technician in and lock up afterward.",
      },
      {
        oleh: "Man",
        teks: "Good. There's one more thing. He'll need room for a tall ladder, so if there are desks or cabinets under the unit, please have them pushed aside before he arrives.",
      },
    ],
    soal: [
      {
        no: 32,
        kunci: 1,
        jenis: "Topik",
        tanya: "Why is the woman calling?",
        audio: "q32.mp3",
        pilihan: [
          "To report a plumbing problem",
          "To report a cooling problem",
          "To report a lighting problem",
          "To report a printing problem",
        ],
        bahas:
          "AC di kantornya menyala, tetapi “all it blows out is warm air”. Jadi dia melaporkan pendingin ruangan yang tidak dingin.",
        kenapaSalah: [
          "Pipa atau air tidak disebut.",
          "",
          "Lampu tidak disebut.",
          "Yang bermasalah AC, bukan mesin cetak.",
        ],
      },
      {
        no: 33,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the woman say will happen on Wednesday?",
        audio: "q33.mp3",
        pilihan: [
          "Some equipment will be delivered.",
          "Some employees will be trained.",
          "The office will be inspected.",
          "Some clients will visit the office.",
        ],
        bahas:
          "Wanita itu berkata “We're showing some important customers around all day”. Jadi hari Rabu ada pelanggan yang datang ke kantornya.",
        kenapaSalah: [
          "Tidak ada kiriman alat yang disebut.",
          "Pelatihan karyawan tidak disebut.",
          "Yang datang pelanggan, bukan petugas pemeriksa.",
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
          "Check a warranty",
          "Sign a work order",
          "Turn off a machine",
          "Move some furniture",
        ],
        bahas:
          "Teknisinya butuh tempat untuk tangga, jadi meja atau lemari di bawah AC harus “pushed aside”. Artinya perabotnya digeser.",
        kenapaSalah: [
          "Garansi tidak disebut.",
          "Tidak ada surat yang harus ditandatangani.",
          "Dia tidak meminta AC-nya dimatikan.",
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
        teks: "Are you finding everything all right?",
      },
      {
        oleh: "Woman",
        teks: "Not quite. I've signed up for an evening bookkeeping class, and we're supposed to bring our own laptops. I have a desktop computer at home, but I can't carry that on the bus.",
      },
      {
        oleh: "Man",
        teks: "No, you can't! Well, if you don't mind a used one, this silver model was traded in last month. It's three years old, but our technician put in a brand-new battery.",
      },
      {
        oleh: "Woman",
        teks: "That's good to know. What if something goes wrong with it?",
      },
      {
        oleh: "Man",
        teks: "All our used computers are covered for ninety days. Just bring it back and we'll fix it for free.",
      },
      {
        oleh: "Woman",
        teks: "That sounds fair. Before I decide, could I type on it for a few minutes? Some keyboards hurt my hands.",
      },
      {
        oleh: "Man",
        teks: "Of course. I'll plug it in for you.",
      },
    ],
    soal: [
      {
        no: 35,
        kunci: 0,
        jenis: "Rincian",
        tanya: "Why does the woman need a laptop?",
        audio: "q35.mp3",
        pilihan: [
          "She is taking a course.",
          "She travels for her job.",
          "She is opening a business.",
          "Her old computer is broken.",
        ],
        bahas:
          "Wanita itu “signed up for an evening bookkeeping class”, dan pesertanya harus membawa laptop sendiri. Jadi laptopnya untuk ikut kursus.",
        kenapaSalah: [
          "",
          "Dia naik bus ke kursus, bukan bepergian untuk kerja.",
          "Pembukuan adalah pelajaran kursusnya; dia tidak menyebut usaha sendiri.",
          "Komputer di rumahnya tidak rusak, hanya tidak bisa dibawa.",
        ],
      },
      {
        no: 36,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the man say about the silver laptop?",
        audio: "q36.mp3",
        pilihan: [
          "It is covered for three years.",
          "It was made last month.",
          "One of its parts is new.",
          "Its price has been reduced.",
        ],
        bahas:
          "Laptop itu bekas, tetapi teknisinya sudah “put in a brand-new battery”. Jadi salah satu bagiannya, yaitu baterainya, baru.",
        kenapaSalah: [
          "Tiga tahun itu umurnya; garansinya sembilan puluh hari.",
          "Bulan lalu laptop itu diterima toko, bukan dibuat.",
          "",
          "Potongan harga tidak disebut.",
        ],
      },
      {
        no: 37,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What will the woman most likely do next?",
        audio: "q37.mp3",
        pilihan: [
          "Test the battery",
          "Test the keyboard",
          "Test the screen",
          "Test the speakers",
        ],
        bahas:
          "Sebelum memutuskan, dia bertanya “could I type on it for a few minutes?”, dan pria itu setuju. Jadi dia akan mencoba papan ketiknya dulu.",
        kenapaSalah: [
          "Baterainya memang baru, tetapi dia tidak minta mencobanya.",
          "",
          "Layar laptopnya tidak dibicarakan.",
          "Pengeras suara tidak disebut.",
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
        teks: "All right, we've got sixty people coming, counting everyone's kids. Should we have it at Miller Park again?",
      },
      {
        oleh: "Woman",
        teks: "I'd rather not. Remember last July? It poured, and we all ended up eating burgers in our cars.",
      },
      {
        oleh: "Woman 2",
        teks: "That was awful. Have you two seen Fenton Farm? They rent out an old barn next to the field, so there'd be a roof over the tables if the weather turned bad.",
      },
      {
        oleh: "Woman",
        teks: "I love that idea. A barn would solve everything.",
      },
      {
        oleh: "Man",
        teks: "It's forty minutes from the office, though, and some people on our team don't drive.",
      },
      {
        oleh: "Woman 2",
        teks: "Couldn't we rent a bus? There's money left in the budget.",
      },
      {
        oleh: "Man",
        teks: "I suppose so. I'll call a few bus companies this afternoon and see what they charge.",
      },
    ],
    soal: [
      {
        no: 38,
        kunci: 1,
        jenis: "Kesimpulan",
        tanya: "What are the speakers most likely planning?",
        audio: "q38.mp3",
        pilihan: [
          "A family reunion",
          "A staff party",
          "A school field trip",
          "A wedding reception",
        ],
        bahas:
          "Jaraknya dihitung “from the office”, dan yang ikut “people on our team” bersama anak-anaknya. Jadi itu acara kumpul karyawan.",
        kenapaSalah: [
          "Yang ikut rekan satu tim dari kantor, bukan keluarga besar.",
          "",
          "Anak-anak ikut orang tuanya; sekolah tidak disebut.",
          "Pengantin atau pernikahan tidak disebut.",
        ],
      },
      {
        no: 39,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What do the women like about Fenton Farm?",
        audio: "q39.mp3",
        pilihan: [
          "It has an indoor space.",
          "It has animals to see.",
          "It has plenty of parking.",
          "It has fresh local food.",
        ],
        bahas:
          "Di sana ada “an old barn” (lumbung), jadi ada “a roof over the tables” kalau cuaca buruk. Artinya ada tempat di dalam bangunan. Wanita satunya setuju: “I love that idea”.",
        kenapaSalah: [
          "",
          "Hewan di sana tidak disebut.",
          "Tempat parkir tidak disebut; yang dibahas justru orang yang tidak menyetir.",
          "Makanan hanya disebut dalam cerita tahun lalu.",
        ],
      },
      {
        no: 40,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the man say he will do this afternoon?",
        audio: "q40.mp3",
        pilihan: [
          "Look into transportation",
          "Choose a menu",
          "Send out invitations",
          "Visit a possible site",
        ],
        bahas:
          "Pria itu akan “call a few bus companies” dan menanyakan biayanya. Jadi dia mencari informasi tentang kendaraan.",
        kenapaSalah: [
          "",
          "Makanan hanya disebut dalam cerita tahun lalu.",
          "Undangan tidak disebut.",
          "Dia akan menelepon, bukan mendatangi tempatnya.",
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
        teks: "Aldergate Hotel, front desk. This is Mina. How may I help you?",
      },
      {
        oleh: "Man",
        teks: "Hi. My name's Kofi Mensah. I checked out this morning, and now I can't find a gray folder. It has two signed contracts in it. I probably left it on the desk in room three fifteen.",
      },
      {
        oleh: "Woman",
        teks: "Let me check. No, housekeeping didn't turn in anything from that room. But one of our servers brought us a gray folder after breakfast. It was under one of their tables.",
      },
      {
        oleh: "Man",
        teks: "That's it! What a relief. I'm already at the airport, so I can't come back for it.",
      },
      {
        oleh: "Woman",
        teks: "We could mail it to your office tomorrow.",
      },
      {
        oleh: "Man",
        teks: "Thanks, but Julia Brandt from my company is staying there until Friday. Could you give it to her instead?",
      },
      {
        oleh: "Woman",
        teks: "Certainly.",
      },
    ],
    soal: [
      {
        no: 41,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What did the man leave at the hotel?",
        audio: "q41.mp3",
        pilihan: [
          "Some clothing",
          "Some medicine",
          "Some jewelry",
          "Some documents",
        ],
        bahas:
          "Pria itu mencari “a gray folder” yang berisi “two signed contracts”. Kontrak termasuk dokumen.",
        kenapaSalah: [
          "Pakaian tidak disebut.",
          "Obat tidak disebut.",
          "Perhiasan tidak disebut.",
          "",
        ],
      },
      {
        no: 42,
        kunci: 1,
        jenis: "Kesimpulan",
        tanya: "Where was the item most likely found?",
        audio: "q42.mp3",
        pilihan: [
          "In a guest room",
          "In a dining area",
          "In a meeting room",
          "In a parking garage",
        ],
        bahas:
          "Map itu diserahkan oleh “one of our servers” (pelayan) setelah sarapan, dan letaknya “under one of their tables”. Jadi ditemukan di tempat makan.",
        kenapaSalah: [
          "Ini dugaan pria itu, tetapi petugas kamar tidak menemukan apa-apa.",
          "",
          "Ruang rapat tidak disebut.",
          "Tempat parkir tidak disebut.",
        ],
      },
      {
        no: 43,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the man want the woman to do with the item?",
        audio: "q43.mp3",
        pilihan: [
          "Mail it to his office",
          "Keep it until his next stay",
          "Have it taken to the airport",
          "Hand it to his coworker",
        ],
        bahas:
          "Julia Brandt “from my company” masih menginap di sana, dan pria itu bertanya “Could you give it to her instead?”. Jadi mapnya dititipkan ke rekan kerjanya.",
        kenapaSalah: [
          "Ini tawaran wanita itu, tetapi dia memilih cara lain.",
          "Dia tidak menyebut akan menginap lagi.",
          "Dia di bandara, tetapi tidak minta mapnya diantar ke sana.",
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
        teks: "Adriana, do you have a second? Corley Toys just called. They were expecting eight hundred boxes from us on Monday. Now they want twelve hundred.",
      },
      {
        oleh: "Woman",
        teks: "By the same day? The packing line is already running at full speed.",
      },
      {
        oleh: "Man",
        teks: "I know. That's why I'm asking people to put in some extra hours. Could you work this Saturday?",
      },
      {
        oleh: "Woman",
        teks: "Normally I would, but my daughter's getting married that afternoon.",
      },
      {
        oleh: "Man",
        teks: "Oh, congratulations! Then you certainly can't be here.",
      },
      {
        oleh: "Woman",
        teks: "I could stay late on Thursday and Friday, though, if that would help.",
      },
      {
        oleh: "Man",
        teks: "It would help a lot. Plan on finishing around nine both nights. You'll get the overtime rate, of course, and I'm having dinner brought in so nobody has to work hungry.",
      },
    ],
    soal: [
      {
        no: 44,
        kunci: 3,
        jenis: "Rincian",
        tanya: "Why does the man need employees to work extra hours?",
        audio: "q44.mp3",
        pilihan: [
          "Some workers are out sick.",
          "A machine stopped working.",
          "Some materials arrived late.",
          "A customer changed an order.",
        ],
        bahas:
          "Corley Toys tadinya memesan delapan ratus kotak, lalu “Now they want twelve hundred”. Pesanannya bertambah, jadi perlu lembur.",
        kenapaSalah: [
          "Tidak ada karyawan yang disebut sakit.",
          "Bagian pengemasan justru berjalan “at full speed”.",
          "Bahan yang terlambat tidak disebut.",
          "",
        ],
      },
      {
        no: 45,
        kunci: 0,
        jenis: "Rincian",
        tanya: "Why is the woman unable to work on Saturday?",
        audio: "q45.mp3",
        pilihan: [
          "She has a family event.",
          "She has a medical appointment.",
          "She has a class to attend.",
          "She has a second job.",
        ],
        bahas:
          "Wanita itu berkata “my daughter's getting married that afternoon”. Pernikahan anaknya adalah acara keluarga.",
        kenapaSalah: [
          "",
          "Janji dengan dokter tidak disebut.",
          "Kelas atau kursus tidak disebut.",
          "Pekerjaan lain tidak disebut.",
        ],
      },
      {
        no: 46,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What does the man say he will arrange?",
        audio: "q46.mp3",
        pilihan: [
          "A later deadline",
          "An evening meal",
          "A day off",
          "A ride home",
        ],
        bahas:
          "Pria itu berkata “I'm having dinner brought in”. Artinya dia memesankan makan malam untuk yang lembur.",
        kenapaSalah: [
          "Batas waktunya tetap hari Senin.",
          "",
          "Yang dijanjikan upah lembur, bukan hari libur.",
          "Kendaraan pulang tidak disebut.",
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
        teks: "Hello. I moved here last month, and I'd like to start borrowing from you. My kids go through about five picture books a week.",
      },
      {
        oleh: "Woman",
        teks: "They'll love our children's section! I just need a photo ID and something that shows you live in the city.",
      },
      {
        oleh: "Man",
        teks: "Here's my driver's license, but it still has my old address in Ohio on it.",
      },
      {
        oleh: "Woman",
        teks: "That's fine for the ID. Do you have a lease, or maybe a bill with your new address?",
      },
      {
        oleh: "Man",
        teks: "My lease is at home. Oh, wait, the electric company e-mails me every month. Here, it's on my phone.",
      },
      {
        oleh: "Woman",
        teks: "Perfect. Your card will be ready in five minutes. You might want to put our app on that phone, too. You can renew books from home with it.",
      },
    ],
    soal: [
      {
        no: 47,
        kunci: 2,
        jenis: "Kesimpulan",
        tanya: "Where most likely are the speakers?",
        audio: "q47.mp3",
        pilihan: [
          "At a bank",
          "At a community center",
          "At a library",
          "At a public school",
        ],
        bahas:
          "Pria itu ingin “start borrowing” buku bergambar untuk anaknya, dan wanita itu menyebut “our children's section”. Itu perpustakaan.",
        kenapaSalah: [
          "“Borrowing” di sini meminjam buku, bukan uang.",
          "Kartunya untuk meminjam buku, bukan untuk ikut kegiatan warga.",
          "",
          "Dia ingin meminjam buku untuk anaknya, bukan mendaftarkan mereka sekolah.",
        ],
      },
      {
        no: 48,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the man use to prove his address?",
        audio: "q48.mp3",
        pilihan: [
          "An electric bill",
          "A driver's license",
          "A rental agreement",
          "A letter from his employer",
        ],
        bahas:
          "Wanita itu meminta tagihan dengan alamat baru. Pria itu menunjukkan surel dari “the electric company” di ponselnya, dan jawabannya “Perfect”.",
        kenapaSalah: [
          "",
          "Alamat di SIM-nya masih alamat lama di Ohio.",
          "Surat sewanya ada di rumah.",
          "Tempat kerjanya tidak disebut.",
        ],
      },
      {
        no: 49,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the woman suggest that the man do?",
        audio: "q49.mp3",
        pilihan: [
          "Speak with a manager",
          "Return the next day",
          "Install a mobile app",
          "Join a mailing list",
        ],
        bahas:
          "Wanita itu berkata “You might want to put our app on that phone”. Dia menyarankan memasang aplikasi di ponsel.",
        kenapaSalah: [
          "Manajer tidak disebut.",
          "Kartunya siap dalam lima menit, jadi tidak perlu kembali.",
          "",
          "Surel yang disebut berasal dari perusahaan listrik.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation",
    audio: "p3-07.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Hi, Yuki. You look worried. Is it the Bellamy Hotels presentation?",
      },
      {
        oleh: "Woman",
        teks: "Yes. They've just asked to see it this Thursday. I thought I had until next Tuesday!",
      },
      {
        oleh: "Man",
        teks: "That's quite a jump. How far along are you?",
      },
      {
        oleh: "Woman",
        teks: "The slides are half done, and I haven't practiced at all. I was thinking of telling them we can't do it before next week.",
      },
      {
        oleh: "Man",
        teks: "There are two other companies on their list.",
      },
      {
        oleh: "Woman",
        teks: "True, and I don't want to lose them. All right, I'll write back and say Thursday's fine. But they'll want to feel the new curtain fabrics, too, and I won't have time to put those together.",
      },
      {
        oleh: "Man",
        teks: "Leave that to me. I'll go down to the storeroom after lunch and cut a few pieces of each one. You just concentrate on your slides.",
      },
    ],
    soal: [
      {
        no: 50,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the woman say has changed?",
        audio: "q50.mp3",
        pilihan: [
          "A client's timeline",
          "A client's budget",
          "A client's order",
          "A client's main contact",
        ],
        bahas:
          "Klien ingin melihat presentasinya “this Thursday”, padahal wanita itu mengira “until next Tuesday”. Jadi jadwal dari klien itu dimajukan.",
        kenapaSalah: [
          "",
          "Anggaran klien tidak disebut.",
          "Klien baru akan melihat presentasi; pesanan tidak disebut.",
          "Pergantian orang di pihak klien tidak disebut.",
        ],
      },
      {
        no: 51,
        kunci: 2,
        jenis: "Maksud ucapan",
        tanya:
          'What does the man mean when he says, "There are two other companies on their list"?',
        audio: "q51.mp3",
        pilihan: [
          "They should offer a lower price.",
          "They should look for another client.",
          "They should agree to a request.",
          "They should study their competitors.",
        ],
        bahas:
          "Wanita itu ingin menolak hari Kamis: “telling them we can't do it”. Pria itu mengingatkan bahwa klien bisa memilih perusahaan lain, jadi permintaannya sebaiknya dituruti. Wanita itu pun menjawab “I'll write back and say Thursday's fine”.",
        kenapaSalah: [
          "Yang dibahas hari presentasi, bukan harga.",
          "Mereka justru tidak ingin kehilangan klien ini.",
          "",
          "Perusahaan lain itu hanya alasan untuk menuruti klien, bukan untuk dipelajari.",
        ],
      },
      {
        no: 52,
        kunci: 1,
        jenis: "Rincian",
        tanya: "What will the man do after lunch?",
        audio: "q52.mp3",
        pilihan: [
          "Contact the client",
          "Prepare some samples",
          "Reserve a conference room",
          "Review some slides",
        ],
        bahas:
          "Klien ingin memegang kain barunya, jadi pria itu akan “cut a few pieces of each one” di gudang. Potongan kain itu adalah contoh barang.",
        kenapaSalah: [
          "Yang akan membalas klien adalah wanita itu.",
          "",
          "Memesan ruangan tidak disebut.",
          "Slide tetap dikerjakan wanita itu.",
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
        teks: "Good morning. Someone left me a message that my glasses are ready. The last name is Haddad.",
      },
      {
        oleh: "Man",
        teks: "Yes, here they are. I'm sorry you had to wait an extra week. The lab sent us lenses for a different customer the first time, so we had to send them back.",
      },
      {
        oleh: "Woman",
        teks: "These things happen. Oh, everything looks so sharp! I can read that sign across the street.",
      },
      {
        oleh: "Man",
        teks: "Wonderful. How do they feel?",
      },
      {
        oleh: "Woman",
        teks: "A bit loose when I look down, actually.",
      },
      {
        oleh: "Man",
        teks: "Let me tighten them for you. There. And here's your receipt and a claim form. Your insurance will pay back part of the cost, but only if you mail the form in before the end of the month.",
      },
      {
        oleh: "Woman",
        teks: "I'll do it tonight. Thanks for everything!",
      },
    ],
    soal: [
      {
        no: 53,
        kunci: 1,
        jenis: "Topik",
        tanya: "Why did the woman come to the shop?",
        audio: "q53.mp3",
        pilihan: [
          "To pick up a repaired phone",
          "To pick up some eyeglasses",
          "To pick up a new camera",
          "To pick up some medicine",
        ],
        bahas:
          "Dia mendapat pesan bahwa “my glasses are ready”. Jadi dia datang untuk mengambil kacamata pesanannya.",
        kenapaSalah: [
          "Pesan yang dia terima tentang kacamata, bukan perbaikan telepon.",
          "",
          "Lensa yang disebut adalah lensa kacamata, bukan kamera.",
          "Asuransinya mengganti biaya kacamata; obat tidak disebut.",
        ],
      },
      {
        no: 54,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What caused a delay?",
        audio: "q54.mp3",
        pilihan: [
          "A supplier made a mistake.",
          "A form was incomplete.",
          "An item was out of stock.",
          "A package was lost in the mail.",
        ],
        bahas:
          "Wanita itu menunggu seminggu lebih lama karena “The lab sent us lenses for a different customer”. Jadi pembuat lensanya salah kirim.",
        kenapaSalah: [
          "",
          "Formulir disebut untuk asuransi, bukan penyebab terlambat.",
          "Barang yang habis tidak disebut.",
          "Lensanya sampai di toko, hanya bukan milik wanita itu.",
        ],
      },
      {
        no: 55,
        kunci: 0,
        jenis: "Rincian",
        tanya:
          "What does the man tell the woman to do by the end of the month?",
        audio: "q55.mp3",
        pilihan: [
          "Send in some paperwork",
          "Use a discount coupon",
          "Pay the rest of a bill",
          "Renew an insurance plan",
        ],
        bahas:
          "Asuransi mengganti sebagian biaya hanya kalau dia “mail the form in before the end of the month”. Formulir itu termasuk “paperwork”.",
        kenapaSalah: [
          "",
          "Dia diberi struk dan formulir, bukan kupon.",
          "Asuransi akan mengganti sebagian biaya; sisa tagihan tidak disebut.",
          "Asuransinya hanya disebut untuk penggantian biaya, bukan diperpanjang.",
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
        teks: "So, this is it. The big window faces the bus stop, so thousands of people walk by every day.",
      },
      {
        oleh: "Man",
        teks: "I love the light. We could stack fresh loaves right here where everyone can see them.",
      },
      {
        oleh: "Man 2",
        teks: "And smell them! Why did the last tenant leave? Was business slow?",
      },
      {
        oleh: "Woman",
        teks: "Quite the opposite. It was a shoe store, and it did so well that they ran out of room. They're over on Grant Avenue now.",
      },
      {
        oleh: "Man",
        teks: "That's encouraging. The back is a little narrow, though. Could we take down that wall? Our ovens are huge.",
      },
      {
        oleh: "Man 2",
        teks: "Right. Without that change, we couldn't rent the place.",
      },
      {
        oleh: "Woman",
        teks: "That's not for me to decide, but I'll call the owner this afternoon and see what she says.",
      },
    ],
    soal: [
      {
        no: 56,
        kunci: 2,
        jenis: "Kesimpulan",
        tanya: "What type of business do the men most likely have?",
        audio: "q56.mp3",
        pilihan: ["A hair salon", "A shoe store", "A bakery", "A flower shop"],
        bahas:
          "Mereka ingin memajang “fresh loaves” (roti) di jendela, dan “Our ovens are huge”. Jadi usaha mereka toko roti.",
        kenapaSalah: [
          "Mereka memakai oven besar, bukan alat salon.",
          "Toko sepatu adalah penyewa sebelumnya.",
          "",
          "Yang akan dipajang roti, bukan bunga.",
        ],
      },
      {
        no: 57,
        kunci: 3,
        jenis: "Rincian",
        tanya: "Why did the last tenant leave?",
        audio: "q57.mp3",
        pilihan: [
          "The rent was raised.",
          "The owner retired.",
          "Sales were poor.",
          "More space was needed.",
        ],
        bahas:
          "Kata wanita itu, toko sebelumnya sangat laris sampai “they ran out of room”. Artinya tempatnya tidak cukup lagi, jadi mereka pindah.",
        kenapaSalah: [
          "Kenaikan sewa tidak disebut.",
          "Tokonya masih buka di Grant Avenue; pensiun tidak disebut.",
          "Justru sebaliknya, tokonya “did so well”.",
          "",
        ],
      },
      {
        no: 58,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the woman say she will do?",
        audio: "q58.mp3",
        pilihan: [
          "Ask about lowering the rent",
          "Ask about adding a sign",
          "Ask about removing a wall",
          "Ask about repairing a window",
        ],
        bahas:
          "Pria itu bertanya “Could we take down that wall?”. Itu bukan keputusan wanita itu, jadi dia berkata “I'll call the owner this afternoon” untuk menanyakannya.",
        kenapaSalah: [
          "Harga sewanya tidak dibicarakan.",
          "Papan nama toko tidak disebut.",
          "",
          "Jendelanya justru disukai, dan tidak disebut rusak.",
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
        teks: "Idris, could you look at this for me? I opened the new app when I got here this morning and pressed the green button, but it says I haven't worked at all this week.",
      },
      {
        oleh: "Man",
        teks: "The green one only opens the calendar. You have to hold down the little clock in the corner.",
      },
      {
        oleh: "Woman",
        teks: "Who would ever guess that? I miss the old machine by the door. Am I the only one who can't figure this thing out?",
      },
      {
        oleh: "Man",
        teks: "There's a line outside Human Resources.",
      },
      {
        oleh: "Woman",
        teks: "That makes me feel better. But what about my hours from Monday and Tuesday?",
      },
      {
        oleh: "Man",
        teks: "They can add those for you later. Until this gets sorted out, I'm jotting down when I come and go in a notebook. You should do the same.",
      },
    ],
    soal: [
      {
        no: 59,
        kunci: 2,
        jenis: "Kesimpulan",
        tanya: "What is the woman having trouble doing?",
        audio: "q59.mp3",
        pilihan: [
          "Reporting her travel expenses",
          "Signing in to her e-mail account",
          "Clocking in at work",
          "Requesting some time off",
        ],
        bahas:
          "Dia menekan tombol di aplikasi saat tiba di kantor, tetapi “it says I haven't worked at all this week”. Jadi dia gagal mencatat jam masuk kerjanya (“clocking in”).",
        kenapaSalah: [
          "Biaya perjalanan tidak disebut.",
          "Yang dia buka aplikasi pencatat jam kerja; surel tidak disebut.",
          "",
          "Tombol hijau memang membuka kalender, tetapi dia tidak sedang minta cuti.",
        ],
      },
      {
        no: 60,
        kunci: 3,
        jenis: "Maksud ucapan",
        tanya:
          'Why does the man say, "There\'s a line outside Human Resources"?',
        audio: "q60.mp3",
        pilihan: [
          "To suggest coming back later",
          "To explain why he is late",
          "To complain about slow service",
          "To say that others are confused",
        ],
        bahas:
          "Wanita itu bertanya “Am I the only one who can't figure this thing out?”. Antrean itu berarti banyak karyawan lain juga bingung, dan dia pun merasa lebih tenang.",
        kenapaSalah: [
          "Wanita itu bertanya soal orang lain, bukan waktu yang tepat.",
          "Dia tidak disebut terlambat.",
          "Dia menjawab pertanyaan wanita itu, bukan mengeluhkan layanan.",
          "",
        ],
      },
      {
        no: 61,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the man advise the woman to do?",
        audio: "q61.mp3",
        pilihan: [
          "Read some instructions",
          "Speak to her supervisor",
          "Keep a written record",
          "Restart her phone",
        ],
        bahas:
          "Pria itu “jotting down” jam datang dan pulangnya di buku catatan, lalu berkata “You should do the same”. Jadi dia menyarankan mencatat sendiri.",
        kenapaSalah: [
          "Dia menjelaskan sendiri caranya; petunjuk tertulis tidak disebut.",
          "Atasan tidak disebut.",
          "",
          "Menyalakan ulang ponsel tidak disebut.",
        ],
      },
    ],
  },
  {
    rujukan: "conversation and telephone list",
    audio: "p3-11.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Thank you for calling Quillon Foods. How may I direct your call?",
      },
      {
        oleh: "Woman",
        teks: "Hi, this is Beatriz Duarte from Swift River Packaging. We shipped you four thousand cartons in March, and we still haven't received the money for them.",
      },
      {
        oleh: "Man",
        teks: "I'm sorry about that. Who have you spoken with so far?",
      },
      {
        oleh: "Woman",
        teks: "Someone in Purchasing. She said they only place the orders and that another team pays the bills.",
      },
      {
        oleh: "Man",
        teks: "She's right, but everyone on that team is in a meeting until two. Do you have our phone list?",
      },
      {
        oleh: "Woman",
        teks: "Yes, I have it here.",
      },
      {
        oleh: "Man",
        teks: "Then just dial their extension directly after two. In the meantime, I'll put a note on the manager's desk so he'll have your invoice ready.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Quillon Foods: Telephone Extensions" },
      {
        tipe: "tabel",
        kolom: ["Department", "Extension"],
        baris: [
          ["Purchasing", "210"],
          ["Finance", "224"],
          ["Personnel", "236"],
          ["Shipping", "248"],
        ],
      },
    ],
    soal: [
      {
        no: 62,
        kunci: 2,
        jenis: "Topik",
        tanya: "Why is the woman calling?",
        audio: "q62.mp3",
        pilihan: [
          "To introduce a new product",
          "To apply for a position",
          "To ask about a late payment",
          "To report a damaged shipment",
        ],
        bahas:
          "Barangnya dikirim bulan Maret, tetapi “we still haven't received the money for them”. Dia menanyakan pembayaran yang terlambat.",
        kenapaSalah: [
          "Kardusnya sudah dikirim bulan Maret, bukan produk yang ditawarkan.",
          "Lowongan kerja tidak disebut.",
          "",
          "Kirimannya tidak disebut rusak.",
        ],
      },
      {
        no: 63,
        kunci: 1,
        jenis: "Grafik",
        tanya: "Look at the graphic. Which extension should the woman call?",
        audio: "q63.mp3",
        pilihan: ["210", "224", "236", "248"],
        bahas:
          "Dia perlu bicara dengan tim yang “pays the bills”. Di daftar, yang mengurus pembayaran adalah Finance, nomor 224.",
        kenapaSalah: [
          "Ini Purchasing, yang sudah dihubungi dan hanya memesan barang.",
          "",
          "Ini Personnel, bagian yang mengurus karyawan.",
          "Ini Shipping, bagian pengiriman, bukan pembayaran.",
        ],
      },
      {
        no: 64,
        kunci: 2,
        jenis: "Rincian",
        tanya: "What does the man say he will do?",
        audio: "q64.mp3",
        pilihan: [
          "Transfer a call",
          "Join a meeting",
          "Leave a message for a coworker",
          "Send the woman a phone list",
        ],
        bahas:
          "Pria itu berkata “I'll put a note on the manager's desk”. Artinya dia meninggalkan pesan untuk rekan kerjanya.",
        kenapaSalah: [
          "Wanita itu diminta menelepon sendiri setelah pukul dua.",
          "Yang sedang rapat adalah tim lain.",
          "",
          "Wanita itu sudah punya daftarnya.",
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
        teks: "Hi, Mr. Novak. This is Carmen from Two Brothers Moving. Your truck is booked for the twenty-eighth.",
      },
      {
        oleh: "Man",
        teks: "Great. I start work at a hospital in Portland on the first, so that gives me time to settle in.",
      },
      {
        oleh: "Woman",
        teks: "Good for you! Will you need any boxes? Our price list is on the Web site.",
      },
      {
        oleh: "Man",
        teks: "I have it open now. Most of my things are packed, but I still need ten boxes for my framed photos. They're seventeen inches long.",
      },
      {
        oleh: "Woman",
        teks: "Then get the smallest size they'll fit in. With all that glass, anything bigger would be too heavy to lift.",
      },
      {
        oleh: "Man",
        teks: "Makes sense. Ten of those, then.",
      },
      {
        oleh: "Woman",
        teks: "I'll add them. And once they're packed, please write the name of a room on each one, so our crew knows where everything goes.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Two Brothers Moving: Boxes" },
      {
        tipe: "tabel",
        kolom: ["Size", "Inside length", "Price per box"],
        baris: [
          ["Small", "15 inches", "$2"],
          ["Medium", "18 inches", "$3"],
          ["Large", "24 inches", "$5"],
          ["Extra large", "30 inches", "$8"],
        ],
      },
    ],
    soal: [
      {
        no: 65,
        kunci: 1,
        jenis: "Rincian",
        tanya: "Why is the man moving?",
        audio: "q65.mp3",
        pilihan: [
          "To be near relatives",
          "To begin a new job",
          "To have a larger home",
          "To pay a lower rent",
        ],
        bahas:
          "Pria itu berkata “I start work at a hospital in Portland on the first”. Jadi dia pindah karena pekerjaan baru.",
        kenapaSalah: [
          "Keluarganya tidak disebut.",
          "",
          "Ukuran rumah barunya tidak disebut.",
          "Biaya sewa tidak disebut.",
        ],
      },
      {
        no: 66,
        kunci: 1,
        jenis: "Grafik",
        tanya: "Look at the graphic. How much will the man pay for each box?",
        audio: "q66.mp3",
        pilihan: ["$2", "$3", "$5", "$8"],
        bahas:
          "Bingkainya “seventeen inches long”, dan dia mengambil “the smallest size they'll fit in”. Kotak terkecil yang cukup adalah Medium (18 inci), harganya $3.",
        kenapaSalah: [
          "Kotak ini hanya 15 inci, jadi bingkainya tidak muat.",
          "",
          "Bingkainya muat, tetapi ini bukan ukuran terkecil yang cukup.",
          "Ini kotak terbesar, padahal bingkainya muat di ukuran lain.",
        ],
      },
      {
        no: 67,
        kunci: 3,
        jenis: "Rincian",
        tanya: "What does the woman ask the man to do?",
        audio: "q67.mp3",
        pilihan: [
          "Reserve a parking space",
          "Take apart some furniture",
          "Make a list of his belongings",
          "Label some containers",
        ],
        bahas:
          "Dia meminta “write the name of a room on each one”, yaitu di tiap kotak. Itu sama dengan memberi label.",
        kenapaSalah: [
          "Tempat parkir truk tidak dibicarakan.",
          "Membongkar perabot tidak disebut.",
          "Yang ditulis nama ruangan di kotak, bukan daftar barang.",
          "",
        ],
      },
    ],
  },
  {
    rujukan: "conversation and schedule",
    audio: "p3-13.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Green Ladle Cooking School, this is Pavel.",
      },
      {
        oleh: "Woman",
        teks: "Hi. A woman in my office took a course with you last fall, and she can't stop talking about it. I'd love to sign up for something in May.",
      },
      {
        oleh: "Man",
        teks: "I'm glad to hear it! Most of our classes still have openings. Have you seen the schedule?",
      },
      {
        oleh: "Woman",
        teks: "I'm looking at it now. The seafood one sounds wonderful, but I work evenings all week, so it'll have to be a Saturday.",
      },
      {
        oleh: "Man",
        teks: "We have two of those. Would you rather come in the morning or the afternoon?",
      },
      {
        oleh: "Woman",
        teks: "My son plays soccer until noon, so the later one, please.",
      },
      {
        oleh: "Man",
        teks: "I'll put you down for that. Aprons and knives are here for everyone, but do bring something to carry your food home in. You'll have plenty.",
      },
    ],
    grafik: [
      { tipe: "judul", teks: "Green Ladle Cooking School: May Classes" },
      {
        tipe: "tabel",
        kolom: ["Class", "Day and time", "Instructor"],
        baris: [
          ["Fresh Pasta", "Tuesday, 6:00 P.M.", "Renee Walsh"],
          ["Grilled Seafood", "Thursday, 6:00 P.M.", "Hiro Tanabe"],
          ["Vegetable Soups", "Saturday, 9:00 A.M.", "Luis Ortega"],
          ["Pies and Cakes", "Saturday, 2:00 P.M.", "Dana Kimball"],
        ],
      },
    ],
    soal: [
      {
        no: 68,
        kunci: 0,
        jenis: "Rincian",
        tanya: "How did the woman most likely learn about the school?",
        audio: "q68.mp3",
        pilihan: [
          "From a former student",
          "From an online review",
          "From one of its instructors",
          "From a magazine advertisement",
        ],
        bahas:
          "Wanita itu bercerita bahwa “A woman in my office took a course with you last fall” dan terus membicarakannya. Jadi dia tahu dari orang yang pernah belajar di sana.",
        kenapaSalah: [
          "",
          "Ulasan di internet tidak disebut; dia mendengarnya di kantor.",
          "Yang bercerita pernah ikut kursusnya, bukan mengajar di sana.",
          "Majalah atau iklan tidak disebut.",
        ],
      },
      {
        no: 69,
        kunci: 3,
        jenis: "Grafik",
        tanya: "Look at the graphic. Who will teach the woman's class?",
        audio: "q69.mp3",
        pilihan: ["Renee Walsh", "Hiro Tanabe", "Luis Ortega", "Dana Kimball"],
        bahas:
          "Dia hanya bisa hari Sabtu dan memilih “the later one”. Di jadwal, kelas Sabtu yang lebih siang mulai pukul 2:00, dan pengajarnya Dana Kimball.",
        kenapaSalah: [
          "Kelasnya Selasa malam, saat wanita itu bekerja.",
          "Kelas ini menarik baginya, tetapi Kamis malam dia bekerja.",
          "Kelasnya Sabtu pagi, saat anaknya bermain sepak bola.",
          "",
        ],
      },
      {
        no: 70,
        kunci: 0,
        jenis: "Rincian",
        tanya: "What does the man tell the woman to bring?",
        audio: "q70.mp3",
        pilihan: [
          "A food container",
          "An apron",
          "A set of knives",
          "A form of payment",
        ],
        bahas:
          "Pria itu berkata “bring something to carry your food home in”. Artinya dia perlu membawa wadah makanan.",
        kenapaSalah: [
          "",
          "Celemek sudah disediakan di sana.",
          "Pisau sudah disediakan di sana.",
          "Pembayaran tidak dibicarakan.",
        ],
      },
    ],
  },
];

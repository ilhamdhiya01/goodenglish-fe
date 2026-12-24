import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const DM: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "mr1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "How often does the free bus to the mall run on weekends?",
      },
    ],
    soal: [
      {
        no: 33,
        pilihan: [
          "I usually run about three miles.",
          "It's twelve dollars each way.",
          "We went there on Saturday.",
          "There's a schedule by the door.",
        ],
        kunci: 3,
        kenapaSalah: [
          "“Run” di sini berarti berlari, padahal di pertanyaannya berarti busnya beroperasi.",
          "Ini menjawab harga tiket, padahal busnya gratis dan yang ditanyakan seberapa sering.",
          "Ini tentang perjalanan yang sudah lewat, bukan seberapa sering busnya jalan.",
          "",
        ],
        bukti: "How often does the free bus to the mall run on weekends?",
        bahas:
          "“How often does the free bus … run” menanyakan seberapa sering busnya jalan. “There's a schedule by the door” menjawab secara tidak langsung: lihat saja jadwalnya di dekat pintu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Could you take a picture of us in front of that statue?",
      },
    ],
    soal: [
      {
        no: 34,
        pilihan: [
          "That one came out a little dark.",
          "My sister painted it for me.",
          "I think he was a poet.",
          "Which button do I push?",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini menilai foto yang sudah jadi, padahal fotonya belum diambil.",
          "Ini tentang lukisan yang dibuat seseorang, padahal wanita itu minta difoto.",
          "Ini menjawab patung siapa itu, bukan permintaan untuk memotret.",
          "",
        ],
        bukti: "Could you take a picture of us in front of that statue?",
        bahas:
          "Wanita itu minta tolong difoto (“Could you take a picture of us”). “Which button do I push?” berarti orang itu mau, dan ia bertanya tombol mana yang harus ditekan.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr3.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "The line for tickets goes all the way out the door.",
      },
    ],
    soal: [
      {
        no: 35,
        pilihan: [
          "Let's come back after lunch.",
          "We sat near the front.",
          "He forgot his lines twice.",
          "It's the second one on the left.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ini tentang tempat duduk di acara yang sudah lewat, padahal tiketnya belum dibeli.",
          "“Lines” di sini berarti dialog seorang pemain, padahal “line” di kalimat pria itu berarti antrean.",
          "Ini menjawab pintu mana yang benar, padahal pria itu bicara soal antrean.",
        ],
        bukti: "The line for tickets goes all the way out the door.",
        bahas:
          "Antrean tiketnya panjang sekali sampai ke luar pintu (“all the way out the door”). “Let's come back after lunch” mengusulkan kembali nanti, saat antreannya mungkin lebih pendek.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr4.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Do you still have your notes from Professor Hale's history class?",
      },
    ],
    soal: [
      {
        no: 36,
        pilihan: [
          "We still have two weeks left.",
          "She used to teach at my high school.",
          "I threw them out last summer.",
          "It's right after my math class.",
        ],
        kunci: 2,
        kenapaSalah: [
          "“Still have” dipakai lagi, tetapi ini tentang sisa waktu, bukan catatan.",
          "Ini tentang tempat dosennya dulu mengajar, padahal yang ditanyakan adalah catatannya.",
          "",
          "Ini menjawab kapan kelasnya, padahal yang ditanyakan adalah catatannya.",
        ],
        bukti: "Do you still have your notes",
        bahas:
          "Wanita itu bertanya apakah catatannya masih ada (“Do you still have your notes”). “I threw them out last summer” berarti sudah tidak ada, karena sudah dibuang; “them” adalah catatan itu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr5.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Do you want to try that new Thai restaurant tonight?",
      },
    ],
    soal: [
      {
        no: 37,
        pilihan: [
          "I just had a huge lunch.",
          "We tried to fix it ourselves.",
          "She's never been to Thailand.",
          "It doesn't fit me anymore.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "“Tried” di sini berarti berusaha memperbaiki sesuatu, bukan mencoba restoran.",
          "Ini tentang orang lain yang belum pernah ke Thailand, padahal pria itu mengajak ke restoran Thailand.",
          "Ini tentang baju yang sudah tidak muat, bukan restoran.",
        ],
        bukti: "Do you want to try that new Thai restaurant tonight?",
        bahas:
          "“Do you want to try that new Thai restaurant” adalah ajakan makan di restoran baru. “I just had a huge lunch” menolak secara tidak langsung, karena orang itu masih kenyang.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr6.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "The bus driver wouldn't take my twenty-dollar bill this morning.",
      },
    ],
    soal: [
      {
        no: 38,
        pilihan: [
          "Did you leave a big tip?",
          "So how did you get here?",
          "Are they still looking for a driver?",
          "When did you start driving?",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini tentang tagihan di restoran, padahal “bill” di sini berarti uang kertas.",
          "",
          "Ini tentang lowongan kerja untuk sopir, bukan uang yang ditolak.",
          "Yang menyetir adalah sopir busnya, bukan wanita itu.",
        ],
        bukti: "The bus driver wouldn't take my twenty-dollar bill",
        bahas:
          "Sopirnya menolak uang wanita itu (“wouldn't take my twenty-dollar bill”), jadi mungkin ia tidak bisa naik bus. Karena itu wajar kalau orang lain bertanya “So how did you get here?”",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "mr7.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Should I email the housing office or just call them?",
      },
    ],
    soal: [
      {
        no: 39,
        pilihan: [
          "I didn't get your message.",
          "It must have been a wrong number.",
          "They raised the rent again.",
          "They never pick up the phone.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini tentang pesan untuk si penjawab, bukan cara menghubungi kantor itu.",
          "Ini tentang telepon yang salah sambung, padahal pria itu belum menelepon.",
          "Ini kabar tentang harga sewa, bukan saran untuk memilih email atau telepon.",
          "",
        ],
        bukti: "Should I email the housing office or just call them?",
        bahas:
          "Pria itu memilih antara “email” dan “call”. “They never pick up the phone” berarti teleponnya tidak pernah diangkat, jadi lebih baik ia mengirim email.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "mc1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "What happened here? It looks like soup.",
      },
      {
        oleh: "Woman",
        teks: "It's supposed to be a cheesecake. I followed my aunt's recipe, but it's never this wet when she makes it.",
      },
      {
        oleh: "Man",
        teks: "Maybe your oven didn't get hot enough.",
      },
      {
        oleh: "Woman",
        teks: "No, I checked it twice. And it was in there for a full hour.",
      },
      {
        oleh: "Man",
        teks: "Is this her recipe? It says it serves twelve people.",
      },
      {
        oleh: "Woman",
        teks: "Right, and there are only two of us. So I used half the cheese, half the eggs, and half the sugar.",
      },
      {
        oleh: "Man",
        teks: "And half the milk?",
      },
      {
        oleh: "Woman",
        teks: "Oh, no. I poured in all of it.",
      },
      {
        oleh: "Man",
        teks: "Well, there's your answer. Should I go out and get more cheese?",
      },
      {
        oleh: "Woman",
        teks: "No, let's freeze this one and call it ice cream. Can you make some space in the freezer?",
      },
    ],
    soal: [
      {
        no: 40,
        tanya: "What caused the problem with the cheesecake?",
        pilihan: [
          "Too much milk",
          "Too much sugar",
          "A cold oven",
          "A short baking time",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Gulanya sudah dikurangi menjadi setengah, sesuai ukuran kuenya.",
          "Itu dugaan pria itu, tetapi wanita itu sudah memeriksa ovennya dua kali.",
          "Kuenya dipanggang satu jam penuh (“a full hour”).",
        ],
        bukti: "Oh, no. I poured in all of it.",
        bahas:
          "Wanita itu hanya memakai setengah keju, telur, dan gula, tetapi susunya ia tuang semua (“I poured in all of it”). Pria itu lalu berkata “there's your answer”, jadi kuenya cair karena susunya terlalu banyak.",
      },
      {
        no: 41,
        tanya: "What does the woman ask the man to do?",
        pilihan: [
          "Go to the store for cheese",
          "Check the oven again",
          "Make room in the freezer",
          "Copy down her aunt's recipe",
        ],
        kunci: 2,
        kenapaSalah: [
          "Pria itu menawarkannya, tetapi wanita itu menjawab “No”.",
          "Ovennya sudah diperiksa wanita itu sendiri, dan tidak ada masalah.",
          "",
          "Pria itu hanya membaca resepnya; ia tidak diminta menyalinnya.",
        ],
        bukti: "Can you make some space in the freezer?",
        bahas:
          "Wanita itu ingin membekukan kuenya, lalu meminta “Can you make some space in the freezer?” “Make room” sama artinya dengan “make some space”.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "mc2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hi. My little brother's visiting this weekend, and I'd like to sign him up for a campus tour.",
      },
      {
        oleh: "Man",
        teks: "Great. We have one at ten on Saturday, and there's plenty of room.",
      },
      {
        oleh: "Woman",
        teks: "Does it go inside the robot lab? That's all he wants to see.",
      },
      {
        oleh: "Man",
        teks: "I'm afraid not. The labs are locked on weekends. When does he go home?",
      },
      {
        oleh: "Woman",
        teks: "Monday night.",
      },
      {
        oleh: "Man",
        teks: "Perfect. There's a lab tour on Monday at three.",
      },
      {
        oleh: "Woman",
        teks: "I'm in class then. Can he go by himself?",
      },
      {
        oleh: "Man",
        teks: "Sure. But if he's under eighteen, a parent has to sign this form first.",
      },
      {
        oleh: "Woman",
        teks: "He's sixteen. I'll email it to our mother tonight.",
      },
      {
        oleh: "Man",
        teks: "That's fine. She can just send it back to me.",
      },
    ],
    soal: [
      {
        no: 42,
        tanya: "What is the problem with the Saturday tour?",
        pilihan: [
          "It is already full.",
          "It leaves out the labs.",
          "It is only for adults.",
          "It starts during a class.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Tempatnya masih banyak (“there's plenty of room”).",
          "",
          "Umur delapan belas hanya menentukan perlu tidaknya formulir untuk tur hari Senin.",
          "Yang bersamaan dengan kelas wanita itu adalah tur hari Senin jam tiga.",
        ],
        bukti: "I'm afraid not. The labs are locked on weekends.",
        bahas:
          "Adiknya hanya ingin melihat “the robot lab”, tetapi “The labs are locked on weekends”. Jadi tur hari Sabtu tidak masuk ke lab; “leaves out” berarti tidak menyertakan.",
      },
      {
        no: 43,
        tanya: "What will the woman do tonight?",
        pilihan: [
          "Sign a form for her brother",
          "Show her brother around campus",
          "Send a form to her mother",
          "Ask to miss her Monday class",
        ],
        kunci: 2,
        kenapaSalah: [
          "Yang harus menandatangani formulirnya adalah orang tua, bukan wanita itu.",
          "Adiknya akan berkeliling dengan tur kampus, bukan dengan wanita itu malam ini.",
          "",
          "Ia tetap masuk kelas, karena adiknya boleh ikut tur sendirian.",
        ],
        bukti: "I'll email it to our mother tonight.",
        bahas:
          "Formulirnya harus ditandatangani orang tua, dan wanita itu berkata “I'll email it to our mother tonight”. “It” adalah formulir itu.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "ma1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Hello, everyone. I'm sorry, but all three printers here in the library stopped working this morning. We need a new part, and it won't arrive until Thursday. Until then, you can print at the student center, next to the mailboxes. It's still ten cents a page, and you can use your student card there, too. One more thing. If you paid for some pages this morning and they never came out, we'll give you your money back. You don't need a receipt, and you don't have to email anyone. Just write your name on the yellow list by the front door.",
      },
    ],
    soal: [
      {
        no: 44,
        tanya: "What is the main purpose of the announcement?",
        pilihan: [
          "To announce higher printing prices",
          "To tell students where they can print",
          "To report that some printers are fixed",
          "To describe a new way to pay for printing",
        ],
        kunci: 1,
        kenapaSalah: [
          "Harganya tidak naik (“It's still ten cents a page”).",
          "",
          "Ketiga mesinnya masih rusak, dan suku cadangnya baru datang hari Kamis.",
          "Cara membayarnya tetap sama, yaitu dengan kartu mahasiswa.",
        ],
        bukti: "Until then, you can print at the student center",
        bahas:
          "Semua mesin cetak di perpustakaan rusak, jadi pembicara memberi tahu tempat lain: “you can print at the student center”.",
      },
      {
        no: 45,
        tanya: "How can some students get their money back?",
        pilihan: [
          "By showing a receipt",
          "By signing a list",
          "By writing an email",
          "By coming back on Thursday",
        ],
        kunci: 1,
        kenapaSalah: [
          "Struk tidak diperlukan (“You don't need a receipt”).",
          "",
          "Mahasiswa tidak perlu mengirim email (“you don't have to email anyone”).",
          "Hari Kamis adalah hari datangnya suku cadang, bukan hari pengembalian uang.",
        ],
        bukti: "Just write your name on the yellow list by the front door.",
        bahas:
          "Mahasiswa yang sudah membayar tetapi halamannya tidak keluar cukup “write your name on the yellow list”. Menulis nama di daftar sama dengan “signing a list”.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "ma2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Good morning, everyone. I run the greenhouse behind the biology building. My students grew far too many young tomato plants this spring. We usually sell them, but this year, we don't have time. So come by on Friday after lunch and pick out two. They won't cost you anything, and you can keep the pots. If you've never grown a thing, don't worry. There's no class to take. Just read the card in the pot. All I ask is this. When your tomatoes are ready in August, save a few for us. We're making sauce for the new students.",
      },
    ],
    soal: [
      {
        no: 46,
        tanya: "Why is the speaker making the announcement?",
        pilihan: [
          "To offer some free plants",
          "To find help for a greenhouse",
          "To announce a plant sale",
          "To advertise a gardening class",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Pembicara mengurus rumah kaca itu, tetapi ia tidak mencari orang untuk membantu di sana.",
          "Tanamannya biasanya dijual, tetapi tahun ini tidak.",
          "Pembicara berkata tidak ada kelas yang harus diikuti (“There's no class to take”).",
        ],
        bukti: "They won't cost you anything, and you can keep the pots.",
        bahas:
          "Bibit tomatnya terlalu banyak, jadi mahasiswa boleh “pick out two”, dan “They won't cost you anything”. Artinya bibit itu dibagikan gratis.",
      },
      {
        no: 47,
        tanya: "What does the speaker ask students to do?",
        pilihan: [
          "Pay a little for the pots",
          "Help out in the greenhouse",
          "Share some of their tomatoes",
          "Return their empty pots in August",
        ],
        kunci: 2,
        kenapaSalah: [
          "Tanamannya gratis, dan potnya juga boleh disimpan.",
          "Rumah kaca hanya tempat pembicara bekerja; ia tidak meminta bantuan di sana.",
          "",
          "Bulan Agustus adalah saat tomatnya matang; potnya tidak perlu dikembalikan.",
        ],
        bukti: "When your tomatoes are ready in August, save a few for us.",
        bahas:
          "Pembicara hanya meminta satu hal: “When your tomatoes are ready in August, save a few for us”. “A few” berarti beberapa tomat, untuk dibuat saus.",
      },
    ],
  },
];

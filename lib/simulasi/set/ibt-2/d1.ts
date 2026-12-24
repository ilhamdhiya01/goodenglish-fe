import type { KelompokDengar } from "@/lib/simulasi/ibt.types";

export const D1: KelompokDengar[] = [
  {
    tugas: "respons",
    audio: "r1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "When does the campus gym usually get crowded?",
      },
    ],
    soal: [
      {
        no: 1,
        pilihan: [
          "Mostly weights and a few bikes.",
          "Across from the parking garage.",
          "Between four and six, mostly.",
          "For about an hour and a half.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini menyebut alat yang ada di sana, bukan jam ramainya.",
          "Ini menjawab “di mana”, bukan “kapan”.",
          "",
          "Ini menjawab “berapa lama”, bukan “kapan”.",
        ],
        bukti: "When does the campus gym usually get crowded?",
        bahas:
          "“When” menanyakan waktu gym itu biasanya ramai. “Between four and six, mostly” menyebut jamnya, yaitu kebanyakan antara jam empat dan enam.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r2.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Have you picked a topic for your psychology paper yet?",
      },
    ],
    soal: [
      {
        no: 2,
        pilihan: [
          "I'd rather walk if it's close by.",
          "I keep going back and forth.",
          "My brother still can't decide on a college.",
          "It depends on how long the line is.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini untuk orang yang menawarkan jemputan, bukan yang bertanya soal topik makalah.",
          "",
          "Yang belum memutuskan di sini adalah saudaranya, dan itu soal kampus, bukan topik makalah.",
          "Ini untuk orang yang mengajak ke tempat yang mungkin antre, bukan yang bertanya soal makalah.",
        ],
        bukti: "Have you picked a topic",
        bahas:
          "Wanita itu bertanya apakah topiknya sudah dipilih (“Have you picked a topic”). “I keep going back and forth” berarti masih berubah-ubah pikiran, jadi topiknya belum dipilih.",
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
        teks: "The hot water in our dorm's been out since yesterday morning.",
      },
    ],
    soal: [
      {
        no: 3,
        pilihan: [
          "Then let it cool for a minute.",
          "You can shower at my place.",
          "She'll be back by the weekend.",
          "I usually drink it with lemon.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini untuk minuman yang terlalu panas, padahal air panasnya justru tidak ada.",
          "",
          "Ini tentang orang yang sedang pergi, sedangkan “been out” di sini berarti air panasnya mati.",
          "Ini tentang cara minum air panas, bukan masalah air di asrama.",
        ],
        bukti: "The hot water in our dorm's been out",
        bahas:
          "Pria itu mengeluh air panas di asramanya mati (“been out”) sejak kemarin pagi. “You can shower at my place” menawarkan tempat lain untuk mandi.",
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
        teks: "A few of us are driving to the lake Sunday, and there's room for one more.",
      },
    ],
    soal: [
      {
        no: 4,
        pilihan: [
          "How long did the drive take you?",
          "Do I have to wear a tie?",
          "Could they bring us another chair?",
          "How early would we have to leave?",
        ],
        kunci: 3,
        kenapaSalah: [
          "“Did” dipakai untuk perjalanan yang sudah selesai, padahal mereka baru pergi hari Minggu.",
          "Ini untuk undangan ke acara resmi, padahal ajakannya pergi ke danau.",
          "Ini untuk meja yang kursinya kurang, sedangkan “room” di sini berarti tempat kosong di mobil.",
          "",
        ],
        bukti: "there's room for one more",
        bahas:
          "“There's room for one more” adalah ajakan halus: masih ada tempat untuk satu orang. “How early would we have to leave?” menunjukkan ia tertarik dan ingin tahu jam berangkatnya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r5.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Would you mind turning your music down? I've got an exam at eight.",
      },
    ],
    soal: [
      {
        no: 5,
        pilihan: [
          "Sure, turn left at the next light.",
          "No, I've never played an instrument.",
          "Thanks, I think I did pretty well on it.",
          "Sorry, I didn't know anyone was home.",
        ],
        kunci: 3,
        kenapaSalah: [
          "“Turn left” berarti belok kiri, bukan mengecilkan suara musik.",
          "Ini menjawab apakah ia bisa main musik, bukan permintaan untuk mengecilkannya.",
          "Ini untuk ujian yang sudah selesai, dan yang ujian adalah pria itu.",
          "",
        ],
        bukti: "Would you mind turning your music down?",
        bahas:
          "Pria itu meminta musiknya dikecilkan (“turning your music down”). “Sorry, I didn't know anyone was home” meminta maaf, karena ia mengira tidak ada orang yang terganggu.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r6.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Today's philosophy lecture went right over my head.",
      },
    ],
    soal: [
      {
        no: 6,
        pilihan: [
          "Duck when you go through the door.",
          "I got lost after the first slide.",
          "It ran twenty minutes over on Monday, too.",
          "Nobody in my row could see, either.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Ini untuk pintu yang rendah, sedangkan “over my head” di sini berarti terlalu sulit dipahami.",
          "",
          "“Ran over” berarti lewat dari waktunya, padahal wanita itu tidak mengeluh soal waktu.",
          "Ini tentang pandangan yang terhalang, bukan kuliah yang sulit dipahami.",
        ],
        bukti: "went right over my head",
        bahas:
          "“Went right over my head” berarti sama sekali tidak ia pahami. “I got lost after the first slide” berarti orang itu juga bingung sejak awal kuliah.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r7.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "The pharmacy by campus takes our student insurance, doesn't it?",
      },
    ],
    soal: [
      {
        no: 7,
        pilihan: [
          "It did the last time I went.",
          "It takes about ten minutes to walk.",
          "He's studying to be a pharmacist.",
          "I took mine right after breakfast.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "“Takes” di sini tentang lama berjalan kaki, bukan menerima asuransi.",
          "Ini tentang kuliah seseorang, bukan tentang apoteknya.",
          "“Took mine” berarti sudah minum obat, bukan menjawab soal asuransi.",
        ],
        bukti: "takes our student insurance, doesn't it?",
        bahas:
          "Pria itu memastikan apakah apotek itu menerima (“takes”) asuransi mahasiswa. “It did the last time I went” berarti ya, setidaknya saat ia terakhir ke sana; “did” menggantikan “took our insurance”.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r8.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Why is everyone waiting outside the lecture hall?",
      },
    ],
    soal: [
      {
        no: 8,
        pilihan: [
          "Almost everyone in my section.",
          "Since about a quarter to nine.",
          "There's still a class in there.",
          "It's down the hall on the left.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ini menjawab “siapa”, bukan “kenapa”.",
          "Ini menjawab “sejak kapan”, bukan “kenapa”.",
          "",
          "Ini menjawab “di mana”, bukan “kenapa”.",
        ],
        bukti: "Why is everyone waiting outside",
        bahas:
          "“Why” menanyakan alasan semua orang menunggu di luar. “There's still a class in there” memberi alasannya: ruangannya masih dipakai kelas lain.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r9.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "I finally sold my car, so I'm taking the bus everywhere these days.",
      },
    ],
    soal: [
      {
        no: 9,
        pilihan: [
          "You can still catch the next one.",
          "You can't stop there after six.",
          "You'll love having your own car.",
          "You won't miss looking for parking.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini untuk orang yang baru ketinggalan bus, padahal pria itu tidak ketinggalan.",
          "Ini tentang larangan berhenti di suatu tempat, padahal pria itu tidak menyetir lagi.",
          "Ini untuk orang yang baru membeli mobil, padahal pria itu menjual mobilnya.",
          "",
        ],
        bukti: "I finally sold my car",
        bahas:
          "Pria itu sudah menjual mobilnya (“I finally sold my car”) dan sekarang naik bus. “You won't miss looking for parking” menyebut enaknya: ia tidak perlu repot mencari tempat parkir lagi.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r10.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Are we ordering in tonight, or do you feel like cooking?",
      },
    ],
    soal: [
      {
        no: 10,
        pilihan: [
          "There's leftover chili in the fridge.",
          "The sign says it's out of order.",
          "He learned to cook from his grandmother.",
          "I've been feeling much better, thanks.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "“Out of order” berarti rusak, bukan memesan makanan.",
          "Ini tentang cara orang lain belajar memasak, bukan rencana makan malam ini.",
          "Ini menjawab kabar kesehatan, sedangkan “feel like cooking” berarti ingin memasak.",
        ],
        bukti: "Are we ordering in tonight, or do you feel like cooking?",
        bahas:
          "Wanita itu memberi dua pilihan: memesan makanan (“ordering in”) atau memasak. “There's leftover chili in the fridge” berarti keduanya tidak perlu, karena masih ada sisa makanan di kulkas.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r11.mp3",
    tanpaSkor: true,
    naskah: [
      {
        oleh: "Man",
        teks: "Did you remember to book a study room for tonight?",
      },
    ],
    soal: [
      {
        no: 11,
        pilihan: [
          "I thought that was your job.",
          "I was sure his name was Daniel.",
          "I thought the ending was a little weak.",
          "I figured the game was canceled.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Ini tentang mengingat nama orang, bukan tentang memesan ruangan.",
          "Ini menilai akhir sebuah cerita, sedangkan “book” di pertanyaannya berarti memesan, bukan buku.",
          "Ini alasan tidak datang ke pertandingan, bukan jawaban apakah ruangannya sudah dipesan.",
        ],
        bukti: "Did you remember to book a study room",
        bahas:
          "Pria itu bertanya apakah ruang belajarnya sudah dipesan (“book a study room”). “I thought that was your job” berarti belum, karena ia mengira pria itu yang memesannya.",
      },
    ],
  },
  {
    tugas: "respons",
    audio: "r12.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Whose turn is it to take out the recycling this week?",
      },
    ],
    soal: [
      {
        no: 12,
        pilihan: [
          "It goes out on Wednesday mornings.",
          "Only the glass and the cardboard.",
          "It's behind the building, by the fence.",
          "I did it the last two times.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Ini menjawab “kapan”, bukan giliran siapa.",
          "Ini menjawab barang apa yang didaur ulang, bukan giliran siapa.",
          "Ini menjawab “di mana”, bukan giliran siapa.",
          "",
        ],
        bukti: "Whose turn is it",
        bahas:
          "“Whose turn is it” menanyakan giliran siapa. “I did it the last two times” berarti sekarang bukan gilirannya, karena ia sudah melakukannya dua kali berturut-turut.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Hi. I need to return this sociology textbook. I bought it here on Monday.",
      },
      {
        oleh: "Woman",
        teks: "OK. Are there pages missing?",
      },
      {
        oleh: "Man",
        teks: "No, it's fine. But my class has two sections, and I took this from the wrong shelf. My professor uses something else.",
      },
      {
        oleh: "Woman",
        teks: "No problem. It's this year's edition, so you'll get all ninety dollars back.",
      },
      {
        oleh: "Man",
        teks: "Can I just trade it for the right one?",
      },
      {
        oleh: "Woman",
        teks: "Sorry, we sold the last copy this morning. More are coming Thursday.",
      },
      {
        oleh: "Man",
        teks: "But my first quiz is Wednesday, and the library's copy is checked out.",
      },
      {
        oleh: "Woman",
        teks: "And online, it'd take a week. What's the quiz on?",
      },
      {
        oleh: "Man",
        teks: "Just the first two chapters. I'd share with somebody, but I don't know anyone in there.",
      },
      {
        oleh: "Woman",
        teks: "Then hang on to this until Thursday. Yours is the longer version, but they both start out exactly the same.",
      },
      {
        oleh: "Man",
        teks: "Really? That saves me.",
      },
    ],
    soal: [
      {
        no: 13,
        tanya: "What is the problem with the man's book?",
        pilihan: [
          "Some of its pages are missing.",
          "It is not the newest edition.",
          "It was sold at the wrong price.",
          "It is for a different section.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Saat ditanya soal halaman yang hilang, ia menjawab “No, it's fine”.",
          "Petugas berkata bukunya edisi tahun ini (“this year's edition”).",
          "Sembilan puluh dolar adalah uang yang dikembalikan; harganya tidak dipermasalahkan.",
          "",
        ],
        bukti:
          "But my class has two sections, and I took this from the wrong shelf.",
        bahas:
          "Mata kuliahnya punya “two sections”, dan ia mengambil buku dari “the wrong shelf”. Dosennya memakai buku lain, jadi buku itu untuk kelas yang satunya.",
      },
      {
        no: 14,
        tanya: "What does the woman suggest that the man do?",
        pilihan: [
          "Study from the copy he has",
          "Order a copy on the Internet",
          "Read a copy at the library",
          "Share a copy with a classmate",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Menurut wanita itu, pembelian online butuh seminggu, padahal kuisnya hari Rabu.",
          "Buku di perpustakaan sedang dipinjam orang lain (“checked out”).",
          "Pria itu belum kenal siapa pun di kelasnya, dan wanita itu tidak menyarankannya.",
        ],
        bukti:
          "Then hang on to this until Thursday. Yours is the longer version, but they both start out exactly the same.",
        bahas:
          "“Hang on to this until Thursday” berarti bukunya disimpan dulu sampai Kamis. Kuisnya hanya tentang dua bab pertama, dan awal kedua buku itu “exactly the same”, jadi ia bisa belajar dari buku yang sudah ada.",
      },
    ],
  },
  {
    tugas: "percakapan",
    audio: "c2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "You're yawning again. Didn't you sleep?",
      },
      {
        oleh: "Woman",
        teks: "Not much. I opened the café this morning, so I was there at five.",
      },
      {
        oleh: "Man",
        teks: "Is that every day?",
      },
      {
        oleh: "Woman",
        teks: "Four days a week. My manager's great. She gives us exam week off, and she raised my pay before I even asked. But I can't keep getting up in the dark.",
      },
      {
        oleh: "Man",
        teks: "Could you work fewer days?",
      },
      {
        oleh: "Woman",
        teks: "No, I need the money. I just asked to switch to evenings instead.",
      },
      {
        oleh: "Man",
        teks: "Well, I'm always up by five. Are they hiring?",
      },
      {
        oleh: "Woman",
        teks: "They will be. Have you ever worked with food?",
      },
      {
        oleh: "Man",
        teks: "I helped at my aunt's bakery for two summers. She'd write me a letter.",
      },
      {
        oleh: "Woman",
        teks: "Don't bother. There isn't even a form to fill out. Just come by at three with your class schedule, so my manager can see which mornings you're free.",
      },
      {
        oleh: "Man",
        teks: "OK, I'll print it out.",
      },
    ],
    soal: [
      {
        no: 15,
        tanya: "What has the woman asked for at work?",
        pilihan: [
          "Higher pay",
          "Fewer days",
          "Evening hours",
          "Time off for exams",
        ],
        kunci: 2,
        kenapaSalah: [
          "Gajinya sudah dinaikkan sebelum ia sempat meminta (“before I even asked”).",
          "Itu usul pria itu, tetapi wanita itu menolaknya karena butuh uangnya.",
          "",
          "Libur di minggu ujian sudah diberikan manajernya (“She gives us exam week off”).",
        ],
        bukti: "I just asked to switch to evenings instead.",
        bahas:
          "Wanita itu lelah bangun pagi-pagi untuk membuka kafe, lalu berkata “I just asked to switch to evenings instead”. “Switch to evenings” berarti pindah ke jam kerja malam, jadi itulah yang ia minta.",
      },
      {
        no: 16,
        tanya: "What does the woman tell the man to bring to the café?",
        pilihan: [
          "His class schedule",
          "A letter from his aunt",
          "An application form",
          "A list of his past jobs",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Pria itu menawarkan surat dari bibinya, tetapi wanita itu menjawab “Don't bother”.",
          "Wanita itu berkata tidak ada formulir yang perlu diisi.",
          "Pengalaman kerjanya hanya ditanyakan di percakapan ini; ia tidak diminta membawa daftarnya.",
        ],
        bukti: "Just come by at three with your class schedule",
        bahas:
          "Wanita itu berkata “Just come by at three with your class schedule”. Manajernya ingin melihat pagi mana saja yang kosong di jadwal kuliah pria itu.",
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
        teks: "Guess what. My grandmother's moving, and she's giving us her piano.",
      },
      {
        oleh: "Woman",
        teks: "Wow. For the living room? It'll cost a fortune to get it here.",
      },
      {
        oleh: "Man",
        teks: "My cousins have a truck. They'll do it for pizza.",
      },
      {
        oleh: "Woman",
        teks: "I love your cousins. Does it still work?",
      },
      {
        oleh: "Man",
        teks: "Perfectly. She gave lessons on it until last week.",
      },
      {
        oleh: "Woman",
        teks: "So when's it coming?",
      },
      {
        oleh: "Man",
        teks: "That's the thing. I measured our stairs this morning, and there's no way it's getting around that corner. Maybe we could leave it on the front porch, under a blanket.",
      },
      {
        oleh: "Woman",
        teks: "One good storm, and it's ruined.",
      },
      {
        oleh: "Man",
        teks: "Then my cousins can keep it at their place.",
      },
      {
        oleh: "Woman",
        teks: "They live two hours away. I want to play it! What about the room downstairs where everybody leaves their bikes? It's half empty, and it's heated.",
      },
      {
        oleh: "Man",
        teks: "Huh. I'll call the landlord.",
      },
    ],
    soal: [
      {
        no: 17,
        tanya: "What does the man say about the piano?",
        pilihan: [
          "It still needs to be repaired.",
          "It is too big for the stairs.",
          "It will be expensive to move.",
          "It used to belong to his cousins.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Pianonya masih berfungsi dengan baik (“Perfectly”), dan neneknya memakainya sampai minggu lalu.",
          "",
          "Itu dugaan wanita itu; sepupu pria itu mau mengangkutnya dan cukup dibayar dengan piza.",
          "Pianonya milik neneknya; sepupunya hanya punya truk untuk mengangkutnya.",
        ],
        bukti:
          "I measured our stairs this morning, and there's no way it's getting around that corner.",
        bahas:
          "Pria itu mengukur tangganya, dan “there's no way it's getting around that corner”. Artinya piano itu tidak bisa lewat di belokan tangga, karena terlalu besar.",
      },
      {
        no: 18,
        tanya: "Where does the woman want to put the piano?",
        pilihan: [
          "In the living room",
          "On the front porch",
          "In the bicycle room",
          "At his cousins' house",
        ],
        kunci: 2,
        kenapaSalah: [
          "Awalnya ia mengira begitu, tetapi pianonya tidak bisa dibawa naik lewat tangga.",
          "Teras adalah usul pria itu, dan menurut wanita itu pianonya akan rusak kalau ada badai.",
          "",
          "Itu juga usul pria itu, tetapi rumah sepupunya dua jam dari sana dan wanita itu ingin memainkannya.",
        ],
        bukti:
          "What about the room downstairs where everybody leaves their bikes?",
        bahas:
          "Wanita itu mengusulkan “the room downstairs where everybody leaves their bikes”, yaitu ruang sepeda di lantai bawah. Ruangan itu “half empty” dan hangat, jadi cocok untuk piano.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a1.mp3",
    naskah: [
      {
        oleh: "Woman",
        teks: "Attention, swimmers. Last week we found a crack in the deep end, and it's getting longer. So starting Monday, the pool will be empty for three weeks while we fix it. The race on the tenth will still happen, but at the city pool on Garnet Street. You can practice there, too. Just show your student card, and you'll get in free. It's a long walk, so stop by our front desk for a bus pass. We can't give any money back on memberships, or add extra weeks, but until we reopen, yours will also get you onto our climbing wall. And please take your locks and towels home by Sunday night.",
      },
    ],
    soal: [
      {
        no: 19,
        tanya: "What does the woman say about pool memberships?",
        pilihan: [
          "They will cover another activity.",
          "They will last three extra weeks.",
          "They will be partly refunded.",
          "They will end on Sunday night.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Tiga minggu adalah lama perbaikannya, dan masa keanggotaan tidak ditambah.",
          "Pembicara berkata uang keanggotaan tidak bisa dikembalikan.",
          "Minggu malam adalah batas membawa pulang gembok dan handuk, bukan akhir keanggotaan.",
        ],
        bukti:
          "but until we reopen, yours will also get you onto our climbing wall",
        bahas:
          "Selama kolamnya diperbaiki, keanggotaan kolam “will also get you onto our climbing wall”. “Climbing wall” adalah dinding panjat, jadi keanggotaannya berlaku juga untuk kegiatan lain.",
      },
      {
        no: 20,
        tanya: "What can swimmers pick up at the front desk?",
        pilihan: ["A refund", "A new lock", "A bus pass", "A clean towel"],
        kunci: 2,
        kenapaSalah: [
          "Pembicara berkata uang keanggotaan tidak bisa dikembalikan.",
          "Gembok milik perenang harus dibawa pulang, bukan diambil di meja depan.",
          "",
          "Handuk milik perenang harus dibawa pulang, bukan diambil di meja depan.",
        ],
        bukti: "so stop by our front desk for a bus pass",
        bahas:
          "Kolam kota cukup jauh (“a long walk”), jadi perenang bisa “stop by our front desk for a bus pass”. “Bus pass” adalah kartu untuk naik bus.",
      },
    ],
  },
  {
    tugas: "pengumuman",
    audio: "a2.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Before we start, one thing about Friday's essay. I know the syllabus says to post it on the class website. But the site lost eleven of your papers last time, so this time I want it on paper. Same topic, same deadline. There's a wooden box on the wall outside my office. Drop it in there. Please don't slide it under the door. My dog's with me on Fridays, and he chews everything. Put your name on the back, where I won't see it while I'm reading. On the front, all I need is your class time, since I teach this course twice a day.",
      },
    ],
    soal: [
      {
        no: 21,
        tanya: "Why should essays not be left under the professor's door?",
        pilihan: [
          "They might be marked late.",
          "They might get lost.",
          "They might get damaged.",
          "They might be read by others.",
        ],
        kunci: 2,
        kenapaSalah: [
          "Batas waktunya hanya disebut karena tidak berubah (“same deadline”).",
          "Yang pernah menghilangkan tulisan mahasiswa adalah situs kelasnya.",
          "",
          "Yang tidak boleh terlihat hanya namanya, dan itu saat dosen sendiri membaca esainya.",
        ],
        bukti: "My dog's with me on Fridays, and he chews everything.",
        bahas:
          "Setiap Jumat dosen itu membawa anjingnya, dan “he chews everything”. “Chew” berarti menggigit-gigit, jadi esai yang diselipkan di bawah pintu bisa rusak.",
      },
      {
        no: 22,
        tanya: "What should students write on the front of the essay?",
        pilihan: [
          "Their names",
          "Their class time",
          "Their essay topic",
          "The due date",
        ],
        kunci: 1,
        kenapaSalah: [
          "Namanya ditulis di belakang, supaya tidak terlihat saat dosen membaca.",
          "",
          "Topik hanya disebut karena tidak berubah; yang diminta di depan hanya jam kelas.",
          "Batas waktu hanya disebut karena tidak berubah, bukan untuk ditulis di esainya.",
        ],
        bukti: "On the front, all I need is your class time",
        bahas:
          "Dosen berkata “On the front, all I need is your class time”. Ia mengajar mata kuliah ini dua kali sehari, jadi ia perlu tahu esai itu dari kelas jam berapa.",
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
        teks: "Hi, everybody. Did you enjoy the campus choir's concert last week? Well, eight of those singers are graduating, and most of them were our low voices. So we're listening to new people this Thursday at six in the old chapel. You don't need lessons, and you don't even have to read music. We'll teach everyone the same short song, so leave your recordings and your sheet music at home. Teachers and staff can try out, too, so nobody will ask for a student card. But the water fountain there is broken, and you'll be singing for an hour, so please bring something to drink.",
      },
    ],
    soal: [
      {
        no: 23,
        tanya: "What will people do at the chapel on Thursday?",
        pilihan: [
          "Hear the choir give a concert",
          "Learn a short song together",
          "Sing a song they have practiced",
          "Show that they can read music",
        ],
        kunci: 1,
        kenapaSalah: [
          "Konsernya sudah berlangsung minggu lalu.",
          "",
          "Mereka tidak menyiapkan lagu sendiri; lagunya baru diajarkan di sana.",
          "Pembicara berkata mereka tidak harus bisa membaca not (“you don't even have to read music”).",
        ],
        bukti: "We'll teach everyone the same short song",
        bahas:
          "Pembicara berkata “We'll teach everyone the same short song”. Jadi orang yang datang hari Kamis akan belajar satu lagu pendek di sana, lalu menyanyikannya.",
      },
      {
        no: 24,
        tanya: "What should people bring on Thursday?",
        pilihan: [
          "Some sheet music",
          "A recording of a song",
          "A bottle of water",
          "A student card",
        ],
        kunci: 2,
        kenapaSalah: [
          "Lembar musik diminta ditinggal di rumah.",
          "Rekaman juga diminta ditinggal di rumah.",
          "",
          "Kartu mahasiswa tidak akan ditanyakan, karena dosen dan staf juga boleh ikut.",
        ],
        bukti: "so please bring something to drink",
        bahas:
          "Keran air minum di sana rusak dan mereka akan bernyanyi satu jam, jadi pembicara berkata “please bring something to drink”. Sebotol air termasuk minuman.",
      },
    ],
  },
  {
    tugas: "kuliah",
    audio: "t1.mp3",
    naskah: [
      {
        oleh: "Man",
        teks: "Last winter, one of my film students made a short movie about two brothers walking home through the snow. She did everything right. She waited for a heavy snowfall, borrowed a brand-new microphone, and recorded real boots on real snow. The wind had died down, so you could hear every step. Then she played it for the class, and somebody asked why the boys were chewing cereal.",
      },
      {
        oleh: "Man",
        teks: "Why does that happen? Well, when you're out in the snow, your nose is freezing and your feet are sliding. Your ears don't have to convince you of anything. In a theater, you're warm and dry, with popcorn in your lap. The sound has to do all that work by itself, and real snow often isn't up to it.",
      },
      {
        oleh: "Man",
        teks: "So studios hire Foley artists, people who make footsteps and other everyday noises in a room while they watch the picture. For snow, many of them squeeze a bag of cornstarch. My student borrowed some from my kitchen and tried again. This time, nobody laughed. In fact, nobody said a word about the sound, and she came to my office a little hurt. All that work, she said, and they only talked about the brothers. I told her it was the best review she'd ever get.",
      },
      {
        oleh: "Man",
        teks: "You can't fool everybody, though. A few years ago, a movie was set in my hometown, and in one scene the church bell rings at noon, right on time. It wasn't a studio trick, either. It was a real bell, from a church up the coast, and you could still hear every word the actors said. It just wasn't our bell. The whole theater groaned. Anywhere else, I doubt that a single person noticed. So for Monday, bring me two sounds, one real and one fake, and don't tell us which is which. And please, no bells.",
      },
    ],
    soal: [
      {
        no: 25,
        tanya: "What was wrong with the student's first recording?",
        pilihan: [
          "It was too quiet to hear.",
          "It was full of wind noise.",
          "It was made with old equipment.",
          "It sounded like something else.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Setiap langkahnya terdengar (“you could hear every step”).",
          "Anginnya sudah reda saat ia merekam (“The wind had died down”).",
          "Mikrofonnya justru masih baru (“a brand-new microphone”).",
          "",
        ],
        bukti: "somebody asked why the boys were chewing cereal",
        bahas:
          "Yang direkam adalah langkah kaki di salju, tetapi ada yang bertanya kenapa anak-anak itu “chewing cereal”. Jadi suaranya terdengar seperti orang mengunyah sereal, bukan orang berjalan.",
      },
      {
        no: 26,
        tanya:
          "According to the professor, how is sitting in a theater different from being outdoors?",
        pilihan: [
          "The other senses offer less help.",
          "The sounds come from every side.",
          "The listeners are easily distracted.",
          "The noises have to be louder.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Arah datangnya suara tidak dibahas.",
          "“Popcorn” disebut untuk menunjukkan bahwa penonton duduk nyaman, bukan bahwa perhatiannya terganggu.",
          "Keras atau pelannya suara tidak dibahas; masalahnya, suara itu harus meyakinkan penonton sendirian.",
        ],
        bukti: "The sound has to do all that work by itself",
        bahas:
          "Di luar, hidung yang dingin dan kaki yang licin ikut meyakinkan kita. Di bioskop kita “warm and dry”, jadi “The sound has to do all that work by itself”: indra lain tidak banyak membantu.",
      },
      {
        no: 27,
        tanya: "Why was the student unhappy after she redid the sound?",
        pilihan: [
          "Somebody laughed at it.",
          "Nobody commented on it.",
          "The professor found a mistake in it.",
          "The class preferred the first version.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Kali ini tidak ada yang tertawa (“This time, nobody laughed”).",
          "",
          "Dosennya justru senang; menurutnya itu pujian terbaik (“the best review she'd ever get”).",
          "Rekaman pertamanya malah dikira suara mengunyah sereal, dan kelas tidak disebut lebih menyukainya.",
        ],
        bukti:
          "nobody said a word about the sound, and she came to my office a little hurt",
        bahas:
          "Mahasiswi itu kecewa karena “nobody said a word about the sound”, padahal ia sudah bekerja keras. Menurut dosennya itu tanda bagus: suaranya terdengar wajar, jadi tidak ada yang memperhatikannya.",
      },
      {
        no: 28,
        tanya: "What was the problem with the bell in the movie?",
        pilihan: [
          "It rang at the wrong hour.",
          "It covered up the actors' voices.",
          "It was created in a studio.",
          "It was from a different town.",
        ],
        kunci: 3,
        kenapaSalah: [
          "Loncengnya berbunyi tepat waktu (“at noon, right on time”).",
          "Ucapan para aktornya tetap terdengar (“you could still hear every word the actors said”).",
          "Suaranya bukan buatan studio (“It wasn't a studio trick”), melainkan dari lonceng sungguhan.",
          "",
        ],
        bukti: "It just wasn't our bell.",
        bahas:
          "Filmnya berlatar di kota asal dosen itu, tetapi suara loncengnya direkam dari “a church up the coast”, yaitu gereja di tempat lain di sepanjang pantai. Dosen berkata “It just wasn't our bell”, dan penonton di kotanya kecewa karena mengenal lonceng mereka sendiri.",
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
        teks: "My uncle raises cows, and a small stream runs through his farm. It used to dry up every August. Then one spring, two beavers moved in. They cut down three old willows, which he'd been meaning to do himself. The cows didn't seem to care. But then the beavers built a dam, and by June the road to his house was under a foot of water. He tore the dam open with a shovel. The next morning, it was fixed.",
      },
      {
        oleh: "Woman",
        teks: "How did they know where to work? Partly, they listen. In one well-known experiment, a scientist played the sound of running water through a speaker. There wasn't any leak to fix, but the beavers dragged sticks over and piled them on top of it.",
      },
      {
        oleh: "Woman",
        teks: "So what does a dam do? It doesn't stop a stream completely. Water still gets through. It just takes its time. Last month I came home from a trip to a very dry houseplant. I poured in a whole glass, and most of it ran out the bottom and onto my books. My daughter wiped them off with a sponge. Then she filled a bottle, turned it over, and stuck it in the pot. It emptied drop by drop, and the soil drank up all of it. That bottle is your beaver dam. Behind a dam, water has time to spread out and sink into the ground. Later, in the dry months, some of it seeps back into the stream.",
      },
      {
        oleh: "Woman",
        teks: "My uncle finally put a pipe through the dam, so the pond stays low and his road stays dry. Last August, a neighbor offered to trap the beavers for him. My uncle looked over at the neighbor's stream, which was nothing but dry stones, and asked who'd water his cows then.",
      },
    ],
    soal: [
      {
        no: 29,
        tanya: "Why was the professor's uncle upset with the beavers?",
        pilihan: [
          "They had flooded his road.",
          "They had cut down his trees.",
          "They had frightened his cows.",
          "They had dug up his field.",
        ],
        kunci: 0,
        kenapaSalah: [
          "",
          "Tiga pohon memang ditebang, tetapi ia sendiri sudah berniat menebangnya (“he'd been meaning to do himself”).",
          "Sapinya tidak terganggu (“The cows didn't seem to care”).",
          "Ladang yang digali tidak disebut; sekop dipakai pamannya untuk membongkar bendungan.",
        ],
        bukti: "by June the road to his house was under a foot of water",
        bahas:
          "Setelah bendungannya jadi, jalan ke rumah pamannya “was under a foot of water”, yaitu terendam air sekitar 30 cm. Karena itu ia membongkar bendungannya dengan sekop.",
      },
      {
        no: 30,
        tanya: "What does the professor say about the willow trees?",
        pilihan: [
          "The cows missed their shade.",
          "Her uncle had planned to remove them.",
          "They had kept the stream full.",
          "Her uncle later planted new ones.",
        ],
        kunci: 1,
        kenapaSalah: [
          "Sapinya tampak tidak peduli saat pohon itu ditebang (“The cows didn't seem to care”).",
          "",
          "Sebelum pohon itu ditebang, sungainya justru kering setiap Agustus.",
          "Pamannya memang ingin pohon itu ditebang, dan pohon baru tidak disebut.",
        ],
        bukti:
          "They cut down three old willows, which he'd been meaning to do himself.",
        bahas:
          "Berang-berang menebang tiga pohon “willow”, “which he'd been meaning to do himself”. “Been meaning to” berarti sudah lama berniat, jadi pamannya sendiri memang berencana menebang pohon itu.",
      },
      {
        no: 31,
        tanya: "What does the professor compare a beaver dam to?",
        pilihan: [
          "A sponge that is full of water",
          "A glass filled to the top",
          "A pipe with a small leak",
          "A bottle turned upside down",
        ],
        kunci: 3,
        kenapaSalah: [
          "Spons itu hanya dipakai anaknya untuk mengelap buku yang basah.",
          "Air dari gelas justru cepat keluar dari bawah pot, kebalikan dari cara kerja bendungan.",
          "Pipa itu benda sungguhan yang dipasang pamannya, bukan perumpamaan.",
          "",
        ],
        bukti: "That bottle is your beaver dam.",
        bahas:
          "Anaknya mengisi botol, “turned it over”, lalu menancapkannya di pot, dan airnya keluar “drop by drop”. Dosen berkata “That bottle is your beaver dam”, karena bendungan juga membuat air keluar pelan-pelan sehingga sempat meresap.",
      },
      {
        no: 32,
        tanya: "Why did the uncle ask his neighbor about the cows?",
        pilihan: [
          "To get help with watering them",
          "To suggest sharing a stream",
          "To turn down an offer",
          "To apologize for some damage",
        ],
        kunci: 2,
        kenapaSalah: [
          "Ia tidak minta tolong; maksudnya, berang-beranglah yang menjaga air untuk sapinya.",
          "Ia melihat sungai tetangganya yang kering, tetapi tidak mengusulkan berbagi sungai.",
          "",
          "Yang pernah rusak adalah jalannya sendiri, dan ia tidak meminta maaf.",
        ],
        bukti:
          "My uncle looked over at the neighbor's stream, which was nothing but dry stones, and asked who'd water his cows then.",
        bahas:
          "Tetangganya menawarkan untuk menangkap berang-berang, lalu pamannya “asked who'd water his cows then”. Maksudnya, tanpa berang-berang sungainya akan kering seperti sungai tetangganya, jadi ia menolak tawaran itu.",
      },
    ],
  },
];

import type { PartDengar } from "@/lib/simulasi/ielts.types";

export const L2: PartDengar = {
  rekaman: [
    {
      pengantar: {
        audio: "pengantar-2-1.mp3",
        teks: "Part 2. You will hear a librarian talking to a group of visitors about a library that has recently been renovated. First, you have some time to look at questions 11 to 16.",
      },
      nomor: [11, 16],
      audio: "p2-1.mp3",
      naskah: [
        {
          oleh: "Man",
          teks: "Good afternoon, everyone, and welcome to Penmarsh Library. I'm Colin Ashby, one of the librarians here. We've been closed for fourteen months, and people who've known the building for years keep getting lost in it, so I'll begin with the layout of the ground floor. You should all have a copy of the plan.",
        },
        {
          oleh: "Man",
          teks: "We're at the entrance now, looking towards the stairs, which go up to the main book collection. Walk straight ahead, past the toilets, and take the turning on your right. That's the long corridor, and it leads all the way to the Courtyard. The first door you come to on your left, well before the Help Desk, is the computer room. There are thirty machines in there now, and you don't need to book.",
        },
        {
          oleh: "Man",
          teks: "When you get to the Help Desk, turn left, and you'll see the lift in front of you at the end. There are two doors on the right-hand side of this passage, and they look exactly the same, because the signs haven't arrived yet. The newspaper room is the first of them. If you find yourself in a room with a long table and a screen, you've gone one door too far, and you're probably interrupting somebody's meeting.",
        },
        {
          oleh: "Man",
          teks: "On the other side of the same passage there's just one room, right up by the lift, and that's our quiet study room. Some of you may remember studying down beside the entrance, with the front doors banging all day, so I think you'll find this a great improvement. Phones have to be switched off in there, but you can bring a drink if it has a lid.",
        },
        {
          oleh: "Man",
          teks: "To reach the children's library, come back down to the Help Desk and turn left, so that you're heading for the Courtyard again. It's on your right, in between the two. Parents often ask whether children can play outside in the Courtyard. They can, as long as an adult goes with them.",
        },
        {
          oleh: "Man",
          teks: "The corridor ends at the glass doors of the Courtyard, and the Courtyard has a room on either side of it. Both rooms were built with noise in mind, so they have thick walls and heavy doors. As you stand facing the glass, the one on your right is for music lessons. The recording studio is the one on your left. Some local bands have already started using it, and so has our own reading group, which makes a podcast every month.",
        },
        {
          oleh: "Man",
          teks: "Finally, the local history room, which is easy to miss on your way in. So let's imagine you're leaving. Walk back from the Courtyard, go past the Help Desk, and keep going. It's the last door on your left before you turn towards the entrance. The old maps and photographs in there used to be locked away in the basement, and we're delighted to have them out at last.",
        },
      ],
    },
    {
      pengantar: {
        audio: "pengantar-2-2.mp3",
        teks: "Before you hear the rest of the talk, you have some time to look at questions 17 to 20.",
      },
      nomor: [17, 20],
      audio: "p2-2.mp3",
      naskah: [
        {
          oleh: "Man",
          teks: "So that's the building. Now let me tell you what goes on inside it, starting with our regular evening activities.",
        },
        {
          oleh: "Man",
          teks: "Mondays are for films. Those of you who came before we closed will be pleased to hear that the film evening is back, although it now begins at half past six rather than seven. On Tuesdays there's chess. We've always had a few boards for people to borrow, but a proper club, with somebody to teach beginners, is something we've never offered until now.",
        },
        {
          oleh: "Man",
          teks: "The poetry group meets on Wednesdays. They kept going right through the building work, in the church hall across the road, and they've just moved back in with us. Then on Thursdays we have sewing. That came about because a local factory gave us six machines in the spring, and the very first class was held last week. A lot of people have also asked for a language exchange, and we'd love to run one, but we haven't found anyone to organise it yet.",
        },
        {
          oleh: "Man",
          teks: "Next, our services, and what they cost. Membership itself is free, of course. If a book you want is only held by another library, we can order it for you. That used to be two pounds each time, but we've been able to drop the charge. What you may not know is that members can now borrow musical instruments, such as guitars and keyboards, for up to a month. We'd hoped to do that for nothing, but repairs are expensive, so it's five pounds for each loan.",
        },
        {
          oleh: "Man",
          teks: "We can also scan your old family photographs, so that you have them on a computer. It's careful work, and we did think of asking for a small fee for each picture, but in the end we decided against it. As for the meeting room, community groups had it for nothing in the past, but I'm afraid it's now eight pounds an hour. And finally, if you find it hard to get here, a volunteer will bring books to your door. There's a charge of one pound a visit for that, to cover the petrol.",
        },
        {
          oleh: "Man",
          teks: "Right, that's enough from me. Do go and have a look round, and if you get lost, just ask at the Help Desk.",
        },
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "denah",
      perintah: "Label the plan. Choose the correct letter, A–H.",
      denah: {
        lebar: 560,
        tinggi: 400,
        latar: "gedung",
        alt: "Plan of the ground floor of a library with the entrance at the bottom left, the toilets beside it, the stairs at the top left, the Help Desk in the middle, the lift at the top, the Courtyard on the right, and eight rooms marked A to H",
        bentuk: [
          { jenis: "jalan", d: "M68 374V64" },
          { jenis: "jalan", d: "M68 215H440" },
          { jenis: "jalan", d: "M295 194V46" },
          {
            jenis: "kotak",
            x: 24,
            y: 20,
            lebar: 88,
            tinggi: 44,
            warna: "ruang",
            label: "Stairs",
          },
          {
            jenis: "kotak",
            x: 261,
            y: 10,
            lebar: 68,
            tinggi: 36,
            warna: "ruang",
            label: "Lift",
          },
          {
            jenis: "kotak",
            x: 250,
            y: 194,
            lebar: 90,
            tinggi: 42,
            warna: "ruang",
            label: "Help Desk",
          },
          {
            jenis: "kotak",
            x: 440,
            y: 170,
            lebar: 100,
            tinggi: 90,
            warna: "ruang",
            label: "Courtyard",
          },
          {
            jenis: "kotak",
            x: 110,
            y: 330,
            lebar: 104,
            tinggi: 50,
            warna: "ruang",
            label: "Toilets",
          },
          {
            jenis: "kotak",
            x: 175,
            y: 50,
            lebar: 104,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 311,
            y: 50,
            lebar: 104,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 311,
            y: 122,
            lebar: 104,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 440,
            y: 92,
            lebar: 100,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 440,
            y: 278,
            lebar: 100,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 345,
            y: 248,
            lebar: 84,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 110,
            y: 248,
            lebar: 104,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 110,
            y: 122,
            lebar: 104,
            tinggi: 60,
            warna: "ruang",
          },
          {
            jenis: "kotak",
            x: 20,
            y: 374,
            lebar: 96,
            tinggi: 26,
            warna: "gelap",
            label: "Entrance",
          },
        ],
        huruf: [
          [227, 80],
          [363, 80],
          [363, 152],
          [490, 122],
          [490, 308],
          [387, 278],
          [162, 278],
          [162, 152],
        ],
      },
      kenapaSalah: [
        "",
        "Ini pintu kedua di kanan lorong menuju lift, yaitu ruang rapat dengan meja panjang dan layar.",
        "",
        "",
        "Ini ruang les musik. Letaknya di kanan kalau kamu berdiri menghadap pintu kaca Courtyard, yaitu di bawah Courtyard pada denah.",
        "",
        "",
        "",
      ],
      soal: [
        {
          no: 11,
          tanya: "computer room",
          kunci: 7,
          bukti:
            "The first door you come to on your left, well before the Help Desk, is the computer room.",
          bahas:
            "Dari pintu masuk, jalan lurus lalu belok kanan ke lorong panjang. Ruang komputer adalah “the first door you come to on your left, well before the Help Desk”, jadi ada di sisi atas lorong itu pada denah.",
        },
        {
          no: 12,
          tanya: "newspaper room",
          kunci: 2,
          bukti: "The newspaper room is the first of them.",
          bahas:
            "Belok kiri di Help Desk menuju lift; ada “two doors on the right-hand side”. Ruang koran adalah “the first of them”, yaitu yang lebih dekat ke Help Desk. Pintu berikutnya ruang rapat.",
        },
        {
          no: 13,
          tanya: "quiet study room",
          kunci: 0,
          bukti:
            "On the other side of the same passage there's just one room, right up by the lift, and that's our quiet study room.",
          bahas:
            "Ruang ini ada “on the other side of the same passage”, jadi di kiri lorong menuju lift, dan “right up by the lift”, yaitu tepat di dekat lift. Ruang belajar di dekat pintu masuk adalah tempat yang lama.",
        },
        {
          no: 14,
          tanya: "children's library",
          kunci: 5,
          bukti: "It's on your right, in between the two.",
          bahas:
            "Dari lift kembali ke Help Desk, lalu belok kiri ke arah Courtyard. Tempatnya “on your right, in between the two”, yaitu di antara Help Desk dan Courtyard, di sisi bawah lorong pada denah.",
        },
        {
          no: 15,
          tanya: "recording studio",
          kunci: 3,
          bukti: "The recording studio is the one on your left.",
          bahas:
            "Ada satu ruang di tiap sisi Courtyard. Saat menghadap pintu kacanya, studio rekaman adalah “the one on your left”, yaitu di atas Courtyard pada denah. Yang di kanan untuk les musik.",
        },
        {
          no: 16,
          tanya: "local history room",
          kunci: 6,
          bukti:
            "It's the last door on your left before you turn towards the entrance.",
          bahas:
            "Kali ini arahnya terbalik: berjalan dari Courtyard, melewati Help Desk, ke arah pintu masuk. “The last door on your left” dari arah ini ada di sisi bawah lorong pada denah.",
        },
      ],
    },
    {
      bentuk: "dua",
      perintah: "Choose TWO letters, A–E.",
      no: [17, 18],
      tanya: "Which TWO regular activities are new at the library?",
      pilihan: [
        "the film evening",
        "the chess club",
        "the sewing class",
        "the language exchange",
        "the poetry group",
      ],
      kunci: [1, 2],
      kenapaSalah: [
        "Acara film sudah ada sebelum perpustakaan ditutup; yang berubah hanya jam mulainya.",
        "",
        "",
        "Banyak yang memintanya, tetapi belum ada orang yang bisa mengurusnya, jadi belum berjalan.",
        "Kelompok puisi sudah lama ada dan tetap berkumpul di aula gereja selama renovasi.",
      ],
      bukti: [
        "a proper club, with somebody to teach beginners, is something we've never offered until now",
        "the very first class was held last week",
      ],
      bahas:
        "Klub catur adalah “something we've never offered until now”; dulu hanya ada papan catur untuk dipinjam. Kelas menjahit juga baru, karena “the very first class was held last week”.",
    },
    {
      bentuk: "dua",
      perintah: "Choose TWO letters, A–E.",
      no: [19, 20],
      tanya: "Which TWO services can members use without paying?",
      pilihan: [
        "musical instrument loans",
        "home delivery of books",
        "orders from other libraries",
        "scanning of photographs",
        "use of the meeting room",
      ],
      kunci: [2, 3],
      kenapaSalah: [
        "Awalnya ingin digratiskan, tetapi biaya perbaikan mahal, jadi tiap pinjaman lima pound.",
        "Relawan memang mengantar buku ke rumah, tetapi ada biaya satu pound per kunjungan untuk bensin.",
        "",
        "",
        "Dulu gratis untuk kelompok warga, tetapi sekarang delapan pound per jam.",
      ],
      bukti: [
        "That used to be two pounds each time, but we've been able to drop the charge.",
        "we did think of asking for a small fee for each picture, but in the end we decided against it",
      ],
      bahas:
        "Memesan buku dari perpustakaan lain dulu dua pound, tetapi biayanya sudah dihapus: “we've been able to drop the charge”. Untuk memindai foto, biaya kecil sempat dipikirkan, tetapi akhirnya tidak jadi: “in the end we decided against it”.",
    },
  ],
};

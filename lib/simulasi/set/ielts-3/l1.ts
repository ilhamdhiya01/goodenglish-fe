import type { PartDengar } from "@/lib/simulasi/ielts.types";

export const L1: PartDengar = {
  rekaman: [
    {
      pengantar: {
        audio: "pengantar-1-1.mp3",
        teks: "Part 1. You will hear a man phoning a school to hire a table at a flea market. First, you have some time to look at questions 1 to 6.",
      },
      nomor: [1, 6],
      audio: "p1-1.mp3",
      naskah: [
        {
          oleh: "Woman",
          teks: "Hello, Linden Road School. Marion Webb speaking.",
        },
        {
          oleh: "Man",
          teks: "Oh, hello. I saw a notice in the library about your flea market, and I'd like to hire a table. Are you the right person to talk to?",
        },
        {
          oleh: "Woman",
          teks: "I am. I'm on the parents' committee, and I'm looking after the bookings this year. It's on Sunday the ninth of March. Have you sold anything with us before?",
        },
        {
          oleh: "Man",
          teks: "No, but my daughter had a table last spring. She told me it was in the gym, and that it was freezing.",
        },
        {
          oleh: "Woman",
          teks: "I'm afraid she's right! We've listened to the complaints, though, so this time we'll be in the canteen. There's a bit less space, but the heating works.",
        },
        {
          oleh: "Man",
          teks: "That's good to hear. And what is the money for? My daughter mentioned a minibus.",
        },
        {
          oleh: "Woman",
          teks: "That was last year, and the children are already using it. Now we're trying to raise enough for a stage. The drama club has to perform on the floor at the moment, so nobody at the back can see.",
        },
        {
          oleh: "Man",
          teks: "Well, that sounds like a good cause. How much do you charge sellers?",
        },
        {
          oleh: "Woman",
          teks: "It depends on the size. A small table is nine pounds, and a large one, which is nearly two metres long, is twelve. You pay on the day, so there's no need to send us anything now.",
        },
        {
          oleh: "Man",
          teks: "I've got a lot to sell, so I'd better have a large one. What time does it all start?",
        },
        {
          oleh: "Woman",
          teks: "We let the public in at ten o'clock. Some of the committee will be here from seven to move the furniture, but the gates won't open for sellers until seven forty-five. So please don't come any earlier than that.",
        },
        {
          oleh: "Man",
          teks: "That still gives me plenty of time to set up. Is there anything I should bring with me?",
        },
        {
          oleh: "Woman",
          teks: "We put out the tables and two chairs for each seller. The school cleaners don't work on Sundays, though, so you'll need a broom to sweep your area at the end.",
        },
        {
          oleh: "Man",
          teks: "No problem. I've got an old one in the shed. And are there any rules about what I can sell? My daughter was thinking of making some cakes.",
        },
        {
          oleh: "Woman",
          teks: "Cakes are fine, as long as there's a label to say what's in them. The only things we don't allow are plants. The gardening club grows its own for the market, and we don't want to take customers away from them.",
        },
        {
          oleh: "Man",
          teks: "I understand. That won't be a problem for me.",
        },
        {
          oleh: "Woman",
          teks: "Good. Then all I need now is a few details from you.",
        },
      ],
    },
    {
      pengantar: {
        audio: "pengantar-1-2.mp3",
        teks: "Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.",
      },
      nomor: [7, 10],
      audio: "p1-2.mp3",
      naskah: [
        {
          oleh: "Woman",
          teks: "So, let me fill in the booking form. Could you give me your full name, please?",
        },
        {
          oleh: "Man",
          teks: "It's Martin Kelsby. That's K, E, L, S, B, Y.",
        },
        {
          oleh: "Woman",
          teks: "Thank you, Mr Kelsby. I've already put you down for a large table. Next, I have to write what you'll be selling. We try not to put two people with the same things side by side.",
        },
        {
          oleh: "Man",
          teks: "That makes sense. Well, I'm clearing out my garage. I've got several boxes of books, but a friend's shop is taking all of those. So what I'll bring is mostly tools. They belonged to my father, and they're still in very good condition.",
        },
        {
          oleh: "Woman",
          teks: "Oh, those always sell quickly. Now, you can choose where you'd like to be. The places by the entrance went weeks ago, I'm afraid, but I still have one under the window and one beside the piano.",
        },
        {
          oleh: "Man",
          teks: "Is there much difference between them?",
        },
        {
          oleh: "Woman",
          teks: "The window gets more light, so people can see your things better. The other one is much nearer to where sellers unload, so you wouldn't have to carry your boxes very far.",
        },
        {
          oleh: "Man",
          teks: "My back isn't what it was, so that's the one for me, please.",
        },
        {
          oleh: "Woman",
          teks: "Beside the piano, then. I'll write that down. And finally, we ask everybody whether they could lend us something for the day. We're still looking for a microphone and a ladder.",
        },
        {
          oleh: "Man",
          teks: "I did have a microphone, but my grandson broke it at Christmas. I could bring a ladder, though. I'd need it back afterwards.",
        },
        {
          oleh: "Woman",
          teks: "Of course. We only want it for hanging up the signs, and we'll return it before you leave.",
        },
        {
          oleh: "Man",
          teks: "Fine. Will I be able to park near the school?",
        },
        {
          oleh: "Woman",
          teks: "Yes, sellers can use the staff car park behind the main building. Just tell the person at the gate your name, and they'll show you where to go.",
        },
        {
          oleh: "Man",
          teks: "Great. And when does everything finish?",
        },
        {
          oleh: "Woman",
          teks: "The market closes at two, and we ask sellers to clear their tables by three. Anything you don't sell has to go home with you, because we've nowhere to store it.",
        },
        {
          oleh: "Man",
          teks: "That's fine. Thank you for all your help.",
        },
        {
          oleh: "Woman",
          teks: "You're welcome, Mr Kelsby. I look forward to meeting you in March.",
        },
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "isian",
      jenis: "Catatan",
      perintah: "Complete the notes.",
      batas: { kata: 1, angka: true },
      isi: [
        { tipe: "judul", teks: "Linden Road School flea market" },
        {
          tipe: "daftar",
          isi: [
            "Date: Sunday 9 March",
            "Place: the school ___",
            "This year's profits will help to buy a ___",
            "Price of a large table: £ ___",
          ],
        },
        { tipe: "judul", teks: "Information for sellers" },
        {
          tipe: "daftar",
          isi: [
            "Earliest arrival time: ___ a.m.",
            "Chairs are supplied, but each seller has to bring a ___",
            "It is forbidden to sell ___",
          ],
        },
      ],
      soal: [
        {
          no: 1,
          jawaban: ["canteen"],
          bukti: "so this time we'll be in the canteen",
          bahas:
            "“This time we'll be in the canteen” menunjukkan tempat tahun ini. “Gym” adalah tempat tahun lalu, yang dikeluhkan karena terlalu dingin (“freezing”).",
        },
        {
          no: 2,
          jawaban: ["stage"],
          bukti: "Now we're trying to raise enough for a stage.",
          bahas:
            "“Raise enough for a stage” berarti hasil pasar loak tahun ini dipakai untuk membeli panggung. “Minibus” dibeli dengan uang tahun lalu (“That was last year”).",
        },
        {
          no: 3,
          jawaban: ["twelve", "12"],
          tercetak: { sebelum: "£" },
          bukti: "a large one, which is nearly two metres long, is twelve",
          bahas:
            "Ada dua harga. “Nine pounds” untuk meja kecil, sedangkan meja besar (“a large one”) harganya “twelve”.",
        },
        {
          no: 4,
          jawaban: [
            "seven forty-five",
            "7.45",
            "7:45",
            "seven forty five",
            "07.45",
            "07:45",
            "7.45am",
            "7:45am",
            "7.45 am",
            "7:45 am",
            "07.45am",
            "07:45am",
            "07.45 am",
            "07:45 am",
          ],
          tercetak: { sesudah: "a.m" },
          bukti: "the gates won't open for sellers until seven forty-five",
          bahas:
            "Gerbang baru dibuka untuk penjual pada “seven forty-five”, dan mereka tidak boleh datang “any earlier than that”. Jam “seven” adalah waktu panitia datang untuk memindahkan perabot, dan “ten o'clock” untuk pengunjung.",
        },
        {
          no: 5,
          jawaban: ["broom"],
          bukti: "so you'll need a broom to sweep your area at the end",
          bahas:
            "“You'll need a broom” sama artinya dengan “has to bring a broom”. Sapu itu untuk membersihkan tempatnya sendiri, karena petugas kebersihan sekolah libur pada hari Minggu.",
        },
        {
          no: 6,
          jawaban: ["plants"],
          bukti: "The only things we don't allow are plants.",
          bahas:
            "“Don't allow” sama artinya dengan “forbidden”. Kue (“cakes”) boleh dijual asalkan ada label isinya.",
        },
      ],
    },
    {
      bentuk: "isian",
      jenis: "Formulir",
      perintah: "Complete the form.",
      batas: { kata: 1, angka: true },
      isi: [
        { tipe: "judul", teks: "Table booking form" },
        {
          tipe: "isian",
          isi: [
            ["Name", "Martin ___"],
            ["Table size", "large"],
            ["Main goods for sale", "___"],
            ["Position of table", "next to the ___"],
            ["Item seller can lend", "a ___"],
          ],
        },
      ],
      soal: [
        {
          no: 7,
          jawaban: ["Kelsby"],
          bukti: "It's Martin Kelsby. That's K, E, L, S, B, Y.",
          bahas:
            "Ia menyebut nama belakangnya, lalu mengejanya: “K, E, L, S, B, Y”. Tulis huruf demi huruf sesuai ejaannya.",
        },
        {
          no: 8,
          jawaban: ["tools"],
          bukti: "So what I'll bring is mostly tools.",
          bahas:
            "“Mostly tools” sama artinya dengan “main goods”. Buku (“books”) tidak dibawa ke pasar loak karena semuanya diambil toko temannya.",
        },
        {
          no: 9,
          jawaban: ["piano"],
          bukti: "Beside the piano, then.",
          bahas:
            "Ia memilih meja yang lebih dekat ke tempat menurunkan barang supaya tidak jauh membawa kotaknya, lalu petugas memastikan: “Beside the piano, then”. “Beside” sama artinya dengan “next to”; meja di bawah jendela (“window”) tidak dipilih.",
        },
        {
          no: 10,
          jawaban: ["ladder"],
          bukti: "I could bring a ladder, though.",
          bahas:
            "Sekolah mencari “a microphone and a ladder”. Mikrofonnya sudah rusak (“my grandson broke it”), jadi yang bisa ia pinjamkan hanya tangga.",
        },
      ],
    },
  ],
};

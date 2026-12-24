import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import type { SetToeic, SoalRekaman } from "@/lib/simulasi/toeic.types";

// BUKAN SOAL RILIS. Set TOEIC kecil berwaktu pendek yang memuat semua bentuk
// soal, untuk mencoba mesin ujian dan layarnya; sengaja tidak lulus
// periksaSetToeic. Audionya meminjam milik contoh-itp (tautan di
// public/simulasi/contoh-toeic/).

type Empat = [string, string, string, string];
type Kunci = 0 | 1 | 2 | 3;

/** Kunci, pembahasan, dan alasan salah untuk soal empat pilihan. */
const soal = (no: number, kunci: Kunci, pilihan: Empat) => ({
  no,
  kunci,
  pilihan,
  bahas: "Contoh pembahasan.",
  kenapaSalah: [0, 1, 2, 3].map((k) =>
    k === kunci ? "" : "Contoh alasan salah.",
  ) as Empat,
});
const dengar = (
  no: number,
  jenis: SoalRekaman["jenis"],
  tanya: string,
  kunci: Kunci,
  pilihan: Empat,
): SoalRekaman => ({
  ...soal(no, kunci, pilihan),
  jenis,
  tanya,
  audio: `t${no - 2}.mp3`,
});

export const SET_KECIL_TOEIC: SetToeic = {
  id: "contoh-toeic",
  waktu: { reading: 60 },
  part1: [
    {
      ...soal(1, 2, [
        "He is opening a window.",
        "He is reading a sign.",
        "He is carrying a box.",
        "He is washing a car.",
      ]),
      jenis: "Orang",
      foto: {
        berkas: "foto-1.png",
        alt: "A man in front of a building",
        sumber: "Gambar contoh buatan sendiri",
        lisensi: "Milik sendiri",
      },
      audio: "f1.mp3",
    },
  ],
  part2: [
    {
      no: 2,
      kunci: 1,
      jenis: "Kata tanya",
      bahas: "Contoh pembahasan.",
      tanya: "Where should I leave the package?",
      pilihan: ["At three o'clock.", "On the front desk.", "Yes, I packed it."],
      kenapaSalah: ["Contoh alasan salah.", "", "Contoh alasan salah."],
      audio: "r1.mp3",
    },
  ],
  part3: [
    {
      rujukan: "conversation and price list",
      audio: "p3-1.mp3",
      naskah: [
        { oleh: "Woman", teks: "I need a room for twelve people on Friday." },
        { oleh: "Man", teks: "The Cedar Room is free. Shall I book it?" },
      ],
      grafik: [
        {
          tipe: "tabel",
          kolom: ["Room", "Seats", "Per hour"],
          baris: [
            ["Maple", "8", "$20"],
            ["Cedar", "14", "$35"],
            ["Oak", "30", "$60"],
            ["Birch", "50", "$90"],
          ],
        },
      ],
      soal: [
        dengar(3, "Topik", "What are the speakers discussing?", 0, [
          "Reserving a room",
          "Hiring a cook",
          "Moving an office",
          "Buying chairs",
        ]),
        dengar(
          4,
          "Grafik",
          "Look at the graphic. How much will the woman pay per hour?",
          1,
          ["$20", "$35", "$60", "$90"],
        ),
        dengar(5, "Rincian", "When is the event?", 3, [
          "On Tuesday",
          "On Wednesday",
          "On Thursday",
          "On Friday",
        ]),
      ],
    },
  ],
  part4: [
    {
      rujukan: "telephone message",
      audio: "p4-1.mp3",
      naskah: [
        {
          oleh: "Man",
          teks: "This is the repair shop. Your printer is ready, so please pick it up before six.",
        },
      ],
      soal: [
        dengar(6, "Topik", "Why is the speaker calling?", 2, [
          "To change a price",
          "To ask for directions",
          "To say a repair is finished",
          "To cancel an order",
        ]),
        dengar(7, "Rincian", "What item is mentioned?", 0, [
          "A printer",
          "A telephone",
          "A camera",
          "A clock",
        ]),
        dengar(8, "Rincian", "What is the listener asked to do?", 1, [
          "Send a payment",
          "Come before six",
          "Call a manager",
          "Bring a receipt",
        ]),
      ],
    },
  ],
  part5: [
    {
      ...soal(101, 1, [
        "significant",
        "significantly",
        "significance",
        "signify",
      ]),
      jenis: "Bentuk kata",
      kalimat: "The new software has ___ reduced the time needed for planning.",
    },
    {
      ...soal(102, 3, ["at", "of", "to", "by"]),
      jenis: "Kata depan",
      kalimat: "All forms must be returned ___ Friday.",
    },
  ],
  part6: [
    {
      rujukan: "e-mail",
      teks: [
        {
          tipe: "isian",
          isi: [
            ["To", "All members"],
            ["From", "Riverside Gym"],
            ["Subject", "Pool closure"],
          ],
        },
        {
          tipe: "paragraf",
          teks: "The pool will be closed for two weeks ___ the heating system is replaced. ___ During this period, members may use our other pool at no ___ cost.",
        },
        {
          tipe: "paragraf",
          teks: "Please bring your card, as staff will need to ___ it.",
        },
      ],
      soal: [
        {
          ...soal(103, 0, ["while", "during", "despite", "unless"]),
          tipe: "kata",
        },
        {
          ...soal(104, 2, [
            "Our trainers are friendly.",
            "The gym has two floors.",
            "The work should end by May 16.",
            "Please return your key.",
          ]),
          tipe: "kalimat",
        },
        {
          ...soal(105, 3, ["add", "adding", "addition", "additional"]),
          tipe: "kata",
        },
        {
          ...soal(106, 1, ["sell", "check", "borrow", "design"]),
          tipe: "kata",
        },
      ],
    },
  ],
  part7: [
    {
      rujukan: "text-message chain",
      teks: [
        [
          {
            tipe: "pesan",
            oleh: "Lena Ford",
            jam: "9:12 A.M.",
            teks: "The projector in Room 4 isn't working.",
          },
          {
            tipe: "pesan",
            oleh: "Omar Reyes",
            jam: "9:14 A.M.",
            teks: "I'm on it. I'll bring the spare one.",
          },
        ],
      ],
      soal: [
        {
          ...soal(107, 0, [
            "A projector is broken.",
            "A room is locked.",
            "A meeting is late.",
            "A cable is missing.",
          ]),
          tanya: "What problem does Ms. Ford mention?",
        },
        {
          ...soal(108, 2, [
            "He is standing on a desk.",
            "He is in a meeting.",
            "He will solve a problem.",
            "He has finished a report.",
          ]),
          tanya:
            'At 9:14 A.M., what does Mr. Reyes most likely mean when he writes, "I\'m on it"?',
        },
      ],
    },
    {
      rujukan: "notice and form",
      teks: [
        [
          { tipe: "judul", teks: "Staff Workshop" },
          { tipe: "paragraf", teks: "Bring the following on the first day:" },
          { tipe: "daftar", isi: ["A notebook", "Your staff card"] },
        ],
        [
          { tipe: "judul", teks: "Registration Form" },
          {
            tipe: "isian",
            isi: [
              ["Name", "Dina Park"],
              ["Department", "Sales"],
              ["Address", "14 Hill Road\nMarlow"],
            ],
          },
        ],
      ],
      soal: [
        {
          ...soal(109, 3, ["A lunch", "A laptop", "A photo", "A notebook"]),
          tanya: "What should participants bring?",
        },
        {
          ...soal(110, 1, ["Finance", "Sales", "Design", "Security"]),
          tanya: "Where does Ms. Park work?",
        },
      ],
    },
    {
      rujukan: "advertisement, schedule, and e-mail",
      teks: [
        [
          { tipe: "judul", teks: "Harbor Boat Tours" },
          {
            tipe: "paragraf",
            teks: "See the harbor from the water. Groups of ten or more get a discount.",
          },
        ],
        [
          {
            tipe: "tabel",
            kolom: ["Boat", "Leaves", "Returns"],
            baris: [
              ["Heron", "9:00 A.M.", "10:30 A.M."],
              ["Gull", "1:00 P.M.", "2:30 P.M."],
            ],
          },
        ],
        [
          {
            tipe: "isian",
            isi: [
              ["To", "Harbor Boat Tours"],
              ["From", "Joel Hart"],
              ["Date", "June 3"],
              ["Subject", "Group booking"],
            ],
          },
          {
            tipe: "paragraf",
            teks: "We are a group of twelve and would like to take the afternoon tour.",
          },
          { tipe: "paragraf", teks: "Best regards,\nJoel Hart" },
        ],
      ],
      soal: [
        {
          ...soal(111, 0, [
            "A boat tour",
            "A fishing class",
            "A harbor hotel",
            "A boat for sale",
          ]),
          tanya: "What is being advertised?",
        },
        {
          ...soal(112, 1, ["Heron", "Gull", "Harbor", "Hart"]),
          tanya: "Which boat will Mr. Hart's group most likely take?",
        },
        {
          ...soal(113, 2, [
            "A free meal",
            "An earlier tour",
            "A lower price",
            "A private guide",
          ]),
          tanya: "What will the group most likely receive?",
        },
      ],
    },
  ],
};

/** Listening 99 detik: 35 detik audio dan 8 jeda. */
export const LAMA_CONTOH_TOEIC: LamaAudio = {
  "petunjuk-1.mp3": 2,
  "petunjuk-2.mp3": 2,
  "petunjuk-3.mp3": 2,
  "petunjuk-4.mp3": 2,
  "f1.mp3": 3,
  "r1.mp3": 3,
  "p3-1.mp3": 5,
  "p4-1.mp3": 6,
  "t1.mp3": 2,
  "t2.mp3": 2,
  "t3.mp3": 2,
  "t4.mp3": 2,
  "t5.mp3": 2,
  "t6.mp3": 2,
};

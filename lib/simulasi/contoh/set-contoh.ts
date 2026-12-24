import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";
import { ID_CONTOH } from "@/lib/simulasi/ujian";

// BUKAN SOAL RILIS. Set kecil berwaktu pendek untuk mencoba mesin ujian; isinya
// asal jadi, dan sengaja tidak lulus periksaSetItp. Soal rilis ada di
// lib/simulasi/set/.

const alasan = (kunci: number) =>
  [0, 1, 2, 3].map((k) => (k === kunci ? "" : "Contoh alasan salah.")) as [
    string,
    string,
    string,
    string,
  ];

export const SET_CONTOH: SetItp = {
  id: ID_CONTOH,
  waktu: { listening: 65, structure: 30, reading: 45 },
  listening: [
    {
      part: "A",
      audio: "a1.mp3",
      naskah: [
        { oleh: "Woman", teks: "Is the shop open?" },
        { oleh: "Man", teks: "Not until nine." },
      ],
      soal: [
        {
          no: 1,
          kunci: 1,
          jenis: "Maksud",
          bahas: "Contoh pembahasan.",
          tanya: "What does the man mean?",
          audio: "q1.mp3",
          pilihan: [
            "The shop is far.",
            "The shop is closed.",
            "It is ten.",
            "He is late.",
          ],
          kenapaSalah: alasan(1),
        },
      ],
    },
    {
      part: "A",
      audio: "a2.mp3",
      naskah: [
        { oleh: "Man", teks: "I left my umbrella on the bus." },
        { oleh: "Woman", teks: "Call the station." },
      ],
      soal: [
        {
          no: 2,
          kunci: 0,
          jenis: "Saran",
          bahas: "Contoh pembahasan.",
          tanya: "What does the woman suggest?",
          audio: "q2.mp3",
          pilihan: [
            "Phoning the station",
            "Taking a bus",
            "Buying an umbrella",
            "Waiting outside",
          ],
          kenapaSalah: alasan(0),
        },
      ],
    },
    {
      part: "B",
      audio: "b1.mp3",
      naskah: [
        { oleh: "Woman", teks: "The library moved to the new building." },
        { oleh: "Man", teks: "Then I will walk there after lunch." },
      ],
      soal: [
        {
          no: 3,
          kunci: 2,
          jenis: "Topik",
          bahas: "Contoh pembahasan.",
          tanya: "What are they talking about?",
          audio: "q3.mp3",
          pilihan: ["A lunch menu", "A class", "The library", "A map"],
          kenapaSalah: alasan(2),
        },
        {
          no: 4,
          kunci: 3,
          jenis: "Rincian",
          bahas: "Contoh pembahasan.",
          tanya: "When will the man go?",
          audio: "q4.mp3",
          pilihan: ["Tonight", "Tomorrow", "Before class", "After lunch"],
          kenapaSalah: alasan(3),
        },
      ],
    },
    {
      part: "C",
      audio: "c1.mp3",
      naskah: [
        {
          oleh: "Lecturer",
          teks: "Salt lowers the freezing point of water, so sea ice forms late.",
        },
      ],
      soal: [
        {
          no: 5,
          kunci: 0,
          jenis: "Topik",
          bahas: "Contoh pembahasan.",
          tanya: "What is the talk about?",
          audio: "q5.mp3",
          pilihan: ["Sea ice", "Fishing", "Ships", "Rivers"],
          kenapaSalah: alasan(0),
        },
        {
          no: 6,
          kunci: 1,
          jenis: "Rincian",
          bahas: "Contoh pembahasan.",
          tanya: "What does salt do?",
          audio: "q6.mp3",
          pilihan: [
            "It warms the air",
            "It lowers the freezing point",
            "It makes waves",
            "It feeds fish",
          ],
          kenapaSalah: alasan(1),
        },
      ],
    },
  ],
  structure: [
    {
      no: 1,
      tipe: "rumpang",
      kunci: 0,
      jenis: "Kata kerja",
      bahas: "Contoh pembahasan.",
      kalimat: "The bell ___ every hour.",
      pilihan: ["rings", "ring", "ringing", "to ring"],
      kenapaSalah: alasan(0),
    },
    {
      no: 2,
      tipe: "rumpang",
      kunci: 2,
      jenis: "Kata hubung",
      bahas: "Contoh pembahasan.",
      kalimat: "The road closed ___ the bridge was wet.",
      pilihan: ["despite", "during", "because", "of"],
      kenapaSalah: alasan(2),
    },
    {
      no: 3,
      tipe: "salah",
      kunci: 1,
      jenis: "Kata kerja",
      bahas: "Contoh pembahasan.",
      kalimat: "The [birds] [flies] [over] the [lake].",
      betul: "fly",
    },
    {
      no: 4,
      tipe: "salah",
      kunci: 3,
      jenis: "Bentuk kata",
      bahas: "Contoh pembahasan.",
      kalimat: "The [old] clock [in] the hall [is] very [accurately].",
      betul: "accurate",
    },
  ],
  reading: [
    {
      paragraf: [
        ["A lighthouse warns ships of", "rocks near the shore."],
        ["Early ones burned wood;", "later ones used oil lamps."],
      ],
      soal: [
        {
          no: 1,
          kunci: 3,
          jenis: "Topik",
          bahas: "Contoh pembahasan.",
          tanya: "What is the passage about?",
          pilihan: ["Wood", "Rocks", "Oil", "Lighthouses"],
          kenapaSalah: alasan(3),
        },
        {
          no: 2,
          kunci: 1,
          jenis: "Kosakata",
          bahas: "Contoh pembahasan.",
          tanya: 'The word "shore" in line 2 is closest in meaning to',
          tanyaHp: 'The word "shore" in paragraph 1 is closest in meaning to',
          pilihan: ["ship", "coast", "lamp", "rock"],
          kenapaSalah: alasan(1),
        },
        {
          no: 3,
          kunci: 0,
          jenis: "Rincian",
          bahas: "Contoh pembahasan.",
          tanya: "What did early lighthouses burn?",
          pilihan: ["Wood", "Oil", "Coal", "Gas"],
          kenapaSalah: alasan(0),
        },
      ],
    },
  ],
};

/** 35 detik audio dan 6 soal, jadi jedanya 5 detik. */
export const LAMA_CONTOH: LamaAudio = {
  "petunjuk-a.mp3": 2,
  "petunjuk-b.mp3": 2,
  "petunjuk-c.mp3": 2,
  "a1.mp3": 3,
  "a2.mp3": 3,
  "b1.mp3": 5,
  "c1.mp3": 6,
  "q1.mp3": 2,
  "q2.mp3": 2,
  "q3.mp3": 2,
  "q4.mp3": 2,
  "q5.mp3": 2,
  "q6.mp3": 2,
};

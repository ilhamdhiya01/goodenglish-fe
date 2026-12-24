import type { PartBaca } from "@/lib/simulasi/ielts.types";

export const U1: PartBaca = {
  teks: [
    {
      judul: "Millbrook Community Hall: short evening courses",
      berhuruf: true,
      isi: [
        [
          { tipe: "judul", teks: "Bread at Home" },
          {
            tipe: "paragraf",
            teks: "Learn to make three everyday loaves with nothing more than a mixing bowl and an ordinary oven. Flour and all other ingredients are covered by the fee, but please bring an apron and a bag for carrying your bread home. As our kitchen is small, we can take only eight people. Last year’s course filled up within days, so do not wait too long before booking.",
          },
          {
            tipe: "isian",
            isi: [
              ["When", "Four Mondays, 6.30–9 p.m."],
              ["Fee", "£48"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Furniture Rescue" },
          {
            tipe: "paragraf",
            teks: "Do you own a wooden chair or small table that has seen better days? Bring it along and learn how to repair and repaint it. Colin Marsh, who leads the course, restored antiques for a London dealer until he retired to the area. Glue, paint and brushes are supplied, although you should wear old clothes. The hall has no storage space, so your furniture must go home with you each week.",
          },
          {
            tipe: "isian",
            isi: [
              ["When", "Six Tuesdays, 7–9 p.m."],
              ["Fee", "£65"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Spanish for Travellers" },
          {
            tipe: "paragraf",
            teks: "Order a meal, ask the way or report a lost suitcase with confidence. Most of each evening is spent talking in pairs, and there is very little writing. You will also need the course book, which the tutor will have on sale at the first meeting for £12. Lessons start from zero, so if you have learned some Spanish before, our Thursday morning group will probably suit you better.",
          },
          {
            tipe: "isian",
            isi: [
              ["When", "Eight Wednesdays, 7–8.30 p.m."],
              ["Fee", "£72"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Better Phone Photos" },
          {
            tipe: "paragraf",
            teks: "Your mobile is all the equipment you need for this course. We look at light, colour and simple editing, then spend the final evening taking pictures around the old harbour. Should you miss a week, the tutor will email you a summary. When the course is over, everyone selects a favourite photo, and these hang in the hall entrance for visitors to enjoy until the end of March.",
          },
          {
            tipe: "isian",
            isi: [
              ["When", "Five Thursdays, 6–8 p.m."],
              ["Fee", "£40"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "First Aid for Families" },
          {
            tipe: "paragraf",
            teks: "Would you know what to do if a child was choking or had a bad burn? Priya Nolan, a nurse at the local children’s hospital, explains the basics and lets you practise on life-sized dolls. Certificates are given only to those who come on both evenings. The fee, which is payable when you book, is halved for anyone who is out of work. Sorry, we cannot look after children during the course.",
          },
          {
            tipe: "isian",
            isi: [
              ["When", "Two Fridays, 6.30–9.30 p.m."],
              ["Fee", "£30"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Singing for Pleasure" },
          {
            tipe: "paragraf",
            teks: "Come and sing well-known songs from films and musicals. There is no test to get in and no concert at the end, and nobody has to perform alone. You do not need to read music, as tunes are learned by ear, although experienced singers are equally welcome. The more voices we have, the better! Drop in whenever you like and pay at the door on the night.",
          },
          {
            tipe: "isian",
            isi: [
              ["When", "Every Monday, 7.30–9 p.m."],
              ["Fee", "£6 an evening"],
            ],
          },
        ],
      ],
    },
    {
      judul: "Fairfield Pool: rules for swimmers",
      isi: [
        [
          { tipe: "judul", teks: "Children" },
          {
            tipe: "paragraf",
            teks: "Children under eight must be accompanied in the water by someone aged 16 or over. One person may look after no more than two children of this age.",
          },
        ],
        [
          { tipe: "judul", teks: "Changing rooms" },
          {
            tipe: "paragraf",
            teks: "Lockers need a £1 coin, which drops back out when you return the key. Please do not leave anything behind: lockers are emptied every night, and whatever we find is kept at reception for two weeks. The pool cannot accept responsibility for valuables.",
          },
        ],
        [
          { tipe: "judul", teks: "In the water" },
          {
            tipe: "daftar",
            isi: [
              "Shower before you enter the pool.",
              "Choose the lane that matches your speed, and keep to the left.",
              "The lane nearest the windows is for lessons until 5 p.m. and for everyone afterwards.",
              "Never overtake halfway along a lane.",
              "Fins and hand paddles can hurt other people, so they are banned except on Mondays and Thursdays after 8 p.m.",
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Photographs and filming" },
          {
            tipe: "paragraf",
            teks: "Cameras and phones may not be used at the poolside without permission. If you would like to film your child’s swimming lesson, complete a form at reception at least one day beforehand. The duty manager will then decide.",
          },
        ],
        [
          { tipe: "judul", teks: "If we have to close early" },
          {
            tipe: "paragraf",
            teks: "Occasionally the pool must be cleared because of a technical fault or an accident. When you hear three short whistles, leave the water at once and follow the instructions of the lifeguards. Anyone who has been swimming for less than half an hour will be offered a ticket for another day. We are sorry that we cannot give refunds, even to those who paid online.",
          },
        ],
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "cocok",
      jenis: "Informasi",
      perintah:
        "Look at the six course descriptions, A–F. Which description contains the following information? You may use any letter more than once.",
      teks: 0,
      pilihan: "paragraf",
      bolehUlang: true,
      kenapaSalah: ["", "", "", "", "", ""],
      soal: [
        {
          no: 1,
          tanya: "a reason for attending every session",
          kunci: 4,
          bukti:
            "Certificates are given only to those who come on both evenings.",
          bahas:
            "Kursus ini hanya dua malam, dan sertifikatnya hanya untuk “those who come on both evenings”. Itu alasan untuk “attending every session”.",
        },
        {
          no: 2,
          tanya: "something students must buy in addition to paying the fee",
          kunci: 2,
          bukti:
            "You will also need the course book, which the tutor will have on sale at the first meeting for £12.",
          bahas:
            "Peserta “will also need the course book”, dan buku itu dijual (“on sale”) seharga £12. Jadi ada yang harus dibeli selain biaya kursus.",
        },
        {
          no: 3,
          tanya: "the possibility of paying for one session at a time",
          kunci: 5,
          bukti: "Drop in whenever you like and pay at the door on the night.",
          bahas:
            "Peserta boleh datang kapan saja dan “pay at the door on the night”, artinya membayar per pertemuan (“one session at a time”).",
        },
        {
          no: 4,
          tanya: "a limit on the number of participants",
          kunci: 0,
          bukti: "As our kitchen is small, we can take only eight people.",
          bahas:
            "“We can take only eight people” berarti jumlah pesertanya dibatasi (“a limit on the number of participants”).",
        },
        {
          no: 5,
          tanya: "a chance for other people to see what students have produced",
          kunci: 3,
          bukti:
            "everyone selects a favourite photo, and these hang in the hall entrance for visitors to enjoy until the end of March",
          bahas:
            "Foto pilihan peserta dipajang “in the hall entrance for visitors to enjoy”. Jadi orang lain bisa melihat hasil karya mereka (“what students have produced”).",
        },
        {
          no: 6,
          tanya: "the previous occupation of a tutor",
          kunci: 1,
          bukti:
            "Colin Marsh, who leads the course, restored antiques for a London dealer until he retired to the area.",
          bahas:
            "Colin Marsh dulu “restored antiques for a London dealer until he retired”. Itu pekerjaannya sebelum mengajar (“previous occupation”).",
        },
        {
          no: 7,
          tanya:
            "a suggestion that some people should choose a different class",
          kunci: 2,
          bukti:
            "if you have learned some Spanish before, our Thursday morning group will probably suit you better",
          bahas:
            "Orang yang pernah belajar bahasa Spanyol diberi tahu bahwa “our Thursday morning group will probably suit you better”. Itu saran untuk memilih kelas lain (“a different class”).",
        },
      ],
    },
    {
      bentuk: "benar",
      jenis: "True/False",
      perintah:
        "Do the following statements agree with the information in the text? Choose True if the statement agrees with the information, False if the statement contradicts the information, or Not given if there is no information on this.",
      teks: 1,
      soal: [
        {
          no: 8,
          tanya:
            "A 17-year-old is too young to be in charge of a six-year-old in the pool.",
          kunci: 1,
          bukti:
            "Children under eight must be accompanied in the water by someone aged 16 or over.",
          bahas:
            "Pendampingnya cukup “someone aged 16 or over”, jadi orang berumur 17 tahun sudah boleh. Pernyataan “too young” bertentangan dengan teks.",
        },
        {
          no: 9,
          tanya: "There is no overall cost for using a locker.",
          kunci: 0,
          bukti:
            "Lockers need a £1 coin, which drops back out when you return the key.",
          bahas:
            "Koin £1 itu “drops back out when you return the key”, artinya uangnya kembali. Jadi pada akhirnya tidak ada biaya (“no overall cost”).",
        },
        {
          no: 10,
          tanya:
            "Belongings that are not collected within two weeks are given to charity.",
          kunci: 2,
          bukti: "",
          bahas:
            "Teks hanya bilang barang yang tertinggal “is kept at reception for two weeks”. Apa yang terjadi pada barang itu sesudahnya tidak disebutkan.",
        },
        {
          no: 11,
          tanya:
            "More lanes are open to the public after 5 p.m. than earlier in the day.",
          kunci: 0,
          bukti:
            "The lane nearest the windows is for lessons until 5 p.m. and for everyone afterwards.",
          bahas:
            "Sampai pukul 5 sore, satu lintasan dipakai “for lessons”. Sesudah itu lintasan tersebut “for everyone”, jadi lintasan untuk umum bertambah satu (“more lanes”).",
        },
        {
          no: 12,
          tanya: "There are two evenings a week when swimmers may wear fins.",
          kunci: 0,
          bukti:
            "Fins and hand paddles can hurt other people, so they are banned except on Mondays and Thursdays after 8 p.m.",
          bahas:
            "Fins dilarang “except on Mondays and Thursdays after 8 p.m.”. Jadi ada dua malam dalam seminggu saat fins boleh dipakai.",
        },
        {
          no: 13,
          tanya:
            "Parents who want to film a lesson receive an answer on the day they hand in the form.",
          kunci: 2,
          bukti: "",
          bahas:
            "Teks hanya bilang formulir diisi “at least one day beforehand” dan “the duty manager will then decide”. Kapan orang tua menerima jawabannya tidak disebutkan.",
        },
        {
          no: 14,
          tanya:
            "Swimmers who paid online can get their money back if the pool closes early.",
          kunci: 1,
          bukti:
            "We are sorry that we cannot give refunds, even to those who paid online.",
          bahas:
            "Kolam “cannot give refunds, even to those who paid online”. Jadi uangnya tidak bisa kembali, berlawanan dengan “get their money back”.",
        },
      ],
    },
  ],
};

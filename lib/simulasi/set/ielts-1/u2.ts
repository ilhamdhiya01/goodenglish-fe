import type { PartBaca } from "@/lib/simulasi/ielts.types";

export const U2: PartBaca = {
  teks: [
    {
      judul: "Carrick & Dunne staff handbook: annual leave",
      isi: [
        [
          { tipe: "judul", teks: "How much leave you have" },
          {
            tipe: "paragraf",
            teks: "The leave year runs from 1 April to 31 March. Full-time staff receive 25 days of paid leave, plus public holidays, and part-time staff receive a share of this according to the hours they work. After five years with the company, you are given one extra day, which is added on the anniversary of your start date. If you join part-way through the year, your allowance is worked out by the payroll team and shown in your welcome pack.",
          },
        ],
        [
          { tipe: "judul", teks: "Asking for leave" },
          {
            tipe: "paragraf",
            teks: "Requests are made through the staff portal, not by email or in conversation. Before you submit one, look at the team calendar to see who else will be away; the company calendar shows only public holidays and training days. Your line manager will normally reply within three working days. For an absence of more than two weeks, you will also need the approval of a director, so apply at least three months in advance. Please do not pay for flights or hotels until your leave has been confirmed, because the company will not cover any money you lose.",
          },
        ],
        [
          { tipe: "judul", teks: "When leave is limited" },
          {
            tipe: "paragraf",
            teks: "Our busiest period is the stocktake, which takes place in the last two weeks of January. No leave is granted during this time, except to staff who have to attend a funeral. In August and December, when many people want the same dates, priority goes to staff who were refused leave in the previous year rather than to those who ask first.",
          },
        ],
        [
          { tipe: "judul", teks: "Unused leave" },
          {
            tipe: "paragraf",
            teks: "You are expected to use all your leave within the year. Up to five days may be carried forward, but they must be taken by the end of June or they will be lost. Alternatively, you can donate days to the leave bank, which is used by colleagues who are caring for a sick relative. Unused days are exchanged for money only when somebody leaves the company.",
          },
        ],
        [
          { tipe: "judul", teks: "Illness during leave" },
          {
            tipe: "paragraf",
            teks: "If you fall ill while you are on leave, you may be able to claim the days back. Telephone your line manager on the first day of illness; a text message is not enough. When you return, give the company nurse a doctor’s note, which must be in English or come with a translation. The days will then be recorded as sick leave, and you can take your holiday at another time.",
          },
        ],
      ],
    },
    {
      judul: "Lifting heavy goods safely in the warehouse",
      isi: [
        [
          { tipe: "judul", teks: "Before you lift" },
          {
            tipe: "paragraf",
            teks: "Most of the injuries in our warehouse happen because somebody was in a hurry. Take a minute to plan first.",
          },
          {
            tipe: "daftar",
            isi: [
              "Find the yellow sticker, which gives the weight of the box; the white label shows only the address. Anything over 25 kg must be moved by two people or on a trolley.",
              "Rock the box gently to find out whether the contents are loose and which side is the heaviest.",
              "Walk along the route you are going to take and clear away anything you could trip over. If it is a long way, place a bench halfway where you can put the load down and rest.",
              "Put on gloves if the box is fastened with metal straps, because these can cut your hands. Loose gloves are worse than none, so take a pair that fits.",
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Lifting" },
          {
            tipe: "daftar",
            isi: [
              "Stand close to the box with your feet apart and one foot slightly in front of the other.",
              "Bend your knees, but do not kneel, as it is hard to stand up again while holding a load.",
              "Take hold of opposite corners, one at the top and one at the bottom. Avoid the handles, which may tear if the cardboard is thin.",
              "Rise smoothly, looking straight ahead rather than down at the load.",
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Carrying" },
          {
            tipe: "daftar",
            isi: [
              "Keep the heaviest side of the box against your body.",
              "To change direction, move your feet instead of twisting your back.",
              "If the load blocks your view, do not lean to one side to see past it. Ask a colleague to walk in front with a whistle to warn other people.",
              "When two people share a load, they should be of similar height so that it stays level. The one nearer the white label gives the instructions, and the other follows.",
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Putting the load down" },
          {
            tipe: "paragraf",
            teks: "Lower the box on to the wooden blocks provided, so that your fingers are not trapped underneath. If it belongs on a high shelf, do not raise it above your shoulders: call a forklift driver.",
          },
        ],
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "isian",
      jenis: "Kalimat",
      perintah: "Complete the sentences.",
      teks: 0,
      batas: { kata: 2, angka: false },
      isi: [
        {
          tipe: "paragraf",
          teks: "People who start work after the leave year has begun can find the number of days they are owed in their ___.",
        },
        {
          tipe: "paragraf",
          teks: "The dates when other members of staff will be absent can be seen on the ___.",
        },
        {
          tipe: "paragraf",
          teks: "A long holiday has to be agreed by a ___ as well as by the line manager.",
        },
        {
          tipe: "paragraf",
          teks: "While stock is being counted, employees may take time off only if they are going to a ___.",
        },
        {
          tipe: "paragraf",
          teks: "Employees with days left over can help others by giving some to the ___.",
        },
        {
          tipe: "paragraf",
          teks: "Employees who were ill on holiday must hand their medical evidence to the ___.",
        },
      ],
      soal: [
        {
          no: 15,
          jawaban: ["welcome pack"],
          bukti:
            "If you join part-way through the year, your allowance is worked out by the payroll team and shown in your welcome pack.",
          bahas:
            "“Join part-way through the year” sama dengan “start work after the leave year has begun”. Jumlah cutinya “shown in your welcome pack”.",
        },
        {
          no: 16,
          jawaban: ["team calendar"],
          bukti:
            "look at the team calendar to see who else will be away; the company calendar shows only public holidays and training days",
          bahas:
            "“Who else will be away” sama dengan “other members of staff will be absent”, dan itu ada di “team calendar”. “Company calendar” hanya memuat hari libur umum dan hari pelatihan.",
        },
        {
          no: 17,
          jawaban: ["director"],
          bukti:
            "For an absence of more than two weeks, you will also need the approval of a director",
          bahas:
            "Cuti lebih dari dua minggu (“a long holiday”) juga butuh “the approval of a director”. “Approval” diparafrasekan menjadi “agreed by”.",
        },
        {
          no: 18,
          jawaban: ["funeral"],
          bukti:
            "No leave is granted during this time, except to staff who have to attend a funeral.",
          bahas:
            "“While stock is being counted” adalah masa “stocktake”. Saat itu cuti hanya diberikan kepada pegawai yang harus “attend a funeral”.",
        },
        {
          no: 19,
          jawaban: ["leave bank"],
          bukti:
            "Alternatively, you can donate days to the leave bank, which is used by colleagues who are caring for a sick relative.",
          bahas:
            "“Donate days” sama dengan “giving some”. Hari cuti itu masuk ke “leave bank” dan dipakai rekan kerja yang merawat keluarganya yang sakit.",
        },
        {
          no: 20,
          jawaban: ["company nurse", "nurse"],
          bukti:
            "When you return, give the company nurse a doctor’s note, which must be in English or come with a translation.",
          bahas:
            "“A doctor’s note” sama dengan “medical evidence”, dan surat itu diberikan kepada “the company nurse”. “Line manager” salah karena ia hanya ditelepon pada hari pertama sakit.",
        },
      ],
    },
    {
      bentuk: "isian",
      jenis: "Catatan",
      perintah: "Complete the notes.",
      teks: 1,
      batas: { kata: 1, angka: false },
      isi: [
        { tipe: "judul", teks: "Handling heavy boxes" },
        { tipe: "judul", teks: "Preparation" },
        {
          tipe: "daftar",
          isi: [
            "look for a ___ stating how heavy the box is",
            "move the box a little to check if anything inside can shift about",
            "make sure nothing is in your way",
            "for a long route, have a ___ ready at the midpoint to put the box on",
            "protect your hands if there are ___ round the box",
          ],
        },
        { tipe: "judul", teks: "Lifting and carrying" },
        {
          tipe: "daftar",
          isi: [
            "grip the box by two of its ___, not by the handles",
            "if you cannot see ahead, send a colleague in front with a ___",
            "in a two-person lift, the person closer to the ___ is in charge",
          ],
        },
        { tipe: "judul", teks: "Finishing" },
        {
          tipe: "daftar",
          isi: [
            "set the box down on ___ to avoid hurting your fingers",
            "get help with high shelves",
          ],
        },
      ],
      soal: [
        {
          no: 21,
          jawaban: ["sticker"],
          bukti:
            "Find the yellow sticker, which gives the weight of the box; the white label shows only the address.",
          bahas:
            "“Gives the weight of the box” sama dengan “stating how heavy the box is”, dan itu ada di “sticker”. “Label” salah karena hanya memuat alamat.",
        },
        {
          no: 22,
          jawaban: ["bench"],
          bukti:
            "If it is a long way, place a bench halfway where you can put the load down and rest.",
          bahas:
            "“A long way” sama dengan “a long route”, dan “halfway” sama dengan “at the midpoint”. Di tengah jalan itu disiapkan “a bench” untuk meletakkan kotaknya sebentar.",
        },
        {
          no: 23,
          jawaban: ["straps"],
          bukti:
            "Put on gloves if the box is fastened with metal straps, because these can cut your hands.",
          bahas:
            "“Put on gloves” sama dengan “protect your hands”. Sarung tangan dipakai kalau kotaknya “fastened with metal straps”; yang ditulis cukup “straps” karena batasnya satu kata.",
        },
        {
          no: 24,
          jawaban: ["corners"],
          bukti:
            "Take hold of opposite corners, one at the top and one at the bottom.",
          bahas:
            "“Take hold of” sama dengan “grip”. Yang dipegang dua sudut yang berseberangan, “opposite corners”, bukan pegangannya (“avoid the handles”).",
        },
        {
          no: 25,
          jawaban: ["whistle"],
          bukti:
            "Ask a colleague to walk in front with a whistle to warn other people.",
          bahas:
            "“If the load blocks your view” sama dengan “if you cannot see ahead”. Saat itu, rekan kerja berjalan di depan “with a whistle” untuk memperingatkan orang lain.",
        },
        {
          no: 26,
          jawaban: ["label"],
          bukti:
            "The one nearer the white label gives the instructions, and the other follows.",
          bahas:
            "Saat dua orang mengangkat bersama, yang “nearer the white label” memberi perintah (“gives the instructions”), artinya ia “in charge”. Yang ditulis cukup “label” karena batasnya satu kata.",
        },
        {
          no: 27,
          jawaban: ["blocks"],
          bukti:
            "Lower the box on to the wooden blocks provided, so that your fingers are not trapped underneath.",
          bahas:
            "“Lower the box” sama dengan “set the box down”. Kotaknya diletakkan di atas “wooden blocks” supaya jari tidak terjepit; yang ditulis cukup “blocks”.",
        },
      ],
    },
  ],
};

import type { PartBaca } from "@/lib/simulasi/ielts.types";

export const U2: PartBaca = {
  teks: [
    {
      judul: "Getting ready for your annual appraisal",
      isi: [
        [
          { tipe: "judul", teks: "What the meeting is for" },
          {
            tipe: "paragraf",
            teks: "Everyone at Pellworth Interiors meets their line manager once a year to look back over the past twelve months and agree on plans for the next. The meeting lasts about an hour. It is not the place to discuss your salary, which is reviewed separately in the autumn.",
          },
        ],
        [
          { tipe: "judul", teks: "Three weeks before" },
          {
            tipe: "paragraf",
            teks: "You will be sent a self-review form. Before you fill it in, read last year’s objectives and decide how far you have met each one. Do not trust your memory, which tends to favour recent events. Your diary shows only meetings, but your invoices will remind you of jobs you did early in the year.",
          },
          {
            tipe: "paragraf",
            teks: "Give evidence for everything you have done well. Figures are useful and praise from customers is always welcome, but managers say that nothing convinces them like a photograph of the finished job. If you mention something that went badly, explain what you learned from it rather than who was at fault.",
          },
        ],
        [
          { tipe: "judul", teks: "One week before" },
          {
            tipe: "paragraf",
            teks: "Send the completed form to your manager, who will add comments and return it within two days. If any of these surprise you, do not reply in writing; wait until you meet.",
          },
          {
            tipe: "paragraf",
            teks: "Then choose up to three topics that you would like to raise. Instead of making a list, write each one on a separate card, so that you can change the order as the conversation develops. Finally, practise describing your year aloud. Do this with a friend rather than a colleague, who will know too much about your work to notice what is unclear.",
          },
        ],
        [
          { tipe: "judul", teks: "On the day" },
          {
            tipe: "paragraf",
            teks: "Appraisals are not held in the manager’s office, where there are too many interruptions, but in the training room. When a course is taking place there, use the canteen instead, which is quiet after 2 p.m. Switch off your phone, listen to each question to the end, and ask for an example if a comment seems too general.",
          },
        ],
        [
          { tipe: "judul", teks: "After the meeting" },
          {
            tipe: "paragraf",
            teks: "Your manager will write a summary of what you agreed, and you will both sign it. If your new objectives call for skills that you do not have yet, there is no need to wait for a course. The workshop no longer takes learners, but you can ask to spend a day every month in the showroom with an experienced colleague. Look at the objectives again each quarter, because plans that are put away in a drawer are soon forgotten.",
          },
        ],
      ],
    },
    {
      judul: "Travel for work: claiming your money back",
      isi: [
        [
          { tipe: "judul", teks: "Before the trip" },
          {
            tipe: "paragraf",
            teks: "Trains and hotels are now booked by the travel desk, and no longer by the secretary in each department. The company pays for these directly, so you should have nothing to claim. If you make your own booking without permission, you will be given only the price of the cheapest ticket or room available that day.",
          },
        ],
        [
          { tipe: "judul", teks: "What you can claim" },
          {
            tipe: "paragraf",
            teks: "The amounts below are the most that we will pay, even if you spend more.",
          },
          {
            tipe: "tabel",
            kolom: ["Cost", "Limit", "Conditions"],
            baris: [
              ["Breakfast", "£9", "You leave home before 6.30 a.m."],
              ["Lunch", "£12", "You are away for at least eight hours"],
              ["Evening meal", "£26", "You do not get home until after 8 p.m."],
              [
                "Taxi",
                "£35",
                "You are carrying product samples; ordinary luggage is not enough",
              ],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Using your own car" },
          {
            tipe: "paragraf",
            teks: "We pay 38p a mile, and a further 4p for each colleague you take with you. The distance is counted from your office, even when you set out from home. Parking charges can be claimed, but fines cannot.",
          },
        ],
        [
          { tipe: "judul", teks: "Receipts" },
          {
            tipe: "paragraf",
            teks: "We need a receipt for everything except parking meters. A card slip is not accepted, because it does not show what was bought. Take a picture of each receipt, add it to your online claim, and keep the paper copy for six months in case our accountants ask to see it. If you lose a receipt, write a declaration that gives the date, the place and the amount, and have it signed by your manager.",
          },
        ],
        [
          { tipe: "judul", teks: "Sending in your claim" },
          {
            tipe: "paragraf",
            teks: "Claims must reach us by the 18th of the month to be paid with that month’s salary. Your manager can approve any claim up to £400; anything above this goes to the finance director, which takes about a week longer. We do not accept claims for trips made more than three months ago. If a trip is likely to cost you over £250, you may ask for some of the money in advance.",
          },
        ],
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "isian",
      jenis: "Catatan",
      perintah: "Complete the notes.",
      teks: 0,
      batas: { kata: 1, angka: false },
      isi: [
        { tipe: "judul", teks: "Preparing for an appraisal" },
        { tipe: "judul", teks: "Filling in the form" },
        {
          tipe: "daftar",
          isi: [
            "judge how well you achieved your previous objectives",
            "use your ___ to recall work from many months ago",
            "support your successes with proof, ideally a ___",
          ],
        },
        { tipe: "judul", teks: "The week before" },
        {
          tipe: "daftar",
          isi: [
            "hand in the form and wait for your manager’s comments",
            "put every point you want to discuss on its own ___",
            "rehearse what you will say with a ___",
          ],
        },
        { tipe: "judul", teks: "The meeting" },
        {
          tipe: "daftar",
          isi: [
            "if the usual room is being used, go to the ___",
            "turn off your phone",
          ],
        },
        { tipe: "judul", teks: "Afterwards" },
        {
          tipe: "daftar",
          isi: [
            "if you need new skills, arrange regular visits to the ___ instead of waiting for training",
            "go back to your objectives every ___",
          ],
        },
      ],
      soal: [
        {
          no: 15,
          jawaban: ["invoices"],
          bukti:
            "Your diary shows only meetings, but your invoices will remind you of jobs you did early in the year.",
          bahas:
            "“Remind you of jobs you did early in the year” sama dengan “recall work from many months ago”. Yang mengingatkan adalah “your invoices”; “diary” salah karena hanya memuat rapat, dan “memory” tidak boleh dipercaya.",
        },
        {
          no: 16,
          jawaban: ["photograph"],
          bukti:
            "Figures are useful and praise from customers is always welcome, but managers say that nothing convinces them like a photograph of the finished job.",
          bahas:
            "“Evidence” sama dengan “proof”. “Nothing convinces them like a photograph” berarti foto adalah bukti yang paling meyakinkan, jadi itu yang paling baik (“ideally”).",
        },
        {
          no: 17,
          jawaban: ["card"],
          bukti:
            "Instead of making a list, write each one on a separate card, so that you can change the order as the conversation develops.",
          bahas:
            "“Each one on a separate card” sama dengan “every point … on its own card”. “List” salah karena teks menyarankan kartu “instead of making a list”.",
        },
        {
          no: 18,
          jawaban: ["friend"],
          bukti:
            "Do this with a friend rather than a colleague, who will know too much about your work to notice what is unclear.",
          bahas:
            "“Practise describing your year aloud” sama dengan “rehearse what you will say”. Latihannya “with a friend rather than a colleague”, jadi bukan dengan rekan kerja.",
        },
        {
          no: 19,
          jawaban: ["canteen"],
          bukti:
            "When a course is taking place there, use the canteen instead, which is quiet after 2 p.m.",
          bahas:
            "Tempat yang biasa adalah “training room”. Kalau ruang itu sedang dipakai kursus, “use the canteen instead”.",
        },
        {
          no: 20,
          jawaban: ["showroom"],
          bukti:
            "The workshop no longer takes learners, but you can ask to spend a day every month in the showroom with an experienced colleague.",
          bahas:
            "“Spend a day every month” sama dengan “regular visits”, dan “a course” sama dengan “training”. Tempat belajarnya “the showroom”; “workshop” salah karena “no longer takes learners” berarti sudah tidak menerima orang yang belajar.",
        },
        {
          no: 21,
          jawaban: ["quarter"],
          bukti:
            "Look at the objectives again each quarter, because plans that are put away in a drawer are soon forgotten.",
          bahas:
            "“Look at the objectives again” sama dengan “go back to your objectives”, dan itu dilakukan “each quarter” (tiap tiga bulan). “Month” salah karena itu jadwal belajar di “showroom”.",
        },
      ],
    },
    {
      bentuk: "isian",
      jenis: "Jawaban singkat",
      perintah: "Answer the questions.",
      teks: 1,
      batas: { kata: 3, angka: true },
      isi: [
        {
          tipe: "paragraf",
          teks: "Who arranges accommodation for employees who are travelling? ___",
        },
        {
          tipe: "paragraf",
          teks: "Before what time must employees set off in order to claim for breakfast? ___",
        },
        {
          tipe: "paragraf",
          teks: "What must employees be transporting if they want to claim for a taxi? ___",
        },
        {
          tipe: "paragraf",
          teks: "From which place is the length of a car journey measured? ___",
        },
        {
          tipe: "paragraf",
          teks: "What should be provided in place of a receipt that has gone missing? ___",
        },
        {
          tipe: "paragraf",
          teks: "What is the largest claim that a manager is able to approve? ___",
        },
      ],
      soal: [
        {
          no: 22,
          jawaban: ["travel desk", "the travel desk"],
          bukti:
            "Trains and hotels are now booked by the travel desk, and no longer by the secretary in each department.",
          bahas:
            "“Hotels are now booked by” sama dengan “arranges accommodation”. Yang memesan sekarang “the travel desk”; “secretary” salah karena “no longer” berarti sudah tidak lagi.",
        },
        {
          no: 23,
          jawaban: [
            "6.30 a.m.",
            "6.30 am",
            "6.30am",
            "6.30a.m.",
            "6:30 a.m.",
            "6:30 am",
            "6:30am",
            "6:30a.m.",
            "6.30",
            "6:30",
            "06.30",
            "06:30",
          ],
          bukti: "You leave home before 6.30 a.m.",
          bahas:
            "“Leave home” sama dengan “set off”. Di baris “Breakfast”, syaratnya berangkat “before 6.30 a.m.”; “8 p.m.” adalah syarat untuk makan malam.",
        },
        {
          no: 24,
          jawaban: ["product samples", "samples"],
          bukti:
            "You are carrying product samples; ordinary luggage is not enough",
          bahas:
            "“Carrying” sama dengan “transporting”. Ongkos taksi diganti kalau pegawai membawa “product samples”; koper biasa (“ordinary luggage”) tidak cukup.",
        },
        {
          no: 25,
          jawaban: ["office", "the office", "your office", "their office"],
          bukti:
            "The distance is counted from your office, even when you set out from home.",
          bahas:
            "“The distance is counted from” sama dengan “the length … is measured from”. Hitungannya mulai dari “your office”, walaupun pegawai berangkat dari rumah.",
        },
        {
          no: 26,
          jawaban: [
            "declaration",
            "a declaration",
            "signed declaration",
            "a signed declaration",
            "written declaration",
            "a written declaration",
          ],
          bukti:
            "If you lose a receipt, write a declaration that gives the date, the place and the amount, and have it signed by your manager.",
          bahas:
            "“If you lose a receipt” sama dengan “a receipt that has gone missing”. Gantinya “a declaration” yang ditandatangani manajer; “card slip” salah karena “not accepted”.",
        },
        {
          no: 27,
          jawaban: ["£400", "400", "400 pounds", "four hundred pounds"],
          bukti:
            "Your manager can approve any claim up to £400; anything above this goes to the finance director, which takes about a week longer.",
          bahas:
            "“Up to £400” berarti paling banyak £400, sama dengan “the largest claim”. Di atas itu, yang menyetujui “the finance director”.",
        },
      ],
    },
  ],
};

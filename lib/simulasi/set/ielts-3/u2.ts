import type { PartBaca } from "@/lib/simulasi/ielts.types";

export const U2: PartBaca = {
  teks: [
    {
      judul: "Handling complaints: a guide for Lindmoor Furniture staff",
      isi: [
        "This guide is for everyone at Lindmoor who deals with the public. Please follow the stages in order, even when the answer to a complaint seems obvious.",
        [
          { tipe: "judul", teks: "1. Listen and record" },
          {
            tipe: "paragraf",
            teks: "Let the customer finish before you speak, and do not argue or guess at the cause. Whoever hears the complaint first must make a note of it, even if it concerns another department. Write it in the duty book and not in the customer’s account, which is only for orders and payments. Before the conversation ends, read your note back to the customer so that any mistakes can be corrected.",
          },
        ],
        [
          { tipe: "judul", teks: "2. Reply" },
          {
            tipe: "paragraf",
            teks: "Within one working day, the customer must be told who is dealing with the matter and when to expect a decision. Do this by text message, even if the customer wrote to us by email, because our emails are often mistaken for advertising. Do not apologise for a particular fault at this point, as we do not yet know whether there was one.",
          },
        ],
        [
          { tipe: "judul", teks: "3. Grade the complaint" },
          {
            tipe: "paragraf",
            teks: "The duty supervisor gives each complaint a grade. Grade A covers small matters, such as a late delivery, and most others are Grade B. If anybody has been injured, the complaint is Grade C. It must be sent to the area director at once, and we take no further part in it. The safety officer will be informed later, so there is no need to do this yourself.",
          },
        ],
        [
          { tipe: "judul", teks: "4. Find out what happened" },
          {
            tipe: "paragraf",
            teks: "The supervisor has five working days to look into a Grade A or B complaint. Speak to the employees involved one at a time, so that they do not influence each other. Then look at the packaging, which our drivers bring back after each delivery. Marks on it often settle the question of when an item was damaged. Do not rely on the delivery form, which many customers sign without looking.",
          },
        ],
        [
          { tipe: "judul", teks: "5. Put things right" },
          {
            tipe: "paragraf",
            teks: "Offer a repair first and then a replacement, which now takes 9 days to arrive instead of 16. If the customer accepts neither, you may give a refund, but the general manager must sign the form first.",
          },
        ],
        [
          { tipe: "judul", teks: "6. Check and close" },
          {
            tipe: "paragraf",
            teks: "Two weeks later, ring the customer. If all is well, close the complaint. If not, send the papers to a different branch, so that somebody who has not been involved can look at them with fresh eyes.",
          },
        ],
      ],
    },
    {
      judul: "Staying well on night shifts: advice for Aldermoor Depot staff",
      isi: [
        [
          { tipe: "judul", teks: "Your health check" },
          {
            tipe: "paragraf",
            teks: "Before your first night shift, and once a year after that, you will be offered a free health check. The results are private. Your supervisor will not see them, and will be told only if you have to be given different duties.",
          },
        ],
        [
          { tipe: "judul", teks: "Sleeping in the day" },
          {
            tipe: "paragraf",
            teks: "Keep your bedroom cool and as dark as possible, and go to bed at the same time after every shift. The main problem for most people is noise. Leave your phone in another room, and ask the depot office for a card to hang on your front door, which tells callers not to ring the bell.",
          },
        ],
        [
          { tipe: "judul", teks: "Eating and drinking" },
          {
            tipe: "paragraf",
            teks: "Have your main meal before you come to work, because the body digests food more slowly at night. The canteen closes at ten, but its cooks leave soup and salads in the cabinet beside the lift. Drink coffee only in the first half of your shift, or it may keep you awake when you get home.",
          },
        ],
        [
          { tipe: "judul", teks: "Staying alert" },
          {
            tipe: "paragraf",
            teks: "Most people find it hardest to concentrate between three and six in the morning. Finish counting and labelling before then, and keep a more active job, such as sweeping, for those hours. You may sleep for twenty minutes during your break, but a longer nap can leave you feeling worse. The alarm on a phone would wake everybody else in the rest room, so borrow a wristband that shakes silently; these are now kept in the workshop, not at reception.",
          },
        ],
        [
          { tipe: "judul", teks: "Going home" },
          {
            tipe: "paragraf",
            teks: "The journey home is a dangerous time for tired drivers. If you are not fit to drive, leave your car at the depot and ask the guard for a token, which local taxi firms accept instead of cash.",
          },
        ],
        [
          { tipe: "judul", teks: "Time with other people" },
          {
            tipe: "paragraf",
            teks: "Night work can be lonely. Our football team trains in the evenings, but the depot choir meets at four in the afternoon so that night staff can join in.",
          },
        ],
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "isian",
      jenis: "Bagan",
      perintah: "Complete the flow chart.",
      teks: 0,
      batas: { kata: 2, angka: true },
      isi: [
        {
          tipe: "paragraf",
          teks: "The first employee to be told about the problem enters the details in the ___ and checks them with the customer.",
        },
        {
          tipe: "paragraf",
          teks: "The customer is contacted by ___ and given the name of the person responsible for the case.",
        },
        {
          tipe: "paragraf",
          teks: "The complaint is graded. If someone has been hurt, it is passed immediately to the ___.",
        },
        {
          tipe: "paragraf",
          teks: "Staff are questioned individually. The ___ is inspected, as it may reveal when things went wrong.",
        },
        {
          tipe: "paragraf",
          teks: "A solution is offered. Customers who agree to have a new item must wait ___ days for it.",
        },
        {
          tipe: "paragraf",
          teks: "The customer is telephoned. If he or she is still unhappy, the case is considered again at a different ___.",
        },
      ],
      soal: [
        {
          no: 15,
          jawaban: ["duty book", "book"],
          bukti:
            "Write it in the duty book and not in the customer’s account, which is only for orders and payments.",
          bahas:
            "“Whoever hears the complaint first” sama dengan “the first employee to be told”, dan catatannya ditulis “in the duty book”. “Customer’s account” salah karena hanya untuk pesanan dan pembayaran.",
        },
        {
          no: 16,
          jawaban: ["text message", "text"],
          bukti:
            "Do this by text message, even if the customer wrote to us by email, because our emails are often mistaken for advertising.",
          bahas:
            "Pelanggan diberi tahu “who is dealing with the matter” (“the person responsible for the case”) lewat “text message”. Email tidak dipakai karena sering dikira iklan.",
        },
        {
          no: 17,
          jawaban: ["area director", "director"],
          bukti:
            "It must be sent to the area director at once, and we take no further part in it.",
          bahas:
            "“If anybody has been injured” sama dengan “if someone has been hurt”, dan “at once” sama dengan “immediately”. Keluhan itu dikirim ke “the area director”; “safety officer” baru diberi tahu belakangan.",
        },
        {
          no: 18,
          jawaban: ["packaging"],
          bukti:
            "Then look at the packaging, which our drivers bring back after each delivery.",
          bahas:
            "Setelah pegawai ditanyai “one at a time” (“individually”), yang diperiksa adalah “the packaging” (kemasannya). Bekas di kemasan sering menunjukkan kapan barangnya rusak (“when an item was damaged”). “Delivery form” salah karena banyak pelanggan menandatanganinya tanpa memeriksa barangnya.",
        },
        {
          no: 19,
          jawaban: ["9", "nine"],
          tercetak: { sesudah: "days" },
          bukti:
            "Offer a repair first and then a replacement, which now takes 9 days to arrive instead of 16.",
          bahas:
            "“A replacement” (barang pengganti) sama dengan “a new item”. Barang itu “now takes 9 days to arrive”, jadi pelanggan menunggu 9 hari. Angka 16 salah karena itu lama pengiriman yang dulu (“instead of 16”).",
        },
        {
          no: 20,
          jawaban: ["branch"],
          bukti:
            "If not, send the papers to a different branch, so that somebody who has not been involved can look at them with fresh eyes.",
          bahas:
            "Kalau pelanggan belum puas, berkasnya dikirim ke “a different branch” (cabang lain). “Look at them with fresh eyes” sama dengan “considered again”.",
        },
      ],
    },
    {
      bentuk: "isian",
      jenis: "Kalimat",
      perintah: "Complete the sentences.",
      teks: 1,
      batas: { kata: 1, angka: false },
      isi: [
        {
          tipe: "paragraf",
          teks: "After a health check, a supervisor is contacted only when the worker needs other ___.",
        },
        {
          tipe: "paragraf",
          teks: "Staff can put up a ___ at home to stop visitors from disturbing them.",
        },
        {
          tipe: "paragraf",
          teks: "Once the canteen has shut, food for night staff can be found in a ___.",
        },
        {
          tipe: "paragraf",
          teks: "Work such as ___ is recommended for the part of the night when people are least able to focus.",
        },
        {
          tipe: "paragraf",
          teks: "To avoid sleeping for too long during a break, staff can get a silent device from the ___.",
        },
        {
          tipe: "paragraf",
          teks: "Employees who are too tired to drive home can pay for a taxi with a ___.",
        },
        {
          tipe: "paragraf",
          teks: "Night workers are able to belong to the ___ because of the time of day at which it gets together.",
        },
      ],
      soal: [
        {
          no: 21,
          jawaban: ["duties"],
          bukti:
            "Your supervisor will not see them, and will be told only if you have to be given different duties.",
          bahas:
            "Supervisor “will be told only if you have to be given different duties”. “Different duties” (tugas lain) sama dengan “other duties”.",
        },
        {
          no: 22,
          jawaban: ["card"],
          bukti:
            "ask the depot office for a card to hang on your front door, which tells callers not to ring the bell",
          bahas:
            "“A card to hang on your front door” meminta tamu tidak membunyikan bel. “Hang” sama dengan “put up”, dan “callers” sama dengan “visitors”.",
        },
        {
          no: 23,
          jawaban: ["cabinet"],
          bukti:
            "The canteen closes at ten, but its cooks leave soup and salads in the cabinet beside the lift.",
          bahas:
            "Kantin tutup pukul sepuluh, tetapi juru masaknya meninggalkan sup dan salad “in the cabinet beside the lift”. “Closes” sama dengan “has shut”.",
        },
        {
          no: 24,
          jawaban: ["sweeping"],
          bukti:
            "Finish counting and labelling before then, and keep a more active job, such as sweeping, for those hours.",
          bahas:
            "“Those hours” adalah saat orang “find it hardest to concentrate” (“least able to focus”), dan pekerjaan yang disarankan “such as sweeping”. “Counting” dan “labelling” harus selesai sebelum jam itu.",
        },
        {
          no: 25,
          jawaban: ["workshop"],
          bukti:
            "so borrow a wristband that shakes silently; these are now kept in the workshop, not at reception",
          bahas:
            "“A silent device” adalah “a wristband that shakes silently”, yaitu gelang yang bergetar tanpa bunyi sehingga orang lain tidak terbangun. Gelang itu sekarang disimpan “in the workshop”. “Reception” salah karena teks bilang “not at reception”.",
        },
        {
          no: 26,
          jawaban: ["token"],
          bukti:
            "ask the guard for a token, which local taxi firms accept instead of cash",
          bahas:
            "“Not fit to drive” diparafrasekan menjadi “too tired to drive home”. Perusahaan taksi menerima “a token” sebagai pengganti uang tunai (“instead of cash”).",
        },
        {
          no: 27,
          jawaban: ["choir"],
          bukti:
            "the depot choir meets at four in the afternoon so that night staff can join in",
          bahas:
            "“The depot choir” (paduan suara) berkumpul pukul empat sore supaya pegawai malam “can join in” (“are able to belong”). “Football team” salah karena berlatih pada malam hari.",
        },
      ],
    },
  ],
};

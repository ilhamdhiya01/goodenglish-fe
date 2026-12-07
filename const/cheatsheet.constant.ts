// Isi tab "Cheat sheet". Markup ringan di dalam teks: **tebal**, *miring*
// (kalimat bahasa Inggris). Contoh ✅ bisa didengarkan, contoh ❌ tidak;
// "kalimat|catatan" menampilkan catatan tanpa ikut dibacakan.

export type CheatBlock =
  | {
      kind: "rule";
      /** Stable id "<section>/<slug>", stored with a mistake ("Lihat
       * aturannya" in Ulang). Shared with goodenglish-be
       * src/common/cheat-rules.ts — keep the two lists in sync. */
      id: string;
      title: string;
      why: string;
      ok: string[];
      bad: string[];
      /** Satu pertanyaan untuk diri sendiri sebelum bicara. */
      check?: string;
    }
  | { kind: "p"; text: string }
  | { kind: "list"; title?: string; ordered?: boolean; items: string[] }
  | {
      kind: "table";
      head: string[];
      rows: string[][];
      /** Kolom berisi kalimat bahasa Inggris (dicetak miring). */
      en?: number[];
      /** Kolom berisi kalimat salah (merah, dicoret). */
      wrong?: number;
      /** Per baris: id aturan yang dilanggar (tautan ke kartunya). */
      refs?: string[];
    }
  | { kind: "tip"; label: string; text: string }
  | { kind: "phrases"; items: string[] };

export interface CheatSection {
  id: string;
  title: string;
  blocks: CheatBlock[];
}

export const CHEAT_SECTIONS: CheatSection[] = [
  {
    id: "aturan-dasar",
    title: "Aturan dasar",
    blocks: [
      {
        kind: "rule",
        id: "aturan-dasar/be-tanpa-kata-kerja",
        title: "Tidak ada kata kerja → wajib pakai be (am/is/are/was/were).",
        why: 'Bahasa Indonesia boleh bilang *"Aku capek"*, tapi setiap kalimat bahasa Inggris wajib punya kata kerja. Kalau tidak ada, *be* yang mengisi.',
        ok: ["I am tired.", "She is at home.", "The store is open."],
        bad: ["I tired.", "She at home."],
      },
      {
        kind: "rule",
        id: "aturan-dasar/jangan-be-dobel",
        title: "Ada kata kerja → jangan tambah be.",
        why: "*be* sendiri sudah kata kerja. Dua kata kerja bertabrakan.",
        ok: ["I agree.", "It helps me.", "I feel tired."],
        bad: ["I am agree.", "It is help me.", "I am feel tired."],
      },
      {
        kind: "rule",
        id: "aturan-dasar/setelah-be",
        title:
          "Setelah be, kata kerja hanya boleh V-ing (sedang) atau V3 (di-).",
        why: "*be + V-ing* = sedang melakukan. *be + V3* = dikenai (pasif). *be + V1* atau *be + V2* tidak punya arti.",
        ok: ["I was working.|tadi sedang", "The shirt was printed.|dicetak"],
        bad: ["I was work.", "I was worked.", "I am get home."],
      },
      {
        kind: "rule",
        id: "aturan-dasar/setelah-kata-bantu",
        title: "Setelah do/does/did, can/will/should/must, dan to → selalu V1.",
        why: "Penanda waktu (-s atau lampau) sudah dibawa oleh kata bantunya, jadi kata kerjanya tidak berubah lagi. *must, should, can, will* langsung V1 tanpa to. Yang pakai to hanya *have to* dan *need to*.",
        ok: [
          "Did you go?",
          "Does he play?",
          "I will come.",
          "What should I do?",
          "I must go.",
          "I want to speak.",
        ],
        bad: [
          "Did you went?",
          "Does he plays?",
          "I must to go.",
          "I want to speaking.",
        ],
        check: "Sudah ada kata bantu di depan? Kata kerjanya kembali ke V1.",
      },
      {
        kind: "rule",
        id: "aturan-dasar/v2-sendiri",
        title: "V2 selalu berdiri sendiri, tanpa kata bantu dan tanpa -s.",
        why: "V2 sudah berarti lampau. Tambahan apa pun jadi dobel.",
        ok: ["She left him.", "I went home.", "I fell getting out of the car."],
        bad: ["She lefts him.", "I was went home.", "I am fall."],
      },
      {
        kind: "tip",
        label: "Cara cek cepat sebelum bicara",
        text: "Ada kata kerja? → pakai kata kerjanya (atau do/does/did). Tidak ada? → pakai be.",
      },
      {
        kind: "rule",
        id: "aturan-dasar/not-butuh-kata-bantu",
        title:
          "Kalimat negatif → not selalu menempel ke kata bantu (do/does/did, be, can…).",
        why: 'Bahasa Indonesia cukup menaruh "tidak" di depan kata kerja. Bahasa Inggris tidak bisa: *not* harus menempel ke kata bantu. Kalau belum ada kata bantu, pinjam *do / does / did*.',
        ok: [
          "I don't understand.",
          "She doesn't work here.",
          "I'm not busy.",
          "I can't swim.",
        ],
        bad: ["I not understand.", "She not work here."],
        check: "Ada not? Pastikan ada kata bantu di depannya.",
      },
    ],
  },
  {
    id: "am-is-are",
    title: "Memilih am / is / are & it / they",
    blocks: [
      {
        kind: "p",
        text: "Pilih berdasarkan **subjek** (siapa/apa yang dibicarakan), bukan berdasarkan kata tanya.",
      },
      {
        kind: "table",
        head: ["Subjek", "Sekarang", "Lampau", "Contoh"],
        en: [3],
        rows: [
          ["I", "am", "was", "I am busy."],
          [
            "he, she, it, satu benda, uncountable (water, stuff, money), every…, one of…",
            "is",
            "was",
            "Your class is at 9. · There is a lot of stuff. · One of my friends is here.",
          ],
          [
            "you, we, they, benda jamak",
            "are",
            "were",
            "The stores are open. · Where are you?",
          ],
        ],
      },
      {
        kind: "list",
        items: [
          "**Di pertanyaan**, subjek ada **setelah** be: *What are the things…?* → subjeknya *the things* (jamak) → *are*.",
        ],
      },
      {
        kind: "tip",
        label: "Trik",
        text: "Ganti subjeknya dengan he/she/it atau they. *your class → it → is.* *the things → they → are.*",
      },
      {
        kind: "rule",
        id: "am-is-are/benda-jamak-they",
        title: "Benda jamak → they / them, bukan cuma untuk orang.",
        why: 'Kata ganti dipilih dari **jumlah**, bukan dari orang atau benda. Satu → *it*. Banyak → *they* (pelaku) atau *them* (yang dikenai). Bahasa Indonesia cukup bilang "itu", bahasa Inggris harus pilih.',
        ok: [
          "My hands are dirty.",
          "They need washing.|tangannya",
          "I'll wash them.|tangannya",
        ],
        bad: [],
        check:
          "Yang dibicarakan satu atau banyak? Satu → it, banyak → they/them.",
      },
      {
        kind: "rule",
        id: "am-is-are/you-are",
        title: "you → selalu are / were, walaupun cuma satu orang.",
        why: "*you* dipakai untuk satu orang maupun banyak, dan kata kerjanya selalu ikut bentuk jamak.",
        ok: ["Where are you?", "You were right.", "Are you OK?"],
        bad: ["Where is you?", "You was born in Bandung."],
        check: "Subjeknya you? Pakai are / were.",
      },
    ],
  },
  {
    id: "tense",
    title: "Kapan pakai tense apa",
    blocks: [
      {
        kind: "table",
        head: ["Maksud", "Pola", "Contoh"],
        en: [2],
        rows: [
          [
            "Kebiasaan / fakta",
            "V1 (+s untuk he/she/it)",
            "I work out every day. · She works in Jakarta.",
          ],
          [
            "Sedang terjadi / rencana dekat",
            "am/is/are + V-ing",
            "I'm on my way. · Are you going to Jakarta tomorrow?",
          ],
          [
            "Sudah selesai (ada waktu lampau)",
            "V2",
            "I went to Bali last year.",
          ],
          [
            "Tadi sedang",
            "was/were + V-ing",
            "I was taking a shower when you called.",
          ],
          [
            "Sudah / pernah (hasilnya terasa sekarang)",
            "have/has + V3",
            "I've finished. · I've been to Bali. · I have never been fishing.",
          ],
          [
            "Dari dulu sampai sekarang (masih lanjut)",
            "have been + V-ing + for/since",
            "I've been learning English for two months.",
          ],
          [
            "Di- (pasif)",
            "be + V3 (rinci di bagian Kalimat pasif)",
            "My phone was stolen. · The bug has been fixed.",
          ],
          [
            "Akan, ada rencana / ada bukti",
            "going to + V1",
            "It's going to rain. (langit mendung)",
          ],
          [
            "Akan, janji / keputusan spontan",
            "will + V1",
            "I'll be there. · I'll call you.",
          ],
        ],
      },
      {
        kind: "list",
        title: "was vs have been",
        items: [
          "*was* → sudah lewat dan selesai, biasanya ada waktu jelas: *I was busy yesterday.*",
          '*have been* → masih nyambung ke sekarang: *I have been busy all week* (sampai sekarang masih sibuk), atau pengalaman "pernah" tanpa menyebut kapan.',
        ],
      },
      {
        kind: "list",
        items: [
          "**Yang paling sering dipakai di obrolan:** Present Simple dan Past Simple. Kuasai dua ini dulu.",
        ],
      },
      {
        kind: "rule",
        id: "tense/he-she-it-s",
        title: "Kebiasaan atau fakta dengan he / she / it → V1 + -s / -es.",
        why: "Untuk kebiasaan dan fakta pakai simple present. Kalau subjeknya satu orang atau benda (*he, she, it*, nama orang), kata kerjanya ditambah -s, atau -es setelah o, s, sh, ch, x. *I, you, we, they* tanpa -s.",
        ok: [
          "She works in a bank.",
          "My mom cooks every day.",
          "He watches TV at night.",
        ],
        bad: ["She work in a bank.", "My mom cook every day."],
        check: "Subjeknya he / she / it? Tambah -s di kata kerjanya.",
      },
      {
        kind: "rule",
        id: "tense/being-sifat",
        title: "be + being + kata sifat → sikap sementara, bukan sifat tetap.",
        why: '*being* = "lagi bersikap" saat ini saja. Tanpa *being*, artinya memang sifat orangnya. Mirip beda "lagi malas" dan "pemalas".',
        ok: [
          "Am I being too lazy?|lagi malas",
          "Am I lazy?|memang pemalas",
          "You're being rude.|barusan kasar",
        ],
        bad: [],
        check:
          "Cuma sekarang, atau memang sifatnya? Cuma sekarang → pakai being.",
      },
      {
        kind: "rule",
        id: "tense/i-wish",
        title: "I wish + were / V2 / could → andai (tidak nyata).",
        why: 'V2 di sini bukan lampau, tapi tanda "tidak nyata". *were* dipakai untuk semua subjek, termasuk I.',
        ok: [
          "I wish I were a good singer.",
          "I wish I had more time.",
          "I wish I could sing.",
        ],
        bad: [],
        check:
          "Ini keinginan yang belum nyata? Mundurkan satu langkah: am → were, have → had, can → could.",
      },
      {
        kind: "rule",
        id: "tense/waktu-lampau-v2",
        title:
          "Ada waktu lampau yang jelas (yesterday, last year, ago) → V2, bukan have + V3.",
        why: "*have + V3* dipakai kalau waktunya tidak disebut, karena yang penting hasilnya sekarang. Begitu waktunya disebut dan sudah lewat, pakai V2.",
        ok: [
          "I went to Bali last year.",
          "I saw him yesterday.",
          "I've been to Bali.|tanpa waktu",
        ],
        bad: ["I have been to Bali last year.", "I have seen him yesterday."],
        check: "Ada yesterday / last … / ago? Pakai V2.",
      },
      {
        kind: "rule",
        id: "tense/kata-kerja-keadaan",
        title:
          "Kata kerja keadaan (know, like, want, need, understand) → tanpa -ing.",
        why: 'Kata kerja ini menggambarkan keadaan, bukan kegiatan yang sedang berjalan, jadi tidak dipakai dengan *am / is / are + -ing*, walaupun artinya "sekarang".',
        ok: ["I don't understand.", "I want a coffee.", "I know him."],
        bad: ["I'm not understanding.", "I'm wanting a coffee."],
        check:
          "Kata kerjanya know / like / want / need / understand? Jangan pakai -ing.",
      },
    ],
  },
  {
    id: "sudah-belum",
    title: "Sudah, belum, pernah",
    blocks: [
      {
        kind: "rule",
        id: "sudah-belum/have-v3",
        title: "Tanya sudah / belum / pernah → Have/Has + subjek + V3?",
        why: 'Yang ditanya hasilnya **sekarang** ("sudah makan belum?"), bukan kapan kejadiannya. Jawabnya pendek, pakai *have* lagi.',
        ok: [
          "Have you eaten?",
          "Have you washed your hands?",
          "Has she arrived?",
          "Yes, I have.",
          "Not yet.",
        ],
        bad: [],
        check: "Yang ditanya hasilnya sekarang? Mulai dengan Have/Has.",
      },
      {
        kind: "list",
        title: "Kapan tidak pakai have",
        items: [
          "Ada waktu lampau yang jelas (*yesterday, last night*) → pakai **did**: *Did you eat yesterday?*",
          "Yang ditanya keadaan, bukan kegiatan → pakai **be**: *Are you ready yet?*",
          "**been** = V3 dari *be*. Dipakai kalau tidak ada kata kerja lain: *Have you ever been to Bali?* Sama dengan *Have you ever visited Bali?* (*visit* tanpa to).",
          "*ever* terutama di pertanyaan. Di kalimat positif tanpa ever: *I have been to Bali.*",
        ],
      },
      {
        kind: "rule",
        id: "sudah-belum/yet",
        title:
          "yet → belum. Di pertanyaan dan kalimat negatif, di akhir kalimat.",
        why: '*yet* menunggu sesuatu yang belum terjadi, jadi hanya muncul saat bertanya atau bilang "belum".',
        ok: ["Have you eaten yet?", "I haven't eaten yet.", "Not yet."],
        bad: ["I haven't eaten already."],
        check: 'Maksudnya "belum"? Pakai yet, taruh di akhir.',
      },
      {
        kind: "rule",
        id: "sudah-belum/already",
        title: "already → sudah. Di kalimat positif.",
        why: "*already, yet, just* tidak mengubah bentuk kata kerja. Yang menentukan tetap kata bantunya: ada *have* → V3, tanpa *have* → V2.",
        ok: ["I've already eaten.|have → V3", "I already ate.|tanpa have → V2"],
        bad: ["I already eaten."],
        check: "Ada have di depan? Ada → V3. Tidak ada → V2.",
      },
      {
        kind: "table",
        head: ["Pola", "Arti", "Contoh"],
        en: [2],
        rows: [
          ["just + **V2**", "baru saja", "I just told him."],
          ["have just + **V3**", "baru saja", "I've just finished."],
          ["just + **V1**", "cuma", "I just want to sleep."],
        ],
      },
    ],
  },
  {
    id: "pasif",
    title: "Kalimat pasif (di-)",
    blocks: [
      {
        kind: "p",
        text: "Pakai pasif kalau yang penting **barangnya atau kejadiannya**, bukan siapa yang melakukan. Polanya selalu **be + V3**: *be* mengikuti waktu, V3 tidak pernah berubah.",
      },
      {
        kind: "table",
        head: ["Waktu", "Pola", "Contoh"],
        rows: [
          [
            "Sekarang",
            "am/is/are + V3",
            "*The shirts **are made** in Bandung.* → Kaosnya dibuat di Bandung.",
          ],
          [
            "Sedang",
            "am/is/are being + V3",
            "*Your order **is being packed**.* → Pesananmu sedang dikemas.",
          ],
          [
            "Lampau",
            "was/were + V3",
            "*The shirt **was printed** yesterday.* → Kaosnya dicetak kemarin.",
          ],
          [
            "Akan",
            "will be + V3",
            "*It **will be sent** tomorrow.* → Akan dikirim besok.",
          ],
          [
            "Sudah",
            "has/have been + V3",
            "*The order **has been sent**.* → Pesanannya sudah dikirim.",
          ],
        ],
      },
      {
        kind: "rule",
        id: "pasif/be-ikut-waktu",
        title: "be ikut waktu, V3 tetap.",
        why: "Yang berubah hanya *be* (is → was → will be → has been). Kata kerjanya selalu bentuk ke-3, tidak pernah V1 atau V2. Tanpa *be*, artinya jadi aktif: *The order has sent* = pesanannya yang mengirim sesuatu.",
        ok: [
          "The shirt is made in Bandung.",
          "It was sent yesterday.",
          "The order has been sent.",
        ],
        bad: [
          "The shirt is make in Bandung.",
          "It was send yesterday.",
          "The order has sent.",
        ],
        check:
          "Artinya *di-*? Pakai be + V3. Lalu cek: be-nya sudah sesuai waktu?",
      },
      {
        kind: "rule",
        id: "pasif/aktif-atau-pasif",
        title:
          "Pelaku jelas → kalimat aktif. Pelaku tidak penting atau tidak diketahui → pasif.",
        why: "Bahasa Indonesia sering memakai *di-* walau pelakunya disebut. Di bahasa Inggris, kalau pelakunya jelas, kalimat aktif lebih wajar. *by …* dipakai hanya kalau pelakunya justru informasi penting.",
        ok: [
          "We print the shirts in Bandung.|aktif, pelaku jelas",
          "My phone was stolen.|pelaku tidak tahu",
          "This design was made by my sister.|pelaku penting",
        ],
        bad: [],
        check:
          "Siapa pelakunya penting untuk diceritakan? Kalau ya, pakai aktif atau by …",
      },
      {
        kind: "list",
        title: "Negatif & pertanyaan",
        items: [
          "Negatif → *not* setelah kata bantu pertama: *It **wasn't printed**.* · *The order **hasn't been sent** yet.*",
          "Tanya → kata bantu pertama pindah ke depan subjek: *Was it printed?* · *Has the order been sent?* · *When will it be sent?*",
        ],
      },
      {
        kind: "tip",
        label: "Cara cepat",
        text: "Coba ucapkan dalam bahasa Indonesia. Kalau cocok pakai *di-* (dibuat, dikirim, dicetak) → **be + V3**, lalu sesuaikan *be* dengan waktunya.",
      },
    ],
  },
  {
    id: "pertanyaan",
    title: "Membuat pertanyaan",
    blocks: [
      {
        kind: "list",
        title: "Aturan: kata bantu pindah ke depan subjek",
        items: [
          "*You are ready.* → *Are you ready?*",
          "*I can eat it.* → *Can I eat it?*",
          "*You don't call me.* → *Why don't you call me?*",
          "*I can't speak like you.* → *Why can't I speak like you?*",
        ],
      },
      {
        kind: "list",
        title: "Pola khusus",
        items: [
          "*What does it mean?* (mean = kata kerja → does). *What's the meaning?* (meaning = kata benda → is).",
          "Pertanyaan **di dalam kalimat** → urutan normal, do hilang: *I don't know what it means.* · *I understand what you mean.*",
          "Frekuensi: *How often do you go?* atau *How many times a week…?* (bukan *how many do you*)",
          "Transportasi: *How did you get here?*",
        ],
      },
      {
        kind: "rule",
        id: "pertanyaan/preposisi-di-akhir",
        title: "Preposisi di pertanyaan → pindah ke akhir.",
        why: "Asalnya kalimat biasa: *You are from Indonesia.* Saat jadi pertanyaan, *Indonesia* diganti *where*, tapi *from* tetap ikut dan pindah ke akhir.",
        ok: [
          "Where are you from?",
          "What are you talking about?",
          "Where did you get my username from?",
        ],
        bad: [],
        check:
          "Kalimat aslinya pakai from/about/to? Jangan dibuang, taruh di akhir.",
      },
      {
        kind: "rule",
        id: "pertanyaan/hari-jam-tanggal",
        title: "Tanya hari / jam / tanggal → What day / time / date is it?",
        why: "*day, time, date* menempel ke *what*, dan subjeknya *it*. Jawabannya juga mulai dengan *It's*.",
        ok: [
          "What day is it today?",
          "It's Monday.",
          "What time is it?",
          "What's the date today?",
        ],
        bad: ["What's day today?"],
        check:
          "Ada it di pertanyaanmu? Tanpa it, kalimatnya tidak punya subjek.",
      },
      {
        kind: "table",
        head: ['"Ada apa?"', "Dipakai untuk", "Catatan"],
        en: [0],
        rows: [
          [
            "What's the matter? · What's wrong?",
            "menanyakan masalah orangnya",
            "mis. temanmu kelihatan sedih",
          ],
          [
            "What happened?",
            "menanyakan kejadiannya",
            "*what* jadi subjek, langsung V2",
          ],
          [
            "What's going on?",
            "situasinya membingungkan",
            "mis. tiba-tiba ramai",
          ],
        ],
      },
      {
        kind: "rule",
        id: "pertanyaan/pinjam-do",
        title:
          "Ada kata kerja tapi tidak ada kata bantu → pinjam do / does / did, kata kerjanya kembali V1.",
        why: "Pertanyaan butuh kata bantu di depan subjek. Kalimat Present/Past Simple tidak punya, jadi pinjam *do / does / did*. Penanda waktunya pindah ke kata bantu itu: *starts* → *does … start*, *went* → *did … go*.",
        ok: [
          "What do you want?",
          "What time does your class start?",
          "Where did you go?",
          "How do you feel?",
        ],
        bad: [
          "Where were you go?",
          "How were you feel?",
          "What time does your class starts?",
        ],
        check: "Ada kata kerja? Pakai do / does / did, bukan be.",
      },
      {
        kind: "rule",
        id: "pertanyaan/tanpa-kata-kerja-be",
        title:
          "Tidak ada kata kerja sama sekali → be pindah ke depan, bukan do.",
        why: "Kalimat aslinya pakai *be* (*You are from Bandung.*). Saat jadi pertanyaan, *be* itu yang pindah ke depan. *do* hanya untuk kalimat yang punya kata kerja.",
        ok: [
          "Where are you from?",
          "Where were you yesterday?",
          "Are you ready?",
        ],
        bad: ["Where do you from?", "Do you ready?"],
        check: "Kalimat aslinya pakai am / is / are? Pindahkan itu ke depan.",
      },
      {
        kind: "rule",
        id: "pertanyaan/satu-kata-bantu",
        title: "Satu pertanyaan → satu kata bantu saja.",
        why: "*can, will, be, do* sama-sama kata bantu. Yang pindah ke depan cukup satu, jangan ditumpuk. *What's* sudah berisi *is*.",
        ok: ["Can I eat it?", "What's this?", "Where is the toilet?"],
        bad: ["Am I can eat it?", "What's is the toilet?", "Do you can swim?"],
        check:
          "Sudah ada can / will / is di depan? Jangan tambah kata bantu lain.",
      },
      {
        kind: "rule",
        id: "pertanyaan/what-like",
        title: "Seperti apa? → What + be + benda + like? Tanpa it tambahan.",
        why: '*like* di sini artinya "seperti", dan subjeknya bendanya sendiri. Jangan pakai *How … like*, dan jangan tambah *it* kalau bendanya sudah disebut.',
        ok: [
          "What's the weather like?",
          "What's your new office like?",
          "What's she like?",
        ],
        bad: ["How's the weather like?", "What it's your office like?"],
        check: "Menanyakan seperti apa? What + be + benda + like.",
      },
      {
        kind: "rule",
        id: "pertanyaan/what-happened",
        title:
          "Tanya kejadian atau pelaku → What happened? / Who called? (langsung V2, tanpa did).",
        why: "Yang ditanya adalah kejadian atau pelakunya sendiri, jadi *what / who* berdiri di tempat subjek. Tidak perlu *did* dan tidak perlu *is*.",
        ok: [
          "What happened?",
          "What happened to your phone?",
          "Who called you?",
        ],
        bad: ["What is happend?", "What did happen?", "Who did call you?"],
        check:
          "Yang ditanya kejadiannya atau pelakunya? Langsung V2, tanpa did.",
      },
    ],
  },
  {
    id: "a-an-the",
    title: "a / an / the",
    blocks: [
      {
        kind: "p",
        text: "Bahasa Indonesia tidak punya kata ini, jadi perlu kebiasaan baru. Tanya tiga hal:",
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "**Bisa dihitung?** Tidak (water, stuff, information, coffee) → tanpa a.",
          "**Satu?** Tidak (jamak: shoes, people) → tanpa a. Ya → lanjut ke 3.",
          "**Sudah jelas yang mana?** Belum → **a/an**. Sudah → **the**.",
        ],
      },
      {
        kind: "list",
        items: [
          "*a* sebelum bunyi konsonan, *an* sebelum bunyi vokal: *a spouse, a Grab, an umbrella, an hour* (h tidak dibunyikan).",
          "*the* kalau sudah dibicarakan atau sudah jelas dari situasi: *I ordered a Grab. The Grab is here.* · *the gym, the office* (yang biasa didatangi).",
          "*the same* selalu pakai *the*: *It's still the same.*",
        ],
      },
      {
        kind: "list",
        title: "some / any / no",
        items: [
          "*some* di kalimat positif: *There is some water.*",
          "*any* di negatif dan pertanyaan: *Is there any water?* · *There isn't any water.*",
          "*no* langsung + benda, tanpa any: *There is no water.* ❌ *There is no any water.*",
        ],
      },
      {
        kind: "rule",
        id: "a-an-the/satu-negatif",
        title: "Satu kalimat → satu negatif saja.",
        why: '*nothing* sudah berarti "tidak ada apa-apa". Kalau ditambah *didn\'t*, negatifnya dobel. Pilih salah satu.',
        ok: ["I didn't do anything.", "I did nothing."],
        bad: ["I didn't do nothing."],
        check: "Sudah ada not / didn't? Pakai anything, bukan nothing.",
      },
      {
        kind: "list",
        title: "other / another",
        items: [
          "*other* + benda / setelah no (*no other person*) · *another* = satu lagi (*another coffee*) · *others* sendirian (*the others*).",
        ],
      },
      {
        kind: "tip",
        label: "Tanpa a/the sama sekali",
        text: "*go home, go to work, go to school, go to bed, by bus, by taxi.*",
      },
      {
        kind: "rule",
        id: "a-an-the/tunggal-butuh-a",
        title:
          "Benda tunggal yang bisa dihitung → wajib a / an / the. Jamak → tanpa a.",
        why: 'Bahasa Indonesia bisa bilang "aku punya mobil" tanpa kata apa pun. Bahasa Inggris tidak: benda tunggal harus ditemani *a/an*, *the*, atau *my/your*. Benda jamak tidak boleh pakai *a*, karena *a* = satu.',
        ok: [
          "I have a car.",
          "I have a spouse.",
          "They sell shoes.",
          "My phone is new.",
        ],
        bad: ["I have car.", "I have spouse.", "They sell a shoes."],
        check: "Bendanya satu dan bisa dihitung? Tambah a / the / my.",
      },
      {
        kind: "rule",
        id: "a-an-the/every-tunggal",
        title: "every / one of … → kata kerjanya tunggal (+ -s).",
        why: '*every store* = setiap toko satu per satu, jadi tunggal. *one of my friends* = satu orang: bendanya jamak, kata kerjanya tunggal. *every* sudah berarti "semua tanpa kecuali", jadi jangan digabung dengan *usually*; pakai *most*.',
        ok: [
          "Every store has a fitting room.",
          "One of my friends lives in Makassar.",
          "Most stores have a fitting room.",
        ],
        bad: [
          "Every store usually have a fitting room.",
          "One of my friend live in Makassar.",
        ],
        check: "Ada every / one of? Kata kerjanya pakai -s.",
      },
    ],
  },
  {
    id: "to-atau-ing",
    title: "to + V1 atau V-ing?",
    blocks: [
      {
        kind: "table",
        head: ["Setelah kata ini", "Pakai", "Contoh"],
        en: [2],
        rows: [
          [
            "want, need, have to, ready, supposed, be able",
            "**to + V1**",
            "I want to go. · I'm ready to practice.",
          ],
          [
            "like, love, enjoy, hate, stop, finish, practice",
            "**V-ing**",
            "I liked drawing. · I'm practicing speaking.",
          ],
          [
            "be used to, get used to, look forward to",
            '**V-ing** (to di sini = "terhadap", bukan "untuk")',
            "I'm used to speaking English.",
          ],
          [
            "preposisi: for, about, before, after",
            "**V-ing**",
            "Thanks for helping me.",
          ],
          ["ask + orang", "**to + V1**", "I asked my friend to take me home."],
          [
            "let, make, have + orang",
            "**V1** (tanpa to)",
            "Let them know. · I have my friend look after my pet.",
          ],
          ["help + orang", "**V1**", "It helps me relax."],
        ],
      },
      {
        kind: "p",
        text: '**Kenapa *I liked drawing* padahal *liked* sudah lampau?** Karena *drawing* di sini bukan "sedang", tapi "kegiatan menggambar" (dijadikan kata benda). Penanda lampau cukup di *liked*.',
      },
      {
        kind: "list",
        title: "Lain-lain",
        items: [
          "*so (that)* + kalimat = supaya: *I speak English every day so that I get used to it.*",
          "Minta: *Can I have the menu?* (langsung minta barang) · *I asked for water.* (cerita) · *I asked him to help.* (minta orang melakukan)",
        ],
      },
      {
        kind: "rule",
        id: "to-atau-ing/kata-kerja-to-ing",
        title: "want / need / plan → to + V1. enjoy / finish / stop → V-ing.",
        why: "Bentuk kata kerja kedua ditentukan oleh kata kerja pertama, bukan oleh artinya. Hafalkan per kelompok di tabel di atas.",
        ok: ["I want to go.", "I enjoy cooking.", "I finished working."],
        bad: ["I want go.", "I want to going.", "I enjoy to cook."],
        check: "Kata kerja pertamanya apa? Cek kelompoknya di tabel.",
      },
      {
        kind: "rule",
        id: "to-atau-ing/used-to",
        title:
          "used to + V1 = dulu biasanya. be / get used to + V-ing = terbiasa.",
        why: 'Bentuknya mirip tapi artinya beda. *used to* tanpa *be* = kebiasaan dulu, sekarang tidak lagi. Dengan *be / get*, *to* di sini kata depan ("terhadap"), jadi diikuti V-ing.',
        ok: [
          "I used to swim.|dulu",
          "I'm used to speaking English.|sudah terbiasa",
          "I'm getting used to it.|mulai terbiasa",
        ],
        bad: ["I used to swimming.", "I'm used to speak English."],
        check:
          'Maksudnya "dulu" atau "terbiasa"? Terbiasa → be / get used to + V-ing.',
      },
    ],
  },
  {
    id: "preposisi",
    title: "Preposisi tempat & kendaraan",
    blocks: [
      {
        kind: "list",
        items: [
          "**in** = di dalam area: *in Jakarta, in Karanganyar, in the yard, in the drawer.*",
          "**on** = di atas permukaan / nama jalan: *on the table, on the bookshelf, on Sudirman Street.*",
          "**at** = tempat kegiatan: *at the gym, at the office, at the zoo, at home.*",
        ],
      },
      {
        kind: "table",
        head: ["Jenis", "Naik", "Turun", "Di dalam"],
        en: [3],
        rows: [
          [
            "bus, kereta, pesawat, motor, sepeda",
            "**get on**",
            "**get off**",
            "I'm on the bus. · I'm on a Gojek.",
          ],
          [
            "mobil, taksi, Grab car",
            "**get in**",
            "**get out of**",
            "I'm in the car. · I'm in a Grab.",
          ],
        ],
      },
      {
        kind: "list",
        items: [
          "*take the bus* = memilih bus · *by bus* (tanpa the) = dengan bus · *drive* = pakai mobil sendiri · *give someone a ride* = mengantar · *I'm on my way* = otw · *heading home* = menuju pulang.",
          "*I'm almost home* / *I just got home* / *I'm home* (bukan *I'm getting home*).",
        ],
      },
      {
        kind: "rule",
        id: "preposisi/tanpa-to",
        title: "home, here, there → tanpa to.",
        why: '*home, here, there* sudah mengandung arti "ke". Tapi kalau ada kata lain di depannya (*your home, the office*), *to* dipakai lagi.',
        ok: ["I go home.", "Get here early.", "I'm going to your home."],
        bad: ["I go to home.", "Get to here."],
        check: "Tujuannya home / here / there? Hapus to.",
      },
      {
        kind: "rule",
        id: "preposisi/kendaraan",
        title:
          "bus, kereta, motor → on (get on / get off). Mobil, taksi → in (get in / get out of).",
        why: "Bus dan kereta bisa dijalani di dalamnya, motor diduduki di atasnya, jadi *on*. Mobil dimasuki seperti ruang kecil, jadi *in*. Jatuh dari motor = *fell off*. Jatuh saat turun dari mobil = *fell getting out of*.",
        ok: [
          "I'm on the bus.",
          "I'm in a Grab.",
          "I fell off the motorcycle.",
          "I fell getting out of the car.",
        ],
        bad: [
          "I fell off the car.",
          "I got off from the bus.",
          "I'm on the car.",
        ],
        check: "Mobil atau taksi? Pakai in / out of.",
      },
    ],
  },
  {
    id: "preposisi-lain",
    title: "Preposisi bahasa, kemampuan & keadaan",
    blocks: [
      {
        kind: "p",
        text: "Preposisi bukan cuma untuk tempat. Logikanya tetap sama: **in** = di dalam, **on** = sedang aktif, **at** = satu titik.",
      },
      {
        kind: "rule",
        id: "preposisi-lain/bahasa-in",
        title: "Bahasa → in.",
        why: "Bahasa itu seperti wadah: kalimatnya ada *di dalam* bahasa itu. Tapi kalau bahasanya jadi objek (*speak, learn, study*), tidak perlu preposisi.",
        ok: [
          "Say it in English.",
          "What's this in English?",
          "I speak English.|tanpa in",
        ],
        bad: ["Say it with English.", "What's this by English?"],
      },
      {
        kind: "rule",
        id: "preposisi-lain/good-at",
        title: "Jago melakukan sesuatu → good at (+ V-ing).",
        why: 'Jago itu soal satu kegiatan, jadi pakai *at* (titik). Jangan terjemahkan "pintar **dalam**" jadi *in*. Kalau setelah *at* ada kata kerja, pakai V-ing.',
        ok: [
          "I'm good at English.",
          "She's bad at cooking.",
          "I'm getting better at speaking.",
        ],
        bad: ["I'm good in English.", "I'm good at speak."],
      },
      {
        kind: "list",
        title: "Pasangan lain dengan in",
        items: [
          "**interested in** = tertarik: *I'm interested in music.*",
          "**experience in** / **skilled in** = berpengalaman atau ahli di satu bidang (sering dipakai di CV): *I have experience in marketing.*",
        ],
      },
      {
        kind: "rule",
        id: "preposisi-lain/keadaan-in",
        title: "Sedang berada dalam suatu keadaan → in.",
        why: "Bayangkan keadaan itu seperti ruangan: kamu sedang *di dalam* masalah, *di dalam* buru-buru, *di dalam* mood yang baik.",
        ok: [
          "The car is in good condition.",
          "I'm in a hurry.",
          "He's in trouble.",
          "She's in a good mood.",
        ],
        bad: ["The car is on good condition.", "I'm on a hurry."],
      },
      {
        kind: "table",
        head: ["Preposisi", "Rasanya", "Contoh"],
        en: [2],
        rows: [
          [
            "**in**",
            "sedang di dalam keadaan itu",
            "in good condition · in trouble · in pain · in love",
          ],
          [
            "**on**",
            "status yang sedang aktif",
            "on sale · on time · on leave · on a diet · on vacation",
          ],
          ["**at**", "satu titik / posisi", "at risk · at work · at peace"],
          [
            "**under**",
            "sedang ditekan atau diproses",
            "under pressure · under control · under construction",
          ],
        ],
      },
      {
        kind: "rule",
        id: "preposisi-lain/sifat-preposisi",
        title: "Kata sifat + preposisi → hafalkan sepaket.",
        why: 'Pasangan ini tidak selalu bisa ditebak dengan logika, dan sering salah karena terjemahan "dengan". Hafalkan pasangannya, jangan per kata.',
        ok: [
          "I'm afraid of dogs.",
          "I'm proud of you.",
          "I'm tired of waiting.",
          "I'm worried about you.",
          "She's married to my cousin.",
        ],
        bad: ["I'm afraid with dogs.", "She's married with my cousin."],
      },
      {
        kind: "tip",
        label: "Cara cepat memilih",
        text: "Tanya diri sendiri: ini *di dalam* sesuatu (**in**), *sedang berjalan* (**on**), atau *satu titik* (**at**)? Kalau berpasangan dengan kata sifat, jangan ditebak. Pakai pasangan yang sudah dihafal.",
      },
    ],
  },
  {
    id: "kata-tertukar",
    title: "Kata yang sering tertukar",
    blocks: [
      {
        kind: "rule",
        id: "kata-tertukar/like-looks-like",
        title: "like → suka. looks like / sounds like → seperti.",
        why: "*like* yang berarti suka adalah kata kerja, jadi dapat -s untuk he/she. *looks like* = kelihatan mirip, *sounds like* = kedengarannya seperti.",
        ok: ["She likes coffee.|suka", "She looks like her mom.|mirip"],
        bad: [],
        check: 'Maksudnya "suka" atau "mirip"? Mirip → looks like.',
      },
      {
        kind: "table",
        head: ["look + …", "Arti", "Contoh"],
        en: [2],
        rows: [
          ["**look at**", "melihat ke arah", "She looks at me."],
          ["**look like**", "mirip", "He looks like his dad."],
          ["**look for**", "mencari", "I'm looking for my keys."],
          ["**look after**", "merawat", "I look after my pet."],
          ["**look** + kata sifat", "kelihatan", "You look tired."],
        ],
      },
      {
        kind: "rule",
        id: "kata-tertukar/look-at",
        title: "Ada bendanya → look at. Tidak ada benda → look saja.",
        why: '*look* sendirian cuma "lihat!". Begitu ada yang dilihat, wajib pakai *at*, bukan *to*.',
        ok: ["She looks at me.", "Look!"],
        bad: ["She looks to me."],
        check: "Ada benda/orang yang dilihat? Tambah at.",
      },
      {
        kind: "table",
        head: ["Kata", "Arti", "Contoh"],
        en: [2],
        rows: [
          [
            "**see**",
            "tertangkap mata (tidak sengaja), langsung + objek",
            "I saw your message.",
          ],
          ["**look at**", "sengaja melihat", "Look at this photo."],
          ["**watch**", "menonton, lama", "I watched a movie."],
        ],
      },
      {
        kind: "rule",
        id: "kata-tertukar/see-hear-ing",
        title: "Melihat kejadian → see / hear + objek + V-ing (tanpa is/was).",
        why: '-ing di sini = "sedang" **saat kamu melihatnya**, bukan sekarang. Jadi tidak perlu *is/was*, dan tidak pakai V2.',
        ok: ["I saw two cats fighting.", "I saw my mom cooking."],
        bad: [
          "I looked two cats fight.",
          "I saw my mom is cooking.",
          "I saw two cats fought.",
        ],
        check:
          "Melihat orang yang sedang melakukan sesuatu? saw + orangnya + V-ing.",
      },
      {
        kind: "rule",
        id: "kata-tertukar/matter",
        title: "matter → penting (kata kerja) atau masalah (kata benda).",
        why: 'Sebagai kata kerja, *matter* = "penting", jadi negatifnya pakai *doesn\'t*, bukan *is not*. Sebagai kata benda = "masalah".',
        ok: [
          "It doesn't matter.|tidak penting",
          "Your opinion matters.|penting",
          "What's the matter?|ada masalah apa",
        ],
        bad: ["It's not matter."],
        check: "\"Tidak penting\"? It doesn't matter, bukan It's not.",
      },
      {
        kind: "p",
        text: "**no matter** + kata tanya (*what, how, where*) = apa pun / bagaimanapun: *No matter what happens, keep speaking.*",
      },
      {
        kind: "rule",
        id: "kata-tertukar/must-be",
        title: "must be → pasti (menebak dengan yakin), bukan harus.",
        why: '*must* + kata kerja = harus. Tapi *must be* untuk menebak keadaan orang = "pasti". Mirip "kamu pasti capek ya".',
        ok: ["You must be tired.", "You must be a patient person."],
        bad: [],
        check: "Sedang menebak keadaan orang? Pakai must be.",
      },
    ],
  },
  {
    id: "waktu",
    title: "Waktu & frekuensi",
    blocks: [
      {
        kind: "list",
        items: [
          "**for** + lama waktu: *for two hours, for a week.*",
          "**at** jam pasti (*at 7*), **around/about** kira-kira (*around 7, for about two hours*). Kalau pasti, tidak perlu about.",
          "*once, twice, three times a week* · *every Saturday* (tanpa on) · *this year, last night* (tanpa in) · *two years ago.*",
        ],
      },
      {
        kind: "rule",
        id: "waktu/anymore",
        title: "anymore → sudah tidak lagi. Di akhir kalimat dan butuh not.",
        why: '*anymore* sendiri tidak berarti "tidak", cuma "lagi". Jadi tetap butuh *don\'t / doesn\'t*. Kebalikan dari *still* (masih).',
        ok: [
          "You don't call me baby anymore.",
          "Why don't you call me baby anymore?",
          "He no longer calls me.|formal, tanpa not",
        ],
        bad: ["He calls me anymore."],
        check: 'Maksudnya "sudah tidak lagi"? Ada not-nya belum?',
      },
      {
        kind: "rule",
        id: "waktu/during-while",
        title: "during + kata benda. while + kalimat (subjek + kata kerja).",
        why: 'Artinya sama-sama "selama / sewaktu", tapi polanya beda: *during* diikuti kata benda, *while* diikuti subjek + kata kerja.',
        ok: [
          "during the meeting",
          "while I was in the meeting",
          "during my holiday",
        ],
        bad: ["during I'm on holiday", "while the meeting"],
        check: "Setelahnya ada subjek + kata kerja? Pakai while.",
      },
      {
        kind: "rule",
        id: "waktu/until-now",
        title:
          "Masih sampai sekarang → still, atau have been … for / since. Bukan until now.",
        why: '*until now* terdengar seperti "sampai sekarang, lalu berhenti". Untuk "masih", pakai *still*. Untuk lamanya, pakai *have been … for / since*.',
        ok: [
          "I'm still learning.",
          "I've been learning English for two months.",
          "I've lived here since 2020.",
        ],
        bad: ["Until now I'm learning.", "I learn English until now."],
        check: 'Maksudnya "masih"? Pakai still.',
      },
    ],
  },
  {
    id: "urutan-kata",
    title: "Urutan kata",
    blocks: [
      {
        kind: "list",
        items: [
          "**Subjek → kata kerja → objek**: *Can you put these pens on the table?* ❌ *These pens can you put…*",
          "**usually, always, never, often** → setelah subjek, sebelum kata kerja: *I usually go…* Setelah be: *I'm usually busy.* Hanya *usually/sometimes* boleh di awal kalimat.",
          "**it / that / this** untuk hal yang sudah disebut: *I play games. It helps me relax.* ❌ *that's can* (that's = that is, bertabrakan dengan can)",
          "Jangan ulang subjek dengan it: ✅ *I think this task is hard.* ❌ *this task it's hard.*",
          "**Perintah tanpa subjek:** *Go straight, then turn left.* · *Put on your hat.* · *Don't be noisy.* · *Never let them know.*",
          "**Cuaca selalu subjek it:** *It's going to rain.* · *It's foggy.* ❌ *The weather is going to rain.*",
          "**getting + kata sifat** = mulai/semakin: *It's getting dark.* ❌ *It's getting rain.*",
          '**Kata ekstrem tanpa very:** *really terrible, so great* (terrible/great sudah berarti "sangat").',
        ],
      },
      {
        kind: "rule",
        id: "urutan-kata/s-kata-kerja-utama",
        title:
          "-s menempel ke kata kerja utama, bukan ke never / always / usually.",
        why: '*never, always, usually* cuma numpang di tengah dan tidak pernah berubah. Cari kata kerjanya dengan tanya "dia melakukan apa?", lalu -s ditempel di situ. Setelah *doesn\'t / can*, kembali V1.',
        ok: [
          "He never answers my calls.",
          "I think he likes you.",
          "He doesn't answer.",
        ],
        bad: ["He nevers answer."],
        check: "Dia melakukan apa? Itu kata kerjanya, -s ditempel di sana.",
      },
      {
        kind: "rule",
        id: "urutan-kata/something-sifat",
        title:
          "something / anything / nothing + kata sifat → kata sifat di belakang.",
        why: 'Ini pengecualian dari "penjelas di depan benda". *something* bisa langsung jadi subjek, tidak perlu *there is*.',
        ok: [
          "Something interesting happened today.",
          "I didn't do anything special.",
        ],
        bad: ["There is interesting happened."],
        check: "Ada something/nothing? Kata sifatnya taruh di belakang.",
      },
      {
        kind: "rule",
        id: "urutan-kata/penjelas-di-depan",
        title: "Penjelas di depan benda, kebalikan bahasa Indonesia.",
        why: "Bahasa Indonesia: jadwal *kelas*. Bahasa Inggris: *class schedule*, penjelasnya maju ke depan. Untuk pemilik, pakai *'s* atau *my / your*, bukan *of*.",
        ok: ["class schedule", "snack wrapper", "my friend's house", "my yard"],
        bad: ["the schedule of class", "the yard of house"],
        check: "Ada dua kata benda berurutan? Penjelasnya di depan.",
      },
    ],
  },
  {
    id: "kesalahan",
    title: "Kesalahan yang sering berulang",
    blocks: [
      {
        kind: "table",
        head: ["Salah", "Benar", "Aturan"],
        en: [0, 1],
        wrong: 0,
        refs: [
          "aturan-dasar/setelah-be",
          "pertanyaan/pinjam-do",
          "aturan-dasar/setelah-be",
          "aturan-dasar/setelah-kata-bantu",
          "aturan-dasar/not-butuh-kata-bantu",
          "a-an-the/tunggal-butuh-a",
          "urutan-kata/penjelas-di-depan",
          "pertanyaan/what-like",
          "to-atau-ing/used-to",
          "waktu/until-now",
          "preposisi/tanpa-to",
          "preposisi/kendaraan",
          "pertanyaan/satu-kata-bantu",
          "a-an-the/every-tunggal",
          "urutan-kata/s-kata-kerja-utama",
          "kata-tertukar/look-at",
          "kata-tertukar/see-hear-ing",
          "kata-tertukar/see-hear-ing",
          "waktu/anymore",
          "kata-tertukar/matter",
          "pertanyaan/what-happened",
          "urutan-kata/something-sifat",
          "sudah-belum/yet",
          "sudah-belum/already",
          "aturan-dasar/setelah-kata-bantu",
          "a-an-the/satu-negatif",
          "pertanyaan/hari-jam-tanggal",
        ],
        rows: [
          [
            "I am get home. / I am fall. / I am feel tired.",
            "I got home. / I fell. / I feel tired.",
            "be + V1 tidak boleh",
          ],
          [
            "Where were you go? / How were you feel?",
            "Where did you go? / How do you feel?",
            "ada kata kerja → do/did",
          ],
          [
            "I was develop the feature.",
            "I developed / I was developing",
            "setelah be → V-ing/V3",
          ],
          [
            "Does he plays? / Did you went? / She lefts",
            "Does he play? / Did you go? / She left",
            "V1 setelah do; V2 tanpa -s",
          ],
          [
            "I not understand.",
            "I don't understand.",
            "not butuh teman (do/be)",
          ],
          [
            "I have spouse. / They sell a shoes.",
            "I have a spouse. / They sell shoes.",
            "a = satu, bisa dihitung",
          ],
          ["the yard of house", "my yard", "penjelas di depan benda"],
          [
            "What it's your office like?",
            "What's your office like?",
            "benda sudah disebut",
          ],
          [
            "used to speak (maksud: terbiasa)",
            "used to speaking",
            "be/get used to + V-ing",
          ],
          ["until now I'm learning", "I'm still learning", "until now → still"],
          [
            "go to home / get to here",
            "go home / get here",
            "home, here, there tanpa to",
          ],
          [
            "fell off the car",
            "fell getting out of the car",
            "mobil → in / out of",
          ],
          ["What's is… / Am I can…", "What's… / Can I…", "satu kata bantu"],
          ["every store usually have", "most stores have", "every = tunggal"],
          ["He nevers answer.", "He never answers.", "-s di kata kerja utama"],
          [
            "She looks to me.",
            "She looks at me.",
            "ada yang dilihat → look at",
          ],
          [
            "I looked two cats fight.",
            "I saw two cats fighting.",
            "melihat kejadian → see + V-ing",
          ],
          [
            "I saw my mom is cooking. / I saw two cats fought.",
            "I saw my mom cooking. / I saw two cats fighting.",
            "see + objek + V-ing, tanpa is/V2",
          ],
          [
            "He calls me anymore.",
            "He doesn't call me anymore.",
            "anymore butuh not",
          ],
          ["It's not matter.", "It doesn't matter.", "matter = kata kerja"],
          [
            "What is happend? / What did happen?",
            "What happened?",
            "what = subjek → langsung V2",
          ],
          [
            "There is interesting happened.",
            "Something interesting happened.",
            "something + kata sifat",
          ],
          ["I haven't eaten already.", "I haven't eaten yet.", "belum → yet"],
          [
            "I already eaten.",
            "I've already eaten. / I already ate.",
            "have → V3, tanpa have → V2",
          ],
          ["I must to go.", "I must go.", "must + V1 tanpa to"],
          [
            "I didn't do nothing.",
            "I didn't do anything.",
            "satu negatif saja",
          ],
          ["What's day today?", "What day is it today?", "what day + it"],
        ],
      },
    ],
  },
  {
    id: "frasa-penyelamat",
    title: "Frasa penyelamat saat blank",
    blocks: [
      {
        kind: "phrases",
        items: [
          "Let me think…",
          "How can I say it…",
          "What's the word…",
          "What is it in English?",
          "How do you say … in English?",
          "What do you mean?",
          "I don't understand.",
          "Could you say that again?",
          "I'm not sure.",
          "It depends.",
          "It doesn't matter.",
          "That's great!",
        ],
      },
    ],
  },
];

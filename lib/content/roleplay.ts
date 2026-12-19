import type { ScenarioRoleplay } from "@/lib/types/roleplay.types";

// "Main peran" data for every scenario in raw/extras.js (VOCAB_SCEN), keyed by
// scenario id. Written once and kept static: the session never generates
// these again. The raw/*.js files stay untouched ("isi data tidak diubah"),
// so this lives beside them and is joined in lib/content/index.ts.
// English goes to the AI; the Indonesian is what the learner reads.
export const SCENARIO_ROLEPLAY: Record<string, ScenarioRoleplay> = {
  intro: {
    roleAi: "Tom, a friendly designer from Manchester you meet at an event",
    roleUser: "a developer from Jakarta at the same event",
    mission:
      "Introduce yourself, find out where Tom is from and what he does, and offer to keep in touch.",
    missionId:
      "Perkenalkan dirimu, cari tahu Tom dari mana dan apa pekerjaannya, lalu ajak tetap berhubungan.",
    steps: [
      { en: "Say your name and greet Tom", id: "Sebut namamu dan sapa Tom" },
      {
        en: "Ask where Tom is from",
        id: "Tanya Tom berasal dari mana",
      },
      {
        en: "Ask what Tom does for work",
        id: "Tanya apa pekerjaan Tom",
      },
      {
        en: "Suggest keeping in touch",
        id: "Ajak tetap berhubungan",
      },
    ],
  },
  order: {
    roleAi: "a cashier at a busy coffee shop",
    roleUser: "a customer ordering at the counter",
    mission: "Order 2 drinks and ask for the total price.",
    missionId: "Pesan 2 minuman dan tanya total harganya.",
    steps: [
      { en: "Order a first drink", id: "Pesan minuman pertama" },
      { en: "Order a second drink", id: "Pesan minuman kedua" },
      { en: "Ask for the total price", id: "Tanya total harganya" },
    ],
  },
  direction: {
    roleAi: "a local person walking on the street",
    roleUser: "a tourist who is lost in the city",
    mission:
      "Politely ask the way to the train station, ask how far it is, and repeat the directions to check.",
    missionId:
      "Tanya jalan ke stasiun kereta dengan sopan, tanya seberapa jauh, lalu ulangi petunjuknya untuk memastikan.",
    steps: [
      {
        en: "Get the person's attention politely",
        id: "Sapa orangnya dengan sopan",
      },
      {
        en: "Ask how to get to the train station",
        id: "Tanya cara ke stasiun kereta",
      },
      { en: "Ask how far it is", id: "Tanya seberapa jauh" },
      {
        en: "Repeat the directions back to check",
        id: "Ulangi petunjuknya untuk memastikan",
      },
    ],
  },
  firstday: {
    roleAi:
      "Sara, a friendly developer welcoming a new colleague on their first day",
    roleUser: "a new developer on your first day at the office",
    mission:
      "Introduce yourself to Sara, ask where your desk and the kitchen are, and ask to join her for lunch.",
    missionId:
      "Perkenalkan dirimu ke Sara, tanya letak mejamu dan dapur, lalu minta ikut makan siang bersamanya.",
    steps: [
      { en: "Introduce yourself to Sara", id: "Perkenalkan dirimu ke Sara" },
      { en: "Ask where your desk is", id: "Tanya letak mejamu" },
      { en: "Ask where the kitchen is", id: "Tanya letak dapur" },
      { en: "Ask to join her for lunch", id: "Minta ikut makan siang" },
    ],
  },
  sickday: {
    roleAi: "Mark, your manager, answering your phone call in the morning",
    roleUser: "an employee who is sick and calls the manager",
    mission:
      "Tell Mark you are sick and can't come to the office today, say what you will do, and suggest who can take your meeting.",
    missionId:
      "Beri tahu Mark kamu sakit dan tidak bisa ke kantor hari ini, sebutkan yang akan kamu lakukan, lalu usulkan siapa yang bisa menggantikanmu di rapat.",
    steps: [
      {
        en: "Say who you are and that you are sick",
        id: "Sebut namamu dan bilang kamu sakit",
      },
      {
        en: "Say you can't come to the office today",
        id: "Bilang tidak bisa ke kantor hari ini",
      },
      {
        en: "Suggest who can take your meeting",
        id: "Usulkan siapa yang menggantikanmu di rapat",
      },
    ],
  },
  standup: {
    roleAi: "the team lead running the daily standup",
    roleUser: "a developer on the engineering team",
    mission:
      "Give your standup update: what you did yesterday, what you'll do today, and any blocker.",
    missionId:
      "Sampaikan update standup: yang kamu kerjakan kemarin, rencana hari ini, dan kendala kalau ada.",
    steps: [
      {
        en: "Say what you did yesterday",
        id: "Ceritakan yang dikerjakan kemarin",
      },
      { en: "Say what you will do today", id: "Sebutkan rencana hari ini" },
      {
        en: "Mention a blocker (or say there is none)",
        id: "Sebutkan kendala (atau bilang tidak ada)",
      },
    ],
  },
  smalltalk: {
    roleAi: "a colleague waiting with you for a video call to start",
    roleUser: "a colleague on the same call",
    mission:
      "Make small talk until the meeting starts: ask how they are, ask about their weekend, and share something about yours.",
    missionId:
      "Basa-basi sampai meeting mulai: tanya kabar, tanya akhir pekannya, dan ceritakan sedikit akhir pekanmu.",
    steps: [
      { en: "Ask how the colleague is", id: "Tanya kabarnya" },
      { en: "Ask about their weekend", id: "Tanya akhir pekannya" },
      {
        en: "Share something about your own weekend",
        id: "Ceritakan sedikit akhir pekanmu",
      },
    ],
  },
  hotel: {
    roleAi: "a hotel receptionist",
    roleUser: "a guest whose room air conditioner is broken",
    mission:
      "Complain about the broken AC, ask to change rooms if it can't be fixed, and ask whether breakfast is included.",
    missionId:
      "Komplain AC kamar rusak, minta pindah kamar kalau tidak bisa diperbaiki, dan tanya apakah sarapan termasuk.",
    steps: [
      {
        en: "Give your room number and explain the AC problem",
        id: "Sebut nomor kamar dan jelaskan masalah AC",
      },
      {
        en: "Ask to change rooms if it can't be fixed",
        id: "Minta pindah kamar kalau tidak bisa diperbaiki",
      },
      {
        en: "Ask whether breakfast is included",
        id: "Tanya apakah sarapan termasuk",
      },
    ],
  },
  interview: {
    roleAi: "an HR interviewer at a tech company",
    roleUser: "a job candidate",
    mission:
      "Introduce yourself in the interview: your experience, an achievement you're proud of, and why you want this role.",
    missionId:
      "Perkenalkan diri di wawancara: pengalamanmu, satu pencapaian yang kamu banggakan, dan alasan melamar posisi ini.",
    steps: [
      {
        en: "Describe your current role and experience",
        id: "Ceritakan peran dan pengalamanmu",
      },
      {
        en: "Mention an achievement you are proud of",
        id: "Sebutkan pencapaian yang kamu banggakan",
      },
      {
        en: "Explain why you want this position",
        id: "Jelaskan kenapa kamu ingin posisi ini",
      },
      {
        en: "Answer why you are leaving your current job",
        id: "Jawab kenapa kamu meninggalkan pekerjaan sekarang",
      },
    ],
  },
  disagree: {
    roleAi:
      "a senior engineer who wants to rewrite a whole module from scratch",
    roleUser: "a developer on the same team",
    mission:
      "Disagree politely: acknowledge their point, explain your concern, and propose a smaller alternative you both agree on.",
    missionId:
      "Tidak setuju dengan sopan: akui pendapatnya, jelaskan kekhawatiranmu, lalu usulkan alternatif lebih kecil sampai sepakat.",
    steps: [
      {
        en: "Acknowledge the senior's point",
        id: "Akui pendapat senior",
      },
      {
        en: "Explain your concern politely",
        id: "Jelaskan kekhawatiranmu dengan sopan",
      },
      {
        en: "Propose a smaller alternative",
        id: "Usulkan alternatif yang lebih kecil",
      },
      { en: "Agree on a next step", id: "Sepakati langkah berikutnya" },
    ],
  },
  present: {
    roleAi:
      "a stakeholder joining the sprint demo, who listens and asks a short question",
    roleUser: "the developer presenting the sprint results",
    mission:
      "Open the presentation: welcome everyone, give the agenda, share one key result, and invite questions.",
    missionId:
      "Buka presentasi: sambut peserta, sampaikan agenda, bagikan satu hasil utama, lalu persilakan bertanya.",
    steps: [
      { en: "Welcome the audience", id: "Sambut para peserta" },
      { en: "Give the agenda", id: "Sampaikan agendanya" },
      { en: "Share one key result", id: "Bagikan satu hasil utama" },
      { en: "Invite questions", id: "Persilakan bertanya" },
    ],
  },
  feedback: {
    roleAi:
      "a team member who has missed several deadlines recently and feels overloaded",
    roleUser: "their team lead in a one-on-one",
    mission:
      "Give difficult feedback kindly: describe the pattern and its impact, ask what's in the way, and agree on what changes.",
    missionId:
      "Beri feedback sulit dengan baik: jelaskan polanya dan dampaknya, tanya apa kendalanya, lalu sepakati perubahan.",
    steps: [
      {
        en: "Describe the pattern of missed deadlines",
        id: "Jelaskan pola deadline yang terlewat",
      },
      { en: "Explain the impact on the team", id: "Jelaskan dampaknya ke tim" },
      {
        en: "Ask what is getting in their way",
        id: "Tanya apa kendalanya",
      },
      {
        en: "Agree on what will change",
        id: "Sepakati apa yang akan berubah",
      },
    ],
  },
  negotiate: {
    roleAi:
      "an HR manager offering 18 million rupiah per month, with some room to move",
    roleUser: "a candidate who just received the job offer",
    mission:
      "Negotiate the salary: thank them, ask for more with a reason, discuss an alternative, and ask for the offer in writing.",
    missionId:
      "Negosiasi gaji: berterima kasih, minta lebih dengan alasan, bahas alternatif, lalu minta tawarannya tertulis.",
    steps: [
      {
        en: "Thank them and show interest in the role",
        id: "Berterima kasih dan tunjukkan minat",
      },
      {
        en: "Ask for a higher salary with a reason",
        id: "Minta gaji lebih tinggi dengan alasan",
      },
      {
        en: "Discuss an alternative (bonus, review date, etc.)",
        id: "Bahas alternatif (bonus, jadwal review, dll.)",
      },
      {
        en: "Ask for the final offer in writing",
        id: "Minta tawaran akhir secara tertulis",
      },
    ],
  },
  story: {
    roleAi: "a friendly foreign colleague having dinner with you",
    roleUser: "a colleague telling a funny story",
    mission:
      "Tell a funny thing that happened to you: set the scene, describe what went wrong, react to their questions, and end with the lesson.",
    missionId:
      "Ceritakan pengalaman lucu: gambarkan situasinya, apa yang salah, tanggapi pertanyaannya, lalu tutup dengan pelajarannya.",
    steps: [
      { en: "Set the scene of the story", id: "Gambarkan situasinya" },
      {
        en: "Describe what went wrong",
        id: "Ceritakan apa yang salah",
      },
      {
        en: "Answer a question from your colleague",
        id: "Jawab pertanyaan kolegamu",
      },
      {
        en: "End with the moral or lesson",
        id: "Tutup dengan pelajarannya",
      },
    ],
  },
  doctor: {
    roleAi: "a doctor at a small clinic",
    roleUser: "a patient with a sore throat and a fever",
    mission:
      "Explain your symptoms and how long you've had them, ask how to take the medicine, and ask if you should stay home from work.",
    missionId:
      "Jelaskan keluhanmu dan sudah berapa lama, tanya cara minum obatnya, lalu tanya apakah kamu perlu izin kerja.",
    steps: [
      { en: "Describe your symptoms", id: "Ceritakan keluhanmu" },
      { en: "Say how long you've had them", id: "Sebutkan sudah berapa lama" },
      { en: "Ask how to take the medicine", id: "Tanya cara minum obatnya" },
      {
        en: "Ask if you should stay home from work",
        id: "Tanya perlu izin kerja atau tidak",
      },
    ],
  },
  return: {
    roleAi: "a shop assistant at a clothing store",
    roleUser: "a customer returning a shirt that is too small",
    mission:
      "Explain the problem with the shirt, show your receipt, and ask for a bigger size or another colour.",
    missionId:
      "Jelaskan masalah kemejanya, tunjukkan struk, lalu minta ukuran lebih besar atau warna lain.",
    steps: [
      {
        en: "Explain what is wrong with the shirt",
        id: "Jelaskan masalah kemejanya",
      },
      { en: "Show your receipt", id: "Tunjukkan struknya" },
      {
        en: "Ask for a bigger size or another colour",
        id: "Minta ukuran lebih besar atau warna lain",
      },
    ],
  },
  deadline: {
    roleAi: "Lisa, your project manager",
    roleUser: "an employee who needs more time to finish a report",
    mission:
      "Tell Lisa you can't finish the report by Friday, explain why, and suggest a new date.",
    missionId:
      "Beri tahu Lisa kamu tidak bisa menyelesaikan laporan hari Jumat, jelaskan alasannya, lalu usulkan tanggal baru.",
    steps: [
      {
        en: "Say you can't finish by Friday",
        id: "Bilang tidak bisa selesai hari Jumat",
      },
      { en: "Explain why", id: "Jelaskan alasannya" },
      { en: "Suggest a new date", id: "Usulkan tanggal baru" },
    ],
  },
  flat: {
    roleAi: "a property agent showing a flat for rent",
    roleUser: "someone looking for a flat to rent",
    mission:
      "Ask about the monthly rent and bills, the contract length and deposit, and what happens if you need to leave early.",
    missionId:
      "Tanya sewa bulanan dan tagihannya, lama kontrak dan depositnya, lalu bagaimana kalau kamu harus pindah lebih awal.",
    steps: [
      {
        en: "Ask about the rent and the bills",
        id: "Tanya sewa dan tagihannya",
      },
      {
        en: "Ask about the contract and the deposit",
        id: "Tanya kontrak dan depositnya",
      },
      {
        en: "Ask what happens if you leave early",
        id: "Tanya bagaimana kalau pindah lebih awal",
      },
    ],
  },
  neighbor: {
    roleAi: "a neighbour whose music is often loud late at night",
    roleUser: "the neighbour who lives below and can't sleep",
    mission:
      "Introduce yourself politely, explain the noise problem and how it affects you, and agree on a quiet time.",
    missionId:
      "Perkenalkan diri dengan sopan, jelaskan masalah suara berisik dan dampaknya padamu, lalu sepakati jam tenang.",
    steps: [
      {
        en: "Introduce yourself politely",
        id: "Perkenalkan diri dengan sopan",
      },
      { en: "Explain the noise problem", id: "Jelaskan masalah suaranya" },
      { en: "Say how it affects you", id: "Sebutkan dampaknya padamu" },
      { en: "Agree on a quiet time", id: "Sepakati jam tenang" },
    ],
  },
  restaurant: {
    roleAi: "a waiter at a busy restaurant",
    roleUser: "a customer who got the wrong dish",
    mission:
      "Politely explain that your order is wrong, ask how long a new one will take, and agree on a solution.",
    missionId:
      "Jelaskan dengan sopan bahwa pesananmu salah, tanya berapa lama yang baru, lalu sepakati jalan keluarnya.",
    steps: [
      {
        en: "Say there is a mistake with your order",
        id: "Bilang pesananmu salah",
      },
      { en: "Explain what you ordered", id: "Jelaskan yang kamu pesan" },
      {
        en: "Ask how long a new one will take",
        id: "Tanya berapa lama yang baru",
      },
      { en: "Agree on a solution", id: "Sepakati jalan keluarnya" },
    ],
  },
  culture: {
    roleAi: "Emma, a colleague from abroad who is curious about Indonesia",
    roleUser: "an Indonesian employee explaining a holiday at a team dinner",
    mission:
      "Explain what Lebaran is and why it matters, describe what families do on the day, and invite Emma to experience it one day.",
    missionId:
      "Jelaskan apa itu Lebaran dan maknanya, ceritakan yang dilakukan keluarga di hari itu, lalu undang Emma merasakannya suatu hari.",
    steps: [
      { en: "Explain what Lebaran is", id: "Jelaskan apa itu Lebaran" },
      {
        en: "Describe what families do",
        id: "Ceritakan yang dilakukan keluarga",
      },
      {
        en: "Explain the meaning of one tradition",
        id: "Jelaskan makna satu tradisi",
      },
      { en: "Invite Emma to join one day", id: "Undang Emma ikut suatu hari" },
    ],
  },
  decline: {
    roleAi: "Bayu, an old friend who asks to borrow money",
    roleUser: "a friend who can't lend the money",
    mission:
      "Listen to Bayu's problem, turn down the request kindly with a real reason, and offer a different kind of help.",
    missionId:
      "Dengarkan masalah Bayu, tolak permintaannya dengan halus dan alasan yang jujur, lalu tawarkan bantuan dalam bentuk lain.",
    steps: [
      { en: "Ask what happened", id: "Tanya apa yang terjadi" },
      {
        en: "Turn down the request kindly",
        id: "Tolak permintaannya dengan halus",
      },
      { en: "Give a real reason", id: "Beri alasan yang jujur" },
      { en: "Offer another kind of help", id: "Tawarkan bantuan lain" },
    ],
  },
  client: {
    roleAi: "an angry client whose online shop broke on launch day",
    roleUser: "the project lead talking to the client",
    mission:
      "Apologise without making excuses, explain briefly what went wrong, and describe concrete steps so it doesn't happen again.",
    missionId:
      "Minta maaf tanpa mencari alasan, jelaskan singkat apa yang salah, lalu sebutkan langkah konkret agar tidak terulang.",
    steps: [
      {
        en: "Apologise and acknowledge the problem",
        id: "Minta maaf dan akui masalahnya",
      },
      {
        en: "Explain briefly what went wrong",
        id: "Jelaskan singkat apa yang salah",
      },
      {
        en: "Describe steps to prevent it",
        id: "Sebutkan langkah pencegahannya",
      },
      {
        en: "Promise a clear follow-up",
        id: "Janjikan tindak lanjut yang jelas",
      },
    ],
  },
  deposit: {
    roleAi: "Mr Clarke, a landlord who kept part of the tenant's deposit",
    roleUser: "a former tenant asking for the deposit back",
    mission:
      "Say you disagree with the deduction, show that one problem was there before you moved in, accept what is fair, and suggest a solution.",
    missionId:
      "Sampaikan keberatanmu atas potongannya, buktikan satu kerusakan sudah ada sebelum kamu masuk, terima yang memang wajar, lalu usulkan jalan keluar.",
    steps: [
      {
        en: "Say you disagree with the deduction",
        id: "Sampaikan keberatanmu soal potongan",
      },
      {
        en: "Show the damage was there before",
        id: "Buktikan kerusakannya sudah ada",
      },
      { en: "Accept what is fair", id: "Terima bagian yang wajar" },
      { en: "Suggest a solution", id: "Usulkan jalan keluar" },
    ],
  },
  contract: {
    roleAi: "Pak Hendra, a packaging supplier who wants a 12% price increase",
    roleUser: "a procurement manager renewing the supplier contract",
    mission:
      "Acknowledge the supplier's position, push back on the 12% increase, offer a longer commitment in exchange for a lower price, and agree on terms you can take to your finance team.",
    missionId:
      "Akui posisi pemasok, tolak kenaikan 12% dengan halus, tawarkan komitmen lebih lama sebagai ganti harga lebih rendah, lalu sepakati syarat yang bisa kamu bawa ke tim keuangan.",
    steps: [
      {
        en: "Acknowledge their position and push back on 12%",
        id: "Akui posisinya dan tolak 12% dengan halus",
      },
      {
        en: "Offer a longer contract in exchange for a lower price",
        id: "Tawarkan kontrak lebih lama sebagai ganti harga lebih rendah",
      },
      { en: "Make a conditional concession", id: "Beri konsesi bersyarat" },
      {
        en: "Summarise the agreed terms",
        id: "Rangkum syarat yang disepakati",
      },
    ],
  },
  badnews: {
    roleAi:
      "Ms Tan, a key client whose marketing campaign depends on the launch date",
    roleUser: "the project lead who must announce a three-week delay",
    mission:
      "Break the news of the delay clearly and early in the call, explain the reason honestly, take responsibility for the late warning, and offer concrete steps to limit the impact.",
    missionId:
      "Sampaikan kabar mundurnya peluncuran dengan jelas di awal, jelaskan alasannya dengan jujur, akui keterlambatan memberi kabar, lalu tawarkan langkah konkret untuk membatasi dampaknya.",
    steps: [
      {
        en: "Break the news clearly and give the new date",
        id: "Sampaikan kabarnya dengan jelas dan beri tanggal baru",
      },
      {
        en: "Explain the reason honestly",
        id: "Jelaskan alasannya dengan jujur",
      },
      {
        en: "Take responsibility for the late warning",
        id: "Akui keterlambatan memberi kabar",
      },
      {
        en: "Offer concrete steps to soften the impact",
        id: "Tawarkan langkah konkret untuk meringankan dampaknya",
      },
    ],
  },
  mediate: {
    roleAi:
      "Dimas and Sari, two colleagues who are frustrated with each other over late design changes",
    roleUser: "the team lead mediating between them",
    mission:
      "Set a neutral tone, let each person explain their side, reframe the conflict as a shared problem, and get both of them to agree on a concrete way of working.",
    missionId:
      "Ciptakan suasana netral, biarkan tiap orang menjelaskan sisinya, bingkai ulang konflik sebagai masalah bersama, lalu ajak keduanya menyepakati cara kerja yang konkret.",
    steps: [
      {
        en: "Set a neutral tone for the conversation",
        id: "Ciptakan suasana netral",
      },
      {
        en: "Summarise each side to show you've listened",
        id: "Rangkum tiap sisi untuk menunjukkan kamu mendengar",
      },
      {
        en: "Reframe it as a shared problem",
        id: "Bingkai ulang sebagai masalah bersama",
      },
      {
        en: "Get agreement on a concrete next step",
        id: "Dapatkan kesepakatan langkah konkret",
      },
    ],
  },
  "interview-media": {
    roleAi:
      "a foreign journalist asking tough questions about a community recycling programme",
    roleUser: "the founder of a recycling programme in Yogyakarta",
    mission:
      "Explain what the programme does and why it works, respond to criticism without getting defensive, correct a false claim calmly, and finish with a clear message about the future.",
    missionId:
      "Jelaskan apa yang dilakukan program dan mengapa berhasil, tanggapi kritik tanpa defensif, luruskan klaim yang keliru dengan tenang, lalu tutup dengan pesan yang jelas soal masa depan.",
    steps: [
      {
        en: "Explain how the programme works",
        id: "Jelaskan cara kerja program",
      },
      {
        en: "Respond to criticism without getting defensive",
        id: "Tanggapi kritik tanpa defensif",
      },
      {
        en: "Correct a false claim calmly",
        id: "Luruskan klaim yang keliru dengan tenang",
      },
      {
        en: "Finish with a clear message about the future",
        id: "Tutup dengan pesan jelas soal masa depan",
      },
    ],
  },
  policy: {
    roleAi: "a friend who strongly opposes extending Car Free Day in Jakarta",
    roleUser: "a friend who supports the policy",
    mission:
      "Find out why your friend disagrees, acknowledge their valid points, defend your view with reasons or examples, and end the discussion on good terms.",
    missionId:
      "Cari tahu kenapa temanmu tidak setuju, akui poin-poinnya yang masuk akal, pertahankan pendapatmu dengan alasan atau contoh, lalu akhiri diskusi dengan baik.",
    steps: [
      {
        en: "Ask why your friend disagrees",
        id: "Tanya kenapa temanmu tidak setuju",
      },
      {
        en: "Acknowledge a valid point they make",
        id: "Akui poin yang masuk akal darinya",
      },
      {
        en: "Defend your view with a reason or example",
        id: "Pertahankan pendapatmu dengan alasan atau contoh",
      },
      {
        en: "End the discussion on good terms",
        id: "Akhiri diskusi dengan baik",
      },
    ],
  },
  "complaint-formal": {
    roleAi: "Mark Davies, manager of a renovation company in Melbourne",
    roleUser: "an apartment owner unhappy with a botched kitchen renovation",
    mission:
      "Escalate your complaint firmly but politely, describe the defects specifically, reject the claim that they were fixed, state the outcome you want, and get a written commitment with a deadline.",
    missionId:
      "Eskalasi komplainmu dengan tegas tapi sopan, jelaskan kerusakannya secara spesifik, bantah klaim bahwa sudah diperbaiki, sebutkan hasil yang kamu mau, lalu dapatkan komitmen tertulis dengan tenggat.",
    steps: [
      {
        en: "Explain the defects specifically",
        id: "Jelaskan kerusakannya secara spesifik",
      },
      {
        en: "Politely reject the claim that they were fixed",
        id: "Bantah dengan sopan klaim bahwa sudah diperbaiki",
      },
      { en: "State the outcome you want", id: "Sebutkan hasil yang kamu mau" },
      {
        en: "Get a written commitment with a deadline",
        id: "Dapatkan komitmen tertulis dengan tenggat",
      },
    ],
  },
  "culture-talk": {
    roleAi:
      "Lotte, a Dutch colleague curious about Indonesian communication styles",
    roleUser: "an Indonesian colleague explaining cultural differences",
    mission:
      "Explain how indirect communication works in Indonesia, discuss a stereotype in a balanced way without overgeneralising, share your own perspective, and give your colleague tactful practical advice.",
    missionId:
      "Jelaskan cara komunikasi tidak langsung di Indonesia, bahas satu stereotip secara seimbang tanpa menggeneralisasi, bagikan sudut pandangmu sendiri, lalu beri kolegamu saran praktis dengan halus.",
    steps: [
      {
        en: "Explain how indirect communication works",
        id: "Jelaskan cara kerja komunikasi tidak langsung",
      },
      {
        en: "Discuss a stereotype in a balanced way",
        id: "Bahas stereotip secara seimbang",
      },
      {
        en: "Share your own perspective",
        id: "Bagikan sudut pandangmu sendiri",
      },
      {
        en: "Give tactful practical advice",
        id: "Beri saran praktis dengan halus",
      },
    ],
  },
};

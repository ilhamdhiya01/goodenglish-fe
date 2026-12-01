// Tambahan Des 2026: frasa dari 8 gambar konten media sosial (kata sambung, frasa "just",
// every- / any- / no-, reaksi singkat, kalimat "tidak …", perintah, ungkapan percakapan, dan
// kalimat sehari-hari dengan "it"). Hanya yang belum ada di data lain; arti dan contoh ditulis
// ulang, bukan disalin (beberapa terjemahan di gambar keliru). Penjelasannya di notes-v2-extra.js.
export default function load(window){
var VOCAB_X=window.VOCAB_X=window.VOCAB_X||{}; var VOCAB_L=window.VOCAB_L=window.VOCAB_L||{};

var B2=[
["w","everybody","EV-ri-ba-di","semua orang","Everybody likes ice cream.","everyone"],
["w","anybody","E-ni-ba-di","siapa pun / ada orang (tanya & negatif)","Is anybody home?","anyone"],
["w","nobody","NO-ba-di","tidak ada orang","Nobody is in the room.","no one"],
["w","everywhere","EV-ri-wer","di mana-mana","There are cats everywhere.",""],
["w","anywhere","E-ni-wer","di mana pun / ke mana pun","I can't find my keys anywhere.",""],
["w","nowhere","NO-wer","tidak ada tempat / tidak ke mana-mana","There is nowhere to sit.",""],
["w","everything","EV-ri-fing","semuanya / segala sesuatu","Everything is ready.",""],
["w","anything","E-ni-fing","apa pun / sesuatu (tanya & negatif)","Do you need anything?",""],
["w","nothing","NA-fing","tidak ada apa-apa","There is nothing in the box.",""]
];
var B6=[
["ex","Get out!","get AUT","Keluar! (menyuruh pergi, kasar)","Get out of my room!","Please leave."],
["ex","Help me!","HELP mi","Tolong aku!","Help me! I can't open the door.","Can you help me?"],
["pv","stand up","stend AP","berdiri (dari duduk)","Please stand up.",""],
["ex","Watch out!","woc AUT","Awas!","Watch out! A car is coming.","Look out!"],
["ex","Come here.","kam HIR","Sini. / Ke sini.","Come here. I want to show you something.",""],
["ex","Stop it!","STOP it","Hentikan! / Udah, stop!","Stop it! That's not funny.",""],
["ex","Look here.","luk HIR","Lihat sini.","Look here. This is the problem.","Look over here."],
["ex","Listen up!","LI-sen AP","Dengar ya, semuanya! (minta perhatian)","Listen up! The bus leaves at eight.",""],
["ex","Don't touch!","dont TAC","Jangan disentuh!","Don't touch! It's hot.",""],
["ex","Stay here.","stei HIR","Tetap di sini.","Stay here. I'll be right back.",""],
["ex","Wait here.","weit HIR","Tunggu di sini.","Wait here. I'll get the car.",""]
];
var B8=[
["ex","Really?","RI-li","Oh ya? / Masa?","Really? I didn't know that.",""],
["ex","Seriously?","SI-ri-us-li","Serius? (kaget / tidak percaya)","Seriously? You won the game?",""],
["ex","Of course.","ov KORS","Tentu saja.","Of course. I'll help you.","Sure."],
["ex","I think so.","ai fingk SO","Kayaknya iya. / Saya rasa begitu.","Is the shop open today? — I think so.",""],
["ex","I agree.","ai e-GRI","Saya setuju.","I agree. It's a good idea.",""],
["ex","That's good.","dets GUD","Bagus itu.","You found a job? That's good.",""],
["ex","That's cool.","dets KUL","Keren itu!","You can play the guitar? That's cool.",""],
["ex","I like it.","ai LAIK it","Aku suka (ini).","I like it. Where did you buy it?",""],
["ex","I like that.","ai laik DET","Aku suka itu (idemu / yang tadi).","Pizza tonight? I like that.",""],
["ex","I don't like that.","ai dont laik DET","Aku tidak suka itu.","I don't like that. It's too sweet.",""],
["ex","I need it.","ai NID it","Aku butuh ini.","Don't throw it away. I need it.",""],
["ex","I want it.","ai WONT it","Aku mau ini.","This bag is so nice. I want it.",""]
];
var P2=[
["w","except","ik-SEPT","kecuali","I eat everything except fish.",""],
["pv","put down","put DAUN","meletakkan / menaruh","Put it down on the table.",""],
["pv","put back","put BEK","mengembalikan ke tempat semula","Put the book back on the shelf.",""],
["w","unplug","an-PLAG","mencabut (colokan)","Unplug the iron after you use it.",""],
["ex","Bring it here.","bring it HIR","Bawa ke sini.","Bring it here, please.",""],
["ex","Take it there.","teik it DER","Bawa ke sana.","Take it there and come back.",""],
["ex","Hand it to me.","hend it tu MI","Berikan padaku.","Hand it to me, please.",""]
];
var P4=[
["cj","though","do","walaupun (santai)","Though it was raining, we went out.","although"],
["col","just so you know","jas so yu NO","sekadar info (aja)","Just so you know, the meeting is at nine.",""],
["ex","Just saying.","jas SEI-ing","Cuma bilang aja (sih).","It's going to rain. Just saying.",""],
["ex","Just curious.","jas KYU-ri-us","Cuma penasaran (aja).","Why did you quit? Just curious.",""],
["col","just for fun","jas for FAN","iseng-iseng aja / buat seru-seruan","I learn Korean just for fun.",""],
["ex","Can we just be friends?","ken wi jas bi FRENDS","Kita temenan aja, ya?","I like you, but can we just be friends?",""]
];
var P9=[
["col","not important","not im-POR-tent","tidak penting","That's not important right now.",""],
["w","unclear","an-KLIR","tidak jelas","The instructions are unclear.",""],
["col","not true","not TRU","tidak benar","That's not true. I was at home.",""],
["col","not wrong","not RONG","tidak salah","You're not wrong about that.","You have a point."],
["w","unfair","an-FER","tidak adil","It's unfair to blame her.",""],
["col","not enough","not i-NAF","tidak cukup","There's not enough time.",""],
["col","not ready","not RE-di","belum siap","Sorry, I'm not ready yet.",""],
["col","not the same","not de SEIM","tidak sama","These two shirts are not the same.",""],
["col","not at all","not et OL","sama sekali tidak","Was it difficult? — Not at all.",""],
["col","much better","mac BE-ter","jauh lebih baik","I feel much better today.",""]
];
var P11=[
["col","just now","jas NAU","barusan / tadi","I saw him just now.",""],
["col","just about to …","jas e-BAUT tu","baru saja mau …","I was just about to call you.",""],
["col","by chance","bai CENS","kebetulan","I met my old teacher by chance.",""],
["col","no longer","no LONG-ger","sudah tidak … lagi (formal)","She no longer works here.",""],
["col","never again","NE-ver e-GEN","tidak akan pernah lagi","Never again. That was too scary.",""]
];
var P12=[
["col","just in case","jas in KEIS","jaga-jaga aja (di akhir kalimat)","Take an umbrella, just in case.",""],
["ex","Just a moment.","jas e MO-ment","Sebentar ya (minta waktu, sopan).","Just a moment, please. I'll check.",""],
["ex","Here we go.","hir wi GO","Nah, ini dia. / Mulai deh.","Here we go. The game is starting.",""],
["ex","As you wish.","es yu WISY","Sesuai keinginanmu.","You want the blue one? As you wish.",""]
];
var U6=[
["ex","Shut up!","syat AP","Diam! (kasar) / Masa sih! (antar teman)","Shut up! You got the job?","Please be quiet."],
["pv","fess up","fes AP","ngaku aja (santai)","Come on, fess up. Who ate my cake?","come clean"],
["ex","It sucks.","it SAKS","Nyebelin. / Payah banget. (kasar ringan)","I have to work on Sunday. It sucks.",""],
["ex","God forbid.","god for-BID","Amit-amit. / Semoga jangan sampai.","God forbid anything happens to the kids.",""],
["ex","How could you?","hau KUD yu","Kok kamu tega?","You read my diary? How could you?",""]
];

// Pemula: 2 (benda & tempat, some / any), 6 (perintah), 8 (perasaan & reaksi)
var B=VOCAB_L.beginner&&VOCAB_L.beginner.weeks;
if(B){ B[2].items=B[2].items.concat(B2); B[6].items=B[6].items.concat(B6); B[8].items=B[8].items.concat(B8); }

// Pre-intermediate: 2 (rumah), 4 (small talk & opini), 9 (diskusi), 11 (cerita), 12 (ekspresi natural)
VOCAB_X[2]=(VOCAB_X[2]||[]).concat(P2);
VOCAB_X[4]=(VOCAB_X[4]||[]).concat(P4);
VOCAB_X[9]=(VOCAB_X[9]||[]).concat(P9);
VOCAB_X[11]=(VOCAB_X[11]||[]).concat(P11);
VOCAB_X[12]=(VOCAB_X[12]||[]).concat(P12);

// Upper-intermediate: 6 (humor & bahasa percakapan)
var U=VOCAB_L.upper&&VOCAB_L.upper.weeks;
if(U){ U[6].items=U[6].items.concat(U6); }

// Kata → id penjelasan (isinya di notes-v2-extra.js).
var R=window.VOCAB_NOTES_RAW=window.VOCAB_NOTES_RAW||{N:{},M:{}};
Object.assign(R.M,{"everybody":"v2:everybody","everywhere":"v2:everybody","everything":"v2:everybody","anybody":"v2:anybody","anywhere":"v2:anybody","anything":"v2:anybody","nobody":"v2:nobody","nowhere":"v2:nobody","nothing":"v2:nobody","except":"v2:except","just in case":"v2:just in case","just now":"v2:just in case","just about to":"v2:just in case","just for fun":"v2:just in case","just so you know":"v2:just in case","just a moment":"v2:just in case","just saying":"v2:just in case","just curious":"v2:just in case","can we just be friends":"v2:just in case","no longer":"v2:no longer","put back":"v2:put back","put down":"v2:put back","shut up":"v2:shut up","bring it here":"v2:bring","take it there":"v2:bring"});

// Terjemahan contoh kalimat kartu dan penjelasannya.
var T={
"Everybody likes ice cream.":"Semua orang suka es krim.",
"Is anybody home?":"Ada orang di rumah?",
"Nobody is in the room.":"Tidak ada orang di ruangan itu.",
"There are cats everywhere.":"Ada kucing di mana-mana.",
"I can't find my keys anywhere.":"Aku tidak bisa menemukan kunciku di mana pun.",
"There is nowhere to sit.":"Tidak ada tempat untuk duduk.",
"Everything is ready.":"Semuanya sudah siap.",
"Do you need anything?":"Kamu butuh sesuatu?",
"There is nothing in the box.":"Tidak ada apa-apa di dalam kotak itu.",
"Get out of my room!":"Keluar dari kamarku!",
"Help me! I can't open the door.":"Tolong aku! Aku tidak bisa membuka pintunya.",
"Please stand up.":"Silakan berdiri.",
"Watch out! A car is coming.":"Awas! Ada mobil datang.",
"Come here. I want to show you something.":"Sini. Aku mau menunjukkan sesuatu.",
"Stop it! That's not funny.":"Hentikan! Itu tidak lucu.",
"Look here. This is the problem.":"Lihat sini. Ini masalahnya.",
"Listen up! The bus leaves at eight.":"Dengar ya, semuanya! Busnya berangkat jam delapan.",
"Don't touch! It's hot.":"Jangan disentuh! Itu panas.",
"Stay here. I'll be right back.":"Tetap di sini. Aku segera kembali.",
"Wait here. I'll get the car.":"Tunggu di sini. Aku ambil mobil dulu.",
"Really? I didn't know that.":"Oh ya? Aku tidak tahu itu.",
"Seriously? You won the game?":"Serius? Kamu menang?",
"Of course. I'll help you.":"Tentu saja. Aku akan membantumu.",
"Is the shop open today? — I think so.":"Tokonya buka hari ini? — Kayaknya iya.",
"I agree. It's a good idea.":"Saya setuju. Itu ide bagus.",
"You found a job? That's good.":"Kamu dapat kerja? Bagus itu.",
"You can play the guitar? That's cool.":"Kamu bisa main gitar? Keren itu!",
"I like it. Where did you buy it?":"Aku suka. Kamu beli di mana?",
"Pizza tonight? I like that.":"Pizza nanti malam? Aku suka itu.",
"I don't like that. It's too sweet.":"Aku tidak suka itu. Terlalu manis.",
"Don't throw it away. I need it.":"Jangan dibuang. Aku butuh ini.",
"This bag is so nice. I want it.":"Tas ini bagus banget. Aku mau ini.",
"I eat everything except fish.":"Aku makan semuanya kecuali ikan.",
"Put it down on the table.":"Taruh di meja.",
"Put the book back on the shelf.":"Kembalikan bukunya ke rak.",
"Unplug the iron after you use it.":"Cabut setrikanya setelah dipakai.",
"Bring it here, please.":"Tolong bawa ke sini.",
"Take it there and come back.":"Bawa ke sana, lalu kembali.",
"Hand it to me, please.":"Tolong berikan padaku.",
"Though it was raining, we went out.":"Walaupun hujan, kami tetap keluar.",
"Just so you know, the meeting is at nine.":"Sekadar info, rapatnya jam sembilan.",
"It's going to rain. Just saying.":"Mau hujan, lho. Cuma bilang aja.",
"Why did you quit? Just curious.":"Kenapa kamu berhenti? Cuma penasaran.",
"I learn Korean just for fun.":"Aku belajar bahasa Korea iseng-iseng aja.",
"I like you, but can we just be friends?":"Aku suka kamu, tapi kita temenan aja, ya?",
"That's not important right now.":"Itu tidak penting sekarang.",
"The instructions are unclear.":"Petunjuknya tidak jelas.",
"That's not true. I was at home.":"Itu tidak benar. Aku di rumah.",
"You're not wrong about that.":"Kamu tidak salah soal itu.",
"It's unfair to blame her.":"Tidak adil menyalahkan dia.",
"There's not enough time.":"Waktunya tidak cukup.",
"Sorry, I'm not ready yet.":"Maaf, aku belum siap.",
"These two shirts are not the same.":"Dua kemeja ini tidak sama.",
"Was it difficult? — Not at all.":"Sulit? — Sama sekali tidak.",
"I feel much better today.":"Hari ini aku merasa jauh lebih baik.",
"I saw him just now.":"Aku melihat dia barusan.",
"I was just about to call you.":"Aku baru saja mau meneleponmu.",
"I met my old teacher by chance.":"Aku kebetulan bertemu guru lamaku.",
"She no longer works here.":"Dia sudah tidak bekerja di sini lagi.",
"Never again. That was too scary.":"Tidak akan lagi. Itu terlalu menakutkan.",
"Take an umbrella, just in case.":"Bawa payung, buat jaga-jaga aja.",
"Just a moment, please. I'll check.":"Sebentar ya. Saya cek dulu.",
"Here we go. The game is starting.":"Nah, ini dia. Pertandingannya mulai.",
"You want the blue one? As you wish.":"Kamu mau yang biru? Sesuai keinginanmu.",
"Shut up! You got the job?":"Masa sih! Kamu dapat kerjaannya?",
"Come on, fess up. Who ate my cake?":"Ayo, ngaku aja. Siapa yang makan kueku?",
"I have to work on Sunday. It sucks.":"Aku harus kerja hari Minggu. Nyebelin.",
"God forbid anything happens to the kids.":"Amit-amit, semoga tidak terjadi apa-apa pada anak-anak.",
"You read my diary? How could you?":"Kamu baca buku harianku? Kok kamu tega?",
"Everybody is here.":"Semua orang sudah di sini.",
"I looked everywhere for my phone.":"Aku sudah mencari ponselku di mana-mana.",
"I didn't buy anything.":"Aku tidak membeli apa-apa.",
"You can sit anywhere.":"Kamu boleh duduk di mana saja.",
"Nobody called.":"Tidak ada yang menelepon.",
"There is nothing to eat.":"Tidak ada apa-apa untuk dimakan.",
"I have nowhere to go.":"Aku tidak punya tempat untuk dituju.",
"The shop is open every day except Sunday.":"Toko itu buka setiap hari kecuali hari Minggu.",
"Everyone came except Budi.":"Semua orang datang kecuali Budi.",
"This product is no longer available.":"Produk ini sudah tidak tersedia lagi.",
"I don't live there anymore.":"Aku sudah tidak tinggal di sana lagi.",
"Put your clothes away.":"Simpan bajumu.",
"Please be quiet. The baby is sleeping.":"Tolong jangan berisik. Bayinya sedang tidur.",
"Could you keep it down, please?":"Bisa tolong pelankan suaranya?"
};
var I=window.VOCAB_ID; if(!I||!I.map) return;
Object.keys(T).forEach(function(k){ if(!I.map[k]) I.map[k]=T[k]; });
}

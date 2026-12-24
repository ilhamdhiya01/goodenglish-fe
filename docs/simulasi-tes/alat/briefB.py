# briefB.py <set 1-3> : tugas penulisan TOEFL iBT Reading dan Listening, 6 file per set
import random, sys
S = "__KERJA__/tugas/"
n = int(sys.argv[1]); random.seed(9900 + n); F = f"lib/simulasi/set/ibt-{n}"
def acak(k):  # kunci merata, tidak ada tiga huruf sama berurutan
    while 1:
        x = [i % 4 for i in range(k)]; p = random.sample(range(4), 4); x = [p[i] for i in x]; random.shuffle(x)
        if all(len(set(x[i:i+3])) > 1 for i in range(k - 2)): return x
R = {1: dict(
 r1=[("kata", "", "kenapa adonan roti mengembang: ragi (yeast) dan gas yang dibuatnya"), ("kata", "u", "lampu lalu lintas pertama dan perubahannya"),
     ("harian", "", 2, "pesan singkat dua teman serumah tentang kunci cadangan (Blok `pesan`)"), ("harian", "", 3, "jadwal kelas olahraga di pusat kebugaran kampus (tabel, ditambah satu dua catatan)"),
     ("harian", "u", 2, "surel toko buku kampus tentang pesanan yang tertunda (isian From/To/Subject)"), ("harian", "u", 3, "pengumuman mencari relawan kebun bersama"),
     ("akademik", "", "biologi: biji di gurun yang menunggu bertahun-tahun sebelum tumbuh")],
 rm=[("kata", "", "perpustakaan kecil di sebuah lingkungan, dalam bahasa sederhana"), ("harian", "", 2, "struk sewa sepeda harian"), ("harian", "", 3, "aturan ruang cuci di asrama")],
 rs=[("kata", "", "lembah yang dibentuk gletser"), ("akademik", "", "sejarah: penyeragaman jam di zaman kereta api")],
 d1=[("percakapan", "", "mahasiswa dan petugas kartu identitas kampus yang hilang"), ("percakapan", "", "dua teman memilih klub untuk semester depan"), ("percakapan", "u", "mahasiswa dan pengurus asrama soal pindah kamar"),
     ("pengumuman", "", "perubahan jadwal bus kampus"), ("pengumuman", "", "dosen tentang kunjungan ke museum"), ("pengumuman", "u", "aturan keselamatan sebelum masuk lab"),
     ("kuliah", "", "biologi: cara laba-laba membuat jaring bundar"), ("kuliah", "u", "pemasaran: kenapa toko memberi contoh gratis (free samples)")],
 dm=[("percakapan", "", "dua teman mencari tempat belajar yang tenang"), ("percakapan", "", "mahasiswa meminjam proyektor dari bagian peralatan"), ("pengumuman", "", "kantin tutup lebih awal selama ujian"), ("pengumuman", "", "acara menonton film di lapangan yang dipindah")],
 ds=[("percakapan", "", "mahasiswa dan dosen tentang topik makalah yang terlalu luas"), ("percakapan", "", "dua mahasiswa membandingkan cara membagi tugas kelompok"),
     ("kuliah", "", "psikologi: mengingat lewat menguji diri sendiri (testing effect)"), ("kuliah", "", "teknik: beton Romawi di pelabuhan laut")]),
2: dict(
 r1=[("kata", "", "madu yang tahan lama disimpan"), ("kata", "u", "peta lipat dan kenapa sulit dilipat lagi"),
     ("harian", "", 2, "pesan pengingat janji dokter gigi"), ("harian", "", 3, "aturan bagasi kereta (daftar dan tabel ukuran)"),
     ("akademik", "", "sejarah: kartu katalog perpustakaan sebelum komputer"), ("akademik", "u", "biologi: kunang-kunang dan pola cahayanya")],
 rm=[("kata", "", "membuat sup sayur di rumah, dalam bahasa sederhana"), ("harian", "", 2, "obrolan grup tentang rencana makan malam (Blok `pesan`)"), ("harian", "", 3, "undangan pembukaan pameran foto mahasiswa")],
 rs=[("kata", "", "cacing tanah dan tanah yang subur"), ("akademik", "", "sejarah: kentang yang mula-mula ditolak lalu diterima di Eropa")],
 d1=[("percakapan", "", "mahasiswa mengembalikan buku pelajaran ke toko buku"), ("percakapan", "", "dua teman membahas kerja paruh waktu di kafe"), ("percakapan", "u", "mahasiswa dan petugas pusat karier soal surat lamaran"),
     ("pengumuman", "", "penutupan kolam renang untuk perbaikan"), ("pengumuman", "", "dosen mengubah cara mengumpulkan tugas"), ("pengumuman", "u", "seleksi paduan suara kampus"),
     ("kuliah", "", "bahasa: anak-anak yang menciptakan bahasa isyarat bersama (sejarah umum bahasa isyarat Nikaragua)"), ("kuliah", "u", "biologi: berang-berang (beaver) yang mengubah aliran sungai")],
 dm=[("percakapan", "", "dua teman menunggu cucian di asrama dan bertukar rencana akhir pekan"), ("percakapan", "", "mahasiswa bertanya ke petugas soal parkir sepeda"), ("pengumuman", "", "listrik padam sementara di satu gedung"), ("pengumuman", "", "barang temuan yang harus diambil")],
 ds=[("percakapan", "", "mahasiswa dan dosen tentang data percobaan yang tidak cocok dengan dugaan"), ("percakapan", "", "dua mahasiswa menilai latihan presentasi"),
     ("kuliah", "", "ekonomi: perdagangan es abad ke-19 (Frederic Tudor)"), ("kuliah", "", "biologi: padang lamun (seagrass) dan karbon")]),
3: dict(
 r1=[("kata", "", "penghapus karet pensil dan yang dipakai sebelumnya"), ("kata", "u", "cara bunga dandelion menyebarkan biji"),
     ("harian", "", 2, "pemberitahuan paket yang tidak bisa diantar (isian)"), ("harian", "", 3, "surel panitia kursus memasak tentang perubahan tempat"),
     ("harian", "u", 2, "papan jam buka museum kecil (tabel)"), ("harian", "u", 3, "pesan pemilik apartemen soal penggantian jendela"),
     ("akademik", "", "seni: pigmen biru ultramarine dan harganya")],
 rm=[("kata", "", "berkemah untuk pertama kali, dalam bahasa sederhana"), ("harian", "", 2, "kupon kedai kopi dengan syaratnya"), ("harian", "", 3, "jadwal kereta bandara dan catatannya (tabel)")],
 rs=[("kata", "", "lingkaran pohon (tree rings) sebagai catatan iklim"), ("akademik", "", "biologi: jaringan lumut (moss) yang bertahan kering lalu hidup lagi")],
 d1=[("percakapan", "", "mahasiswa dan pelatih soal izin tidak ikut latihan"), ("percakapan", "", "dua teman merencanakan naik kereta ke pantai"), ("percakapan", "u", "mahasiswa dan staf teknologi soal sandi laptop kampus"),
     ("pengumuman", "", "pustakawan tentang lomba menulis"), ("pengumuman", "", "dosen tentang dosen tamu minggu depan"), ("pengumuman", "u", "perubahan rute lari amal kampus"),
     ("kuliah", "", "psikologi: terlalu banyak pilihan (choice overload) dan kapan itu benar-benar terjadi"), ("kuliah", "u", "sejarah teknologi: resleting (zipper) yang lama tidak laku")],
 dm=[("percakapan", "", "dua teman membahas resep yang gagal"), ("percakapan", "", "mahasiswa menanyakan tur kampus untuk adiknya"), ("pengumuman", "", "mesin cetak rusak di perpustakaan"), ("pengumuman", "", "pembagian bibit tanaman gratis")],
 ds=[("percakapan", "", "mahasiswa dan dosen tentang magang musim panas dan jadwal kuliah"), ("percakapan", "", "dua mahasiswa berbeda pendapat tentang sumber untuk makalah"),
     ("kuliah", "", "geografi: tanah beku abadi (permafrost) dan bangunan di atasnya"), ("kuliah", "", "biologi: gurita dan lengan yang bekerja sendiri-sendiri")])}[n]
JU = dict(kata="Complete the Words", harian="Read in Daily Life", akademik="Read an Academic Passage", respons="Listen and Choose a Response", percakapan="Conversation", pengumuman="Announcement", kuliah="Academic Talk")
HA = dict(respons="r", percakapan="c", pengumuman="a", kuliah="t"); SO = dict(percakapan=2, pengumuman=2, kuliah=4, akademik=5)
NM = {"1": "modul 1", "m": "modul 2 mudah", "s": "modul 2 sulit"}
def tulis(b):
    dengar = b[0] == "d"; no = {"r": {"1": 1}, "d": {"1": 1}}[b[0]].get(b[1], 36 if b[0] == "r" else 33)
    baris = []; isi = list(R[b])
    if dengar:
        k = {"1": 12, "m": 7, "s": 3}[b[1]]; tanpa = set(random.sample(range(k), 4)) if b[1] == "1" else set()
        isi = [("respons", "u" if i in tanpa else "", "") for i in range(k)] + isi
    jml = sum(0 if x[0] == "kata" else 1 if x[0] == "respons" else x[2] if x[0] == "harian" else SO[x[0]] for x in isi); kunci = acak(jml); hit = {}
    for x in isi:
        t = x[0]; q = 10 if t == "kata" else 1 if t == "respons" else x[2] if t == "harian" else SO[t]; hit[t] = hit.get(t, 0) + 1
        a = f", audio `{'' if b[1]=='1' else b[1]}{HA[t]}{hit[t]}.mp3`" if dengar else ""
        kk = "" if t == "kata" else ", kunci " + " ".join(f"{no+i}{'ABCD'[kunci.pop(0)]}" for i in range(q))
        baris.append(f"- no. {no}{'' if q==1 else f'-{no+q-1}'}: {JU[t]} (`{t}`){a}{kk}{', `tanpaSkor: true`' if x[1] else ''}{'. Topik: '+x[-1] if x[-1] else ''}"); no += q
    tipe = "KelompokDengar" if dengar else "KelompokBaca"
    U = f"""Tugas: tulis TOEFL iBT Set {n}, {'Listening' if dengar else 'Reading'} {NM[b[1]]}, di file `{F}/{b}.ts`: `export const {b.upper()}: {tipe}[]`. Hanya file itu.

Bentuk datanya di lib/simulasi/ibt.types.ts (baca seluruh komentarnya; kelompok soal tanpa skor memakai `tanpaSkor: true`, yang lain tidak menulisnya), pemeriksanya lib/simulasi/periksa-ibt.ts, pembaca lubang lib/simulasi/soal-ibt.ts; lalu RENCANA bagian 2.4. Contoh bentuk (bukan mutu): lib/simulasi/contoh/set-contoh-ibt.ts. Import tipe dari "@/lib/simulasi/ibt.types". Tulis data harfiah dan rapi seperti Prettier (2 spasi, kutip ganda), tanpa fungsi bantu.

Isinya, berurutan (kunci harus diikuti tepat; di data 0 = A):
""" + "\n".join(baris) + "\n"
    if not dengar: U += f"""
Aturan Reading:
- Bahasa Inggris Amerika. {'Modul mudah: kosakata dan susunan kalimat setingkat CEFR A2-B1.' if b[1]=='m' else 'Modul sulit: setingkat CEFR B2-C1, kosakata akademik dan hubungan gagasan yang lebih rapat.' if b[1]=='s' else 'Modul 1: campuran tingkat B1-B2.'}
- Complete the Words: 75-95 kata, kalimat pertama utuh dan memperkenalkan topik. Mulai kalimat kedua, beri kurung siku tiap kata KEDUA yang ikut dihitung (kata satu huruf, angka, kata bertanda hubung atau apostrof dilewati tanpa dihitung), persis 10 kata; sesudahnya paragraf lanjut utuh sampai selesai. Hitung satu per satu; pemeriksa menolak kalau letaknya bergeser. Pilih kalimat sehingga kesepuluh kata itu pasti: dari paruh awal, jumlah huruf, dan konteksnya hanya satu kata yang cocok (hati-hati dengan the/this/that/they, in/on/is/it/if, has/had, tunggal/jamak, waktu kata kerja). Campur kata tugas dan kata isi. `bahas` menjelaskan petunjuknya untuk kata itu.
- Daily Life: teks asli kehidupan sehari-hari, 50-150 kata, memakai Blok yang cocok. Semua nama tempat, orang, dan perusahaan karangan. Soalnya tujuan teks, rincian, atau kesimpulan sederhana dari dua informasi; bukan sekadar mencari kata yang sama.
- Academic Passage: 190-215 kata, 2-4 paragraf, gaya buku teks pengantar. Fakta benar dan lazim diketahui; angka, tanggal, atau nama yang tidak yakin jangan ditulis. Lima soal berbeda jenis: gagasan utama atau tujuan paragraf, rincian, arti kata menurut konteks, kesimpulan, hubungan gagasan atau alasan penulis menyebut sesuatu.
"""
    else: U += f"""
Aturan Listening:
- Bahasa Inggris Amerika lisan yang wajar, suasana kampus dan sehari-hari. {'Modul mudah: kalimat pendek dan langsung, A2-B1.' if b[1]=='m' else 'Modul sulit: B2-C1, banyak maksud tersirat.' if b[1]=='s' else 'Modul 1: campuran B1-B2.'}
- Choose a Response: SATU orang mengucapkan satu pertanyaan atau pernyataan, 6-18 kata, "Man" atau "Woman" bergantian. Empat pilihan adalah tanggapan orang lain, 3-10 kata. Hanya satu yang wajar sebagai tanggapan; sekitar separuhnya tanggapan tidak langsung (bukan Yes/No yang jelas). Pengecoh memakai kata atau topik yang mirip, menjawab pertanyaan lain, atau salah waktu/orang. Tiap pilihan sama-sama kalimat wajar kalau dibaca sendiri. Variasikan bentuknya: pertanyaan Wh-, Yes/No, ajakan, permintaan, keluhan, kabar, pernyataan dengan maksud tersirat. `bukti` = kalimat itu sendiri atau potongannya.
- Conversation: 90-120 kata, dua orang ("Man" dan "Woman"), 6-10 giliran. Dua soal: satu tentang masalah, tujuan, atau maksud ucapan; satu tentang rincian atau yang akan dilakukan.
- Announcement: 80-105 kata, satu orang. Dua soal: tujuan, dan rincian atau tindakan yang diminta.
- Academic Talk: {'245-290' if b[1]=='s' else '220-245'} kata, satu orang (dosen), gaya bicara kuliah singkat yang mudah diikuti telinga, dengan contoh konkret. Fakta benar dan lazim diketahui; yang tidak yakin jangan ditulis. Empat soal berbeda jenis: gagasan utama, rincian, alasan menyebut contoh, kesimpulan.
- Suara Man dan Woman seimbang di seluruh file. Naskah diucapkan mesin: jam, tanggal, uang, dan nomor ditulis sebagai kata ("half past nine"), tanpa singkatan, simbol, atau keterangan panggung. Pertanyaan dan pilihannya hanya tertulis di layar.
- Modul ini harus selesai dalam batas waktunya, jadi patuhi panjang naskah di atas; hitung.
"""
    U += f"""
Umum:
- Semua asli; jangan meniru contoh resmi ETS atau buku latihan. Tingkat kesulitan setara dengan set iBT lain.
- Pertanyaan pendek seperti di tes asli ("What is the main purpose of the notice?"). Empat pilihan sejenis, panjangnya mirip; kunci paling panjang di paling banyak 30% soal.
- Tidak boleh terjawab tanpa bahannya: orang yang hanya melihat pertanyaan dan pilihan tidak punya alasan memilih kunci. Paling sedikit dua pengecoh sama lazim atau lebih lazim daripada kunci, dan disinggung di bahannya tetapi jelas salah. Pertanyaan satu soal tidak membocorkan soal lain dari bahan yang sama.
- Pelajaran dari iBT Set 1, yang banyak ditebak tanpa bahan: (1) kuncinya fakta yang diketahui orang terpelajar, jadi tanyakan rincian yang khas bahan ini; (2) pilihan soal lain di kelompok yang sama membocorkan isinya; (3) di Choose a Response hanya kuncinya yang terdengar seperti tanggapan tidak langsung, jadi pengecohnya juga harus tanggapan wajar untuk kalimat LAIN; (4) kunci yang paling "bijak" atau paling lengkap di antara empat pilihan.
- Pelajaran dari set IELTS dan TOEIC yang ditolak: kunci yang paling wajar menurut akal sehat; dua pilihan yang sama-sama didukung bahan; kenapaSalah yang salah mengartikan bahan; pengecoh yang tidak ada hubungannya dengan bahan.
- `bahas`: 1-2 kalimat bahasa Indonesia sederhana, mengutip kata Inggris yang jadi petunjuk. `kenapaSalah`: satu kalimat pendek per pengecoh, "" di kunci. Jangan menyebut huruf pilihan. `bukti` disalin persis dari satu baris naskah, satu paragraf, atau satu baris tabel.
- Topik, nama, dan jebakan tidak boleh terulang dari set lain di lib/simulasi/set/ (cari dengan Grep kata kuncinya) atau dari file lain di {F}/. Agent lain menulis file lain di folder yang sama; jangan menyentuhnya.
- Sebelum selesai, kerjakan semua soalnya sebagai peserta dari bahannya saja, lalu perbaiki yang punya dua jawaban atau tidak pasti.
"""
    open(f"{S}ibt-{n}-{b}.md", "w").write(U)
for b in ("r1", "rm", "rs", "d1", "dm", "ds"): tulis(b)
print("ok")

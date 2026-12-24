# briefI.py <set 1-3> : tugas penulisan IELTS per part (10 file per set)
import random,sys
S="__KERJA__/tugas/"
n=int(sys.argv[1]); random.seed(8800+n); F=f"lib/simulasi/set/ielts-{n}"
def acak(a,b,k):  # kunci merata
    j=b-a+1
    while 1:
        x=[i%k for i in range(j)]; random.shuffle(x)
        if all(len(set(x[i:i+3]))>1 for i in range(j-2)): return x
def pg(a,b,k): return f"{a}-{b} pilihan ganda {k} pilihan, kunci "+" ".join(f"{a+i}{'ABCD'[c]}" for i,c in enumerate(acak(a,b,k)))
def tf(a,b,j="True/False"): 
    L=["True","False","NG"] if j=="True/False" else ["Yes","No","NG"]
    return f"{a}-{b} `benar` {j}, kunci "+" ".join(f"{a+i}={L[c]}" for i,c in enumerate(acak(a,b,3)))
def dua(a): 
    x=sorted(random.sample(range(5),2)); return f"{a}-{a+1} `dua` (lima pilihan), kunci {'ABCDE'[x[0]]} dan {'ABCDE'[x[1]]}"
def isi(a,b,j,k,g): return f"{a}-{b} `isian` {j}, batas {{ kata: {k}, angka: {str(g).lower()} }}"
def cok(a,b,j,p,u=False,d=None): return f"{a}-{b} `cocok` {j}, {d or p}{', bolehUlang: true' if u else ', bolehUlang: false'}"
def denah(a,b): return f"{a}-{b} `denah`, 8 huruf A-H"
R={1:dict(
l1=("Seorang pria menelepon toko sewa peralatan kemah untuk keluarganya",[isi(1,6,"Formulir",1,True),isi(7,10,"Tabel",1,True)],"1-6 dan 7-10"),
l2=("Pengelola kebun kota yang baru dibuka menyambut pengunjung: potongan pertama sejarah dan aturannya, potongan kedua tata letaknya",[pg(11,14,3),denah(15,20)],"11-14 dan 15-20"),
l3=("Dua mahasiswa dan dosennya membahas proyek tentang makanan terbuang di kantin kampus",[dua(21),dua(23),cok(25,30,"Pernyataan","8 pilihan (langkah atau pendapat), tiap soal satu tahap proyek")],"21-24 dan 25-30"),
l4=("Kuliah: pasir sebagai bahan bangunan, kenapa pasir gurun jarang cocok untuk beton, dan akibat pengambilannya",[isi(31,40,"Catatan",1,False)],"31-40"),
a1=("Sejarah makanan kaleng (Appert, Durand, Donkin, dan alat pembuka yang baru muncul puluhan tahun kemudian)",[tf(1,6),isi(7,13,"Catatan",1,False)]),
a2=("Pohon kota dan suhu jalan: cara pohon mendinginkan, batasnya, dan kesulitan merawatnya; memuat pendapat empat peneliti karangan",[cok(14,19,"Judul","9 judul untuk 6 paragraf A-F"),cok(20,23,"Nama","4 nama A-D",True),isi(24,26,"Ringkasan",2,False)]),
a3=("Psikologi mengantre: kenapa menunggu terasa lama dan apakah antrean yang adil lebih penting daripada yang cepat; tulisan berpendapat",[pg(27,30,4),cok(31,34,"Akhir kalimat","7 akhir kalimat"),tf(35,40,"Yes/No")]),
u1=("Teks 1: enam kursus malam pendek di balai warga (berhuruf A-F). Teks 2: aturan kolam renang umum",["Teks 1: "+cok(1,7,"Informasi",'pilihan: "paragraf"',True),"Teks 2: "+tf(8,14)]),
u2=("Teks 1: buku panduan pegawai tentang cuti tahunan. Teks 2: cara mengangkat barang berat dengan aman di gudang",["Teks 1: "+isi(15,20,"Kalimat",2,False),"Teks 2: "+isi(21,27,"Catatan",1,False)]),
u3=("Teks panjang umum: kebun sewa kecil (allotment) di Inggris, dari kebutuhan pangan sampai daftar tunggu sekarang",[cok(28,33,"Judul","9 judul untuk 6 paragraf A-F"),pg(34,37,4),isi(38,40,"Ringkasan",1,False)])),
2:dict(
l1=("Seorang perempuan menelepon klinik hewan untuk mendaftarkan kucingnya dan menanyakan paket perawatan",[isi(1,5,"Formulir",1,True),isi(6,10,"Tabel",1,True)],"1-5 dan 6-10"),
l2=("Penyiar radio lokal bercerita tentang festival layang-layang: potongan pertama rencananya, potongan kedua tugas tiap kelompok relawan",[pg(11,15,3),cok(16,20,"Pernyataan","7 pilihan tugas, tiap soal satu kelompok relawan")],"11-15 dan 16-20"),
l3=("Dua mahasiswa merencanakan penelitian lapangan tentang kebisingan di perpustakaan",[pg(21,25,3),isi(26,30,"Bagan",2,False)],"21-25 dan 26-30"),
l4=("Kuliah: komunikasi gajah dengan suara berfrekuensi sangat rendah dan cara penelitiannya",[isi(31,40,"Catatan",1,False)],"31-40"),
a1=("Peti kemas: dari bongkar muat manual sampai ukuran baku (Malcolm McLean, 1956, standar ISO)",[tf(1,5),isi(6,9,"Tabel",1,True),isi(10,13,"Jawaban singkat",3,False)]),
a2=("Tidur burung yang bermigrasi, termasuk tidur satu belahan otak dan penelitian burung cikalang yang direkam saat terbang",[cok(14,18,"Informasi",'teks berhuruf A-G, pilihan: "paragraf"',True),isi(19,22,"Kalimat",2,False),dua(23),dua(25)]),
a3=("Apakah museum sebaiknya memamerkan tiruan daripada benda asli; tulisan berpendapat",[cok(27,32,"Judul","9 judul untuk 6 paragraf A-F"),cok(33,36,"Kotak kata","8 kata"),tf(37,40,"Yes/No")]),
u1=("Teks 1: pengumuman bus pengganti selama perbaikan rel. Teks 2: enam penginapan liburan kecil (berhuruf A-F)",["Teks 1: "+tf(1,7),"Teks 2: "+cok(8,14,"Informasi",'pilihan: "paragraf"',True)]),
u2=("Teks 1: panduan menyiapkan evaluasi kerja tahunan. Teks 2: aturan mengganti ongkos perjalanan dinas",["Teks 1: "+isi(15,21,"Catatan",1,False),"Teks 2: "+isi(22,27,"Jawaban singkat",3,True)]),
u3=("Teks panjang umum: kafe reparasi tempat relawan memperbaiki barang rumah tangga",[cok(28,32,"Informasi",'teks berhuruf A-G, pilihan: "paragraf"',True),pg(33,36,4),cok(37,40,"Kotak kata","8 kata")])),
3:dict(
l1=("Seorang pria menelepon panitia pasar loak sekolah untuk menyewa meja jualan",[isi(1,6,"Catatan",1,True),isi(7,10,"Formulir",1,True)],"1-6 dan 7-10"),
l2=("Pemandu memperkenalkan perpustakaan yang baru direnovasi: potongan pertama tata ruangnya, potongan kedua kegiatan dan layanannya",[denah(11,16),dua(17),dua(19)],"11-16 dan 17-20"),
l3=("Mahasiswa dan dosen pembimbing membahas magang di bengkel perahu kayu",[pg(21,26,3),isi(27,30,"Kalimat",2,False)],"21-26 dan 27-30"),
l4=("Kuliah: sejarah dan cara kerja termos, dari laboratorium James Dewar sampai barang rumah tangga",[isi(31,40,"Catatan",1,False)],"31-40"),
a1=("Gabus: pohon ek gabus, panen kulit pohon tiap sekitar sembilan tahun, pengolahan, dan kegunaannya",[isi(1,6,"Bagan",1,False),tf(7,13)]),
a2=("Lumut kerak sebagai penunjuk mutu udara; memuat pendapat lima peneliti karangan",[cok(14,17,"Informasi",'teks berhuruf A-F, pilihan: "paragraf"',True),cok(18,22,"Nama","5 nama A-E",True),isi(23,26,"Ringkasan",2,False)]),
a3=("Apakah menulis tangan masih perlu diajarkan; tulisan berpendapat yang menimbang bukti",[pg(27,31,4),tf(32,36,"Yes/No"),cok(37,40,"Akhir kalimat","7 akhir kalimat")]),
u1=("Teks 1: enam pasar dan bazar lokal (berhuruf A-F). Teks 2: cara memakai loker paket. Teks 3: klub berbagi mobil",["Teks 1: "+cok(1,6,"Informasi",'pilihan: "paragraf"',True),"Teks 2: "+isi(7,10,"Jawaban singkat",3,True),"Teks 3: "+tf(11,14)]),
u2=("Teks 1: tahapan menangani keluhan pelanggan. Teks 2: menjaga kesehatan bagi pekerja malam",["Teks 1: "+isi(15,20,"Bagan",2,True),"Teks 2: "+isi(21,27,"Kalimat",1,False)]),
u3=("Teks panjang umum: penjaga mercusuar dan berakhirnya pekerjaan itu setelah mercusuar otomatis",[cok(28,33,"Judul","9 judul untuk 6 paragraf A-F"),pg(34,38,4),dua(39)]))}[n]
KATA=dict(l1="750-850",l2="750-850",l3="850-950",l4="850-950",a1="720-790",a2="780-860",a3="800-880",u1="690-735 (jumlah semua teksnya)",u2="690-735 (jumlah kedua teksnya)",u3="800-850")
def tulis(b):
    dengar=b[0]=="l"; p=int(b[1]); topik,kel=R[b][0],R[b][1]; tipe="PartDengar" if dengar else "PartBaca"
    U=f"""Tugas: tulis {'Listening' if dengar else 'Academic Reading' if b[0]=='a' else 'General Training Reading'} Part {p} untuk IELTS Set {n}, di file `{F}/{b}.ts`: `export const {b.upper()}: {tipe}`. Hanya file itu.

Bentuk datanya di lib/simulasi/ielts.types.ts (baca seluruh komentarnya), pemeriksanya lib/simulasi/periksa-ielts.ts, penilai ketikan lib/simulasi/ketik.ts; lalu RENCANA bagian 2.3. Contoh bentuk (bukan mutu): lib/simulasi/contoh/set-contoh-ielts.ts. Import tipe dari "@/lib/simulasi/ielts.types". Tulis data secara harfiah dan rapi seperti Prettier (2 spasi, kutip ganda), tanpa fungsi bantu.

Topik: {topik}.
Panjang {'naskah' if dengar else 'teks'}: {KATA[b]} kata. Hitung; di luar rentang itu ditolak.
Soalnya, berurutan, tiap baris satu kelompok (kunci yang sudah ditentukan harus diikuti tepat; 0 = A, atau True/Yes = 0, False/No = 1, Not given = 2):
"""+"\n".join(f"- {k}" for k in kel)+"\n"
    if dengar: U+=f"""
Aturan Listening:
- Potongan rekaman: {R[b][2]}{' (satu potong)' if p==4 else ''}. Audio `p{p}-1.mp3`{f' dan `p{p}-2.mp3`' if p<4 else ''}; pengantar `pengantar-{p}-1.mp3`{f' dan `pengantar-{p}-2.mp3`' if p<4 else ''}. Bagi naskahnya kira-kira seimbang dengan jumlah soalnya. Potongan kedua melanjutkan yang pertama dengan wajar.
- Teks pengantar pertama: "Part {p}. You will hear ... . First, you have some time to look at questions X to Y." Pengantar kedua: "Before you hear the rest of the {'conversation' if p%2 else 'talk'}, you have some time to look at questions X to Y." Tidak membocorkan isi.
- `oleh`: {'"Man", "Woman", "Man 2", atau "Woman 2"; '+('dua orang' if p==1 else 'dua atau tiga orang, dan di awal jelas siapa siapa') if p%2 else 'satu orang saja, "Man" atau "Woman"'}. Bahasa Inggris Britania.
- Teksnya diucapkan mesin. Jam, tanggal, uang, dan nomor telepon ditulis sebagai kata yang wajar diucapkan ("half past nine", "forty-five pounds"). Kalau kunci isian berupa angka, tulis bentuk katanya di naskah dan sebagai jawaban pertama ("forty-five"), lalu digitnya ("45") sebagai varian; tanggal: beri varian lazim yang masih memenuhi batas. Nama yang dieja: sebut namanya utuh, lalu ejaannya dengan huruf dipisah koma ("Braith. That's B, R, A, I, T, H."). Tanpa keterangan panggung.
- Jawaban muncul urut nomor, dengan jarak cukup untuk menulis (paling sedikit satu kalimat di antara dua jawaban). Paling sedikit sepertiga soal memakai pengalih: informasi yang disebut lalu dikoreksi, atau dua nilai yang mirip.
- Kunci isian harus jelas dari suaranya: bukan kata yang berbunyi sama dengan kata lain, dan tunggal atau jamaknya jelas dari tata bahasanya. Kata umum yang ejaannya wajar dikuasai peserta band 5-7.
- Teks di sekitar tempat kosong diparafrasekan, bukan disalin dari naskah; kata yang mengisi harus tepat secara tata bahasa.
"""
    else: U+=f"""
Aturan Reading:
- {'Gaya artikel majalah atau buku ilmiah populer untuk pembaca umum terdidik, paragraf 90-150 kata. Fakta harus benar dan lazim diketahui di sumber tepercaya; angka atau tanggal yang tidak yakin jangan ditulis. Nama peneliti yang pendapatnya dikutip harus karangan, tanpa lembaga nyata, dan temuannya tidak bertentangan dengan pengetahuan umum bidangnya.' if b[0]=='a' else 'Gaya teks sehari-hari di Inggris (pengumuman, brosur, panduan kerja) untuk Part 1-2, dan artikel umum untuk Part 3. Nama tempat dan perusahaan karangan. Fakta umum harus benar.'}
- Teks yang ditanyakan dengan huruf paragraf harus `berhuruf: true`. Di pengumuman dan panduan pakai Blok (judul, daftar, tabel) kalau wajar.
- `benar`: pernyataannya memparafrasekan teks. False/No = jelas dibantah teks. Not given = topiknya dibahas, tetapi hal itu tidak dinyatakan dan tidak bisa disimpulkan. Urut seperti di teks.
- Isian: kuncinya persis satu tempat di teks, dan kata lain dari teks tidak boleh juga cocok. Kalimat soalnya parafrase.
- Informasi, Judul, Nama: hanya satu paragraf atau orang yang cocok; urutan jawabannya acak, tidak A, B, C berurutan. Judul pengecoh menyentuh rincian paragraf, bukan gagasan utamanya.
- Soal tidak boleh bisa dijawab dari pengetahuan umum atau dari bentuk pilihannya.
"""
    U+=f"""
Umum:
- Bahasa Inggris Britania. Tingkat kesulitan seperti IELTS asli. Semua asli; jangan meniru contoh resmi Cambridge, IDP, British Council, atau buku latihan.
- Pilihan ganda dan `dua`: pengecohnya disebut atau disinggung di {'naskah' if dengar else 'teks'} tetapi jelas salah; panjangnya mirip kunci; kunci tidak terasa paling wajar bagi orang yang hanya membaca pilihannya.
- Pelajaran dari Set 1 (yang ditolak di sana): pernyataan True/False dan Yes/No yang benar karena akal sehat atau pengetahuan umum; isian yang tertebak dari pasangan katanya atau dari tanggal dan tempat di sekitarnya; pilihan ganda yang kuncinya paling wajar; kenapaSalah atau bahas yang salah mengartikan teks. Tanyakan rincian yang hanya diketahui setelah membaca atau mendengar, dan yang sama masuk akalnya kalau jawabannya lain. Perintah daftar judul menyebut "i-ix" sesuai panjang daftarnya.
- `perintah` seperti kalimat perintah tes asli ("Complete the notes.", "Choose the correct letter, A, B, C or D.", "Do the following statements agree with the information in the text?"). Untuk `benar` jelaskan arti ketiga pilihannya. Batas kata tidak ditulis di sana.
- `jawaban` memuat semua varian yang di tes asli pasti diterima (ejaan UK/US, angka/kata), tidak lebih.
- `bahas`: 1-2 kalimat bahasa Indonesia sederhana, mengutip kata Inggris yang jadi petunjuk dan parafrasenya. `kenapaSalah`: satu kalimat pendek per pengecoh, "" di kunci. Jangan menyebut huruf pilihan di keduanya. `bukti` disalin persis dari satu baris atau satu paragraf.
{f'- Lihat sekilas set IELTS lain di lib/simulasi/set/ (ielts-1 sampai ielts-{n-1}): topik, nama, tempat, dan jebakan tidak boleh terulang.' if n>1 else ''}
- Sebelum selesai, kerjakan sendiri semua soalnya dari {'naskah' if dengar else 'teks'} seperti peserta, lalu perbaiki yang punya dua jawaban atau tidak pasti.
- Agent lain menulis part lain di folder yang sama; jangan menyentuh file mereka.
"""
    if any("denah" in k for k in kel): U+="- Denah: viewBox 560 x 400, tempat yang sudah berlabel (minimal pintu masuk dan dua patokan) cukup untuk mengikuti petunjuk arah, dan 8 huruf A-H dengan jarak minimal 45 satuan, tidak menimpa label. Petunjuk di naskah memakai arah (north, left, opposite, just past ...) yang cocok PERSIS dengan koordinatnya; periksa satu per satu dengan koordinat. Arah utara diisi kalau naskah memakai mata angin.\n"
    open(f"{S}ielts-{n}-{b}.md","w").write(U)
for b in R: tulis(b)
print("ok",len(R))

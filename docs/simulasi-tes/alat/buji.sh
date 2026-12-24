#!/bin/zsh
# buji.sh <set> <unit> [lewati-tulis] : tulis -> struktur -> penjawab-buta -> editor -> tulis ulang sampai 3 putaran -> ukur tebakan tanpa bahan
S=__KERJA__; set=$1; b=$2; N=(node --experimental-strip-types --no-warnings); C=docs/simulasi-tes/cek; k=$set-$b; F=lib/simulasi/set/$set/$b.ts
cd __FE__
struktur(){ for q in 1 2 3 4; do m=$($N $S/b.mjs cek $set $b 2>&1); echo "STRUKTUR $1.$q: $(echo $m | cut -c1-900)"; [[ $m == BERSIH* ]] && return 0
    printf '%s\n' "Tugas: perbaiki $F supaya lulus pemeriksa struktur. Masalahnya:" "$m" "" "Ubah sesedikit mungkin; kunci, nomor, dan nama audio tetap. Kalau teks atau naskah berubah, soal dan kutipan \`bukti\`nya harus tetap cocok. Di Complete the Words yang dilubangi tiap kata kedua mulai kalimat kedua; kalau kalimatnya diubah, hitung ulang semua lubangnya dan sesuaikan \`bahas\`. Kalau pesannya error sintaks, perbaiki sintaksnya. Aturannya di lib/simulasi/periksa-ibt.ts dan ibt.types.ts." > $S/tugas/$k-$1-s$q.md
    $S/panggil.sh penulis-soal $k-$1-s$q 8 >/dev/null; done; return 1; }
A="\"jawaban\": huruf A-D untuk soal berpilihan; hanya huruf yang hilang untuk Complete the Words. Isi masalah kalau ada jawaban lain yang juga bisa benar (untuk Complete the Words: kata lain dengan paruh awal dan jumlah huruf yang sama yang juga cocok), tidak ada yang benar, atau ada kesalahan bahasa. \"bagian\": \"$b\". Alasan paling banyak satu kalimat; untuk Complete the Words cukup kata utuhnya."
tugasd(){ echo "Putaran: DENGAN bacaan. Kerjakan SEMUA soal di $C/buta/$1.md. $A" > $S/tugas/$1.md; }
tebak(){ # $1 = akhiran nama
  $N $S/b.mjs buta $set $b tanpa $k-tanpa.md
  for x in tanpa kecil-tanpa; do echo "Putaran: TANPA bacaan. Teks dan naskahnya sengaja dibuang. \"yakin\" hanya kalau ada petunjuk nyata atau pengetahuan umum; jelaskan. Selain itu \"tebak\". Kerjakan SEMUA soal di $C/buta/$k-tanpa.md. $A" > $S/tugas/$k-$1$x.md; done
  MODEL=sonnet $S/panggil2.sh penjawab-buta $k-$1tanpa 5 >/dev/null & MODEL=haiku $S/panggil2.sh penjawab-buta $k-$1kecil-tanpa 3 >/dev/null & wait
  for x in tanpa kecil-tanpa; do echo "TEBAK $1$x: $($N $S/b.mjs banding $set $b $k-$1$x | tail -1)"; done; }
[ -z "$3" ] && $S/panggil.sh penulis-soal $k 14 | sed -n 2,8p | cut -c1-400
struktur awal || { echo "GAGAL STRUKTUR $k"; exit 1; }
$N $S/b.mjs buta $set $b dengan $k-dengan.md; tugasd $k-dengan
$S/panggil.sh penjawab-buta $k-dengan 6 >/dev/null & tebak "" & wait
echo "== DENGAN"; $N $S/b.mjs banding $set $b $k-dengan
ED="Kemampuan yang diuji: TOEFL iBT format 2026, pelajar dewasa Indonesia. Aturan tesnya di RENCANA bagian 2.4, bentuk datanya di lib/simulasi/ibt.types.ts."
case $b in d*) K="(a) Choose a Response: hanya satu tanggapan yang wajar; coba bayangkan tiap pengecoh diucapkan orang sungguhan sebagai jawaban tidak langsung, dan tulis ulang kalau masih masuk akal; (b) jawaban lain yang juga didukung naskah; (c) naskah wajar diucapkan dan dibacakan mesin; (d) fakta kuliah benar menurut pengetahuanmu: sebutkan yang salah atau meragukan; (e) kunci yang paling wajar menurut akal sehat.";;
 *) K="(a) Complete the Words: untuk tiap lubang cari kata lain dengan paruh awal dan jumlah huruf yang sama yang juga cocok di kalimatnya; kalau ada, tulis ulang; paragrafnya wajar dan faktanya benar; (b) jawaban lain yang juga didukung teks; (c) fakta bacaan akademik benar menurut pengetahuanmu: sebutkan yang salah atau meragukan; (d) soal yang terjawab dari pengetahuan umum.";; esac
echo "Periksa semua soal TOEFL iBT di $F. $ED Jawaban penjawab-buta dengan bahan: $C/$k-dengan.json (\"benar\" = dinilai program). Tebakan tanpa bahan: $C/$k-tanpa.json (model besar) dan $C/$k-kecil-tanpa.json (model kecil); Complete the Words tidak ikut diuji di sini. Soal yang ditebak benar oleh KEDUANYA: periksa apakah kuncinya menonjol, pengecohnya lemah, atau terjawab dari pengetahuan umum, dan tulis ulang kalau ya; tebakan yang kebetulan benar bukan alasan. Periksa khusus: $K Juga bahas dan kenapaSalah (benar, sederhana, tanpa huruf pilihan). Bandingkan dengan file lain di folder yang sama dan set iBT lain: topik dan jebakan tidak boleh terulang mencolok. Alasan untuk soal yang lulus cukup beberapa kata." > $S/tugas/$k-editor.md
$S/panggil.sh editor-soal $k-editor 10 >/dev/null; e=$k-editor
for p in 1 2 3 4; do
  no=$(python3 - $e $k $F $p <<'P'
import json,re,sys
e,k,F,p=sys.argv[1:]; S="__KERJA__/"
d=json.load(open(S+f"hasil/{e}.json")); d=d[-1] if isinstance(d,list) else d; r=re.sub(r",(\s*\])",r"\1",d["result"]); j,_=json.JSONDecoder().raw_decode(r[r.index("["):])
json.dump(j,open(f"docs/simulasi-tes/cek/{e}.json","w"),indent=1,ensure_ascii=False); x=[q for q in j if q["putusan"]!="lulus"]
extra=" Ini putaran ketiga: ganti dengan soal baru, bukan menambal yang lama." if p=="3" else ""
open(S+f"tugas/{k}-u{p}.md","w").write(f"Tugas: perbaiki soal TOEFL iBT berikut di {F} menurut putusan editor-soal.{extra} Soal lain jangan diubah.\n\n"+"\n".join(f"- No. {q['no']}: {q['alasan']}" for q in x)+"\n\nKetentuan: nomor, jenis tugas, nama audio, `tanpaSkor`, dan kunci tetap kecuali editor memintanya berubah. Usulan editor boleh dipakai atau diganti yang lebih baik. Kalau cukup mengganti pertanyaan atau pilihan, jangan mengubah bahannya; kalau bahannya berubah, panjangnya tetap dalam batas dan `bukti` semua soal tetap persis. Complete the Words: yang dilubangi tiap kata kedua mulai kalimat kedua, jadi mengganti kalimat berarti menghitung ulang semua lubang sesudahnya dan menyesuaikan `bahas`; ubah kalimatnya supaya kata di lubang itu satu-satunya yang cocok. Pengecoh baru sejenis, panjangnya mirip kunci, dan jelas ditolak bahannya. Sesuaikan `bahas` dan `kenapaSalah` (tanpa menyebut huruf pilihan). Baca ulang tiap soal sebagai peserta sebelum selesai.\n")
print(",".join(str(q["no"]) for q in x))
P
) || { echo "EDITOR TAK TERBACA $e"; break; }
  echo "PUTARAN $p, TULIS ULANG: $no"; [ -z "$no" ] && { echo "LULUS $k"; break; }; [ $p = 4 ] && { echo "SISA $k: $no"; break; }
  $S/panggil.sh penulis-soal $k-u$p 8 >/dev/null; struktur u$p || { echo "GAGAL STRUKTUR $k"; break; }
  $N $S/b.mjs buta $set $b dengan $k-u$p-dengan.md $no; tugasd $k-u$p-dengan
  $S/panggil.sh penjawab-buta $k-u$p-dengan 4 >/dev/null; $N $S/b.mjs banding $set $b $k-u$p-dengan
  echo "Periksa ulang HANYA no. $no di $F, yang baru ditulis ulang. $ED Putusanmu sebelumnya: $C/$e.json. Jawaban penjawab-buta dengan bahan: $C/$k-u$p-dengan.json. Untuk tiap soal: apakah alasan penolakannya selesai, dan apakah ada masalah baru." > $S/tugas/$k-u$p-editor.md
  $S/panggil.sh editor-soal $k-u$p-editor 5 >/dev/null; e=$k-u$p-editor
done
tebak akhir-
echo "SELESAI $k"

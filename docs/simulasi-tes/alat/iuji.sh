#!/bin/zsh
# iuji.sh <set> <unit> [lewati-tulis] : tulis -> cek struktur -> penjawab-buta -> editor -> tulis ulang sampai 3 putaran
S=__KERJA__; set=$1; b=$2; N=(node --experimental-strip-types --no-warnings); C=docs/simulasi-tes/cek; k=$set-$b; F=lib/simulasi/set/$set/$b.ts
cd __FE__
struktur(){ # $1 = nama tugas
  for q in 1 2 3 4; do m=$($N $S/i.mjs cek $set $b 2>&1); echo "STRUKTUR $1.$q: $(echo $m | cut -c1-900)"; [[ $m == BERSIH* ]] && return 0
    printf '%s\n' "Tugas: perbaiki $F supaya lulus pemeriksa struktur. Masalahnya:" "$m" "" "Ubah sesedikit mungkin; kunci dan nomor tetap. Kalau panjang teks berubah, soal dan kutipannya harus tetap cocok. Kalau pesannya berupa error sintaks, perbaiki sintaksnya. Aturan lengkapnya di lib/simulasi/periksa-ielts.ts dan ielts.types.ts." > $S/tugas/$k-$1-s$q.md
    $S/panggil.sh penulis-soal $k-$1-s$q 8 >/dev/null; done; return 1; }
[ -z "$3" ] && $S/panggil.sh penulis-soal $k 14 | sed -n 2,12p | cut -c1-600
struktur awal || { echo "GAGAL STRUKTUR $k"; exit 1; }
A="\"jawaban\": huruf atau angka romawi untuk soal berpilihan; True, False, Not given, Yes, atau No; atau teks persis yang diketik untuk isian (patuhi batas katanya). Soal pilih dua: satu huruf di tiap nomornya. Isi masalah kalau ada jawaban lain yang juga bisa benar, tidak ada yang benar, atau ada kesalahan bahasa. \"bagian\": \"$b\". Alasan paling banyak satu kalimat."
tugasd(){ echo "Putaran: DENGAN bacaan. Kerjakan SEMUA soal di $C/buta/$1.md. $A" > $S/tugas/$1.md; }
$N $S/i.mjs buta $set $b dengan $k-dengan.md; tugasd $k-dengan; $N $S/i.mjs buta $set $b tanpa $k-tanpa.md
for x in tanpa kecil-tanpa; do echo "Putaran: TANPA bacaan. Teks dan naskahnya sengaja dibuang. \"yakin\" hanya kalau ada petunjuk nyata atau pengetahuan umum; jelaskan. Selain itu \"tebak\". Untuk isian tulis tebakan terbaikmu. Kerjakan SEMUA soal di $C/buta/$k-tanpa.md. $A" > $S/tugas/$k-$x.md; done
MODEL=sonnet $S/panggil2.sh penjawab-buta $k-tanpa 5 >/dev/null & MODEL=haiku $S/panggil2.sh penjawab-buta $k-kecil-tanpa 3 >/dev/null & $S/panggil.sh penjawab-buta $k-dengan 6 >/dev/null & wait
echo "== DENGAN"; $N $S/i.mjs banding $set $b $k-dengan; for x in tanpa kecil-tanpa; do echo "== $x"; $N $S/i.mjs banding $set $b $k-$x | tail -1; done
ED="Kemampuan yang diuji: IELTS, pelajar dewasa Indonesia. Aturan tesnya di RENCANA bagian 2.3, bentuk datanya di lib/simulasi/ielts.types.ts, aturan nilai ketikan di lib/simulasi/ketik.ts."
case $b in l*) K="(a) jawaban lain yang juga didukung naskah, termasuk ketikan lain yang wajar diterima tetapi tidak ada di daftar jawaban; (b) naskah wajar dan cocok dibacakan mesin, jawabannya urut dan berjarak; (c) kunci isian jelas dari suaranya (bukan homofon, tunggal/jamak pasti); (d) denah, kalau ada: hitung sendiri dari koordinat apakah petunjuk arahnya tepat menuju huruf kunci dan tidak cocok untuk huruf lain; (e) pengantar tidak membocorkan.";;
 *) K="(a) jawaban lain yang juga didukung teks, termasuk kata lain yang mengisi tempat kosong dengan benar; (b) batas False dan Not given (atau No dan Not given) tegas; (c) Judul, Informasi, dan Nama hanya cocok di satu tempat; (d) fakta di teks benar menurut pengetahuanmu: sebutkan fakta yang salah atau meragukan sebagai alasan tulis ulang di soal terdekat; (e) soal yang terjawab dari pengetahuan umum.";; esac
echo "Periksa semua soal IELTS di $F. $ED Jawaban penjawab-buta dengan bahan: $C/$k-dengan.json (\"benar\" = dinilai program). Tebakan tanpa bahan: $C/$k-tanpa.json (model besar) dan $C/$k-kecil-tanpa.json (model kecil). Soal yang ditebak benar oleh KEDUANYA: periksa apakah kuncinya menonjol, pengecohnya lemah, atau terjawab dari pengetahuan umum, dan tulis ulang kalau ya; tebakan yang kebetulan benar bukan alasan. Periksa khusus: $K Juga bahas dan kenapaSalah (benar, sederhana, tanpa huruf pilihan). Bandingkan dengan part lain dan set IELTS lain di lib/simulasi/set/: topik dan jebakan tidak boleh terulang mencolok. Alasan untuk soal yang lulus cukup beberapa kata." > $S/tugas/$k-editor.md
$S/panggil.sh editor-soal $k-editor 10 | tail -10 | cut -c1-700
e=$k-editor
for p in 1 2 3 4; do
  no=$(python3 - $e $k $F $p <<'P'
import json,re,sys
e,k,F,p=sys.argv[1:]; S="__KERJA__/"
d=json.load(open(S+f"hasil/{e}.json")); d=d[-1] if isinstance(d,list) else d; r=re.sub(r",(\s*\])",r"\1",d["result"]); j,_=json.JSONDecoder().raw_decode(r[r.index("["):])
json.dump(j,open(f"docs/simulasi-tes/cek/{e}.json","w"),indent=1,ensure_ascii=False); x=[q for q in j if q["putusan"]!="lulus"]
extra=" Ini putaran ketiga: ganti dengan soal baru, bukan menambal yang lama." if p=="3" else ""
open(S+f"tugas/{k}-u{p}.md","w").write(f"Tugas: perbaiki soal IELTS berikut di {F} menurut putusan editor-soal.{extra} Soal lain jangan diubah.\n\n"+"\n".join(f"- No. {q['no']}: {q['alasan']}" for q in x)+"\n\nKetentuan: nomor, bentuk soal, nama file audio, dan kunci pilihan ganda/True-False tetap kecuali editor memintanya berubah. Usulan editor boleh dipakai atau diganti yang lebih baik. Kalau cukup mengganti pertanyaan atau pilihan, jangan mengubah naskah atau teksnya; kalau teksnya berubah, panjangnya tetap dalam batas dan `bukti` semua soal harus tetap persis. Pengecoh baru sejenis, panjangnya mirip kunci, dan jelas ditolak bahannya. Sesuaikan `jawaban`, `bahas`, dan `kenapaSalah` (tanpa menyebut huruf pilihan). Baca ulang tiap soal sebagai peserta sebelum selesai.\n")
print(",".join(str(q["no"]) for q in x))
P
) || { echo "EDITOR TAK TERBACA $e"; break; }
  echo "PUTARAN $p, TULIS ULANG: $no"; [ -z "$no" ] && { echo "LULUS $k"; break; }; [ $p = 4 ] && { echo "SISA $k: $no"; break; }
  $S/panggil.sh penulis-soal $k-u$p 8 >/dev/null; struktur u$p || { echo "GAGAL STRUKTUR $k"; break; }
  $N $S/i.mjs buta $set $b dengan $k-u$p-dengan.md $no; tugasd $k-u$p-dengan
  $S/panggil.sh penjawab-buta $k-u$p-dengan 4 >/dev/null; $N $S/i.mjs banding $set $b $k-u$p-dengan
  echo "Periksa ulang HANYA no. $no di $F, yang baru ditulis ulang. $ED Putusanmu sebelumnya: $C/$e.json. Jawaban penjawab-buta dengan bahan: $C/$k-u$p-dengan.json. Untuk tiap soal: apakah alasan penolakannya selesai, dan apakah ada masalah baru." > $S/tugas/$k-u$p-editor.md
  $S/panggil.sh editor-soal $k-u$p-editor 5 >/dev/null; e=$k-u$p-editor
done
echo "SELESAI $k"

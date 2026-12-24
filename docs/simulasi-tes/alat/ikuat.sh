#!/bin/zsh
# ikuat.sh <set> <unit> <putaran> : ukur tebakan tanpa bahan -> perkuat yang ditebak kedua model -> jawab dengan bahan -> editor -> ukur lagi
S=__KERJA__; set=$1; b=$2; p=$3; k=$set-$b; t=$k-k$p; N=(node --experimental-strip-types --no-warnings); C=docs/simulasi-tes/cek; F=lib/simulasi/set/$set/$b.ts
cd __FE__
tebak(){ $N $S/i.mjs buta $set $b tanpa $k-tanpa.md
  for x in tanpa kecil-tanpa; do cp $S/tugas/$k-$x.md $S/tugas/$t-$1-$x.md; done
  MODEL=sonnet $S/panggil2.sh penjawab-buta $t-$1-tanpa 5 >/dev/null & MODEL=haiku $S/panggil2.sh penjawab-buta $t-$1-kecil-tanpa 3 >/dev/null & wait
  for x in tanpa kecil-tanpa; do echo "TEBAK $1 $x: $($N $S/i.mjs banding $set $b $t-$1-$x | tail -1)"; done; }
tebak awal
no=$(python3 - $t $F <<'P'
import json,sys
t,F=sys.argv[1:]; S="__KERJA__/"
A,B=[{q["no"]:q for q in json.load(open(f"docs/simulasi-tes/cek/{t}-awal-{x}.json"))} for x in ("tanpa","kecil-tanpa")]
x=[n for n in A if A[n].get("benar") and (B.get(n,{}).get("benar") or A[n]["keyakinan"]=="yakin")]
open(S+f"tugas/{t}.md","w").write(f"Tugas: perkuat soal IELTS di {F}, HANYA nomor di bawah. Penjawab yang tidak mendapat teks atau naskahnya tetap menemukan jawabannya, dari pengetahuan umum atau dari bentuk soalnya.\n\n"+"\n".join(f"- No. {n}: penebak 1: \"{A[n]['alasan']}\" penebak 2: \"{B.get(n,{}).get('alasan','')}\"" for n in x)+"\n\nKetentuan: nomor, bentuk soal, kunci pilihan ganda dan True/False (Yes/No), serta nama audio tetap. Ganti yang ditanyakan ke rincian yang hanya bisa diketahui dari teksnya dan tidak bisa ditebak dari akal sehat: untuk True/False pernyataan yang sama masuk akalnya benar atau salah; untuk isian kata yang bukan pasangan lazim di kalimat itu; untuk pilihan, paling sedikit dua pengecoh sama lazim atau lebih lazim daripada kunci. Pertanyaan satu soal tidak membocorkan soal lain. Teks atau naskah boleh ditambah atau diganti sedikit supaya ada rincian semacam itu, asal faktanya tetap benar, panjangnya tetap dalam batas, dan `bukti` semua soal tetap persis. Kunci tetap satu-satunya yang benar. Sesuaikan `jawaban`, `bahas`, dan `kenapaSalah`. Soal lain jangan diubah. Baca ulang sebagai peserta sebelum selesai.\n")
print(",".join(map(str,x)))
P
)
echo "PERKUAT: $no"; [ -z "$no" ] && exit 0
$S/panggil.sh penulis-soal $t 10 >/dev/null
for q in 1 2 3; do m=$($N $S/i.mjs cek $set $b 2>&1); echo "STRUKTUR $q: $(echo $m | cut -c1-600)"; [[ $m == BERSIH* ]] && break
  printf '%s\n' "Tugas: perbaiki $F supaya lulus pemeriksa struktur. Masalahnya:" "$m" "" "Ubah sesedikit mungkin; kunci dan nomor tetap." > $S/tugas/$t-s$q.md; $S/panggil.sh penulis-soal $t-s$q 8 >/dev/null; done
$N $S/i.mjs buta $set $b dengan $t-dengan.md; sed "s#buta/[^ ]*\.md#buta/$t-dengan.md#" $S/tugas/$k-dengan.md > $S/tugas/$t-dengan.md; $S/panggil.sh penjawab-buta $t-dengan 6 >/dev/null; $N $S/i.mjs banding $set $b $t-dengan
tebak akhir
echo "Periksa ulang no. $no IELTS di $F, yang baru diperkuat supaya tidak terjawab tanpa bahannya, dan soal lain yang teks buktinya ikut berubah. Jawaban dengan bahan: $C/$t-dengan.json. Untuk tiap soal: kunci satu-satunya yang benar, batas False dan Not given tegas, fakta baru di teks benar, bahasanya wajar, bahas dan kenapaSalah tepat." > $S/tugas/$t-editor.md
$S/panggil.sh editor-soal $t-editor 6 >/dev/null
python3 - $t <<'P'
import json,re,sys
S="__KERJA__/"; d=json.load(open(S+f"hasil/{sys.argv[1]}-editor.json")); d=d[-1] if isinstance(d,list) else d; r=re.sub(r",(\s*\])",r"\1",d["result"]); j,_=json.JSONDecoder().raw_decode(r[r.index("["):])
for q in j:
    if q["putusan"]!="lulus": print("TOLAK",q["no"],q["alasan"])
print("EDITOR",sum(q["putusan"]=="lulus" for q in j),"dari",len(j),"lulus")
P
echo "SELESAI $t"

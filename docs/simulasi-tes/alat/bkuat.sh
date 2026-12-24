#!/bin/zsh
# bkuat.sh <set> <unit> : soal yang ditebak tanpa bahan (buji: tebak akhir) diperkuat -> struktur -> jawab dengan bahan -> editor (sampai 2 kali perbaikan) -> ukur lagi
S=__KERJA__; set=$1; b=$2; k=$set-$b; t=$k-kuat; N=(node --experimental-strip-types --no-warnings); C=docs/simulasi-tes/cek; F=lib/simulasi/set/$set/$b.ts
cd __FE__
no=$(python3 - $k $t $F <<'P'
import json,sys
k,t,F=sys.argv[1:]; S="__KERJA__/"
A,B=[{q["no"]:q for q in json.load(open(f"docs/simulasi-tes/cek/{k}-akhir-{x}.json"))} for x in ("tanpa","kecil-tanpa")]
x=[n for n in A if A[n].get("benar") and (B.get(n,{}).get("benar") or A[n]["keyakinan"]=="yakin")]
open(S+f"tugas/{t}.md","w").write(f"Tugas: perkuat soal TOEFL iBT di {F}, HANYA nomor di bawah. Penjawab yang tidak mendapat teks atau naskahnya tetap menemukan jawabannya, dari pengetahuan umum, dari soal lain di kelompok yang sama, atau dari bentuk pilihannya.\n\n"+"\n".join(f"- No. {n}: penebak 1: \"{A[n]['alasan']}\" penebak 2: \"{B.get(n,{}).get('alasan','')}\"" for n in x)+"\n\nKetentuan: nomor, jenis tugas, kunci, `tanpaSkor`, dan nama audio tetap. Ganti yang ditanyakan ke rincian atau maksud yang hanya bisa diketahui dari bahannya, bukan dari akal sehat atau pengetahuan umum. Paling sedikit dua pengecoh sama lazim atau lebih lazim daripada kunci, disinggung di bahannya, tetapi jelas salah. Pertanyaan dan pilihan satu soal tidak membocorkan soal lain. Choose a Response: yang ditebak biasanya satu-satunya pilihan yang terdengar seperti tanggapan tidak langsung; buat pengecohnya juga tanggapan tidak langsung yang wajar, tetapi untuk kalimat lain. Bahannya boleh ditambah atau diganti sedikit supaya ada rincian semacam itu, asal faktanya tetap benar, panjangnya tetap dalam batas, dan `bukti` semua soal tetap persis. Kunci tetap satu-satunya yang benar dan bukan pilihan terpanjang di lebih dari 30% soal. Sesuaikan `bahas` dan `kenapaSalah` tanpa menyebut huruf pilihan. Soal lain jangan diubah. Baca ulang sebagai peserta sebelum selesai.\n")
print(",".join(map(str,x)))
P
)
echo "PERKUAT $k: $no"; [ -z "$no" ] && exit 0
struktur(){ for q in 1 2 3; do m=$($N $S/b.mjs cek $set $b 2>&1); echo "STRUKTUR $1.$q: $(echo $m | cut -c1-600)"; [[ $m == BERSIH* ]] && return 0
  printf '%s\n' "Tugas: perbaiki $F supaya lulus pemeriksa struktur (lib/simulasi/periksa-ibt.ts). Masalahnya:" "$m" "" "Ubah sesedikit mungkin; kunci dan nomor tetap." > $S/tugas/$t-$1-s$q.md; $S/panggil.sh penulis-soal $t-$1-s$q 8 >/dev/null; done; return 1; }
$S/panggil.sh penulis-soal $t 10 >/dev/null; struktur a || { echo "GAGAL STRUKTUR $t"; exit 1; }
for p in 1 2 3; do
  $N $S/b.mjs buta $set $b dengan $t-d$p.md; sed "s#buta/[^ ]*\.md#buta/$t-d$p.md#" $S/tugas/$k-dengan.md > $S/tugas/$t-d$p.md; $S/panggil.sh penjawab-buta $t-d$p 6 >/dev/null; $N $S/b.mjs banding $set $b $t-d$p
  echo "Periksa ulang no. $no TOEFL iBT di $F, yang baru diperkuat supaya tidak terjawab tanpa bahannya, dan soal lain yang bahannya ikut berubah. Jawaban penjawab-buta dengan bahan: $C/$t-d$p.json. Untuk tiap soal: kunci satu-satunya yang benar (Choose a Response: hanya satu tanggapan yang wajar), fakta di bahan benar, bahasanya wajar, bahas dan kenapaSalah tepat. Soal yang kuncinya masih bisa ditebak TIDAK ditolak karena alasan itu saja." > $S/tugas/$t-e$p.md
  $S/panggil.sh editor-soal $t-e$p 6 >/dev/null
  no=$(python3 - $t $p $F <<'P'
import json,re,sys
t,p,F=sys.argv[1:]; S="__KERJA__/"; d=json.load(open(S+f"hasil/{t}-e{p}.json")); d=d[-1] if isinstance(d,list) else d; r=re.sub(r",(\s*\])",r"\1",d["result"]); j,_=json.JSONDecoder().raw_decode(r[r.index("["):]); x=[q for q in j if q["putusan"]!="lulus"]
open(S+f"tugas/{t}-u{p}.md","w").write(f"Tugas: perbaiki soal TOEFL iBT berikut di {F} menurut editor. Soal lain jangan diubah; nomor, kunci, `tanpaSkor`, dan nama audio tetap; `bukti` semua soal tetap persis.\n\n"+"\n".join(f"- No. {q['no']}: {q['alasan']}" for q in x))
print(",".join(str(q["no"]) for q in x))
P
) || { echo "EDITOR TAK TERBACA"; break; }
  echo "EDITOR $p, TOLAK: $no"; [ -z "$no" ] && { echo "LULUS $t"; break; }; [ $p = 3 ] && { echo "SISA $t: $no"; break; }
  $S/panggil.sh penulis-soal $t-u$p 6 >/dev/null; struktur u$p || { echo "GAGAL STRUKTUR $t"; break; }; done
$N $S/b.mjs buta $set $b tanpa $k-tanpa.md
for x in tanpa kecil-tanpa; do cp $S/tugas/$k-akhir-$x.md $S/tugas/$t-$x.md; done
MODEL=sonnet $S/panggil2.sh penjawab-buta $t-tanpa 5 >/dev/null & MODEL=haiku $S/panggil2.sh penjawab-buta $t-kecil-tanpa 3 >/dev/null & wait
for x in tanpa kecil-tanpa; do echo "TEBAK $x: $($N $S/b.mjs banding $set $b $t-$x | tail -1)"; done; echo "SELESAI $t"

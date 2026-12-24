#!/bin/zsh
# wsb.sh <n> [lewati-tulis] : Writing+Speaking iBT: tulis -> struktur -> susun buta -> editor -> perbaiki sampai 3 putaran
S=__KERJA__; s=ibt-$1; k=$s-ws; N=(node --experimental-strip-types --no-warnings); cd __FE__
struktur(){ for q in 1 2 3; do m=$($N $S/susun.mjs cek $s 2>&1); echo "STRUKTUR $1.$q: $(echo $m | cut -c1-900)"; [[ $m == BERSIH* ]] && return 0
  printf '%s\n' "Tugas: perbaiki lib/simulasi/set/$s/w.ts dan s.ts supaya lulus pemeriksa struktur (lib/simulasi/periksa-ibt.ts, ibt.types.ts). Ubah sesedikit mungkin. Masalahnya:" "$m" > $S/tugas/$k-$1-s$q.md; $S/panggil.sh penulis-soal $k-$1-s$q 5 >/dev/null; done; return 1; }
buta(){ $N $S/susun.mjs buta $s $k-$1.md; echo "Kerjakan SEMUA soal di docs/simulasi-tes/cek/buta/$k-$1.md: TOEFL iBT Build a Sentence. Susun semua potongannya menjadi balasan yang wajar untuk kalimat pertama. \"jawaban\": urutan hurufnya, misalnya \"CABED\". Isi masalah kalau ada urutan lain yang juga benar secara grammar dan makna (tulis kalimatnya), atau tidak ada urutan yang benar. \"bagian\": \"ws\". Alasan paling banyak satu kalimat." > $S/tugas/$k-$1.md; $S/panggil.sh penjawab-buta $k-$1 3 >/dev/null; echo "== SUSUN $1"; $N $S/susun.mjs banding $s $k-$1; }
[ -z "$2" ] && $S/panggil.sh penulis-soal $k 8 | sed -n 2,4p | cut -c1-300
struktur awal || { echo "GAGAL STRUKTUR $k"; exit 1; }
buta susun; $S/panggil.sh editor-soal $k-editor 5 >/dev/null; e=$k-editor
for p in 1 2 3 4; do no=$(python3 - $e $k $p $s <<'P'
import json,re,sys
e,k,p,s=sys.argv[1:]; S="__KERJA__/"
d=json.load(open(S+f"hasil/{e}.json")); d=d[-1] if isinstance(d,list) else d; r=re.sub(r",(\s*\])",r"\1",d["result"]); j,_=json.JSONDecoder().raw_decode(r[r.index("["):]); x=[q for q in j if q["putusan"]!="lulus"]
t="\n".join(f"- No. {q['no']}: {q['alasan']}" for q in x)
open(S+f"tugas/{k}-u{p}.md","w").write(f"Tugas: perbaiki soal Writing/Speaking TOEFL iBT di lib/simulasi/set/{s}/ (w.ts, s.ts) menurut editor. 1-10 = Build a Sentence, 11 = Email, 12 = Discussion, 13 = Listen and Repeat, 14 = Interview. Yang lain jangan diubah; bentuk data dan nama audio tetap. Build a Sentence: hanya satu urutan yang boleh benar, atau tulis yang lain di `lain`; perbarui `acak` kalau jumlah potongannya berubah.{' Ini putaran ketiga: ganti dengan soal baru.' if p=='3' else ''}\n\n"+t)
open(S+f"tugas/{k}-u{p}-editor.md","w").write(open(S+f"tugas/{k}-editor.md").read()+f"\n\nIni pemeriksaan ulang, HANYA no. {[q['no'] for q in x]}. Penolakan sebelumnya:\n"+t)
print(",".join(str(q["no"]) for q in x))
P
) || { echo "EDITOR TAK TERBACA $e"; break; }
echo "$k PUTARAN $p: $no"; [ -z "$no" ] && { echo "LULUS $k"; exit; }; [ $p = 4 ] && { echo "SISA $k: $no"; break; }
$S/panggil.sh penulis-soal $k-u$p 5 >/dev/null; struktur u$p || { echo "GAGAL STRUKTUR $k"; break; }; buta u$p-susun; $S/panggil.sh editor-soal $k-u$p-editor 4 >/dev/null; e=$k-u$p-editor; done

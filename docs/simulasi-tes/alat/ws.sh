#!/bin/zsh
# ws.sh <n> : tulis Writing+Speaking -> editor -> perbaiki sampai 3 putaran
S=__KERJA__; k=ielts-$1-ws; cd __FE__
$S/panggil.sh penulis-soal $k 8 | sed -n 2,3p | cut -c1-200; $S/panggil.sh editor-soal $k-editor 5 >/dev/null; e=$k-editor
for p in 1 2 3; do no=$(python3 - $e $k $p <<'P'
import json,re,sys
e,k,p=sys.argv[1:]; S="__KERJA__/"
d=json.load(open(S+f"hasil/{e}.json")); d=d[-1] if isinstance(d,list) else d; r=re.sub(r",(\s*\])",r"\1",d["result"]); j,_=json.JSONDecoder().raw_decode(r[r.index("["):]); x=[q for q in j if q["putusan"]!="lulus"]
open(S+f"tugas/{k}-u{p}.md","w").write(f"Tugas: perbaiki soal Writing/Speaking IELTS di lib/simulasi/set/{k[:7]}/ (wa.ts, wu.ts, s.ts) menurut editor. 1 = Academic Task 1, 2 = Academic Task 2, 3 = GT Task 1, 4 = GT Task 2, 5 = Speaking Part 1, 6 = Part 2, 7 = Part 3. Yang lain jangan diubah; bentuk data dan nama audio tetap.\n\n"+"\n".join(f"- No. {q['no']}: {q['alasan']}" for q in x))
open(S+f"tugas/{k}-u{p}-editor.md","w").write(open(S+f"tugas/{k}-editor.md").read()+f"\n\nIni pemeriksaan ulang, HANYA no. {[q['no'] for q in x]}. Penolakan sebelumnya:\n"+"\n".join(f"- No. {q['no']}: {q['alasan']}" for q in x))
print(",".join(str(q["no"]) for q in x))
P
); echo "$k PUTARAN $p: $no"; [ -z "$no" ] && { echo "LULUS $k"; exit; }
$S/panggil.sh penulis-soal $k-u$p 5 >/dev/null; $S/panggil.sh editor-soal $k-u$p-editor 4 >/dev/null; e=$k-u$p-editor; done
python3 -c "
import json,re;d=json.load(open('$S/hasil/$e.json'));d=d[-1] if isinstance(d,list) else d;print('AKHIR',d['result'][:1500])"

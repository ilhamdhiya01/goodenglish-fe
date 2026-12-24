#!/bin/zsh
# panggil.sh <agent> <nama-tugas> : prompt dari tugas/<nama>.md, laporan ke hasil/<nama>.json
S=__KERJA__
cd __FE__ || exit 1
B=$(ls -td ~/.vscode/extensions/anthropic.claude-code-*/resources/native-binary/claude | head -1)
"$B" -p "$(cat $S/tugas/$2.md)" --agent "$1" --add-dir ../goodenglish-be --permission-mode auto --model ${MODEL:-sonnet} --output-format json --max-budget-usd ${3:-15} < /dev/null > $S/hasil/$2.json 2> $S/hasil/$2.err
echo "keluar=$?"
python3 - $S/hasil/$2.json <<'PY'
import json,sys
d=json.load(open(sys.argv[1])); d=d[-1] if isinstance(d,list) else d
print("status",d.get("subtype"),"error",d.get("is_error"),"sesi",d.get("session_id"),"usd",d.get("total_cost_usd"),"ditolak",len(d.get("permission_denials",[])))
print(d.get("result"))
PY
git status -s; git log -1 --format='HEAD %h %s'; git -C ../goodenglish-be status -s; git -C ../goodenglish-be log -1 --format='BE %h %s'

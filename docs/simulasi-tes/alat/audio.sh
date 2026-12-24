#!/bin/zsh
# audio.sh <set..> : buat audio; layanan suara dimulai ulang tiap gagal dan tiap set, karena memorinya menumpuk
cd __FE__; P=__KERJA__/venv/bin/python
mulai(){ docker restart goodenglish-be-tts-1 >/dev/null; for i in {1..40}; do sleep 5; docker logs --since 4m goodenglish-be-tts-1 2>&1 | grep -q "ready in" && [ "$(docker inspect -f '{{.State.Health.Status}}' goodenglish-be-tts-1)" = healthy ] && return; done; }
for n in $@; do for c in 1 2 3 4 5 6; do $P docs/simulasi-tes/buat-audio.py $n 2>&1 | tail -4; [ -f lib/simulasi/set/$n/lama.ts ] && break; echo "ulang $n ($c) $(date +%T)"; mulai; done; mulai; done

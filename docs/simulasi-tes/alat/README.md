# Alat kerja Simulasi tes

Script koordinator untuk menulis, memeriksa, dan memotret soal. Dibuat untuk satu laptop, jadi jalurnya diganti penanda. Pasang dulu ke folder kerja di luar repo:

```sh
FE=$PWD; BE=$(cd ../goodenglish-be && pwd); K=$HOME/simulasi-kerja   # dari root goodenglish-fe
mkdir -p $K/tugas $K/hasil && cp -R docs/simulasi-tes/alat/. $K/ && cp $K/*.md $K/tugas/
find $K -type f \( -name '*.sh' -o -name '*.py' -o -name '*.mjs' \) -exec sed -i.bak "s#__KERJA__#$K#g; s#__FE__#$FE#g; s#__BE__#$BE#g; s#__HOME__#$HOME#g" {} +
```

Perintah `find` itu berlaku di macOS dan Linux.

- `panggil.sh <agent> <tugas> [batas usd]`: menjalankan agent dari `tugas/<tugas>.md`, laporannya ke `hasil/<tugas>.json`. Jalur program Claude di dalamnya dari ekstensi VS Code.
- Soal IELTS, pola untuk iBT: `briefI.py`, `i.mjs`, `iuji.sh`, `ipipa.sh`, `ikuat*.sh`, `ibaiki.sh`, `isemua.sh`; Writing dan Speaking: `briefWS.py`, `ws.sh`; cek ketiga set: `tcekI.mjs`.
- Foto layar dan pembanding mock: `pot/*.mjs`, `jejerI.py` (perlu Pillow). Foto mock (`docs/simulasi-tes/mock/shots/`) tidak ikut Git; cara membuatnya di `../mock/README.md`.
- `konsisten.mjs`: uji konsistensi penilai AI. Memakai Gemini sungguhan dan berbayar; bentuk masukannya ada di awal filenya.
- `4a-logika.md`: tugas berikutnya (logika TOEFL iBT), belum dijalankan. `contoh-*.md`: tugas IELTS yang sudah selesai, contoh untuk iBT.

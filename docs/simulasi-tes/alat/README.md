# Alat kerja Simulasi tes

Script koordinator untuk menulis, memeriksa, dan memotret soal. Dibuat untuk satu laptop, jadi jalurnya diganti penanda. Pasang dulu ke folder kerja di luar repo:

```sh
FE=$PWD; BE=$(cd ../goodenglish-be && pwd); K=$HOME/simulasi-kerja   # dari root goodenglish-fe
mkdir -p $K/tugas $K/hasil && cp -R docs/simulasi-tes/alat/. $K/ && cp $K/*.md $K/tugas/
find $K -type f \( -name '*.sh' -o -name '*.py' -o -name '*.mjs' \) -exec sed -i.bak "s#__KERJA__#$K#g; s#__FE__#$FE#g; s#__BE__#$BE#g; s#__HOME__#$HOME#g" {} +
```

Perintah `find` itu berlaku di macOS dan Linux.

- `panggil.sh <agent> <tugas> [batas usd]`: menjalankan agent dari `tugas/<tugas>.md`, laporannya ke `hasil/<tugas>.json`. Jalur program Claude di dalamnya dari ekstensi VS Code.
- Soal iBT: `briefB.py`, `b.mjs`, `buji.sh`, `bpipa.sh`, `bkuat*.sh`, `bdua.sh`; Writing dan Speaking: `briefWSB.py`, `susun.mjs`, `wsb.sh`; cek ketiga set: `tcekB.mjs`, dan `utuh.mjs` setelah audionya jadi (`lama.mjs`: panjang tiap modul). `b.mjs` memakai salinan `lib/` dan `const/` FE di `$K/beku/`, dan `susun.mjs` di `$K/beku2/`, supaya cek tidak terganggu kode yang sedang diubah agent. Buat dulu salinannya: `mkdir -p $K/beku $K/beku2 && cp -R $FE/lib $FE/const $K/beku/ && cp -R $FE/lib $FE/const $K/beku2/`.
- Soal IELTS: `briefI.py`, `i.mjs`, `iuji.sh`, `ipipa.sh`, `ikuat*.sh`, `ibaiki.sh`, `isemua.sh`; Writing dan Speaking: `briefWS.py`, `ws.sh`; cek ketiga set: `tcekI.mjs`.
- `audio.sh <set..>`: membuat audio dan mengulang kalau gagal. Batas container `tts` (2 CPU, 1,5 GB) habis oleh naskah kuliah yang panjang; di laptop naikkan dulu dengan `docker update --cpus 4 --memory 3g --memory-swap 4g goodenglish-be-tts-1`, lalu kembalikan setelah selesai.
- Foto layar dan pembanding mock: `pot/*.mjs`, `jejerI.py` (perlu Pillow). Foto mock (`docs/simulasi-tes/mock/shots/`) tidak ikut Git; cara membuatnya di `../mock/README.md`.
- `konsisten.mjs`: uji konsistensi penilai AI IELTS dan iBT. Memakai Gemini sungguhan (kuota gratis per hari: 20 untuk 3.6 Flash, 500 untuk 3.5 Flash Lite); bentuk masukannya ada di awal filenya. Contoh jawabannya di `uji/`, dan rekamannya dibuat `uji/buat.py` lewat TTS lokal, jadi bukan suara pelajar sungguhan. Jalankan dari `$K/uji`: `node ../konsisten.mjs ibt-email.json 5`. Tambahkan `MODEL=gemini-3.5-flash-lite` di depannya untuk menguji model lain tanpa mengubah setelan Admin.
- `contoh-*.md` dan `4a-logika.md`: tugas IELTS dan iBT yang sudah selesai, contoh untuk set baru.

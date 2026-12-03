# Mock HP lebih ringkas

Acuan tampilan HP (390×844, tema Terang) untuk perombakan tampilan HP. Rencana kerjanya ada di `../RENCANA.md` (lokal saja: repo mengabaikan berkas `.md` selain README).

- Canvas: "GoodEnglish — Mock HP lebih ringkas", https://claude.ai/artifact/Vny4vN4BrMAvYjgRHhwgXn
- `project/*.dc.html`: satu berkas per layar. `project/canvas.json`: urutan papan dan catatannya.
- `Sekarang*.dc.html` hanya merujuk tangkapan layar lama di canvas (`/_blob/...`), jadi kosong kalau dibuka di sini.

## Mengubah mock

Ubah `gen.py` (bahan dasar + Rencana, Atur, Kosakata, Grammar) atau `gen2.py` (layar lain dan susunan baris), lalu:

```sh
python3 gen2.py   # menulis ulang project/
```

Unggah ulang `project/` ke canvas supaya keduanya tetap sama.

## Melihat satu layar

Buka `project/<Layar>.dc.html` langsung di Chromium (lebar 390×844). `support.js` milik canvas tidak ada di sini; layarnya tetap tampil karena semua gaya ada di dalam berkas. Huruf Nunito diambil dari Google Fonts, jadi perlu internet.

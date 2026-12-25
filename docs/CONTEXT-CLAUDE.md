# Konteks kerja untuk Claude

Kebiasaan kerja, keputusan desain, dan jebakan teknis yang tidak terlihat dari kode, supaya sesi di perangkat lain bisa langsung lanjut. Diperbarui 2026-12-23.

Baca berurutan:

1. `CLAUDE.md`: cara kerja.
2. `STATUS.md`: keadaan terakhir, urutan pekerjaan, dan keputusan penting.
3. `areas/<bagian>.md`: lingkup file dan aturan bagian yang dikerjakan.

File ini tidak mencatat progres atau branch. Tempatnya di `STATUS.md`.

## Pengguna dan cara kerja

- Berbahasa Indonesia santai ("gw/lu"); balas dengan gaya yang sama.
- Mau **mock dulu sebelum perubahan UI** (mock dibuat sebagai artifact claude.ai). Tidak suka desain ramai atau yang "terlalu AI". Beri satu rekomendasi, bukan daftar panjang.
- Sangat teliti membandingkan hasil dengan mock: cocokkan ukuran, jarak, animasi.
- **Commit bertahap atas nama pengguna**, setelah bagian kecilnya lulus cek. Pakai identitas git yang ada; jangan menambahkan `Co-Authored-By` atau menyebut Claude/AI sebagai pembuat. Kalau memakai subagent, hanya sesi utama yang commit.
- **Jangan push, membuat PR, merge ke main, atau menyentuh produksi** kecuali diminta.
- Simulasi tes punya aturan kerja sendiri di `docs/simulasi-tes/RENCANA.md` bagian 7.

## Proyek

- `goodenglish-fe` (repo ini): Next.js 16, Tailwind v4, zustand, react-query.
- `goodenglish-be`: NestJS, folder saudara, dengan `STATUS.md` sendiri.

## Keputusan desain layout

Mock desktop: https://claude.ai/artifact/3mJXNjH729M23kj4gREqmc. Mock Kosakata: https://claude.ai/artifact/FCvdN78BexspbLL31kT18s.

- **Panel kanan:** tab Hari ini dan Tanya AI. Pada 700–1099px melayang di atas isi. Di HP, Tanya AI tetap layar penuh.
- **Tab riwayat:** satu tab per menu, disimpan per sesi browser, tab terakhir tidak bisa ditutup, tidak tampil di HP.
- **Rencana:** tab Hari ini / Minggu ini / Progres. Tombol kepala "Mulai/Lanjut: <langkah>". Menu "⋯" hanya berisi "Mulai ulang minggu ini"; pindah minggu ada di tab Minggu ini.
- **Kosakata:** arah kartu memakai tombol **bendera**, jangan diganti teks EN/ID. Kata hafal ditandai teks hijau, tanpa blok abu.
- **Tombol utama:** hitam di tema Terang desktop, krem di Gelap desktop. Varian `cta` tetap terakota, untuk satu ajakan utama di kepala halaman.
- **Tombol ke atas (desktop):** ikon bulat tanpa tulisan di tepi kanan kolom isi.

Belum diputuskan pengguna:

- Apakah sesi perlu diambil ulang saat tab browser kembali fokus.
- Apakah teks tombol Rencana diganti menjadi "Mulai misi hari ini".

## Detail teknis penting

- Breakpoint: md = 700px, lg = 1100px. Cek HP di kode: `useMediaQuery("(width < 43.75rem)")`.
- Varian `flat:` = tema Terang di semua lebar dan Gelap di ≥700px; `md:flat:` = keduanya di desktop.
- Variabel CSS: `--frame-top` (bar atas + strip; dipakai sidebar, rel, panel kanan), `--tabs-h` (40px di md, 0 di HP), `--shell-top` = frame-top + tabs-h (untuk bagian menempel di dalam halaman).
- Warna dan sudut tiap tema ada di `app/globals.css`; pakai tokennya, jangan menulis hex di komponen.
- `OrbitRing` (`components/ui/orbit/`) memutar suara gear dari `lib/sound/gear.ts`; `warmGear` menyiapkannya di waktu luang supaya putaran pertama tidak tersendat.
- Kuota Main peran memakai satu kunci React Query, `roleplayKeys.usage`, di Rencana dan Main peran.

## Perintah dan jebakan

- CI memakai Node 22.
- Unit: `pnpm -s test`; cek: `npx tsc --noEmit`, `npx eslint <path>`, `npx prettier --write <path>`. Jangan jalankan seluruh test bersamaan dengan typecheck: beberapa test bisa timeout.
- E2E: jalankan spec yang terdampak saja, `pnpm -s e2e <spec...> --project=mobile --project=desktop --workers=2 --reporter=list`. Hapus `.next-e2e` sebelum build baru.
- **Jangan jalankan dua e2e bersamaan** (pernah saling merusak build `.next-e2e`).
- Baseline visual `e2e/__visual__` hanya ada di lokal, tidak di Git. Cadangkan sebelum memakai `--update-snapshots`.
- Spec tangkapan layar sementara diberi nama `e2e/zz-*.spec.ts`; hapus setelah dipakai.
- zsh: glob yang tidak cocok membatalkan perintah. Beri tanda kutip, misalnya `--include='*.ts'`.
- Prettier mengurutkan ulang kelas Tailwind: baca ulang file sebelum mengganti string kelas.
- Commitlint: tipe salah satu dari feat, fix, docs, style, refactor, test, chore (bukan `perf` atau `ci`); subjek huruf kecil.
- Jangan mematikan dev server pengguna (`next-server`).

## Aturan keamanan dari pengguna

- Jangan buka port 11434 (Ollama) ke publik.
- Jangan tampilkan, salin, atau simpan isi `.env`, API key, auth key Tailscale, atau kata sandi.
- Jangan hapus atau ganti key Gemini yang tersimpan.
- Sebelum mengubah file di VPS: buat cadangan dan tunjukkan diff.
- Minta izin sebelum: restart container produksi, ubah ACL Tailscale, ubah login/FileVault di Mac.
- Jangan sentuh container aplikasi lain di VPS. Tailscale tetap `--accept-dns=false`.

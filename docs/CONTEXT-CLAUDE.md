# Konteks kerja untuk Claude

Catatan serah-terima supaya sesi Claude di perangkat lain bisa langsung lanjut. Ditulis 2026-12-06. Baca dulu `CLAUDE.md` di root (berpikir dulu, sederhana, perubahan seperlunya, tes dulu).

## Pengguna dan cara kerja

- Berbahasa Indonesia santai ("gw/lu"); balas dengan gaya yang sama.
- Mau **mock dulu sebelum perubahan UI** (mock dibuat sebagai artifact claude.ai). Tidak suka desain ramai atau yang "terlalu AI". Sering minta pendapat sebagai "expert UI/UX": beri satu rekomendasi, bukan daftar panjang.
- Sangat teliti membandingkan hasil dengan mock: cocokkan ukuran, jarak, animasi.
- Izin tetap di branch `feat/layout-tiga-kolom`: **commit setiap selesai satu perubahan lalu lanjut**. Push hanya kalau diminta (branch belum di-push).
- **Versi HP (< 700px) jangan diubah** kecuali diminta jelas. Komponen tombol HP jangan disentuh. Pengecualian yang pernah diminta: logo/jalak 3D di semua versi.

## Proyek

- `goodenglish-fe` (repo ini): Next.js 16, Tailwind v4, zustand, react-query.
- `goodenglish-be`: NestJS (folder saudara). Tidak ada perubahan BE dalam pekerjaan layout ini.

## Pekerjaan utama: layout tiga kolom + tema hangat

Branch `feat/layout-tiga-kolom` (dari `main`, 37+ commit). Layout desktop/tablet diganti sesuai mock https://claude.ai/artifact/3mJXNjH729M23kj4gREqmc: bar atas penuh, sidebar berkelompok yang bisa diciutkan (rel ikon), isi tengah dengan tab riwayat halaman, panel kanan "Hari ini / Tanya AI" (340px). Tema "Terang" diganti krem hangat + terakota ala Claude; Gelap, Retro, Buku tulis warnanya tetap.

Semua 22 task rencana sudah selesai, lalu banyak penyempurnaan. Keputusan yang sudah diambil:

| Hal                                                                        | Keputusan                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HP                                                                         | Layout, navigasi bawah, tombol tidak berubah; hanya warna Terang yang ikut. Font HP tetap Nunito.                                                                                                                                                                                                                                                                                 |
| Desktop Terang                                                             | Plus Jakarta Sans; radius sm 5 / md 6 / lg 6 / xl 10; garis 1px.                                                                                                                                                                                                                                                                                                                  |
| Nama tema                                                                  | Tetap "Terang", hint "Krem hangat dengan aksen terakota.", logo Jalak tetap biru.                                                                                                                                                                                                                                                                                                 |
| Menu akun "⋯"                                                              | Di bar atas sebelah "?", isinya sama.                                                                                                                                                                                                                                                                                                                                             |
| Tanya AI                                                                   | Tab di panel kanan (HP tetap layar penuh). 700–1099px panel melayang di atas isi.                                                                                                                                                                                                                                                                                                 |
| TodayBar                                                                   | Dihapus; kaki panel kanan: Streak · Hari ini x/y (menaut ke langkah berikutnya) · Jatuh tempo.                                                                                                                                                                                                                                                                                    |
| Checkpoint                                                                 | Empat baris di panel kanan; tanpa baris "Belum lulus".                                                                                                                                                                                                                                                                                                                            |
| Tab riwayat                                                                | Satu tab per menu, disimpan per sesi browser, tab terakhir tak bisa ditutup, tidak tampil di HP, menempel saat digulir.                                                                                                                                                                                                                                                           |
| Rencana                                                                    | Sapaan + tab Hari ini / Minggu ini / Progres; orbit langkah dengan Jalak 3D; tombol "Mulai/Lanjut: <langkah>" dengan chevron; "⋯" hanya "Mulai ulang minggu ini"; pindah minggu ada di tab "Minggu ini".                                                                                                                                                                          |
| Menyimak                                                                   | Orbit sama persis dengan Rencana (komponen bersama `components/ui/orbit`).                                                                                                                                                                                                                                                                                                        |
| Kosakata                                                                   | Tab jenis kata (termasuk Kataku); arah kartu = tombol **bendera** 🇬🇧→🇮🇩 (jangan diganti teks EN/ID); tombol "Mode · N" hanya Mode tes + Sembunyikan yang hafal; toolbar menempel.                                                                                                                                                                                                 |
| Kosakata (terbaru, mock https://claude.ai/artifact/FCvdN78BexspbLL31kT18s) | Kepala dua baris (judul + "Minggu ini/Semua" + Tes cepat; keterangan "Minggu N ⌄ · item · N hafal · topik"; progres tipis). Baris kata lega: arti baris sendiri, contoh + terjemahan, bentuk kata + "Lebih natural" satu baris redup, penjelasan grid label kiri. Kata hafal = teks hijau "✓ Hafal · ulang N hari", tanpa blok abu. Lencana jenis hilang saat tab jenisnya aktif. |
| Tombol utama                                                               | Di Terang desktop varian dark/green/accent jadi **hitam (ink)**, hanya saat enabled (`md:flat:enabled:`). Varian `cta` tetap terakota untuk satu ajakan di kepala halaman (Mulai/Lanjut Rencana, Tes cepat).                                                                                                                                                                      |
| Tombol ke atas                                                             | Desktop: ikon bulat tanpa tulisan, sejajar tepi kanan kolom isi (kiri panel kanan). HP tetap.                                                                                                                                                                                                                                                                                     |
| Logo                                                                       | Jalak/logo 3D di semua versi dan tema (`components/brand/Jalak3D.tsx`, `public/brand/*.svg`; cache SW `ge-static-v3`).                                                                                                                                                                                                                                                            |

## Masih menunggu keputusan pengguna

- Baseline visual (`e2e/__visual__`, desktop + tablet) dibuat ulang **setelah** pengguna melihat hasilnya.
- Apakah sesi perlu refetch saat tab browser kembali fokus.
- Teks tombol Rencana: sekarang "Mulai/Lanjut: <langkah>"; pengguna sempat menimbang "Mulai misi hari ini".

## Detail teknis penting

- Breakpoint: md = 700px, lg = 1100px. Cek HP di kode: `useMediaQuery("(width < 43.75rem)")`.
- Varian `flat:` = Terang di semua lebar; `md:flat:` = Terang desktop.
- CSS var: `--frame-top` (bar + stripe; dipakai sidebar, rel, panel kanan), `--tabs-h` (40px di md, 0 di HP), `--shell-top` = frame-top + tabs-h (untuk bagian menempel di dalam halaman).
- Token Terang: paper #fdfcf9, chrome #f3f1ea, sunken #f0eee6, ink #1f1e1d, ink-2 #5f5e58, ink-3 #6e6c65, line #e6e3d8, accent #b5532f, accent-edge #9a4426, tint #f7e8e0, ok #2f6b49, nav-active #e8e5da.
- `OrbitRing`: rotasi rAF, suara gear (`lib/sound/gear.ts`, `warmGear` di waktu luang agar putaran pertama tidak tersendat), `animateItems` untuk animasi bola saat durasi diganti.
- React Query: kuota main peran memakai satu kunci `roleplayKeys.usage` di Rencana dan Main peran.

## Perintah dan jebakan

- Node: `export PATH="$HOME/.nvm/versions/node/v22.17.0/bin:/usr/local/bin:$PATH"` (sesuaikan di perangkat lain).
- Unit: `pnpm -s test`; cek: `npx tsc --noEmit`, `npx eslint <path>`, `npx prettier --write <path>`.
- E2E: `rm -rf .next-e2e` sebelum build baru, lalu `pnpm -s e2e <spec...> --project=mobile --project=desktop --workers=2 --reporter=list`.
- **Jangan jalankan dua e2e bersamaan** (pernah saling merusak build `.next-e2e`).
- Spec tangkapan layar sementara: `e2e/zz-*.spec.ts` (dikecualikan lewat `.git/info/exclude`), hapus setelah dipakai.
- zsh: glob yang tak cocok membatalkan perintah (hindari `--include=*.ts` di grep).
- Prettier mengurutkan ulang kelas Tailwind: baca ulang file sebelum mengganti string kelas.
- Commitlint: tipe salah satu dari feat, fix, docs, style, refactor, test, chore (bukan `perf`); subjek huruf kecil.
- Jangan mematikan dev server pengguna (`next-server`).
- Hasil tes terakhir: e2e penuh 416 lulus (sebelum perubahan Kosakata terbaru); unit 638 lulus; spec terkait Kosakata/shell/a11y lulus setelah perubahan terakhir.

## Aturan keamanan dari pengguna (pekerjaan DevOps sebelumnya, AI Gemini/Ollama di BE)

- Jangan buka port 11434 ke publik.
- Jangan tampilkan, salin, atau simpan isi `.env`, API key, auth key Tailscale, atau kata sandi.
- Jangan hapus/ganti key Gemini yang tersimpan.
- Sebelum mengubah file di VPS: buat cadangan dan tunjukkan diff.
- Minta izin sebelum: restart container produksi, ubah ACL Tailscale, ubah login/FileVault di Mac.
- Jangan sentuh container aplikasi lain di VPS. Tailscale tetap `--accept-dns=false`.

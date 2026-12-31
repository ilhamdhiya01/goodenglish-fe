import React from "react";

import { COBA } from "@/const/kontak.constant";
import { GA_ID } from "@/const/situs.constant";

interface IsiPrivasiProps {
  /** Tingkat judul bagiannya: h3 di dialog, h2 di `/privasi`. */
  judul?: "h2" | "h3";
  simulasi: boolean;
  /** Penanggung jawab dan kontaknya; kosong = tidak ditampilkan. */
  penanggung: string;
}

/** Diambil dari cara kerja backend. Kalau yang disimpan atau dikirim ke pihak
 * lain berubah, tulisan ini ikut diperbarui. */
const IsiPrivasi = ({
  judul: J = "h3",
  simulasi,
  penanggung,
}: IsiPrivasiProps) => (
  <>
    <J>Yang disimpan</J>
    <ul>
      <li>
        Progres belajarmu: level, tujuan, jadwal Ulang, hasil latihan dan ujian,
        dan kalimat yang kamu tulis.
      </li>
      <li>
        Teks obrolan Main peran (paling banyak 50 sesi terakhir) dan riwayat
        Tanya AI, supaya bisa kamu baca lagi.
      </li>
      <li>
        Teks obrolan Ngobrol Live dan catatan koreksinya, supaya bisa kamu baca
        lagi.
      </li>
      <li>
        Nama yang ditulis admin di tokenmu, dan daftar perangkat yang
        memakainya.
      </li>
      <li>
        Kalau kamu masuk atau coba gratis dengan Google: nama, email, ID akun,
        dan alamat foto profilnya. Ini hanya dipakai untuk masuk, dan supaya
        satu akun mencoba gratis sekali saja. Tautannya bisa kamu lepas, kecuali
        kalau tokenmu dibuat dari akun Google itu.
      </li>
      <li>
        Kalau kamu menyalakan Pengingat belajar: alamat notifikasi perangkatmu,
        supaya pengingat dan kabar dari GoodEnglish sampai.
      </li>
      <li>Kabar dari GoodEnglish mana yang sudah kamu lihat atau tutup.</li>
    </ul>
    <J>Rekaman suara</J>
    <p>
      Kecuali di Ngobrol Live, suaramu dikirim ke server GoodEnglish untuk
      diubah jadi teks atau dicek ucapannya, lalu rekamannya langsung dihapus.
      {simulasi &&
        " Khusus Speaking di simulasi tes, rekamannya dikirim ke AI Google untuk dinilai, dan tidak disimpan GoodEnglish."}
    </p>
    <p>
      Di Ngobrol Live, suaramu langsung dikirim ke AI Google supaya bisa
      dijawab. Sebagian ucapanmu juga dikirim lewat server GoodEnglish, supaya
      teksnya lebih tepat. GoodEnglish tidak menyimpan rekamannya.
    </p>
    <J>AI</J>
    <p>
      Obrolan Main peran dan Ngobrol Live, pertanyaan ke Tanya AI,{" "}
      {simulasi && "jawaban Writing dan Speaking di simulasi tes, "}dan kalimat
      yang kamu minta dicek diproses oleh Google Gemini. Menurut ketentuannya,
      Google boleh memakai isinya, termasuk suaramu di Ngobrol Live, untuk
      mengembangkan layanannya, dan petugasnya bisa membacanya. Jadi, jangan
      tulis atau sebut kata sandi atau hal rahasia di sana.
    </p>
    <J>Yang bisa melihat</J>
    <p>
      Admin bisa melihat ringkasan progresmu, misalnya menit belajar, kata
      hafal, dan jenis kesalahan. Isi obrolanmu tidak ditampilkan ke admin, tapi
      pengelola server secara teknis bisa membuka data yang tersimpan. Datamu
      tidak dijual dan tidak dipakai untuk iklan.
    </p>
    <J>Di browsermu</J>
    <p>
      Ada satu cookie supaya kamu tidak perlu masuk berulang kali, ditambah
      salinan progres dan pengaturanmu. Kecepatan halaman juga diukur, tanpa
      identitasmu, dan catatannya dihapus setelah 30 hari. Di halaman depan,
      yang dicatat hanya jumlah per hari: berapa kunjungan (dari browser biasa
      atau dari dalam aplikasi seperti Instagram), berapa yang sampai ke harga,
      dan tombol apa yang ditekan. Jumlah itu tidak terhubung ke siapa pun.
      Jawaban tes level hanya tersimpan di browsermu dan tidak dikirim ke kami.
    </p>
    {GA_ID && (
      <>
        <J>Google Analytics</J>
        <p>
          Di halaman depan, tes level, dan halaman sambutan coba gratis, ada
          Google Analytics, supaya kami tahu pengunjung datang dari mana dan
          bagian mana yang dibuka. Google memasang cookie berisi nomor acak di
          browsermu, lalu menerima halaman dan tombol yang kamu buka, jenis
          perangkat, dan perkiraan kotamu. Nama, email, jawaban tes, dan isi
          belajarmu tidak dikirim ke sana, dan fitur iklannya kami matikan.
          Kalau tidak mau, blokir atau hapus cookie-nya di pengaturan browsermu;
          semuanya tetap bisa dipakai.
        </p>
      </>
    )}
    <J>Menghapus datamu</J>
    <p>
      Riwayat Tanya AI dan Ngobrol Live bisa kamu hapus sendiri. Kalau mau
      semuanya dihapus, minta admin menghapus tokenmu. Progres, obrolan, dan
      tautan Google ikut terhapus. Selama tokennya belum dihapus, datanya tetap
      disimpan. Setelah coba gratis habis, datanya disimpan paling sedikit{" "}
      {COBA.simpan} hari.
    </p>
    {penanggung && (
      <>
        <J>Penanggung jawab</J>
        <p>{penanggung}</p>
      </>
    )}
  </>
);

export default IsiPrivasi;

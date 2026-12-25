import React from "react";

interface IsiPrivasiProps {
  simulasi: boolean;
  /** Penanggung jawab dan kontaknya; kosong = tidak ditampilkan. */
  penanggung: string;
}

/** Diambil dari cara kerja backend. Kalau yang disimpan atau dikirim ke pihak
 * lain berubah, tulisan ini ikut diperbarui. */
const IsiPrivasi = ({ simulasi, penanggung }: IsiPrivasiProps) => (
  <>
    <h3>Yang disimpan</h3>
    <ul>
      <li>
        Progres belajarmu: level, tujuan, jadwal Ulang, hasil latihan dan ujian,
        serta kalimat yang kamu tulis.
      </li>
      <li>
        Teks obrolan Main peran (paling banyak 50 sesi terakhir) dan riwayat
        Tanya AI, supaya bisa kamu baca lagi.
      </li>
      <li>
        Nama yang ditulis admin di tokenmu, dan daftar perangkat yang
        memakainya.
      </li>
      <li>
        Kalau kamu menautkan akun Google: ID akun, email, dan alamat foto
        profilnya. Dipakai hanya untuk masuk, dan tautannya bisa kamu lepas.
      </li>
    </ul>
    <h3>Rekaman suara</h3>
    <p>
      Suaramu dikirim ke server GoodEnglish untuk diubah jadi teks, lalu
      rekamannya langsung dihapus.
      {simulasi &&
        " Rekaman Speaking di simulasi tes dikirim ke AI Google untuk dinilai, dan tidak kami simpan."}
    </p>
    <h3>AI</h3>
    <p>
      Obrolan Main peran, pertanyaan ke Tanya AI, dan kalimat yang kamu minta
      dicek diproses oleh Google Gemini, menurut ketentuan Google. Jangan tulis
      kata sandi atau hal rahasia di sana.
    </p>
    <h3>Yang bisa melihat</h3>
    <p>
      Admin melihat ringkasan progresmu, misalnya menit belajar, kata hafal, dan
      jenis kesalahan. Isi obrolanmu tidak ditampilkan ke admin, tetapi
      pengelola server secara teknis bisa membuka data yang tersimpan. Datamu
      tidak dijual dan tidak dipakai untuk iklan.
    </p>
    <h3>Di browsermu</h3>
    <p>
      Ada satu cookie supaya kamu tetap masuk, dan salinan progres serta
      pengaturan. Kecepatan halaman diukur tanpa identitasmu, dan catatannya
      dihapus setelah 30 hari.
    </p>
    <h3>Menghapus datamu</h3>
    <p>
      Riwayat Tanya AI bisa kamu hapus sendiri. Untuk menghapus semuanya, minta
      admin menghapus tokenmu. Progres, obrolan, dan tautan Google ikut
      terhapus. Selama token belum dihapus, datanya tetap disimpan.
    </p>
    {penanggung && (
      <>
        <h3>Penanggung jawab</h3>
        <p>{penanggung}</p>
      </>
    )}
  </>
);

export default IsiPrivasi;

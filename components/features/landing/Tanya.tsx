"use client";

import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import { HARGA_SAMPAI, JATAH, PAKET } from "@/const/kontak.constant";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { ROUTES } from "@/routes";

import TombolWa from "./TombolWa";

const pertanyaan = (
  simulasi: boolean,
): { tanya: string; jawab: React.ReactNode }[] => [
  {
    tanya: "Aku benar-benar dari nol. Bisa?",
    jawab:
      "Bisa. Penjelasannya pakai bahasa Indonesia, dan minggu pertama isinya angka, jam, hari, dan cara memperkenalkan diri. Ternyata terlalu gampang? Ikut tes penempatan saja.",
  },
  {
    tanya: "Malu kalau salah. Ada yang dengar?",
    jawab: (
      <>
        Lawan ngobrolmu AI, bukan orang. Di Main peran, rekaman suaramu dihapus
        begitu selesai diubah jadi teks, lalu teksnya diproses AI Google. Di
        Ngobrol Live, suaramu langsung dikirim ke AI Google supaya bisa dijawab.
        GoodEnglish cuma menyimpan teksnya, biar bisa kamu baca lagi. Lagi di
        tempat ramai? Pilih Main peran, bisa diketik.{" "}
        <a href={ROUTES.PRIVASI}>Baca soal privasi</a>
      </>
    ),
  },
  {
    tanya: "Apa bedanya Main peran dan Ngobrol Live?",
    jawab:
      "Di Main peran kamu pilih situasi, misalnya pesan kopi, lalu jawab satu per satu dengan bicara atau ketik. Di Ngobrol Live kamu pilih topik, lalu langsung bicara bergantian dengan AI, paling lama 5 menit. Koreksinya muncul setelah obrolan selesai.",
  },
  {
    tanya: "Berapa lama sampai lancar?",
    jawab:
      "Tergantung kamu mulai dari mana dan seberapa sering latihan, jadi nggak bisa dijanjikan. Materinya sendiri 44 minggu kalau dari awal sekali. Tiap minggu ada cek kecil, jadi kemajuanmu kelihatan.",
  },
  {
    tanya: "Kalau aku bolong beberapa hari?",
    jawab:
      "Nggak masalah, kamu lanjut dari minggu yang sama. Kartu Ulang yang menumpuk dibatasi 30 sehari, biar nggak kewalahan. Yang balik ke nol cuma hitungan hari beruntunmu.",
  },
  {
    tanya: "Beneran cuma bayar sekali?",
    jawab: `Iya. Nggak ada tagihan bulanan, dan tokennya nggak kedaluwarsa. Yang sekarang ini harga peluncuran, sampai ${HARGA_SAMPAI}. Setelah itu Basic jadi ${PAKET.basic.normal} dan Premium ${PAKET.premium.normal}. Yang sudah beli nggak perlu nambah.`,
  },
  {
    tanya: "AI-nya bisa dipakai sepuasnya?",
    jawab: `Nggak, ada jatahnya. Di Premium, sehari ${JATAH.sesi} sesi Main peran dan ${JATAH.tanya} pertanyaan. Cek kalimat${
      simulasi ? " dan catatan AI di simulasi tes" : ""
    } ikut memakai jatah pertanyaan. Kalau habis, besok terisi lagi. Ngobrol Live punya jatah sendiri, ${JATAH.ngobrol} obrolan seminggu, dan terisi lagi tiap Senin. Kosakata, Ulang, dan grammar nggak pakai jatah.`,
  },
  {
    tanya: "Bisa di HP, tablet, dan laptop?",
    jawab:
      "Bisa, langsung dari browser seperti Chrome atau Safari, asal ada internet. Satu token biasanya buat 2 perangkat, dan progresmu ikut di keduanya. Nanti ganti HP? Minta admin mereset perangkatnya, progresmu aman.",
  },
  ...(simulasi
    ? [
        {
          tanya: "Skor simulasinya sama dengan skor asli?",
          jawab:
            "Belum tentu. Skor hanya perkiraan, gunanya buat lihat kira-kira posisimu di mana dan bagian mana yang masih perlu dilatih.",
        },
      ]
    : []),
];

/** Tanya jawab: hanya satu yang terbuka. Di komputer, Gegi yang menjawab di
 * samping daftarnya, jadi daftarnya tidak bergeser. */
const Tanya = ({ simulasi }: { simulasi: boolean }) => {
  const hp = useMediaQuery("(max-width: 899px)");
  const [dipilih, setDipilih] = useState<number | null>();
  // Di komputer, Gegi langsung menjawab yang pertama.
  const buka = dipilih === undefined ? (hp ? null : 0) : dipilih;
  return (
    <section className="tj" id="tanya">
      <div className="wrap">
        <h2>Yang sering bikin ragu</h2>
        <div className="gegi-j">
          {buka === null && (
            <p className="sapa">
              Mau tanya apa? Pilih pertanyaannya, nanti Gegi jawab.
            </p>
          )}
          <Gegi mood={buka === null ? "berpikir" : "senang"} size={300} />
          <span className="meja-j" />
        </div>
        <div id="tj">
          {pertanyaan(simulasi).map(({ tanya, jawab }, i) => (
            <details
              key={tanya}
              open={i === buka}
              // Dibuka oleh "cari di halaman", bukan oleh klik.
              onToggle={(e) =>
                e.currentTarget.open && i !== buka && setDipilih(i)
              }
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setDipilih(i === buka ? null : i);
                  // Jawaban di atasnya menutup: pertanyaannya jangan sampai
                  // naik ke balik menu.
                  const s = e.currentTarget;
                  requestAnimationFrame(() =>
                    s.scrollIntoView({ block: "nearest", behavior: "instant" }),
                  );
                }}
              >
                {tanya}
                <LuChevronDown className="i" />
              </summary>
              <p>{jawab}</p>
            </details>
          ))}
        </div>
        <p className="lagi-t">
          Masih ada yang mengganjal?{" "}
          <TombolWa pesan="tanya">Tanya admin di WhatsApp</TombolWa>
        </p>
      </div>
    </section>
  );
};

export default Tanya;

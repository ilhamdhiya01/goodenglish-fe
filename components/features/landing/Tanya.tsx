"use client";

import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import type { DataPemilik } from "@/const/kontak.constant";

interface TanyaProps {
  data: Pick<DataPemilik, "biaya" | "masaBerlaku">;
  simulasi: boolean;
}

const pertanyaan = ({
  data: { biaya, masaBerlaku },
  simulasi,
}: TanyaProps): { tanya: string; jawab: React.ReactNode }[] => [
  {
    tanya: "Aku benar-benar dari nol. Bisa?",
    jawab:
      "Bisa. Minggu pertama isinya angka, jam, hari, dan memperkenalkan diri. Kalau ragu levelmu di mana, ikut tes penempatan dulu.",
  },
  ...(biaya
    ? [
        {
          tanya: "Berapa biayanya?",
          jawab: `Biayanya ${biaya}.${masaBerlaku && ` Tokennya berlaku ${masaBerlaku}.`}`,
        },
      ]
    : []),
  {
    tanya: "Malu kalau salah. Ada yang dengar?",
    jawab: (
      <>
        Tidak ada. Lawan bicaramu AI, dan rekaman suaramu dihapus setelah diubah
        jadi teks. Teksnya tersimpan di akunmu supaya bisa kamu baca lagi. Lagi
        di tempat ramai? Ketik saja. <a href="#privasi">Baca soal privasi</a>
      </>
    ),
  },
  {
    tanya: "AI-nya bisa dipakai terus?",
    jawab: `Ada jatah harian, biasanya 3 sesi Main peran dan 30 pertanyaan Tanya AI. ${
      simulasi
        ? "Catatan Writing dan Speaking di simulasi memakai jatah Tanya AI. "
        : ""
    }Kosakata, Ulang, dan latihan grammar tidak memakai jatah.`,
  },
  {
    tanya: "Bisa di HP dan laptop?",
    jawab:
      "Bisa, langsung di browser seperti Chrome atau Safari, tanpa dipasang. Perlu internet. Satu token biasanya untuk 2 perangkat, dan progresmu ikut di keduanya.",
  },
  ...(simulasi
    ? [
        {
          tanya: "Skor simulasinya sama dengan skor asli?",
          jawab:
            "Tidak bisa disamakan. Skornya perkiraan, untuk membantu kamu melihat posisi dan bagian yang perlu dilatih.",
        },
      ]
    : []),
];

/** Tanya jawab: hanya satu yang terbuka. Di komputer, Gegi yang menjawab di
 * samping daftarnya, jadi daftarnya tidak bergeser. */
const Tanya = (props: TanyaProps) => {
  const [buka, setBuka] = useState<number | null>(null);
  return (
    <section className="tj" id="tanya">
      <div className="wrap">
        <h2>Yang sering bikin ragu</h2>
        <div className="gegi-j">
          {buka === null && (
            <p className="sapa">
              Mau tanya apa? Pilih pertanyaannya, nanti kujawab.
            </p>
          )}
          <Gegi mood={buka === null ? "berpikir" : "senang"} size={300} />
          <span className="meja-j" />
        </div>
        <div id="tj">
          {pertanyaan(props).map(({ tanya, jawab }, i) => (
            <details
              key={tanya}
              open={i === buka}
              // Dibuka oleh "cari di halaman", bukan oleh klik.
              onToggle={(e) => e.currentTarget.open && setBuka(i)}
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setBuka(i === buka ? null : i);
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
      </div>
    </section>
  );
};

export default Tanya;

import classNames from "classnames";
import React from "react";

import type { SoalBahasToeic } from "@/lib/simulasi/bahas-toeic";
import { alamatAudio } from "@/lib/simulasi/unduh-audio";

import { TEBAL } from "./Bagian";
import { KalimatKosong, KotakGulir, Naskah } from "./BahanBahas";
import DengarkanLagi from "./DengarkanLagi";
import TeksBertumpuk, { KotakTeks } from "./TeksToeic";

/** Supaya terlihat bahwa teks yang panjang masih berlanjut di bawahnya. */
const BINGKAI = "border border-line bg-surface p-2.5";

/** Bahan satu soal TOEIC di pembahasan: audio dengan foto, naskah, atau
 * grafiknya; kalimat; atau teks. Isi pilihannya tampil di sampingnya. */
const BahanToeic = ({ set, s }: { set: string; s: SoalBahasToeic }) => {
  const berkas = (nama: string) => alamatAudio(set, nama);
  switch (s.part) {
    case 1:
      return (
        <>
          <DengarkanLagi alamat={[berkas(s.soal.audio)]} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={berkas(s.soal.foto.berkas)}
            alt={s.soal.foto.alt}
            lang="en"
            className="block aspect-[620/414] w-full rounded-md bg-sunken object-contain"
          />
        </>
      );
    case 2:
      return (
        <>
          <DengarkanLagi alamat={[berkas(s.soal.audio)]} />
          <Naskah
            naskah={[]}
            tanya={s.soal.tanya}
            label={s.soal.jenis === "Pernyataan" ? "Statement" : "Question"}
          />
        </>
      );
    case 3:
    case 4:
      return (
        <>
          <DengarkanLagi alamat={[s.rekaman.audio, s.soal.audio].map(berkas)} />
          {s.rekaman.grafik && (
            <div lang="en">
              <KotakTeks teks={s.rekaman.grafik} />
            </div>
          )}
          <Naskah naskah={s.rekaman.naskah} tanya={s.soal.tanya} />
        </>
      );
    case 5:
      return <KalimatKosong kalimat={s.soal.kalimat} />;
    case 6:
      return (
        <KotakGulir className={BINGKAI}>
          <KotakTeks teks={s.teks} kini={s.soal.no} renggang />
        </KotakGulir>
      );
    case 7:
      return (
        <>
          <KotakGulir className={BINGKAI}>
            <TeksBertumpuk teks={s.kelompok.teks} />
          </KotakGulir>
          <p lang="en" className={classNames("m-0 text-base leading-6", TEBAL)}>
            {s.soal.tanya}
          </p>
        </>
      );
  }
};

export default BahanToeic;

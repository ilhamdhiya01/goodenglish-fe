import classNames from "classnames";
import React from "react";

import {
  kalimatBahas,
  type SoalBahasIbt,
  type SoalBahasSusun,
} from "@/lib/simulasi/bahas-ibt";
import { letakBuktiNaskah } from "@/lib/simulasi/bahas-ielts";
import type { KelompokKata } from "@/lib/simulasi/ibt.types";
import {
  kataBerlubang,
  pecahKata,
  potonganKata,
} from "@/lib/simulasi/soal-ibt";
import { tandaiBukti } from "@/lib/simulasi/tampilan-toeic";
import { alamatAudio } from "@/lib/simulasi/unduh-audio";

import { TEBAL } from "./Bagian";
import { JawabanPilihan, KALIMAT, KotakGulir } from "./BahanBahas";
import { Bersorot, Naskah } from "./BahanIelts";
import DengarkanLagi from "./DengarkanLagi";
import KotakJawaban from "./KotakJawaban";
import { KotakTeks } from "./TeksToeic";

const KOTAK = "border border-line bg-surface px-4 py-3.5 text-[15px] leading-6";

const Tanya = ({ children }: { children: React.ReactNode }) => (
  <p lang="en" className={classNames("m-0 text-base leading-6", TEBAL)}>
    {children}
  </p>
);

/** Paragraf utuh: kata soal ini disorot, kata lain yang dilubangi bergaris
 * bawah. */
const ParagrafKata = ({ k, no }: { k: KelompokKata; no: number }) => (
  <KotakGulir className={KOTAK}>
    <p className="m-0">
      {potonganKata(k).map((p, i) =>
        "teks" in p ? (
          <React.Fragment key={i}>{p.teks}</React.Fragment>
        ) : p.no === no ? (
          <mark key={i} className="bg-sorot font-bold text-ink">
            {p.kata}
          </mark>
        ) : (
          <span
            key={i}
            className="underline decoration-control underline-offset-4"
          >
            {p.kata}
          </span>
        ),
      )}
    </p>
  </KotakGulir>
);

/** Bahan satu soal iBT di pembahasan: teks atau audio dan naskahnya dengan
 * bukti jawabannya disorot, lalu pertanyaannya. */
const BahanIbt = ({ set, s }: { set: string; s: SoalBahasIbt }) => {
  if (s.tugas === "susun")
    return (
      <>
        <p lang="en" className="m-0 text-ink-2">
          Make an appropriate sentence.
        </p>
        <p lang="en" className={KALIMAT}>
          {s.soal.tanya}
        </p>
      </>
    );
  const { k, i, no } = s;
  switch (k.tugas) {
    case "kata":
      return (
        <>
          <ParagrafKata k={k} no={no} />
          <Tanya>Fill in the missing letters</Tanya>
        </>
      );
    case "harian":
      return (
        <>
          <KotakGulir className="border border-line bg-surface p-2.5">
            <KotakTeks teks={tandaiBukti(k.teks, k.soal[i].bukti)} ibt />
          </KotakGulir>
          <Tanya>{k.soal[i].tanya}</Tanya>
        </>
      );
    case "akademik": {
      const bukti = letakBuktiNaskah(
        k.paragraf.map((teks) => ({ teks })),
        [k.soal[i].bukti],
      );
      return (
        <>
          <KotakGulir className={KOTAK}>
            <h2 className={classNames("m-0 mb-3 text-[19px] leading-7", TEBAL)}>
              {k.judul}
            </h2>
            {k.paragraf.map((p, j) => (
              <p key={j} className="m-0 mb-3.5 last:mb-0">
                <Bersorot teks={p} bukti={bukti[j]} />
              </p>
            ))}
          </KotakGulir>
          <Tanya>{k.soal[i].tanya}</Tanya>
        </>
      );
    }
    default: {
      const soal = k.soal[i];
      return (
        <>
          <DengarkanLagi alamat={[alamatAudio(set, k.audio)]} />
          <Naskah
            naskah={k.naskah}
            bukti={letakBuktiNaskah(k.naskah, [soal.bukti])}
          />
          <Tanya>
            {"tanya" in soal ? soal.tanya : "Choose the best response"}
          </Tanya>
        </>
      );
    }
  }
};

/** Kata yang benar, dan ketikan pelajar kalau salah. Huruf yang hilang tebal. */
const Kata = ({ kata, jawab }: { kata: string; jawab: string | null }) => {
  const { tampil, hilang } = pecahKata(kata);
  const isi = (x: string) => (
    <span className="font-medium">
      {tampil}
      <b className="font-extrabold underline decoration-2 underline-offset-[3px]">
        {x}
      </b>
    </span>
  );
  return (
    <>
      <KotakJawaban nada="benar" tanda="✓" ket="Benar">
        {isi(hilang)}
      </KotakJawaban>
      {jawab !== null && (
        <KotakJawaban nada="salah" tanda="✕" ket="Jawabanmu">
          {isi(jawab)}
        </KotakJawaban>
      )}
    </>
  );
};

/** Susunan yang benar, dan susunan pelajar kalau salah. */
const Susunan = ({ s }: { s: SoalBahasSusun }) => {
  const { benar, lain, salah, sisa } = kalimatBahas(s);
  return (
    <>
      <KotakJawaban
        nada="benar"
        tanda="✓"
        ket="Benar"
        note={
          lain.length > 0 && (
            <>
              Juga diterima: <span lang="en">{lain.join(" ")}</span>
            </>
          )
        }
      >
        {benar}
      </KotakJawaban>
      {salah && (
        <KotakJawaban
          nada="salah"
          tanda="✕"
          ket="Susunanmu"
          note={sisa > 0 && `${sisa} potongan belum dipakai.`}
        >
          {salah}
        </KotakJawaban>
      )}
    </>
  );
};

/** Jawaban benar dan jawaban pelajar, menurut jenis soalnya. */
export const JawabanIbt = ({ s }: { s: SoalBahasIbt }) => {
  if (s.tugas !== "susun" && s.k.tugas !== "kata") {
    const { pilihan, kunci, kenapaSalah } = s.k.soal[s.i];
    return (
      <JawabanPilihan
        pilihan={pilihan}
        kunci={kunci}
        jawab={s.jawab}
        kenapaSalah={kenapaSalah}
      />
    );
  }
  return (
    <div className="flex flex-col gap-2">
      {s.tugas === "susun" ? (
        <Susunan s={s} />
      ) : (
        s.k.tugas === "kata" && (
          <Kata
            kata={kataBerlubang(s.k)[s.i]}
            jawab={!s.benar && s.jawab ? String(s.jawab) : null}
          />
        )
      )}
    </div>
  );
};

export default BahanIbt;

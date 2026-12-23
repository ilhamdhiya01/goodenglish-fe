import React from "react";

import {
  alasanBahas,
  alasanKetikan,
  alasanPilihan,
  type SoalBahasIelts,
} from "@/lib/simulasi/bahas-ielts";
import type { KelompokIsian } from "@/lib/simulasi/ielts.types";
import {
  daftarPilihan,
  LABEL_BENAR,
  tandaPilihan,
} from "@/lib/simulasi/soal-ielts";

import { Kotak } from "./Bagian";
import { OpsiBahas } from "./BahanBahas";
import KotakJawaban from "./KotakJawaban";

/** Jawaban yang diketik: kuncinya dengan varian yang diterima, dan ketikan
 * pelajar kalau salah atau berbeda. */
const Isian = ({ s, k }: { s: SoalBahasIelts; k: KelompokIsian }) => {
  const { jawaban, tercetak } = k.soal[s.i];
  const [kunci, ...lain] = jawaban;
  const ketikan = typeof s.jawab[0] === "string" ? s.jawab[0].trim() : "";
  const utuh = [tercetak?.sebelum, kunci, tercetak?.sesudah]
    .filter(Boolean)
    .join(" ");
  const benar = !s.salah;
  return (
    <>
      <KotakJawaban
        nada="benar"
        tanda="✓"
        ket="Benar"
        note={
          (lain.length > 0 || (benar && ketikan !== kunci)) && (
            <>
              {benar && ketikan !== kunci && (
                <p className="m-0">
                  Kamu menulis: <b lang="en">{ketikan}</b>
                </p>
              )}
              {lain.length > 0 && (
                <p className="m-0">
                  Juga diterima: <span lang="en">{lain.join(", ")}</span>
                </p>
              )}
            </>
          )
        }
      >
        {utuh}
      </KotakJawaban>
      {!benar && ketikan && (
        <KotakJawaban
          nada="salah"
          tanda="✕"
          ket="Jawabanmu"
          note={alasanKetikan(k, ketikan)}
        >
          {ketikan}
        </KotakJawaban>
      )}
    </>
  );
};

/** Jawaban benar dan jawaban pelajar, menurut bentuk soalnya. */
const Pilihan = ({ s }: { s: SoalBahasIelts }) => {
  const { k, i, jawab } = s;
  const pilih = jawab[0];
  if (k.bentuk === "isian") return <Isian s={s} k={k} />;
  if (k.bentuk === "denah") {
    // Tempatnya terlihat di denah, jadi cukup huruf yang benar dan yang salah.
    const { kunci, tanya } = k.soal[i];
    return (
      <>
        <KotakJawaban nada="benar" tanda={tandaPilihan(k, kunci)} ket="✓ Benar">
          {tanya}
        </KotakJawaban>
        {typeof pilih === "number" && pilih !== kunci && (
          <KotakJawaban
            nada="salah"
            tanda={tandaPilihan(k, pilih)}
            ket="✕ Pilihanmu"
          >
            <span lang="id">{alasanPilihan(k, pilih)}</span>
          </KotakJawaban>
        )}
      </>
    );
  }
  if (k.bentuk === "dua")
    return k.pilihan.map((teks, x) => {
      const benar = k.kunci.includes(x);
      const dipilih = jawab.includes(x);
      return (
        <OpsiBahas
          key={x}
          huruf={tandaPilihan(k, x)}
          state={benar ? "correct" : dipilih ? "wrong" : "dimmed"}
          note={
            benar
              ? dipilih
                ? "Kamu memilih ini."
                : "Tidak kamu pilih."
              : dipilih && k.kenapaSalah[x]
          }
        >
          {teks}
        </OpsiBahas>
      );
    });

  const kunci = k.soal[i].kunci;
  const pilihan: { huruf: string; teks: string; alasan?: string }[] =
    k.bentuk === "pilihan"
      ? k.soal[i].pilihan.map((teks, x) => ({
          huruf: tandaPilihan(k, x),
          teks,
          alasan: k.soal[i].kenapaSalah[x],
        }))
      : k.bentuk === "benar"
        ? LABEL_BENAR[k.jenis].map((teks) => ({
            huruf: teks === "Not given" ? "NG" : teks[0],
            teks,
          }))
        : daftarPilihan(k, s.teks).map((teks, x) => ({
            huruf: tandaPilihan(k, x),
            teks: teks || `Paragraph ${tandaPilihan(k, x)}`,
            alasan: alasanPilihan(k, x),
          }));
  return pilihan.map(({ huruf, teks, alasan }, x) => (
    <OpsiBahas
      key={x}
      huruf={huruf}
      state={x === kunci ? "correct" : x === pilih ? "wrong" : "dimmed"}
      note={(x === pilih && x !== kunci && alasan) || null}
    >
      {teks}
    </OpsiBahas>
  ));
};

/** Pilihan satu soal IELTS yang sudah dinilai. */
const JawabanIelts = ({ s }: { s: SoalBahasIelts }) => (
  <div className="flex flex-col gap-2">
    <Pilihan s={s} />
  </div>
);

/** Kutipan yang membuktikan jawabannya. */
export const BuktiIelts = ({ s }: { s: SoalBahasIelts }) => {
  const { bukti } = alasanBahas(s);
  return (
    <Kotak>
      <h4 className="m-0 text-sm leading-5 font-bold text-ink-2">
        {s.bagian === "listening" ? "Bukti di rekaman" : "Bukti di teks"}
      </h4>
      {bukti.length ? (
        bukti.map((b) => (
          <p key={b} lang="en" className="m-0 mt-1">
            “{b}”
          </p>
        ))
      ) : (
        <p className="m-0 mt-1">Tidak ada. Teksnya tidak membahas hal ini.</p>
      )}
    </Kotak>
  );
};

export default JawabanIelts;

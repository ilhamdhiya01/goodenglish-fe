import classNames from "classnames";
import React, { useId, useState } from "react";

import Tabs from "@/components/ui/tabs";
import type { HasilSimulasi, SemuaTugasAi } from "@/lib/simulasi/data";
import type { SetIbt } from "@/lib/simulasi/ibt.types";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import { hitungKata } from "@/lib/simulasi/ketik";
import { nilaiTugasIbt } from "@/lib/simulasi/nilai-ibt";
import { bandTugas } from "@/lib/simulasi/nilai-ielts";
import {
  NAMA_TUGAS_AI,
  tidakDijawab,
  tulisanTugas,
} from "@/lib/simulasi/penilaian";
import { soalSpeaking } from "@/lib/simulasi/soal-speaking";
import { JUDUL_TUGAS_IBT, namaKriteriaIbt } from "@/lib/simulasi/tampilan-ibt";
import { NAMA_KRITERIA } from "@/lib/simulasi/tampilan-ielts";
import { soalBicaraIbt } from "@/lib/simulasi/tulis-bicara-ibt";

import { JudulLayar, Kotak, Layar, TEBAL } from "./Bagian";
import KabarNilai from "./KabarNilai";
import { desimal, rata } from "./KerangkaHasil";
import KotakJawaban from "./KotakJawaban";
import type { TugasDinilai } from "./usePenilaian";

const JUDUL = "m-0 text-base leading-[22px] font-bold";

/** Yang berbeda antar tes di catatan satu tugas. */
interface IsiCatatan {
  tes: string;
  judul: string;
  /** Skornya; null kalau belum ada atau belum boleh tampil. */
  skor: string | null;
  sumber: string;
  /** `band` null kalau tidak ditampilkan. */
  kriteria: {
    id: string;
    nama: string;
    catatan: string;
    band: number | null;
  }[];
}

const isiIelts = (t: TugasDinilai, teruji: boolean): IsiCatatan => {
  const { band, kriteria } =
    t.nilai && "band" in t.nilai
      ? bandTugas(t.nilai, teruji)
      : { band: null, kriteria: [] };
  return {
    tes: "IELTS",
    judul:
      t.tugas === "speaking" ? "Speaking" : `Writing ${NAMA_TUGAS_AI[t.tugas]}`,
    skor: band === null ? null : `Perkiraan band ${desimal(band)}.`,
    sumber: "Dinilai AI memakai empat kriteria resmi IELTS, bukan band resmi.",
    kriteria: kriteria.map((k) => ({
      ...k,
      nama: NAMA_KRITERIA[k.id]?.resmi ?? k.id,
    })),
  };
};

/** iBT: satu nilai 0–5 per tugas, dan kriterianya hanya komentar. */
const isiIbt = (t: TugasDinilai, teruji: boolean): IsiCatatan => {
  const speaking = t.tugas === "speaking-ibt";
  const n = nilaiTugasIbt(t.nilai ? { [t.tugas]: t.nilai } : {}, teruji);
  const nilai = t.tugas === "email" ? n.email : n.discussion;
  return {
    tes: "TOEFL iBT",
    judul: speaking
      ? "Speaking"
      : JUDUL_TUGAS_IBT[t.tugas === "email" ? "email" : "diskusi"],
    skor: speaking
      ? n.ulang === null || n.wawancara === null
        ? null
        : `Perkiraan nilai rata-rata: Listen and Repeat ${rata(n.ulang)} dan Interview ${rata(n.wawancara)} dari 5.`
      : nilai === null
        ? null
        : `Perkiraan nilai ${nilai} dari 5.`,
    sumber: "Dinilai AI memakai rubrik resmi ETS, bukan skor resmi.",
    kriteria: (t.nilai?.kriteria ?? []).map(({ id, catatan }) => ({
      id,
      nama: namaKriteriaIbt(id, speaking),
      catatan,
      band: null,
    })),
  };
};

interface CatatanAiProps {
  set: SetIelts | SetIbt;
  hasil: HasilSimulasi;
  penilaian: TugasDinilai[];
  /** Tab yang terbuka lebih dulu. */
  awal: SemuaTugasAi;
  /** Lihat BAND_AI_TERUJI dan BAND_AI_IBT_TERUJI. */
  teruji: boolean;
  onKembali: () => void;
}

// Catatan AI satu hasil: kriterianya, contoh perbaikan, dan tulisan pelajar.
const CatatanAi = ({
  set,
  hasil,
  penilaian,
  awal,
  teruji,
  onKembali,
}: CatatanAiProps) => {
  const ielts = "readingAcademic" in set;
  const [tugas, setTugas] = useState(awal);
  const id = useId();
  const t = penilaian.find((x) => x.tugas === tugas) ?? penilaian[0];
  // Tugas yang kosong tetap dinilai (0), tetapi tidak ada catatannya.
  const nilai = tidakDijawab(hasil, t.tugas) ? undefined : t.nilai;
  const { tes, judul, skor, sumber, kriteria } = (ielts ? isiIelts : isiIbt)(
    { ...t, nilai } as TugasDinilai,
    teruji,
  );
  const contoh = nilai?.contoh;
  const tulisan = tulisanTugas(hasil, t.tugas);
  const pertanyaan = !contoh?.nomor
    ? null
    : ielts
      ? soalSpeaking(set).find((s) => s.no === contoh.nomor)?.pertanyaan
      : soalBicaraIbt(set).find((s) => s.no === contoh.nomor)?.teks;

  const isi = (
    <div className="grid gap-4 @min-[50rem]:grid-cols-[minmax(0,1fr)_380px] @min-[50rem]:grid-rows-[auto_1fr] @min-[50rem]:items-start @min-[50rem]:gap-x-12 @min-[50rem]:gap-y-6">
      <div className="flex min-w-0 flex-col gap-3">
        <KabarNilai hasil={hasil} penilaian={[t]} />
        {nilai?.hilang?.length ? (
          <Kotak>
            <p className="m-0 text-sm leading-[21px]">
              Rekaman {nilai.hilang.length} pertanyaan sudah tidak ada saat
              dinilai, jadi dihitung tidak dijawab.
            </p>
          </Kotak>
        ) : null}
        {!!kriteria.length && (
          <ul aria-label="Kriteria" className="m-0 list-none p-0">
            {kriteria.map((k) => (
              <li
                key={k.id}
                className="flex gap-3.5 border-t border-line py-[13px]"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <h3
                    lang={ielts ? "en" : undefined}
                    className={classNames(
                      "m-0 text-[15px] leading-[21px]",
                      TEBAL,
                    )}
                  >
                    {k.nama}
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[21px] text-ink-2">
                    {k.catatan}
                  </p>
                </div>
                {k.band !== null && (
                  <span className={classNames("text-lg leading-6", TEBAL)}>
                    <span className="sr-only">Band </span>
                    {desimal(k.band)}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      {contoh && (
        <section
          aria-labelledby={`${id}-contoh`}
          className="flex min-w-0 flex-col gap-2 @min-[50rem]:row-span-2"
        >
          <h3 id={`${id}-contoh`} className={JUDUL}>
            Contoh perbaikan
          </h3>
          {pertanyaan && (
            <p lang="en" className="m-0 text-sm leading-[21px] text-ink-2">
              {pertanyaan}
            </p>
          )}
          <KotakJawaban
            nada="biasa"
            tanda="✕"
            nama={tulisan === null ? "Ucapanmu" : "Tulisanmu"}
          >
            {contoh.kutipan}
          </KotakJawaban>
          <KotakJawaban nada="benar" tanda="✓" nama="Perbaikannya">
            {contoh.potongan.length
              ? contoh.potongan.map((p, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && " "}
                    {p.berubah ? (
                      <b className="font-extrabold underline decoration-ok decoration-2 underline-offset-[3px]">
                        {p.teks}
                      </b>
                    ) : (
                      p.teks
                    )}
                  </React.Fragment>
                ))
              : contoh.perbaikan}
          </KotakJawaban>
        </section>
      )}
      {tulisan && (
        <section
          aria-labelledby={`${id}-jawaban`}
          className="flex min-w-0 flex-col gap-2"
        >
          <div className="flex items-baseline gap-2.5">
            <h3 id={`${id}-jawaban`} className={classNames(JUDUL, "flex-1")}>
              Jawabanmu
            </h3>
            <span className="text-[13.5px] leading-[19px] text-ink-2">
              {hitungKata(tulisan)} kata
            </span>
          </div>
          <p
            lang="en"
            className="m-0 rounded-md border border-line bg-surface px-4 py-3.5 wrap-break-word whitespace-pre-line"
          >
            {tulisan}
          </p>
        </section>
      )}
    </div>
  );

  return (
    <Layar
      judul={`Hasil ${tes}`}
      ke="Hasil"
      onKembali={onKembali}
      className="max-w-[960px] gap-4 md:gap-5"
    >
      <div className="flex flex-col gap-1">
        <JudulLayar className="max-md:text-[22px]! max-md:leading-[30px]! md:leading-[30px]!">
          {judul}
        </JudulLayar>
        {t.status?.jenis !== "tanpa-ai" && (
          <p className="m-0 text-ink-2">
            {skor && `${skor} `}
            {sumber}
            {!teruji &&
              " Angkanya belum ditampilkan karena penilainya masih diuji."}
          </p>
        )}
      </div>
      {penilaian.length > 1 ? (
        <>
          <div className="md:w-[420px]">
            <Tabs
              label="Bagian yang dinilai"
              items={penilaian.map((x) => ({
                id: x.tugas,
                label: NAMA_TUGAS_AI[x.tugas],
              }))}
              value={t.tugas}
              onChange={setTugas}
              className="rounded-xl! [&>button]:rounded-md"
            />
          </div>
          <div role="tabpanel" aria-label={NAMA_TUGAS_AI[t.tugas]}>
            {isi}
          </div>
        </>
      ) : (
        isi
      )}
    </Layar>
  );
};

export default CatatanAi;

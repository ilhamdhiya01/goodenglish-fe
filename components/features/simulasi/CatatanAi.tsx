import classNames from "classnames";
import React, { useId, useState } from "react";

import Tabs from "@/components/ui/tabs";
import type { HasilSimulasi, TugasAi } from "@/lib/simulasi/data";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import { hitungKata } from "@/lib/simulasi/ketik";
import { bandTugas } from "@/lib/simulasi/nilai-ielts";
import { tidakDijawab } from "@/lib/simulasi/penilaian";
import { soalSpeaking } from "@/lib/simulasi/soal-speaking";
import { NAMA_KRITERIA, NAMA_TUGAS } from "@/lib/simulasi/tampilan-ielts";

import { JudulLayar, Kotak, Layar, TEBAL } from "./Bagian";
import KabarNilai from "./KabarNilai";
import { desimal } from "./KerangkaHasil";
import KotakJawaban from "./KotakJawaban";
import type { TugasDinilai } from "./usePenilaian";

const JUDUL = "m-0 text-base leading-[22px] font-bold";

interface CatatanAiProps {
  set: SetIelts;
  hasil: HasilSimulasi;
  penilaian: TugasDinilai[];
  /** Tab yang terbuka lebih dulu. */
  awal: TugasAi;
  /** Lihat BAND_AI_TERUJI. */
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
  const [tugas, setTugas] = useState(awal);
  const id = useId();
  const t = penilaian.find((x) => x.tugas === tugas) ?? penilaian[0];
  const speaking = t.tugas === "speaking";
  const nilai = tidakDijawab(hasil, t.tugas) ? undefined : t.nilai;
  const { band, kriteria } = nilai
    ? bandTugas(nilai, teruji)
    : { band: null, kriteria: [] };
  const contoh = nilai?.contoh;
  const tulisan = speaking
    ? ""
    : String(hasil.jawaban.writing?.[t.tugas === "writing-1" ? 1 : 2] ?? "");
  const pertanyaan =
    contoh?.nomor &&
    soalSpeaking(set).find((s) => s.no === contoh.nomor)?.pertanyaan;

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
                    lang="en"
                    className={classNames(
                      "m-0 text-[15px] leading-[21px]",
                      TEBAL,
                    )}
                  >
                    {NAMA_KRITERIA[k.id]?.resmi ?? k.id}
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
            nama={speaking ? "Ucapanmu" : "Tulisanmu"}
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
      judul="Hasil IELTS"
      ke="Hasil"
      onKembali={onKembali}
      className="max-w-[960px] gap-4 md:gap-5"
    >
      <div className="flex flex-col gap-1">
        <JudulLayar className="max-md:text-[22px]! max-md:leading-[30px]! md:leading-[30px]!">
          {speaking ? "Speaking" : `Writing ${NAMA_TUGAS[t.tugas]}`}
        </JudulLayar>
        <p className="m-0 text-ink-2">
          {band !== null && `Perkiraan band ${desimal(band)}. `}
          Dinilai AI memakai empat kriteria resmi IELTS, bukan band resmi.
          {!teruji &&
            " Angkanya belum ditampilkan karena penilainya masih diuji."}
        </p>
      </div>
      {penilaian.length > 1 ? (
        <>
          <div className="md:w-[420px]">
            <Tabs
              label="Bagian yang dinilai"
              items={penilaian.map((x) => ({
                id: x.tugas,
                label: NAMA_TUGAS[x.tugas],
              }))}
              value={t.tugas}
              onChange={setTugas}
              className="rounded-xl! [&>button]:rounded-md"
            />
          </div>
          <div role="tabpanel" aria-label={NAMA_TUGAS[t.tugas]}>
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

import classNames from "classnames";
import React, { useId, useState } from "react";

import Button from "@/components/ui/button";
import Tabs from "@/components/ui/tabs";
import type { Versi } from "@/lib/simulasi/data";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import { hitungKata, PANJANG_TULISAN } from "@/lib/simulasi/ketik";
import {
  KALIMAT_ALAMAT,
  KALIMAT_ESAI,
  KALIMAT_GRAFIK,
  kalimatMinimal,
  kalimatWaktu,
  MENIT_TUGAS,
  MIN_KATA,
  type NomorTugas,
  TUGAS,
  type TugasWriting,
  tugasWriting,
} from "@/lib/simulasi/soal-writing";
import { ISI_BAGIAN_IELTS } from "@/lib/simulasi/tampilan-ielts";
import { type CatatanBagian, sisaWaktu } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import GrafikIelts from "./GrafikIelts";
import { useDetak } from "./hooks";
import LayarUjian from "./LayarUjian";
import { tanyaSelesaiWriting } from "./tanya";

/** Warna timer berubah selama ini sebelum waktunya habis. */
const HAMPIR = 10 * 60_000;

/** Sama dengan ukuran lembar jawaban di mock; juga untuk catatan Speaking. */
export const KETIK =
  "m-0 block w-full resize-none rounded-md border border-control bg-surface text-base leading-[26px] text-ink focus-ring";
/** Seperti tes aslinya: tidak ada yang membetulkan ejaan. */
export const TANPA_BANTUAN = {
  spellCheck: false,
  autoCorrect: "off",
  autoCapitalize: "off",
  autoComplete: "off",
  maxLength: PANJANG_TULISAN,
} as const;

const KET =
  "m-0 text-[15px] leading-[22px] text-ink-2 max-md:text-sm max-md:leading-5";
const POKOK = "m-0 text-base leading-[25px] font-semibold";

/** Soalnya. Batas katanya di desktop ada di baris petunjuk part. */
const Tugas = ({ t, no }: { t: TugasWriting; no: NomorTugas }) => {
  const minimal = <span className="md:hidden"> {kalimatMinimal(no)}</span>;
  if ("grafik" in t)
    return (
      <div className="flex flex-col gap-4 md:gap-[18px]">
        <div className="flex flex-col gap-2.5">
          <p className="m-0 text-[15px] leading-[22px] font-semibold md:text-base md:leading-6">
            {t.soal}
          </p>
          <p className={KET}>
            {KALIMAT_GRAFIK}
            {minimal}
          </p>
        </div>
        <GrafikIelts grafik={t.grafik} />
      </div>
    );
  if ("situasi" in t)
    return (
      <div className="flex flex-col gap-3">
        <p className={POKOK}>{t.situasi}</p>
        <p className="m-0 text-ink-2">{t.perintah}</p>
        <ul className="m-0 list-disc pl-5 text-base leading-7">
          {t.poin.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="m-0 text-ink-2">
          <span className="md:hidden">{kalimatMinimal(no)} </span>
          {KALIMAT_ALAMAT} Begin your letter:{" "}
          <b className="font-bold">{t.sapaan}</b>
        </p>
      </div>
    );
  return (
    <div className="flex flex-col gap-3">
      <p className={POKOK}>{t.pernyataan}</p>
      <p className={POKOK}>{t.tanya}</p>
      <p className="m-0 text-ink-2">
        {KALIMAT_ESAI}
        {minimal}
      </p>
    </div>
  );
};

interface BagianWritingProps {
  set: SetIelts;
  versi: Versi;
  catatan: CatatanBagian;
  onKeluar: () => void;
}

// Writing: dua tugas dalam satu waktu, bebas pindah. Tiap ketikan langsung
// tersimpan. Di HP soal dan jawabannya bergantian di dua tab.
const BagianWriting = ({
  set,
  versi,
  catatan,
  onKeluar,
}: BagianWritingProps) => {
  const tulisan = (no: NomorTugas) => String(catatan.jawaban[no] ?? "");
  const [no, setNo] = useState<NomorTugas>(tulisan(2) ? 2 : 1);
  const [tab, setTab] = useState<"soal" | "jawab">("soal");
  const id = useId();
  useDetak(true);
  const sisa = (now: number) => sisaWaktu(catatan, now);

  const { nama } = ISI_BAGIAN_IELTS[versi].writing;
  const { task1, task2 } = tugasWriting(set, versi);
  const isi = { 1: task1, 2: task2 };
  const kata = hitungKata(tulisan(no));
  const grafik = "grafik" in isi[no];

  const selesaikan = async () => {
    const jumlah = TUGAS.map((n) => hitungKata(tulisan(n)));
    if (await tanyaSelesaiWriting(jumlah, sisaWaktu(catatan)))
      useSimulasiStore.getState().selesaikan("writing");
  };

  return (
    <LayarUjian
      tes="ielts"
      judulHp={nama}
      subHp={`Part ${no}, about ${MENIT_TUGAS[no]} minutes`}
      sub={nama}
      sisa={sisa}
      hampirHabis={HAMPIR}
      petunjuk={{
        part: `Part ${no}`,
        teks: `${kalimatWaktu(no)} ${kalimatMinimal(no)}`,
      }}
      inggris
      onKeluar={onKeluar}
    >
      <h1 className="sr-only">
        {nama}, Part {no}
      </h1>
      <div className="shrink-0 px-4 pt-3 md:hidden">
        <Tabs
          label="Task or answer"
          items={[
            { id: "soal", label: "Task" },
            { id: "jawab", label: "Your answer" },
          ]}
          value={tab}
          onChange={setTab}
          className="rounded-xl! [&>button]:rounded-md"
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <section
          key={no}
          aria-label="Task"
          tabIndex={0}
          className={classNames(
            "min-h-0 flex-1 overflow-y-auto px-4 pb-4 focus-ring focus-visible:-outline-offset-2! md:w-1/2 md:flex-none md:border-r md:border-line md:px-8 md:py-[26px]",
            grafik ? "pt-4 lg:w-[600px]" : "pt-3.5 lg:w-[520px]",
            tab !== "soal" && "max-md:hidden",
          )}
        >
          <Tugas t={isi[no]} no={no} />
        </section>
        <section
          aria-label="Your answer"
          className={classNames(
            "flex min-h-0 flex-1 flex-col gap-3 px-4 pt-3.5 pb-3 md:min-w-0 md:px-8 md:py-[26px]",
            tab !== "jawab" && "max-md:hidden",
          )}
        >
          {/* Dua-duanya tetap ada, supaya letak kursor dan urungkan (undo)
              tidak hilang saat pindah tugas. */}
          {TUGAS.map((n) => (
            <textarea
              key={n}
              aria-label={`Your answer, Part ${n}`}
              aria-describedby={`${id}-kata`}
              value={tulisan(n)}
              onChange={(e) =>
                useSimulasiStore.getState().jawab("writing", n, e.target.value)
              }
              hidden={n !== no}
              className={classNames(
                KETIK,
                "min-h-0 flex-1 px-[18px] py-3.5",
                grafik && "md:py-4",
                n !== no && "hidden",
              )}
              {...TANPA_BANTUAN}
            />
          ))}
          <p
            id={`${id}-kata`}
            className="m-0 text-sm leading-5 text-ink-2 tabular-nums max-md:sr-only"
          >
            <b className="font-bold">{kata}</b> words · minimum {MIN_KATA[no]}
          </p>
        </section>
      </div>
      <footer className="flex shrink-0 items-center gap-2.5 border-t border-line bg-surface px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] md:h-[72px] md:px-6 md:py-0">
        <nav aria-label="Parts" className="flex flex-1 gap-1.5">
          {TUGAS.map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === no || undefined}
              onClick={() => {
                setNo(n);
                // Belum ditulis: soalnya dibaca dulu.
                if (n !== no && !tulisan(n)) setTab("soal");
              }}
              className={classNames(
                "h-[46px] cursor-pointer rounded-md border px-3.5 text-sm font-bold whitespace-nowrap focus-ring",
                n === no
                  ? "border-accent-line bg-accent-tint text-accent-edge"
                  : "border-line bg-surface hover:bg-sunken",
              )}
            >
              Part {n}
            </button>
          ))}
        </nav>
        <span
          aria-hidden
          className="text-sm leading-5 font-semibold whitespace-nowrap text-ink-2 tabular-nums md:hidden"
        >
          {kata} words
        </span>
        <Button
          variant="accent"
          onClick={() => void selesaikan()}
          className="whitespace-nowrap max-md:min-h-11! max-md:px-3.5! max-md:text-sm max-md:font-extrabold! md:px-5!"
        >
          <span>
            Finish<span className="max-md:hidden"> Writing</span>
          </span>
        </Button>
      </footer>
    </LayarUjian>
  );
};

export default BagianWriting;

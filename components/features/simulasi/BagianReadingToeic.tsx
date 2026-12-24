import classNames from "classnames";
import React, { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { LuChevronLeft, LuFlag, LuLayoutGrid } from "react-icons/lu";

import Button from "@/components/ui/button";
import { jumlahTerjawab, kosongPertama } from "@/lib/simulasi/tampilan-itp";
import { nomoriRumpang } from "@/lib/simulasi/tampilan-toeic";
import type {
  KelompokTeks,
  SetToeic,
  SoalIsi,
  SoalKalimat,
  SoalTeks,
  TeksRumpang,
} from "@/lib/simulasi/toeic.types";
import {
  type CatatanBagian,
  type Pilihan,
  sisaWaktu,
} from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import BelahSoal from "./BelahSoal";
import { useDetak } from "./hooks";
import { KalimatRumpang } from "./KalimatSoal";
import LayarUjian, { TOMBOL } from "./LayarUjian";
import Opsi from "./Opsi";
import { tanyaSelesai } from "./tanya";
import TeksBertumpuk, { KotakTeks } from "./TeksToeic";
import TinjauToeic from "./TinjauToeic";

/** Satu soal beserta teksnya. */
type Halaman =
  | { part: 5; soal: SoalKalimat }
  | { part: 6; soal: SoalIsi; dari: TeksRumpang }
  | { part: 7; soal: SoalTeks; dari: KelompokTeks };

const susunHalaman = (set: SetToeic): Halaman[] => [
  ...set.part5.map((soal) => ({ part: 5 as const, soal })),
  ...set.part6.flatMap((t) => {
    const nomor = t.soal.map((s) => s.no);
    const dari = { ...t, teks: nomoriRumpang(t.teks, nomor) };
    return t.soal.map((soal) => ({ part: 6 as const, soal, dari }));
  }),
  ...set.part7.flatMap((dari) =>
    dari.soal.map((soal) => ({ part: 7 as const, soal, dari })),
  ),
];

/** "Mark item for review", kuning selama ditandai. */
const TombolTandai = ({
  on,
  onClick,
  className,
  children,
}: {
  on: boolean;
  onClick: () => void;
  className: string;
  children: React.ReactNode;
}) => (
  <Button
    aria-pressed={on}
    onClick={onClick}
    className={classNames(
      "min-h-11! shrink-0 px-3! text-sm! font-bold! whitespace-nowrap",
      on ? "border-ilustrasi! bg-warn-bg! text-warn!" : "text-ink!",
      className,
    )}
  >
    <LuFlag aria-hidden size={16} />
    {children}
  </Button>
);

interface BagianReadingToeicProps {
  set: SetToeic;
  catatan: CatatanBagian;
  onKeluar: () => void;
}

// Part 5–7: satu soal per layar, bebas maju mundur di seluruh bagian. Soal
// bisa ditandai, dan Review menampilkan semua nomornya.
const BagianReadingToeic = ({
  set,
  catatan,
  onKeluar,
}: BagianReadingToeicProps) => {
  const { jawaban, ditandai = [] } = catatan;
  const halaman = useMemo(() => susunHalaman(set), [set]);
  const nomor = halaman.map((h) => h.soal.no);
  const [i, setI] = useState(() => kosongPertama(nomor, jawaban));
  const [tinjau, setTinjau] = useState(false);
  const [waktuTersembunyi, setWaktuTersembunyi] = useState(false);
  useDetak(true);
  const sisa = (now: number) => sisaWaktu(catatan, now);

  const h = halaman[i];
  const { no, pilihan } = h.soal;
  const akhir = nomor.at(-1);
  const nilai = jawaban[no] as Pilihan | undefined;
  const waktu = {
    sisa,
    waktuTersembunyi,
    onWaktu: () => setWaktuTersembunyi((t) => !t),
  };

  const selesaikan = async () => {
    const kosong = nomor.length - jumlahTerjawab(nomor, jawaban);
    if (await tanyaSelesai("reading", kosong, sisaWaktu(catatan), false))
      useSimulasiStore.getState().selesaikan("reading");
  };

  if (tinjau)
    return (
      <LayarUjian
        key="tinjau"
        tes="toeic"
        judulHp="Review"
        subHp={`Questions ${nomor[0]}–${akhir}`}
        sub="Reading · Review"
        {...waktu}
        inggris
        onKeluar={onKeluar}
      >
        <TinjauToeic
          set={set}
          catatan={catatan}
          kini={no}
          onBuka={(n) => {
            setI(nomor.indexOf(n));
            setTinjau(false);
          }}
          onSelesai={() => void selesaikan()}
        />
      </LayarUjian>
    );

  const berikut = () => {
    if (i + 1 < nomor.length) return setI(i + 1);
    // Layar Review harus sudah ada sebelum dialognya terbuka, supaya fokusnya
    // kembali ke sana.
    flushSync(() => setTinjau(true));
    void selesaikan();
  };

  const tanda = {
    on: ditandai.includes(no),
    onClick: () =>
      useSimulasiStore.getState().tandai("reading", no, !ditandai.includes(no)),
  };
  const opsi = (className?: string) => (
    <Opsi
      pilihan={pilihan}
      nilai={nilai}
      onPilih={(p: Pilihan) =>
        useSimulasiStore.getState().jawab("reading", no, p)
      }
      className={className}
    />
  );

  return (
    <LayarUjian
      key="soal"
      tes="toeic"
      judulHp={`Reading · Part ${h.part}`}
      subHp={`Question ${no} of ${akhir}`}
      sub={`Reading · Part ${h.part}`}
      {...waktu}
      inggris
      onKeluar={onKeluar}
    >
      {h.part === 5 ? (
        <div
          key={no}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto max-md:px-5 max-md:pt-4 max-md:pb-5 md:px-6"
        >
          <div className="flex w-full flex-col gap-5 md:m-auto md:w-[min(760px,100%-48px)] md:gap-6 md:py-6">
            <div className="flex items-center gap-2.5">
              <span className="flex-1 text-base leading-[22px] font-bold text-ink-2">
                {no}
              </span>
              <TombolTandai {...tanda} className="md:hidden">
                {tanda.on ? "Marked" : "Mark for review"}
              </TombolTandai>
            </div>
            <KalimatRumpang kalimat={h.soal.kalimat} />
            <div
              role="group"
              aria-label={`Question ${no}`}
              className="flex flex-col gap-2 md:gap-2.5"
            >
              {opsi()}
            </div>
          </div>
        </div>
      ) : (
        <BelahSoal
          no={no}
          nilai={nilai}
          awal={h.dari.soal[0].no}
          soalBaru
          kelasTeks={classNames(
            "pb-5 md:pr-8",
            h.part === 6 ? "bg-surface px-5 pt-4" : "px-4 pt-3.5",
          )}
          teks={
            <>
              <span
                className={classNames(
                  "block font-semibold text-ink-2",
                  h.part === 6
                    ? "pb-3 text-[14.5px] leading-[21px]"
                    : "pb-2.5 text-[13.5px] leading-[19px] md:pb-3.5 md:text-[15px] md:leading-[22px]",
                )}
              >
                Questions {h.dari.soal[0].no}–{h.dari.soal.at(-1)!.no} refer to
                the following {h.dari.rujukan}.
              </span>
              {h.part === 6 ? (
                <KotakTeks teks={h.dari.teks} kini={no} renggang />
              ) : (
                <TeksBertumpuk teks={h.dari.teks} />
              )}
            </>
          }
          aksi={
            <TombolTandai {...tanda} className="md:hidden">
              {tanda.on ? "Marked" : "Mark"}
            </TombolTandai>
          }
        >
          <span className="leading-5 font-bold text-ink-2 max-md:hidden">
            {no}
          </span>
          {h.part === 6 ? (
            <>
              <h1 className="m-0 text-[15px] leading-[22px] font-semibold text-ink-2">
                {h.soal.tipe === "kalimat"
                  ? "Choose the sentence that best fits the blank."
                  : "Choose the word or phrase that best fits the blank."}
              </h1>
              <div className="flex flex-col gap-2 md:gap-2.5">
                {opsi("shrink-0 max-md:min-h-[46px]!")}
              </div>
            </>
          ) : (
            <>
              <h1 className="m-0 text-base leading-6 font-extrabold md:text-[17px] md:font-semibold">
                {h.soal.tanya}
              </h1>
              {opsi("shrink-0 max-md:min-h-[46px]!")}
            </>
          )}
        </BelahSoal>
      )}
      <span role="status" className="sr-only">
        Question {no} of {akhir}
      </span>
      <footer className="flex shrink-0 items-center gap-2.5 border-t border-line bg-surface px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] md:h-[72px] md:gap-3 md:px-6 md:py-0">
        <TombolTandai {...tanda} className="max-md:hidden">
          Mark item for review
        </TombolTandai>
        <Button
          onClick={() => setTinjau(true)}
          className={classNames(TOMBOL, "mr-auto md:mr-0 md:ml-auto")}
        >
          <LuLayoutGrid aria-hidden size={17} className="max-md:hidden" />
          Review
        </Button>
        <Button
          aria-label="Back"
          disabled={i === 0}
          onClick={() => setI(i - 1)}
          className={classNames(TOMBOL, "max-md:w-[52px] max-md:px-0!")}
        >
          <LuChevronLeft aria-hidden size={20} className="md:hidden" />
          <span className="max-md:hidden">Back</span>
        </Button>
        <Button variant="accent" onClick={berikut} className={TOMBOL}>
          Next
        </Button>
      </footer>
    </LayarUjian>
  );
};

export default BagianReadingToeic;

import classNames from "classnames";
import React, { useLayoutEffect, useRef, useState } from "react";

import Button from "@/components/ui/button";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import Tabs from "@/components/ui/tabs";
import { bolehJawab, posisiListening } from "@/lib/simulasi/jadwal";
import type { JadwalToeic } from "@/lib/simulasi/jadwal-toeic";
import { soalBagianToeic } from "@/lib/simulasi/soal-toeic";
import { HURUF, sesudahJeda } from "@/lib/simulasi/tampilan-itp";
import { namaGrafik, TEKS_PETUNJUK_TOEIC } from "@/lib/simulasi/tampilan-toeic";
import type { RekamanToeic, SetToeic } from "@/lib/simulasi/toeic.types";
import type { JawabanPilihan, Pilihan } from "@/lib/simulasi/ujian";

import { TEBAL } from "./Bagian";
import { ANGKA, HitungMundur, IsiPetunjuk } from "./LayarListening";
import LayarUjian from "./LayarUjian";
import Opsi from "./Opsi";
import { KotakTeks } from "./TeksToeic";

/** Part 1 dan 2: pilihannya hanya huruf, isinya hanya terdengar. */
const PilihHuruf = ({
  no,
  jumlah,
  nilai,
  onPilih,
}: {
  no: number;
  jumlah: 3 | 4;
  nilai?: Pilihan;
  onPilih: (p: Pilihan) => void;
}) => (
  <div
    role="group"
    aria-label={`Question ${no}`}
    className={classNames(
      "grid gap-2.5",
      jumlah === 3 ? "grid-cols-3" : "grid-cols-4",
    )}
  >
    {HURUF.slice(0, jumlah).map((h, i) => (
      <Button
        key={h}
        aria-pressed={nilai === i}
        onClick={() => onPilih(i as Pilihan)}
        className={classNames(
          "min-h-16! px-0! text-xl! font-bold! md:min-h-[60px]!",
          nilai === i
            ? "border-accent-line! bg-accent-tint! text-accent-edge!"
            : "text-ink!",
        )}
      >
        {h}
      </Button>
    ))}
  </div>
);

interface LayarListeningToeicProps {
  set: SetToeic;
  jadwal: JadwalToeic;
  /** Nama berkas foto → alamatnya. */
  alamat: (berkas: string) => string;
  /** Milidetik sejak bagian ini dimulai. */
  lewat: number;
  sisa: number;
  jawaban: JawabanPilihan;
  onJawab: (no: number, p: Pilihan) => void;
  onKeluar: () => void;
}

// Layar selama audio TOEIC berjalan, mengikuti jadwalnya: petunjuk, satu soal
// (Part 1 dan 2), atau satu rekaman dengan tiga soalnya (Part 3 dan 4).
const LayarListeningToeic = ({
  set,
  jadwal,
  alamat,
  lewat,
  sisa,
  jawaban,
  onJawab,
  onKeluar,
}: LayarListeningToeicProps) => {
  const langkah = posisiListening(jadwal, lewat)?.langkah;
  if (!langkah) return null;
  const { part, jenis, rekaman, no } = langkah;
  const jeda = jenis === "jeda";
  const total = soalBagianToeic(set, "listening").length;
  const layar = (nomor: string | null, isi: React.ReactNode) => (
    <LayarUjian
      tes="toeic"
      judulHp={
        nomor
          ? `Part ${part} · ${nomor} of ${total}`
          : `Part ${part} directions`
      }
      subHp="Listening"
      sub={`Listening · Part ${part}`}
      posisi={
        nomor
          ? `${nomor.includes("–") ? "Questions" : "Question"} ${nomor} of ${total}`
          : undefined
      }
      sisa={() => sisa}
      inggris
      onKeluar={onKeluar}
    >
      {isi}
    </LayarUjian>
  );
  if (rekaman === null)
    return layar(
      null,
      <IsiPetunjuk part={part} teks={TEKS_PETUNJUK_TOEIC[part]} />,
    );

  const mundur = (className: string) => (
    <HitungMundur
      sisa={langkah.selesai - lewat}
      lama={langkah.selesai - langkah.mulai}
      berikut={sesudahJeda(jadwal, langkah)}
      className={className}
    />
  );

  if (part === 1) {
    const { foto } = set.part1[rekaman];
    return layar(
      `${no}`,
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto max-md:px-5 max-md:pt-6 max-md:pb-5">
        <div className="flex w-full flex-col gap-7 md:m-auto md:w-[620px] md:gap-[22px] md:py-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={alamat(foto.berkas)}
            alt={foto.alt}
            className="block aspect-[620/414] w-full shrink-0 rounded-md bg-sunken object-contain"
          />
          <div className="flex flex-col items-center gap-[18px] md:flex-row md:gap-[22px]">
            <PulseOrb size={84} playing={!jeda} className="md:hidden" />
            <PulseOrb size={60} playing={!jeda} className="max-md:hidden" />
            {/* Tingginya tetap, supaya tombolnya tidak bergeser saat jeda. */}
            <div
              className={classNames(
                "flex min-h-[66px] flex-col max-md:items-center max-md:text-center md:min-h-16 md:justify-center",
                jeda ? "gap-2" : "gap-1 md:gap-0.5",
              )}
            >
              <h1
                className={classNames(
                  "m-0 text-[15.5px] leading-[22px]",
                  TEBAL,
                )}
              >
                {jeda ? "Choose your answer" : "Four statements, played once"}
              </h1>
              {jeda ? (
                mundur("w-[220px]")
              ) : (
                <p className="m-0 text-sm leading-5 text-ink-2">
                  Choose the one that best describes the photo. You have 5
                  seconds after the last statement.
                </p>
              )}
            </div>
          </div>
          <PilihHuruf
            no={no!}
            jumlah={4}
            nilai={jawaban[no!]}
            onPilih={(p) => onJawab(no!, p)}
          />
        </div>
      </div>,
    );
  }

  if (part === 2)
    return layar(
      `${no}`,
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto max-md:px-5 max-md:pt-10 max-md:pb-5">
        <div className="flex w-full flex-col gap-7 md:m-auto md:w-[620px] md:py-6">
          <div className="flex flex-col items-center gap-[18px]">
            <PulseOrb size={96} playing={!jeda} />
            <div
              className={classNames(
                "flex min-h-[74px] flex-col items-center text-center",
                jeda ? "gap-2.5" : "gap-1.5",
              )}
            >
              <h1
                className={classNames("m-0 text-[19px] leading-[26px]", TEBAL)}
              >
                {jeda ? "Choose your answer" : "Playing"}
              </h1>
              {jeda ? (
                mundur("w-[220px]")
              ) : (
                <p className="m-0 text-[14.5px] leading-[21px] text-ink-2">
                  A question and three responses, played once. You have 5
                  seconds to answer.
                </p>
              )}
            </div>
          </div>
          <PilihHuruf
            no={no!}
            jumlah={3}
            nilai={jawaban[no!]}
            onPilih={(p) => onJawab(no!, p)}
          />
        </div>
      </div>,
    );

  const isi = set[`part${part}`][rekaman];
  const rentang = `${isi.soal[0].no}–${isi.soal.at(-1)!.no}`;
  return layar(
    `${no ?? rentang}`,
    <SoalRekaman
      rekaman={isi}
      nama={part === 3 ? "conversation" : "talk"}
      rentang={rentang}
      no={no}
      jalan={!jeda}
      mundur={jeda && mundur("w-[200px]")}
      jawaban={jawaban}
      boleh={(n) => bolehJawab(jadwal, n, Math.max(0, lewat))}
      onJawab={onJawab}
    />,
  );
};

interface SoalRekamanProps {
  rekaman: RekamanToeic;
  nama: "conversation" | "talk";
  rentang: string;
  /** Soal yang sedang dibacakan; null selama rekamannya diputar. */
  no: number | null;
  jalan: boolean;
  /** Hitungan mundurnya, selama jeda. */
  mundur: React.ReactNode;
  jawaban: JawabanPilihan;
  boleh: (no: number) => boolean;
  onJawab: (no: number, p: Pilihan) => void;
}

/** Part 3 dan 4: audio dan grafiknya, lalu tiga soal. Di desktop ketiganya
 * terlihat; di HP satu per satu lewat tab. */
const SoalRekaman = ({
  rekaman: { rujukan, grafik, soal },
  nama,
  rentang,
  no,
  jalan,
  mundur,
  jawaban,
  boleh,
  onJawab,
}: SoalRekamanProps) => {
  const kotak = useRef<HTMLDivElement>(null);
  const daftar = useRef<HTMLElement>(null);
  const awal = soal[0].no;

  // Tab yang dipilih pelajar berlaku sampai pertanyaan berikutnya dibacakan;
  // saat itu tabnya pindah sendiri ke sana.
  const saat = `${awal}-${no}`;
  const [pilihan, setPilihan] = useState({ saat, no: no ?? awal });
  const tab = pilihan.saat === saat ? pilihan.no : (no ?? awal);

  // Fokus keyboard ikut pindah, karena soal yang ditinggalkan terkunci dan di
  // HP tidak terlihat.
  useLayoutEffect(() => {
    const el = daftar.current;
    const kini = el?.querySelector<HTMLElement>(`[data-soal="${no ?? awal}"]`);
    if (!el || !kini) return;
    const fokus = document.activeElement?.closest("[data-soal]");
    if (fokus && el.contains(fokus) && fokus !== kini)
      kini.focus({ preventScroll: true });
    if (no !== null) kini.scrollIntoView({ block: "nearest" });
    else {
      if (kotak.current) kotak.current.scrollTop = 0;
      el.scrollTop = 0;
    }
  }, [no, awal]);

  return (
    <div
      ref={kotak}
      className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto px-4 py-3.5 motion-safe:scroll-smooth md:flex-row md:gap-0 md:overflow-hidden md:p-0"
    >
      <div className="flex shrink-0 flex-col gap-3.5 border-line md:w-2/5 md:gap-7 md:overflow-y-auto md:border-r md:px-8 md:py-10 lg:w-[460px]">
        <div className="flex items-center gap-4">
          <PulseOrb size={56} playing={jalan} />
          <div
            className={classNames(
              "flex min-h-[63px] min-w-0 flex-col justify-center",
              mundur ? "gap-1.5" : "gap-px",
            )}
          >
            <h1 className={classNames("m-0 text-base leading-[22px]", TEBAL)}>
              {no === null ? "Playing" : `Question ${no}`}
            </h1>
            {mundur || (
              <p className="m-0 text-sm leading-5 text-ink-2">
                {no === null
                  ? `One ${nama}, ${ANGKA[soal.length].toLowerCase()} questions. Played once.`
                  : "The question is read aloud once."}
              </p>
            )}
          </div>
        </div>
        {grafik && (
          <div className="flex flex-col gap-2.5">
            <p className="m-0 font-semibold text-ink-2 max-md:hidden">
              Questions {rentang} refer to the following {namaGrafik(rujukan)}.
            </p>
            <KotakTeks teks={grafik} />
          </div>
        )}
      </div>
      <section
        ref={daftar}
        aria-label={`Questions ${rentang}`}
        className="flex shrink-0 flex-col gap-3.5 motion-safe:scroll-smooth md:min-w-0 md:flex-1 md:gap-7 md:overflow-y-auto md:px-8 md:py-10"
      >
        <Tabs
          label={`Questions ${rentang}`}
          items={soal.map((s) => ({
            id: `${s.no}`,
            label: (
              <>
                {s.no}
                {jawaban[s.no] !== undefined && (
                  <>
                    {" "}
                    <span aria-hidden>✓</span>
                    <span className="sr-only">answered</span>
                  </>
                )}
              </>
            ),
          }))}
          value={`${tab}`}
          onChange={(id) => setPilihan({ saat, no: Number(id) })}
          className="rounded-[10px]! md:hidden [&>button]:rounded-md!"
        />
        {soal.map((s, i) => (
          <div
            // Nomor urutnya, bukan soalnya: fokus tetap saat rekaman berganti.
            key={i}
            role="group"
            tabIndex={-1}
            data-soal={s.no}
            aria-label={`Question ${s.no}`}
            aria-current={s.no === no || undefined}
            className={classNames(
              // Bingkainya di luar isinya, jadi tidak menggeser apa pun.
              "flex shrink-0 flex-col gap-3.5 outline-none md:-m-3 md:gap-2 md:rounded-[10px] md:border md:p-[11px]",
              s.no === no ? "md:border-accent" : "md:border-transparent",
              s.no !== tab && "max-md:hidden",
            )}
          >
            <p className="m-0 flex gap-2.5 text-base leading-[23px] font-extrabold md:font-semibold">
              <span className="text-ink-2 max-md:hidden">{s.no}</span>
              <span>{s.tanya}</span>
            </p>
            <div className="grid gap-2 lg:grid-cols-2">
              <Opsi
                pilihan={s.pilihan}
                nilai={jawaban[s.no]}
                terkunci={!boleh(s.no)}
                onPilih={(p) => onJawab(s.no, p)}
                className="max-md:min-h-[50px]! md:min-h-11!"
              />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default LayarListeningToeic;

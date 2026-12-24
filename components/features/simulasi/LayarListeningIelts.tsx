import classNames from "classnames";
import React, { useEffect, useEffectEvent, useRef, useState } from "react";

import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import {
  type JadwalIelts,
  type TahapIelts,
  tahapIelts,
} from "@/lib/simulasi/jadwal-ielts";
import { nomorPart } from "@/lib/simulasi/soal-ielts";
import { kabarAudio, petunjukPart } from "@/lib/simulasi/tampilan-ielts";
import { jumlahTerjawab } from "@/lib/simulasi/tampilan-itp";
import type { Jawaban } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { TEBAL } from "./Bagian";
import { keSoal } from "./gulir";
import LayarUjian from "./LayarUjian";
import NavIelts from "./NavIelts";
import SoalIelts from "./SoalIelts";
import { tanyaSelesai } from "./tanya";
import TinjauIelts from "./TinjauIelts";
import { useSoalTerbuka } from "./useSoalTerbuka";

/** Yang sedang terjadi dengan audionya. `part` = part yang terbuka. */
const PanelAudio = ({ tahap, part }: { tahap: TahapIelts; part: number }) => {
  const { judul, ket } = kabarAudio(tahap, part);
  return (
    <div
      className={classNames(
        "flex items-center whitespace-nowrap",
        ket ? "gap-3" : "gap-4",
      )}
    >
      <PulseOrb size={48} playing={tahap.jenis === "putar"} />
      {ket ? (
        <span className="flex flex-col">
          <span className={classNames("leading-[21px]", TEBAL)}>{judul}</span>
          <span className="text-sm leading-5 font-semibold text-ink-2 tabular-nums">
            {ket}
          </span>
        </span>
      ) : (
        <span className="text-[14.5px] leading-5 font-semibold text-ink-2">
          {judul}
        </span>
      )}
    </div>
  );
};

/** Lama tidak mengetik sebelum layarnya boleh berpindah, milidetik. */
const DIAM = 3000;

interface LayarListeningIeltsProps {
  set: SetIelts;
  jadwal: JadwalIelts;
  /** Milidetik sejak bagian ini dimulai. */
  lewat: number;
  sisa: number;
  jawaban: Jawaban;
  onKeluar: () => void;
}

// Layar selama audio IELTS berjalan. Semua part bisa dibuka kapan saja; saat
// audionya masuk ke potongan baru, layar mengikutinya. Setelah audio terakhir
// ada 2 menit untuk memeriksa semua jawaban.
const LayarListeningIelts = ({
  set,
  jadwal,
  lewat,
  sisa,
  jawaban,
  onKeluar,
}: LayarListeningIeltsProps) => {
  const { listening } = set;
  const nomor = listening.flatMap(nomorPart);
  // Bagian yang waktunya habis ditutup sebelum jadwalnya habis dibaca di sini.
  const tahap = tahapIelts(
    listening,
    jadwal,
    Math.min(lewat, jadwal.langkah.at(-1)!.selesai - 1),
  )!;
  const akhir = tahap.jenis === "periksa" && tahap.akhir;
  const { no, kotak, buka, tandai } = useSoalTerbuka(
    akhir ? nomor.at(-1)! : tahap.nomor[0],
  );
  const [tinjau, setTinjau] = useState(akhir);
  /** Kelompok yang sedang di tepi atas: di sanalah panel audionya. */
  const [atas, setAtas] = useState(0);
  const [tergulir, setTergulir] = useState(false);
  const ketikan = useRef(0);

  const iPart = listening.findIndex((p) => nomorPart(p).includes(no));
  const part = listening[iPart];

  /** Potongan yang diikuti layar; null saat memeriksa di antara dua part. */
  const potongan = akhir
    ? "akhir"
    : tahap.jenis === "periksa"
      ? null
      : `${tahap.part}:${tahap.nomor[0]}`;
  const diikuti = useRef(potongan ?? `${tahap.part}:`);

  /** False kalau harus dicoba lagi: pelajar sedang mengetik. */
  const ikuti = useEffectEvent((): boolean => {
    const kolom = document.activeElement;
    const mengisi = !!kolom?.matches("[data-kolom]");
    if (mengisi && Date.now() - ketikan.current < DIAM) return false;
    if (akhir) {
      setTinjau(true);
      return true;
    }
    const partBaru = !diikuti.current.startsWith(`${tahap.part}:`);
    const diSini = !tinjau && iPart + 1 === tahap.part;
    // Potongan kedua tidak menarik pelajar yang sedang di part lain.
    if (!partBaru && !diSini) return true;
    if (diSini && mengisi) {
      // Papan ketik HP terbuka: kolomnya harus tetap terlihat.
      if (kolom!.closest("[data-papan-ketik]")) return false;
      if (kotak.current) keSoal(kotak.current, tahap.nomor[0], false);
      return true;
    }
    setTinjau(false);
    buka(tahap.nomor[0]);
    return true;
  });
  useEffect(() => {
    if (!potongan || diikuti.current === potongan) return;
    const id = setInterval(() => {
      if (!ikuti()) return;
      diikuti.current = potongan;
      clearInterval(id);
    }, 200);
    return () => clearInterval(id);
  }, [potongan]);

  const layar = {
    tes: "ielts" as const,
    judulHp: "Listening",
    sub: "Listening",
    sisa: () => sisa,
    hampirHabis: akhir ? Infinity : undefined,
    inggris: true,
    onKeluar,
  };
  // Dibacakan sekali tiap berganti, tanpa hitungan mundurnya.
  const kabar = (
    <span role="status" className="sr-only">
      {`Part ${tahap.part}: ${kabarAudio(tahap, tahap.part).judul}`}
    </span>
  );

  if (tinjau) {
    const selesaikan = async () => {
      const kosong = nomor.length - jumlahTerjawab(nomor, jawaban);
      if (await tanyaSelesai("listening", kosong, sisa, false))
        useSimulasiStore.getState().selesaikan("listening", jadwal);
    };
    return (
      <LayarUjian key="tinjau" {...layar} subHp="Review">
        {kabar}
        <TinjauIelts
          bagian="Listening"
          audioHabis={akhir}
          part={listening}
          jawaban={jawaban}
          kini={no}
          onBuka={(n) => {
            setTinjau(false);
            buka(n, true);
          }}
          onSelesai={akhir ? () => void selesaikan() : undefined}
        />
      </LayarUjian>
    );
  }

  const panel = <PanelAudio tahap={tahap} part={iPart + 1} />;
  const gulir = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const tepi = el.getBoundingClientRect().top;
    const grup = [...el.querySelectorAll("[data-grup]")];
    // Kepala kelompok berikutnya baru dihitung setelah menempel di atas.
    const i = grup.findLastIndex(
      (g) => g.getBoundingClientRect().top <= tepi + 1,
    );
    setAtas(Math.max(0, i));
    setTergulir(el.scrollTop > 0);
  };

  return (
    <LayarUjian
      key="soal"
      {...layar}
      subHp={`Question ${no} of ${nomor.length}`}
      petunjuk={{ part: `Part ${iPart + 1}`, teks: petunjukPart(part) }}
    >
      {kabar}
      <h1 className="sr-only">Listening, Part {iPart + 1}</h1>
      <div
        className={classNames(
          "shrink-0 border-b px-4 pt-4 pb-1.5 md:hidden",
          tergulir ? "border-line" : "border-transparent",
        )}
      >
        {panel}
      </div>
      <div
        key={iPart}
        ref={kotak}
        onScroll={gulir}
        onInput={() => {
          ketikan.current = Date.now();
        }}
        className="flex min-h-0 flex-1 flex-col gap-7 overflow-y-auto px-4 pt-2 pb-6 motion-safe:scroll-smooth md:gap-6 md:px-0 md:pt-6 md:pb-10"
      >
        {part.kelompok.map((k, i) => (
          <SoalIelts
            key={i}
            k={k}
            bagian="listening"
            kini={no}
            jawaban={jawaban}
            onJawab={(n, isi) =>
              useSimulasiStore.getState().jawab("listening", n, isi, jadwal)
            }
            onBuka={tandai}
            audio={i === Math.min(atas, part.kelompok.length - 1) && panel}
          />
        ))}
      </div>
      <NavIelts
        part={listening}
        kini={no}
        jawaban={jawaban}
        onBuka={buka}
        onTinjau={() => setTinjau(true)}
      />
    </LayarUjian>
  );
};

export default LayarListeningIelts;

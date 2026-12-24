import classNames from "classnames";
import React, { useEffect, useRef } from "react";

import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import type { SetIbt, SoalIbt } from "@/lib/simulasi/ibt.types";
import { type Jadwal, posisiListening } from "@/lib/simulasi/jadwal";
import { nomorIbt } from "@/lib/simulasi/soal-ibt";
import { REKAMAN_IBT } from "@/lib/simulasi/tampilan-ibt";
import type { CatatanBagian, Pilihan } from "@/lib/simulasi/ujian";

import { TEBAL } from "./Bagian";
import LayarIbt from "./LayarIbt";
import { ANGKA } from "./LayarListening";
import Opsi from "./Opsi";

const TENGAH = "m-0 text-[14.5px] leading-[21px] text-ink-2";
const JUDUL = classNames("m-0 text-[19px] leading-[26px]", TEBAL);

interface LayarListeningIbtProps {
  set: SetIbt;
  catatan: CatatanBagian;
  jadwal: Jadwal;
  /** Milidetik sejak bagian ini dimulai. */
  lewat: number;
  onJawab: (no: number, p: Pilihan) => void;
  onNext: (no: number) => void;
  onKeluar: () => void;
}

// Layar selama Listening, mengikuti jadwalnya: rekaman, lalu soalnya satu per
// satu dengan jam sendiri. Pilihan Choose a Response sudah terlihat selama
// audionya; soal rekaman lain baru muncul sesudahnya. Tidak ada Back.
const LayarListeningIbt = ({
  set,
  catatan: { jawaban, modul },
  jadwal,
  lewat,
  onJawab,
  onNext,
  onKeluar,
}: LayarListeningIbtProps) => {
  const kotak = useRef<HTMLDivElement>(null);
  const langkah = posisiListening(jadwal, lewat)?.langkah;
  const rekaman = langkah?.rekaman ?? 0;
  const no = langkah?.no ?? null;

  // Tombol yang tadi dipilih bisa sudah hilang atau mati; Tab mulai lagi dari
  // soalnya.
  useEffect(() => {
    if (document.activeElement?.matches("body, :disabled"))
      kotak.current?.focus({ preventScroll: true });
  }, [rekaman, no]);

  if (!langkah) return null;
  const dua = modul!.dua;
  const kelompok = set.listening[dua?.jalur ?? "modul1"];
  const k = kelompok[rekaman];
  const akhir = nomorIbt(kelompok).at(-1);
  const umum = {
    bagian: "listening",
    modul: dua ? 2 : 1,
    tugas: k.tugas,
    perSoal: true,
    onKeluar,
  } as const;
  const jalan = no === null;

  if (k.tugas !== "respons" && jalan) {
    const n = k.soal.length;
    const rentang = `${k.soal[0].no}–${k.soal[n - 1].no}`;
    return (
      <LayarIbt {...umum} posisi={`${rentang} of ${akhir}`}>
        <div
          ref={kotak}
          tabIndex={-1}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto outline-none max-md:px-6 max-md:pt-[150px] max-md:pb-6"
        >
          <div className="flex w-full flex-col items-center gap-[26px] text-center md:m-auto md:w-[460px] md:py-6">
            <PulseOrb size={104} playing />
            <div role="status" className="flex flex-col gap-1.5">
              <h1 className={classNames("m-0 text-xl leading-[27px]", TEBAL)}>
                {REKAMAN_IBT[k.tugas].dengar}
              </h1>
              <p className="m-0 text-ink-2">
                It is played once. You may take notes on paper. {ANGKA[n]}{" "}
                questions follow.
              </p>
            </div>
          </div>
        </div>
      </LayarIbt>
    );
  }

  const soal: SoalIbt & { tanya?: string } =
    k.soal.find((s) => s.no === no) ?? k.soal[0];
  const respons = k.tugas === "respons";
  const nama = respons ? "question" : REKAMAN_IBT[k.tugas].nama;
  return (
    <LayarIbt
      {...umum}
      posisi={`${soal.no} of ${akhir}`}
      sisa={jalan ? undefined : () => langkah.selesai - lewat}
      next={{
        mati: jalan,
        // Klik ganda tidak boleh melewati soal berikutnya: tidak ada Back.
        onClick: (e) => {
          if (e.detail < 2) onNext(soal.no);
        },
      }}
    >
      <div
        className={classNames(
          "flex min-h-0 flex-1 flex-col overflow-y-auto max-md:px-5 max-md:pb-5 md:px-8 lg:px-[110px]",
          respons ? "max-md:pt-10" : "max-md:pt-7",
        )}
      >
        <div
          className={classNames(
            "grid w-full items-center md:m-auto md:grid-cols-2 md:gap-10 md:py-6 lg:gap-16",
            respons ? "max-md:gap-7" : "max-md:gap-[22px]",
          )}
        >
          <div
            className={classNames(
              "flex flex-col items-center gap-5 text-center",
              !respons && "max-md:hidden",
            )}
          >
            <PulseOrb size={96} playing={jalan} />
            <div className="flex flex-col gap-1.5">
              <h1 className={JUDUL}>Choose the best response</h1>
              <p className={TENGAH}>
                {jalan
                  ? "The question is played once."
                  : `The ${nama} has ended. It cannot be played again.`}
              </p>
            </div>
          </div>
          {!respons && (
            <div className="flex items-center gap-3.5 md:hidden">
              <PulseOrb size={52} />
              <div className="flex flex-col">
                <h1 className={classNames("m-0 leading-[21px]", TEBAL)}>
                  The {nama} has ended
                </h1>
                <p className="m-0 text-sm leading-5 text-ink-2">
                  It cannot be played again.
                </p>
              </div>
            </div>
          )}
          <div
            ref={kotak}
            role="group"
            tabIndex={-1}
            aria-label={`Question ${soal.no}`}
            className="flex min-w-0 flex-col gap-3.5 outline-none"
          >
            {soal.tanya && (
              <h2 className="m-0 text-base leading-[23px] font-extrabold md:text-[17px] md:leading-[25px] md:font-semibold">
                {soal.tanya}
              </h2>
            )}
            <div
              className={classNames(
                "flex flex-col",
                respons ? "gap-2.5" : "gap-2 md:gap-2.5",
              )}
            >
              <Opsi
                pilihan={soal.pilihan}
                nilai={jawaban[soal.no] as Pilihan | undefined}
                terkunci={jalan}
                onPilih={(p) => onJawab(soal.no, p)}
                className={respons ? undefined : "max-md:min-h-[46px]!"}
              />
            </div>
          </div>
        </div>
      </div>
      <span role="status" className="sr-only">
        Question {soal.no} of {akhir}
        {!jalan &&
          `, ${Math.round((langkah.selesai - langkah.mulai) / 1000)} seconds to answer`}
      </span>
    </LayarIbt>
  );
};

export default LayarListeningIbt;

import React, { useMemo, useState } from "react";

import type {
  KelompokBaca,
  KelompokIbt,
  KelompokKata,
  SetIbt,
  SoalTanya,
} from "@/lib/simulasi/ibt.types";
import { nomorIbt } from "@/lib/simulasi/soal-ibt";
import { jumlahTerjawab, kosongPertama } from "@/lib/simulasi/tampilan-itp";
import {
  type CatatanBagian,
  type Pilihan,
  sisaWaktu,
} from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { TEBAL } from "./Bagian";
import BelahSoal from "./BelahSoal";
import { useDetak } from "./hooks";
import KataIbt from "./KataIbt";
import LayarIbt from "./LayarIbt";
import Opsi from "./Opsi";
import { tanyaSelesai, tanyaSelesaiModul } from "./tanya";
import { KotakTeks } from "./TeksToeic";

/** Satu layar: sepuluh lubang sekaligus, atau satu soal beserta teksnya. */
type Halaman =
  | { nomor: number[]; k: KelompokKata }
  | { nomor: number[]; k: Exclude<KelompokBaca, KelompokKata>; s: SoalTanya };

const susunHalaman = (kelompok: KelompokBaca[]): Halaman[] =>
  kelompok.flatMap((k): Halaman[] =>
    k.tugas === "kata"
      ? [{ nomor: nomorIbt([k as KelompokIbt]), k }]
      : k.soal.map((s) => ({ nomor: [s.no], k, s })),
  );

interface BagianReadingIbtProps {
  set: SetIbt;
  catatan: CatatanBagian;
  onKeluar: () => void;
}

// Reading satu modul: bebas maju mundur di dalamnya. Next di soal terakhir
// menanyakan dulu sebelum modulnya ditutup.
const BagianReadingIbt = ({
  set,
  catatan,
  onKeluar,
}: BagianReadingIbtProps) => {
  const { jawaban } = catatan;
  const dua = catatan.modul!.dua;
  const modul = dua ? 2 : 1;
  const halaman = useMemo(
    () => susunHalaman(set.reading[dua?.jalur ?? "modul1"]),
    [set, dua?.jalur],
  );
  const nomor = halaman.flatMap((h) => h.nomor);
  const [no, setNo] = useState(() => nomor[kosongPertama(nomor, jawaban)]);
  useDetak(true);
  const sisa = (now: number) => sisaWaktu(catatan, now);

  const i = halaman.findIndex((h) => h.nomor.includes(no));
  const h = halaman[i];
  const akhir = nomor.at(-1);
  const awal = h.k.soal[0].no;

  const buka = (ke: number) => {
    const nos = halaman[ke].nomor;
    setNo(nos.find((n) => jawaban[n] === undefined) ?? nos[0]);
  };
  const selesaikan = async () => {
    const kosong = nomor.length - jumlahTerjawab(nomor, jawaban);
    const ya =
      modul === 1
        ? await tanyaSelesaiModul(kosong, sisaWaktu(catatan))
        : await tanyaSelesai("reading", kosong, sisaWaktu(catatan), false);
    if (ya) useSimulasiStore.getState().selesaikan("reading", undefined, modul);
  };

  return (
    <LayarIbt
      bagian="reading"
      modul={modul}
      tugas={h.k.tugas}
      posisi={`${no} of ${akhir}`}
      sisa={sisa}
      back={{ mati: i === 0, onClick: () => buka(i - 1) }}
      next={{
        onClick: () =>
          i + 1 < halaman.length ? buka(i + 1) : void selesaikan(),
      }}
      onKeluar={onKeluar}
    >
      {!("s" in h) ? (
        <KataIbt
          key={awal}
          k={h.k}
          kini={no}
          jawaban={jawaban}
          onJawab={(n, isi) =>
            useSimulasiStore.getState().jawab("reading", n, isi)
          }
          onBuka={setNo}
        />
      ) : (
        <BelahSoal
          no={no}
          nilai={jawaban[no] as Pilihan | undefined}
          awal={awal}
          soalBaru
          kelasTeks="bg-surface px-5 pt-4 pb-5 md:pr-8"
          kelasSoal="gap-3.5 md:max-w-[640px]"
          teks={
            h.k.tugas === "harian" ? (
              <KotakTeks teks={h.k.teks} ibt />
            ) : (
              <>
                <h2
                  className={`m-0 mb-3 text-[19px] leading-7 md:text-[21px] ${TEBAL}`}
                >
                  {h.k.judul}
                </h2>
                {h.k.paragraf.map((p, j) => (
                  <p
                    key={j}
                    className="m-0 mb-3.5 text-base leading-[25px] last:mb-0 md:leading-[27px]"
                  >
                    {p}
                  </p>
                ))}
              </>
            )
          }
        >
          <h1 className="m-0 text-base leading-[23px] font-extrabold md:text-[17px] md:leading-[25px] md:font-semibold">
            {h.s.tanya}
          </h1>
          <div className="flex flex-col gap-2 md:gap-2.5">
            <Opsi
              pilihan={h.s.pilihan}
              nilai={jawaban[no] as Pilihan | undefined}
              onPilih={(p) =>
                useSimulasiStore.getState().jawab("reading", no, p)
              }
              className="shrink-0 max-md:min-h-[46px]!"
            />
          </div>
        </BelahSoal>
      )}
      <span role="status" className="sr-only">
        {"s" in h
          ? `Question ${no} of ${akhir}`
          : `Questions ${awal}–${h.nomor.at(-1)} of ${akhir}`}
      </span>
    </LayarIbt>
  );
};

export default BagianReadingIbt;

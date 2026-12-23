import classNames from "classnames";
import React, { useEffect } from "react";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import {
  type HasilSimulasi,
  hasilTerakhir,
  skorPenuh,
  ulangan,
} from "@/lib/simulasi/hasil";
import type { BagianItp } from "@/lib/simulasi/simulasi.types";
import {
  ISI_BAGIAN,
  jumlahTerjawab,
  lamaTepat,
  NAMA_BAGIAN,
  teksRentang,
} from "@/lib/simulasi/tampilan-itp";
import {
  bagianUjian,
  keadaan,
  sudahDimulai,
  type Ujian,
} from "@/lib/simulasi/ujian";

import { JudulLayar, TEBAL } from "./Bagian";
import BilahWaktu from "./BilahWaktu";
import { useSekarang } from "./hooks";
import { TOMBOL } from "./LayarUjian";

const BAGIAN = bagianUjian("penuh");
const jumlah = (x: "soal" | "menit", bagian: BagianItp[] = BAGIAN) =>
  bagian.reduce((n, b) => n + ISI_BAGIAN[b][x], 0);

/** Ujian yang belum selesai: waktunya berjalan, atau sedang di antara bagian. */
const Berjalan = ({
  ujian,
  no,
  onLanjut,
  onHabis,
}: {
  ujian: Ujian;
  no: number;
  onLanjut: () => void;
  /** Bagian terakhirnya habis waktu selama layar ini terbuka. */
  onHabis: () => void;
}) => {
  const now = useSekarang();
  const k = keadaan(ujian, now);
  const selesai = k.status === "selesai";
  useEffect(() => {
    if (selesai) onHabis();
  }, [selesai, onHabis]);
  if (k.status === "selesai") return null;

  const { pendek } = NAMA_BAGIAN[k.bagian];
  const { soal, menit } = ISI_BAGIAN[k.bagian];
  const nomor = Array.from({ length: soal }, (_, i) => i + 1);
  const terjawab = jumlahTerjawab(nomor, ujian.bagian[k.bagian]?.jawaban ?? {});
  return (
    <section
      aria-label="Ujian yang belum selesai"
      className="flex gap-3 rounded-xl border border-ilustrasi bg-warn-bg px-4 py-3.5 max-md:flex-col md:items-center md:gap-5 md:px-5 md:py-4"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h3 className={classNames("m-0 text-[17px] leading-[23px]", TEBAL)}>
          {k.status === "berjalan"
            ? `${pendek} masih berjalan`
            : `${pendek} belum dimulai`}
        </h3>
        <p className="m-0 text-sm leading-5 text-ink-2 tabular-nums">
          TOEFL ITP Set {no}.{" "}
          {k.status === "berjalan" ? (
            <>
              Sisa {lamaTepat(k.sisa)}
              <span className="max-md:hidden">
                , {terjawab} dari {soal} soal terjawab
              </span>
              .
            </>
          ) : (
            `Waktunya belum berjalan: ${soal} soal, ${menit} menit.`
          )}
        </p>
      </div>
      <Button variant="cta" className={TOMBOL} onClick={onLanjut}>
        Lanjutkan
      </Button>
    </section>
  );
};

interface BerandaProps {
  /** Id set, urut Set 1, 2, 3. */
  set: string[];
  hasil: HasilSimulasi[];
  ujian: Ujian | null;
  onBuka: () => void;
  onLanjut: () => void;
  onHabis: () => void;
}

// Halaman depan Simulasi: satu kartu per tes yang sudah jadi.
const Beranda = ({
  set,
  hasil,
  ujian,
  onBuka,
  onLanjut,
  onHabis,
}: BerandaProps) => {
  const selesai = set.flatMap((id) => hasilTerakhir(hasil, id, "penuh") ?? []);
  const terakhir = selesai.sort((a, b) => a.mulai - b.mulai).at(-1);
  const berjalan = ujian && sudahDimulai(ujian) ? ujian : null;
  return (
    <div className="flex flex-col gap-4 max-md:pt-0.5 md:gap-[22px]">
      <div className="flex flex-col gap-1">
        <JudulLayar>Simulasi tes</JudulLayar>
        <p className="m-0 text-ink-2">
          Jumlah soal, urutan, dan waktunya mengikuti tes asli.
        </p>
      </div>
      {berjalan && (
        <Berjalan
          ujian={berjalan}
          no={set.indexOf(berjalan.set) + 1}
          onLanjut={onLanjut}
          onHabis={onHabis}
        />
      )}
      <Card className="grid! gap-3.5! p-4! md:max-w-[720px] md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-5! md:gap-y-[18px]! md:px-6! md:py-5!">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex min-w-0 flex-1 flex-col gap-px">
            <h3 className={classNames("m-0 text-lg leading-[25px]", TEBAL)}>
              TOEFL ITP
            </h3>
            <span className="text-sm leading-5 text-ink-2">
              Kampus dan beasiswa dalam negeri
            </span>
          </div>
          {terakhir && (
            <div className="flex shrink-0 flex-col items-end text-right">
              <span className={classNames("leading-5", TEBAL)}>
                Skor {teksRentang(skorPenuh(terakhir))}
              </span>
              <span className="text-[13px] leading-[18px] text-ink-2">
                {selesai.length} dari {set.length} set selesai
                {ulangan(hasil, terakhir) && ", ulangan"}
              </span>
            </div>
          )}
        </div>
        <Button
          variant={berjalan ? "outline" : "cta"}
          className={classNames(TOMBOL, "max-md:order-last md:self-center")}
          onClick={onBuka}
        >
          {terakhir ? "Pilih set" : "Mulai"}
        </Button>
        <div className="min-w-0 md:col-span-2">
          <BilahWaktu
            bagian={BAGIAN.map((b) => ({
              bagian: b,
              ms: ISI_BAGIAN[b].menit * 60_000,
            }))}
          />
        </div>
        <span className="text-sm leading-5 text-ink-2 md:col-span-2">
          {set.length} set · {jumlah("soal")} soal · {jumlah("menit")} menit
          tiap set
        </span>
      </Card>
      {/* Diminta aturan merek ETS: ets.org/legal/trademarks.html */}
      <p
        lang="en"
        className="m-0 text-[13px] leading-[18px] text-ink-2 md:max-w-[720px]"
      >
        TOEFL ITP is a registered trademark of ETS. This product is not endorsed
        or approved by ETS.
      </p>
    </div>
  );
};

export default Beranda;

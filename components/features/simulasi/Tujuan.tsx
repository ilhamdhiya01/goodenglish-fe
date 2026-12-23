import classNames from "classnames";
import React, { useId, useRef, useState } from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import {
  TUJUAN_ITP,
  type TujuanSimulasi,
} from "@/const/simulasi-tujuan.constant";
import type { TujuanTersimpan } from "@/lib/simulasi/hasil";
import { setaraTarget } from "@/lib/simulasi/saran-itp";
import { SKOR_ITP } from "@/lib/simulasi/skor-itp";

import {
  BARIS_AKSI,
  Bulatan,
  JudulLayar,
  Kotak,
  Layar,
  TEBAL,
  tepiPilih,
} from "./Bagian";
import { TOMBOL } from "./LayarUjian";

const [MIN, MAKS] = SKOR_ITP.total;

/** Angka di dalam batas skor ITP; selain itu null. */
const bacaTarget = (teks: string): number | null => {
  const n = /^\d+$/.test(teks.trim()) ? Number(teks) : NaN;
  return n >= MIN && n <= MAKS ? n : null;
};

const Baris = ({
  tujuan: { label, target, sumber },
  on,
  onPilih,
  children,
}: {
  tujuan: TujuanSimulasi;
  on: boolean;
  onPilih: () => void;
  children?: React.ReactNode;
}) => (
  <div className={tepiPilih(on)}>
    <button
      type="button"
      aria-pressed={on}
      onClick={onPilih}
      className="flex min-h-16 w-full cursor-pointer items-center gap-3.5 rounded-md px-[15px] py-[9px] text-left focus-ring md:min-h-[60px]"
    >
      <Bulatan on={on} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={classNames("leading-[21px]", TEBAL)}>{label}</span>
        {sumber && (
          <span className="text-[13px] leading-[18px] text-ink-2">
            {sumber}
          </span>
        )}
      </span>
      {typeof target === "number" ? (
        <span
          className={classNames(
            "text-xl leading-[26px]",
            TEBAL,
            on && "text-accent-edge",
          )}
        >
          {target}
        </span>
      ) : (
        !(on && target === "isi") && (
          <span className={classNames("leading-6 text-ink-2", TEBAL)}>
            {target === "isi" ? "Isi sendiri" : "Tanpa target"}
          </span>
        )
      )}
    </button>
    {children}
  </div>
);

interface TujuanProps {
  awal?: TujuanTersimpan;
  /** Nama layar asalnya. */
  ke: string;
  onKembali: () => void;
  onPakai: (id: string, isi: number | null) => void;
}

// Pilih tujuan TOEFL ITP. Tujuan hanya menentukan target skor.
const Tujuan = ({ awal, ke, onKembali, onPakai }: TujuanProps) => {
  const [id, setId] = useState(
    () => (TUJUAN_ITP.find((t) => t.id === awal?.id) ?? TUJUAN_ITP[0]).id,
  );
  const [teks, setTeks] = useState(awal?.isi ? `${awal.isi}` : "");
  const [salah, setSalah] = useState(false);
  const kolom = useRef<HTMLInputElement>(null);
  const idKolom = useId();

  const { target } = TUJUAN_ITP.find((t) => t.id === id)!;
  const isi = target === "isi" ? bacaTarget(teks) : null;
  const setara = typeof target === "number" ? setaraTarget(target) : null;

  const pakai = () => {
    if (target === "isi" && isi === null) {
      setSalah(true);
      kolom.current?.focus();
      return;
    }
    onPakai(id, isi);
  };

  return (
    <Layar
      judul="TOEFL ITP"
      ke={ke}
      onKembali={onKembali}
      className="max-w-[940px] gap-3.5 md:gap-[22px]"
    >
      <div className="flex flex-col gap-1">
        <JudulLayar>TOEFL ITP untuk apa?</JudulLayar>
        <p className="m-0 text-ink-2">
          Tujuan menentukan target skormu, soalnya tetap sama. Bisa diganti
          kapan saja.
        </p>
      </div>
      <div className="grid gap-3.5 @min-[50rem]:grid-cols-[minmax(0,1fr)_320px] @min-[50rem]:items-start @min-[50rem]:gap-10">
        <div role="group" aria-label="Tujuan" className="flex flex-col gap-2">
          {TUJUAN_ITP.map((t) => (
            <Baris
              key={t.id}
              tujuan={t}
              on={t.id === id}
              onPilih={() => {
                setId(t.id);
                setSalah(false);
              }}
            >
              {t.id === id && t.target === "isi" && (
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    pakai();
                  }}
                  className="flex flex-col gap-1.5 pr-[15px] pb-[13px] pl-[49px]"
                >
                  <label
                    htmlFor={idKolom}
                    className="text-sm leading-5 font-bold"
                  >
                    Skor yang diminta
                  </label>
                  <Input
                    ref={kolom}
                    id={idKolom}
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={3}
                    value={teks}
                    onChange={(e) => {
                      setTeks(e.target.value);
                      setSalah(false);
                    }}
                    aria-invalid={salah || undefined}
                    aria-describedby={`${idKolom}-batas`}
                    className="w-[120px]! px-3.5! font-bold! not-aria-invalid:border-accent!"
                  />
                  <span
                    id={`${idKolom}-batas`}
                    role={salah ? "alert" : undefined}
                    className={classNames(
                      "text-[13px] leading-[18px]",
                      salah ? "font-semibold text-bad" : "text-ink-2",
                    )}
                  >
                    {salah && "✕ "}Isi antara {MIN} dan {MAKS}.
                  </span>
                </form>
              )}
            </Baris>
          ))}
        </div>
        <div className="flex flex-col gap-3.5">
          {setara && (
            <Kotak>
              <p className="m-0 text-sm leading-[22px]">
                Target {target} kira-kira sama dengan {setara.listening} benar
                di Listening, {setara.structure} di Structure, dan{" "}
                {setara.reading} di Reading.
              </p>
            </Kotak>
          )}
          <p className="m-0 text-[13px] leading-[18px] text-ink-2">
            Syarat bisa berubah. Cek lagi di situs resminya sebelum mendaftar.
          </p>
          <ActionBar className={BARIS_AKSI}>
            <Button
              variant="cta"
              className={classNames(TOMBOL, "w-full")}
              onClick={pakai}
            >
              {isi === null ? "Pakai tujuan ini" : `Pakai target ${isi}`}
            </Button>
          </ActionBar>
        </div>
      </div>
    </Layar>
  );
};

export default Tujuan;

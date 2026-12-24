import classNames from "classnames";
import React, { useId, useRef, useState } from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import {
  CATATAN_TUJUAN_IBT,
  type TujuanSimulasi,
} from "@/const/simulasi-tujuan.constant";
import type { Tes, Versi } from "@/lib/simulasi/data";
import type { TujuanTersimpan } from "@/lib/simulasi/hasil";
import { setaraTarget } from "@/lib/simulasi/saran-itp";
import { SKOR_ITP } from "@/lib/simulasi/skor-itp";
import { bacaTargetToeic } from "@/lib/simulasi/skor-toeic";
import { NAMA_VERSI } from "@/lib/simulasi/tampilan-ielts";
import { INFO_TES } from "@/lib/simulasi/tes";

import {
  BARIS_AKSI,
  Bulatan,
  JudulLayar,
  Kotak,
  Layar,
  TEBAL,
  tepiPilih,
} from "./Bagian";
import { desimal } from "./KerangkaHasil";
import { TOMBOL } from "./LayarUjian";

/** Angka di dalam batas skor ITP; selain itu null. */
const bacaTargetItp = (teks: string): number | null => {
  const n = /^\d+$/.test(teks.trim()) ? Number(teks) : NaN;
  const [min, maks] = SKOR_ITP.total;
  return n >= min && n <= maks ? n : null;
};

/** "LPDP 2026 · versi Academic" */
const teksSumber = ({ sumber, versi }: TujuanSimulasi): string =>
  sumber && versi
    ? `${sumber} · ${versi.length > 1 ? "Academic atau General" : `versi ${NAMA_VERSI[versi[0]]}`}`
    : sumber;

const Baris = ({
  tujuan,
  on,
  onPilih,
  children,
}: {
  tujuan: TujuanSimulasi;
  on: boolean;
  onPilih: () => void;
  children?: React.ReactNode;
}) => {
  const { label, target, tertulis, tiapBagian } = tujuan;
  const sumber = teksSumber(tujuan);
  return (
    <div className={tepiPilih(on)}>
      <button
        type="button"
        aria-pressed={on}
        onClick={onPilih}
        className={classNames(
          "flex min-h-16 w-full cursor-pointer items-center gap-3.5 rounded-md px-[15px] text-left focus-ring md:min-h-[60px]",
          // Baris IELTS bisa tiga baris di HP; jaraknya dari mock-nya.
          tujuan.versi ? "py-2.5" : "py-[9px]",
        )}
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
              tiapBagian
                ? "max-w-[130px] text-right leading-6"
                : "text-xl leading-[26px]",
              TEBAL,
              on && "text-accent-edge",
            )}
          >
            {tertulis ?? desimal(target)}
            {tiapBagian && " di tiap bagian"}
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
};

const VERSI: Versi[] = ["academic", "umum"];

/** Versi IELTS. Yang tidak diterima tujuannya tidak bisa dipilih. */
const PilihVersi = ({
  boleh,
  versi,
  onPilih,
}: {
  boleh: Versi[];
  versi: Versi;
  onPilih: (v: Versi) => void;
}) => {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col gap-2">
      <span id={id} className="text-sm leading-5 font-bold">
        Versi tes
      </span>
      <div className="flex gap-2">
        {VERSI.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={v === versi}
            disabled={!boleh.includes(v)}
            onClick={() => onPilih(v)}
            className={classNames(
              tepiPilih(v === versi),
              "min-h-12 flex-1 cursor-pointer text-center! text-[15px] font-bold focus-ring disabled:cursor-not-allowed disabled:bg-surface! disabled:text-ink-3!",
              v === versi && "text-accent-edge!",
            )}
          >
            {NAMA_VERSI[v]}
          </button>
        ))}
      </div>
      <span className="text-[13px] leading-[18px] text-ink-2">
        Sudah dipilihkan dari tujuanmu.
      </span>
    </div>
  );
};

interface TujuanProps {
  tes: Tes;
  awal?: TujuanTersimpan;
  /** Nama layar asalnya. */
  ke: string;
  onKembali: () => void;
  onPakai: (id: string, isi: number | null, versi?: Versi) => void;
}

// Pilih tujuan satu tes. Tujuan menentukan target skor, dan versi tesnya di
// IELTS.
const Tujuan = ({ tes, awal, ke, onKembali, onPakai }: TujuanProps) => {
  const { nama, tujuan, skor } = INFO_TES[tes];
  const [min, maks] = skor.total;
  const [id, setId] = useState(
    () => (tujuan.find((t) => t.id === awal?.id) ?? tujuan[0]).id,
  );
  const [teks, setTeks] = useState(awal?.isi ? `${awal.isi}` : "");
  const [salah, setSalah] = useState(false);
  const [dipilih, setDipilih] = useState(awal?.versi);
  const kolom = useRef<HTMLInputElement>(null);
  const idKolom = useId();

  const bacaTarget = tes === "toeic" ? bacaTargetToeic : bacaTargetItp;
  const { target, versi: boleh } = tujuan.find((t) => t.id === id)!;
  const isi = target === "isi" ? bacaTarget(teks) : null;
  const setara =
    tes === "itp" && typeof target === "number" ? setaraTarget(target) : null;
  const versi = boleh?.find((v) => v === dipilih) ?? boleh?.[0];

  const pesanSalah = () => {
    const n = teks.trim();
    if (!n) return `Isi dulu skornya, antara ${min} dan ${maks}.`;
    // Hanya TOEIC yang menolak angka di dalam batasnya.
    if (/^\d+$/.test(n) && +n >= min && +n <= maks)
      return `Skor ${nama} kelipatan 5, misalnya 600 atau 605.`;
    return `Skor ${nama} antara ${min} dan ${maks}.`;
  };

  const pakai = () => {
    if (target === "isi" && isi === null) {
      setSalah(true);
      kolom.current?.focus();
      return;
    }
    onPakai(id, isi, versi);
  };

  return (
    <Layar
      judul={nama}
      ke={ke}
      onKembali={onKembali}
      className="gap-3.5 md:gap-[22px]"
    >
      <div className="flex flex-col gap-1">
        <JudulLayar>{nama} untuk apa?</JudulLayar>
        <p className="m-0 text-ink-2">
          {boleh
            ? "Tujuan menentukan target skor dan versi tesmu. Bisa diganti kapan saja."
            : "Tujuan menentukan target skormu, soalnya tetap sama. Bisa diganti kapan saja."}
        </p>
      </div>
      <div className="grid gap-3.5 @min-[50rem]:grid-cols-[minmax(0,1fr)_320px] @min-[50rem]:items-start @min-[50rem]:gap-10">
        <div role="group" aria-label="Tujuan" className="flex flex-col gap-2">
          {tujuan.map((t) => (
            <Baris
              key={t.id}
              tujuan={t}
              on={t.id === id}
              onPilih={() => {
                setId(t.id);
                setDipilih(undefined);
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
                    autoFocus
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
                    {salah
                      ? `✕ ${pesanSalah()}`
                      : `Isi antara ${min} dan ${maks}${tes === "toeic" ? ", kelipatan 5" : ""}.`}
                  </span>
                </form>
              )}
            </Baris>
          ))}
        </div>
        <div className="flex flex-col gap-3.5">
          {boleh && versi && (
            <>
              <PilihVersi boleh={boleh} versi={versi} onPilih={setDipilih} />
              <Kotak>
                <p className="m-0 text-sm leading-[22px]">
                  Academic untuk kuliah, General Training untuk kerja atau
                  pindah negara. Yang berbeda hanya Reading dan Writing.
                </p>
              </Kotak>
            </>
          )}
          {tes === "toeic" && (
            <Kotak>
              <p className="m-0 text-sm leading-[21px]">
                Skor TOEIC berjalan dari {min} sampai {maks}: Listening{" "}
                {skor.bagian[1]} dan Reading {skor.bagian[1]}.
              </p>
            </Kotak>
          )}
          {setara && (
            <Kotak>
              <p className="m-0 text-sm leading-[22px]">
                Target {target} kira-kira sama dengan {setara.listening} benar
                di Listening, {setara.structure} di Structure, dan{" "}
                {setara.reading} di Reading.
              </p>
            </Kotak>
          )}
          {tes === "ibt" && (
            <Kotak>
              <p className="m-0 text-sm leading-[21px]">
                {CATATAN_TUJUAN_IBT.skala}
              </p>
            </Kotak>
          )}
          <div className="flex flex-col gap-2 text-[13px] leading-[18px] text-ink-2">
            <p className="m-0">
              Syarat bisa berubah. Cek lagi di situs resminya sebelum mendaftar.
            </p>
            {tes === "ibt" && <p className="m-0">{CATATAN_TUJUAN_IBT.visa}</p>}
          </div>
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

import classNames from "classnames";
import React, { useState } from "react";
import type { IconType } from "react-icons";
import {
  LuAlignLeft,
  LuBookOpen,
  LuCheck,
  LuHeadphones,
  LuMessageCircle,
  LuMic,
  LuPenLine,
} from "react-icons/lu";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import TextButton from "@/components/ui/text-button";
import { WA_ADMIN } from "@/const/kontak.constant";
import type { SemuaNilaiAi, Tes } from "@/lib/simulasi/data";
import {
  type HasilSimulasi,
  hasilTerakhir,
  skorPenuh,
  type TujuanAktif,
  ulangan,
} from "@/lib/simulasi/hasil";
import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import { aturanAi, teksBand } from "@/lib/simulasi/tampilan-ielts";
import { type IsiBagian, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import {
  bagianTes,
  INFO_TES,
  isiBagian,
  jumlahMenit,
  lamaBagian,
} from "@/lib/simulasi/tes";
import type { Mode } from "@/lib/simulasi/ujian";

import {
  BARIS_AKSI,
  Bulatan,
  JudulLayar,
  Kotak,
  Layar,
  TEBAL,
  tepiPilih,
} from "./Bagian";
import { WARNA_BAGIAN } from "./BilahWaktu";
import KartuSet from "./KartuSet";
import { desimal } from "./KerangkaHasil";
import { TOMBOL } from "./LayarUjian";

const IKON: Record<BagianTes, IconType> = {
  listening: LuHeadphones,
  structure: LuAlignLeft,
  reading: LuBookOpen,
  writing: LuPenLine,
  speaking: LuMic,
};

const BarisBagian = (b: IsiBagian) => (
  <>
    <span className="flex min-w-0 flex-1 flex-col gap-px">
      <span className={classNames("leading-[21px] md:text-[15.5px]", TEBAL)}>
        {b.nama}
      </span>
      <span className="text-[13.5px] leading-[19px] text-ink-2">{b.isi}</span>
    </span>
    <span className="flex shrink-0 flex-col items-end gap-px text-right">
      <span className="text-sm leading-[21px] font-bold md:text-[15px]">
        {lamaBagian(b)}
      </span>
      <span className="text-[13.5px] leading-[19px] text-ink-2">
        {b.soal} {b.satuan ?? "soal"}
      </span>
    </span>
  </>
);

const PilihMode = ({
  on,
  judul,
  teks,
  onPilih,
}: {
  on: boolean;
  judul: string;
  teks: string;
  onPilih: () => void;
}) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onPilih}
    className={classNames(
      tepiPilih(on),
      "flex min-h-[60px] flex-1 cursor-pointer flex-col px-3.5 py-[9px] focus-ring",
    )}
  >
    <span
      className={classNames("leading-[21px]", TEBAL, on && "text-accent-edge")}
    >
      {judul}
    </span>
    <span className="text-[13px] leading-[18px] text-ink-2">{teks}</span>
  </button>
);

/** Berlaku juga saat aplikasi tertutup, jadi disebut sebelum mulai. */
const WAKTU_BERJALAN =
  "Waktu tetap berjalan walaupun kamu keluar atau aplikasinya tertutup";

const ATURAN_TANPA_AI =
  "Writing dan Speaking tetap bisa dikerjakan. Nilai dan catatan AI-nya ada di Premium.";

interface PilihSetProps {
  tes: Tes;
  /** Id set, urut Set 1, 2, 3. */
  set: string[];
  hasil: HasilSimulasi[];
  nilaiAi: SemuaNilaiAi;
  /** Lihat BAND_AI_TERUJI dan BAND_AI_IBT_TERUJI. */
  teruji: boolean;
  /** Writing dan Speaking dinilai AI; tidak di paket Basic. */
  ai: boolean;
  tujuan: TujuanAktif;
  /** Set dan mode yang terpilih saat layar dibuka. */
  awal?: { set: string; mode: Mode };
  onKembali: () => void;
  onGanti: () => void;
  onMulai: (set: string, mode: Mode) => void;
  onHasil: (id: string) => void;
}

// Halaman set: pilih setnya, ujian penuh atau satu bagian, lalu mulai.
const PilihSet = ({
  tes,
  set,
  hasil,
  nilaiAi,
  teruji,
  ai,
  tujuan,
  awal,
  onKembali,
  onGanti,
  onMulai,
  onHasil,
}: PilihSetProps) => {
  const { nama, pemilik, lama } = INFO_TES[tes];
  const { versi } = tujuan;
  const semua = bagianTes(tes, versi);
  // Hanya tes yang punya Speaking yang dinilai AI.
  const adaSpeaking = semua.some((b) => b.id === "speaking");
  const aturan = [
    // Speaking dilanjutkan dari pertanyaan yang sedang dikerjakan (tanya.ts).
    `${WAKTU_BERJALAN}${adaSpeaking ? ", kecuali di Speaking" : ""}.`,
    ...INFO_TES[tes].aturan,
    ...(adaSpeaking ? [ai ? aturanAi(teruji) : ATURAN_TANPA_AI] : []),
  ];
  const terakhir = (id: string, mode: Mode) =>
    hasilTerakhir(hasil, id, mode, versi);
  const teksSkor = (h: HasilSimulasi) => {
    const skor = skorPenuh(h, nilaiAi[h.id], teruji);
    return skor && teksBand(skor);
  };
  const [dipilih, setDipilih] = useState(
    () => awal?.set ?? set.find((id) => !terakhir(id, "penuh")) ?? set[0],
  );
  const [penuh, setPenuh] = useState(!awal || awal.mode === "penuh");
  const [bagian, setBagian] = useState<BagianTes>(() => {
    if (awal && awal.mode !== "penuh") return awal.mode;
    return semua.find((b) => !terakhir(dipilih, b.id))?.id ?? "listening";
  });

  const mode: Mode = penuh ? "penuh" : bagian;
  const no = set.indexOf(dipilih) + 1;
  const sudah = terakhir(dipilih, mode);
  const habis = set.every((id) => terakhir(id, "penuh"));
  const dinilaiAi = bagian === "writing" || bagian === "speaking";
  const catatan = `Simulasi untuk latihan. Tidak dibuat atau disetujui oleh ${pemilik}.`;
  const yang = penuh ? `Set ${no}` : NAMA_BAGIAN[bagian].pendek;

  return (
    <Layar
      judul={nama}
      ke="Simulasi tes"
      onKembali={onKembali}
      className="gap-3.5 md:gap-6"
    >
      <div className="flex flex-col gap-1">
        <JudulLayar>Pilih set</JudulLayar>
        <div className="flex items-center gap-2">
          <p className="m-0 text-ink-2">
            {tujuan.target === null
              ? "Tanpa target"
              : `Target ${tujuan.tertulis ?? desimal(tujuan.target)}${tujuan.tiapBagian ? " di tiap bagian" : ""}`}{" "}
            · {tujuan.label}
          </p>
          <TextButton
            onClick={onGanti}
            className="-my-3 inline-flex min-h-11 shrink-0 items-center text-sm! font-semibold! whitespace-nowrap"
          >
            Ganti tujuan
          </TextButton>
        </div>
      </div>
      <div className="grid gap-3.5 @min-[50rem]:grid-cols-[minmax(0,1fr)_300px] @min-[50rem]:items-start @min-[50rem]:gap-12">
        <div className="flex min-w-0 flex-col gap-3.5 md:gap-4">
          <div
            role="group"
            aria-label="Pilih set"
            className="grid grid-cols-3 gap-2 md:gap-3"
          >
            {set.map((id, i) => {
              const h = terakhir(id, "penuh");
              return (
                <KartuSet
                  key={id}
                  no={i + 1}
                  on={id === dipilih}
                  selesai={!!h}
                  skor={h ? teksSkor(h) : null}
                  ulangan={!!h && ulangan(hasil, h)}
                  onPilih={() => setDipilih(id)}
                />
              );
            })}
          </div>
          {penuh ? (
            <>
              <ul className="m-0 list-none p-0 max-md:order-1">
                {semua.map((b) => {
                  const Ikon = IKON[b.id];
                  return (
                    <li
                      key={b.id}
                      className="flex gap-3.5 border-t border-line py-[11px] md:py-[13px]"
                    >
                      <span
                        aria-hidden
                        className={classNames(
                          "flex size-10 shrink-0 items-center justify-center rounded-md md:size-[42px]",
                          WARNA_BAGIAN[b.id],
                        )}
                      >
                        <Ikon size={20} />
                      </span>
                      <BarisBagian {...b} />
                    </li>
                  );
                })}
              </ul>
              <p className="m-0 text-xs leading-[17px] text-ink-3 max-md:hidden">
                {catatan}
              </p>
            </>
          ) : (
            <div
              role="group"
              aria-label="Bagian yang dikerjakan"
              className="flex flex-col gap-2 max-md:order-1"
            >
              <span aria-hidden className="leading-[21px] font-bold">
                Bagian yang dikerjakan
              </span>
              {semua.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={b.id === bagian}
                  onClick={() => setBagian(b.id)}
                  className={classNames(
                    tepiPilih(b.id === bagian),
                    "flex cursor-pointer items-center gap-3.5 px-[15px] py-3 focus-ring",
                  )}
                >
                  <Bulatan on={b.id === bagian} />
                  <BarisBagian {...b} />
                </button>
              ))}
            </div>
          )}
          {habis && (
            <div className="@min-[50rem]:hidden">
              <SetHabis nama={nama} />
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-3.5 md:gap-[18px]">
          {habis && (
            <div className="hidden @min-[50rem]:block">
              <SetHabis nama={nama} />
            </div>
          )}
          <ActionBar className={BARIS_AKSI}>
            <div
              role="group"
              aria-label="Cara mengerjakan"
              className="flex gap-2 @min-[50rem]:flex-col"
            >
              <PilihMode
                on={penuh}
                judul="Ujian penuh"
                teks={lama ?? `${jumlahMenit(semua)} menit`}
                onPilih={() => setPenuh(true)}
              />
              <PilihMode
                on={!penuh}
                judul="Per bagian"
                teks={
                  penuh
                    ? "Pilih satu bagian"
                    : lamaBagian(isiBagian(tes, bagian, versi))
                }
                onPilih={() => setPenuh(false)}
              />
            </div>
            <div className="flex flex-row-reverse gap-2.5 @min-[50rem]:flex-col">
              <Button
                variant="cta"
                className={classNames(
                  TOMBOL,
                  "flex-1 @min-[50rem]:flex-none",
                  sudah && "max-md:px-3!",
                )}
                onClick={() => onMulai(dipilih, mode)}
              >
                {sudah ? "Ulangi" : "Mulai"} {yang}
              </Button>
              {sudah && (
                <Button
                  className={classNames(
                    TOMBOL,
                    "flex-1 max-md:px-3! @min-[50rem]:flex-none",
                  )}
                  onClick={() => onHasil(sudah.id)}
                >
                  <span>
                    Lihat hasil
                    <span className="max-md:hidden"> {yang}</span>
                  </span>
                </Button>
              )}
            </div>
          </ActionBar>
          {!penuh && (
            <p className="m-0 text-sm leading-[21px] text-ink-2">
              Waktunya sama dengan ujian penuh.{" "}
              {bagian !== "speaking" && `${WAKTU_BERJALAN}. `}
              {dinilaiAi && !ai
                ? "Bagian ini dinilai AI, dan itu hanya ada di Premium. Kamu tetap bisa berlatih."
                : dinilaiAi && !teruji
                  ? "Hasilnya catatan AI, belum ada skornya."
                  : "Hasilnya hanya skor bagian ini, bukan skor total."}
            </p>
          )}
          {penuh && !habis && (
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-5 text-ink-2">
              {aturan.map((a) => (
                <li key={a} className="flex gap-2.5">
                  <LuCheck
                    aria-hidden
                    size={16}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-ink"
                  />
                  {a}
                </li>
              ))}
            </ul>
          )}
          {penuh && (
            <p className="m-0 text-xs leading-[17px] text-ink-3 md:hidden">
              {catatan}
            </p>
          )}
        </div>
      </div>
    </Layar>
  );
};

/** Semua set sudah selesai: set baru diminta lewat admin. */
const SetHabis = ({ nama }: { nama: string }) => (
  <Kotak>
    <h3 className={classNames("m-0 text-[15px] leading-[21px]", TEBAL)}>
      Ketiga set sudah selesai
    </h3>
    <p className="m-0 mt-1 text-sm leading-[21px] text-ink-2">
      Mau set baru? Hubungi admin. Set lama boleh diulang, dan skornya ditandai
      “ulangan” karena soalnya sudah pernah kamu lihat.
    </p>
    {WA_ADMIN && (
      <a
        href={`https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(`Halo admin, saya mau set baru untuk simulasi ${nama}.`)}`}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-[15px] font-semibold text-ink no-underline focus-ring hover:bg-paper"
      >
        <LuMessageCircle aria-hidden size={18} />
        Hubungi admin
      </a>
    )}
  </Kotak>
);

export default PilihSet;

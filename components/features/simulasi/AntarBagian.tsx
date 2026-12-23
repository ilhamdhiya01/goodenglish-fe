import classNames from "classnames";
import React from "react";
import { LuCheck } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import { waktuBagian } from "@/lib/simulasi/jadwal-itp";
import type { BagianItp, SetItp } from "@/lib/simulasi/simulasi.types";
import {
  jumlahTerjawab,
  menit,
  NAMA_BAGIAN,
  nomorBagian,
} from "@/lib/simulasi/tampilan-itp";
import { bagianUjian, type Ujian } from "@/lib/simulasi/ujian";

import LayarUjian, { BarisRincian, IsiTengah, TOMBOL } from "./LayarUjian";

const WARNA: Record<BagianItp, string> = {
  listening: "bg-listening text-on-listening",
  structure: "bg-structure text-on-structure",
  reading: "bg-reading text-on-reading",
};
const TEPI: Record<BagianItp, string> = {
  listening: "border-2 border-on-listening",
  structure: "border-2 border-on-structure",
  reading: "border-2 border-on-reading",
};

interface AntarBagianProps {
  set: SetItp;
  ujian: Ujian;
  /** Bagian yang baru ditutup. */
  tadi: BagianItp;
  berikut: BagianItp;
  onMulai: () => void;
  onKeluar: () => void;
}

// Di antara dua bagian: boleh istirahat, waktunya tidak berjalan. Bagian yang
// ditutup karena waktunya habis memakai layar yang mengatakannya; Listening
// tidak, karena memang selalu berjalan sampai waktunya habis.
const AntarBagian = ({
  set,
  ujian,
  tadi,
  berikut,
  onMulai,
  onKeluar,
}: AntarBagianProps) => {
  const urutan = bagianUjian(ujian.mode);
  const isi = (b: BagianItp) => {
    const nomor = nomorBagian(set, b);
    return {
      jumlah: nomor.length,
      terjawab: jumlahTerjawab(nomor, ujian.bagian[b]?.jawaban ?? {}),
      menit: menit(waktuBagian(set, b)),
    };
  };
  const { pendek } = NAMA_BAGIAN[tadi];
  const nanti = NAMA_BAGIAN[berikut].pendek;
  const catatan = ujian.bagian[tadi];
  const habis = tadi !== "listening" && catatan?.ditutup === catatan?.selesai;
  const aksi = (
    <>
      <Button className={classNames(TOMBOL, "flex-1")} onClick={onKeluar}>
        {habis ? "Istirahat dulu" : "Lanjut nanti"}
      </Button>
      <Button
        variant="accent"
        className={classNames(TOMBOL, "flex-1")}
        onClick={onMulai}
      >
        Mulai {nanti}
      </Button>
    </>
  );

  if (habis) {
    const seksi = `${NAMA_BAGIAN[tadi].seksi} · ${pendek}`;
    const [a, b] = [isi(tadi), isi(berikut)];
    return (
      <LayarUjian
        judulHp={seksi}
        subHp="Selesai"
        sub={seksi}
        onKeluar={onKeluar}
      >
        <IsiTengah
          className="flex flex-col items-center gap-5 pt-10 md:pt-0 md:pb-[22px]"
          aksi={aksi}
        >
          <Gegi mood="biasa" size={96} />
          <div className="flex flex-col items-center gap-1.5 text-center">
            <h1 className="m-0 text-2xl leading-[30px] font-bold max-md:font-extrabold">
              Waktu {pendek} habis
            </h1>
            <p className="m-0 text-ink-2">
              Jawabanmu sudah tersimpan. Bagian ini tidak bisa dibuka lagi.
            </p>
          </div>
          <dl className="m-0 w-full">
            <BarisRincian label="Terjawab">
              {a.terjawab} dari {a.jumlah}
            </BarisRincian>
            <BarisRincian label="Berikutnya">
              {nanti}, {b.jumlah} soal, {b.menit} menit
            </BarisRincian>
          </dl>
        </IsiTengah>
      </LayarUjian>
    );
  }

  const selesai = urutan.filter((b) => ujian.bagian[b]?.ditutup).length;
  return (
    <LayarUjian
      judulHp="Antar bagian"
      subHp={`${selesai} dari ${urutan.length} bagian selesai`}
      sub="Antar bagian"
      onKeluar={onKeluar}
    >
      <IsiTengah
        lebar="md:w-[520px]"
        className="flex flex-col gap-[18px] pt-8 md:pt-0 md:pb-[22px]"
        aksi={aksi}
      >
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 text-2xl leading-[30px] font-bold max-md:font-extrabold">
            {pendek} selesai
          </h1>
          <p className="m-0 text-ink-2">
            Boleh istirahat. Waktu {nanti} baru berjalan setelah ditekan Mulai.
          </p>
        </div>
        {/* Isinya sama dengan daftar di bawah. */}
        <div aria-hidden className="flex gap-[3px]">
          {urutan.map((b) => (
            <span
              key={b}
              style={{ flexGrow: waktuBagian(set, b) }}
              className={classNames(
                "flex h-[34px] min-w-0 basis-0 items-center justify-center overflow-hidden rounded-[4px] px-2 text-[13px] font-bold whitespace-nowrap md:justify-start md:text-xs",
                WARNA[b],
                b === berikut && TEPI[b],
              )}
            >
              <span className="max-md:hidden">
                {NAMA_BAGIAN[b].pendek}&nbsp;
              </span>
              {isi(b).menit}
            </span>
          ))}
        </div>
        <ol className="m-0 list-none p-0">
          {urutan.map((b) => {
            const { jumlah, terjawab, menit: lama } = isi(b);
            const sudah = !!ujian.bagian[b]?.ditutup;
            return (
              <li
                key={b}
                className="flex items-center gap-3.5 border-t border-line py-[13px]"
              >
                <span
                  aria-hidden
                  className={classNames(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border",
                    sudah
                      ? "border-ink-2 bg-ink-2 text-surface"
                      : b === berikut
                        ? "border-accent bg-surface"
                        : "border-line bg-surface",
                  )}
                >
                  {sudah && <LuCheck size={16} />}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="leading-[21px] font-bold max-md:font-extrabold">
                    {NAMA_BAGIAN[b].panjang}
                  </span>
                  <span className="text-[13.5px] leading-[19px] text-ink-2">
                    {sudah
                      ? `${terjawab} dari ${jumlah} terjawab`
                      : `${jumlah} soal${b === berikut ? ", berikutnya" : ""}`}
                  </span>
                </span>
                <span className="text-sm leading-5 font-semibold text-ink-2">
                  {lama} menit
                </span>
              </li>
            );
          })}
        </ol>
      </IsiTengah>
    </LayarUjian>
  );
};

export default AntarBagian;

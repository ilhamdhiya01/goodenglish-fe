import classNames from "classnames";
import React from "react";
import { LuCheck } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import type { Tes } from "@/lib/simulasi/data";
import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import {
  type IsiBagian,
  jumlahTerjawab,
  menit,
  NAMA_BAGIAN,
} from "@/lib/simulasi/tampilan-itp";
import { bagianUjian, type Ujian } from "@/lib/simulasi/ujian";

import BilahWaktu from "./BilahWaktu";
import LayarUjian, { BarisRincian, IsiTengah, TOMBOL } from "./LayarUjian";

interface AntarBagianProps {
  tes: Tes;
  /** Nomor soal satu bagian. */
  nomor: (b: BagianTes) => number[];
  /** Lama satu bagian, milidetik. */
  waktu: (b: BagianTes) => number;
  /** IELTS: jumlah dan lama bagian yang tidak dihitung per soal. */
  ket?: Partial<Record<BagianTes, IsiBagian>>;
  ujian: Ujian;
  /** Bagian yang baru ditutup. */
  tadi: BagianTes;
  berikut: BagianTes;
  onMulai: () => void;
  onKeluar: () => void;
}

// Di antara dua bagian: boleh istirahat, waktunya tidak berjalan. Bagian yang
// ditutup karena waktunya habis memakai layar yang mengatakannya; Listening
// tidak, karena memang selalu berjalan sampai waktunya habis.
const AntarBagian = ({
  tes,
  nomor,
  waktu,
  ket,
  ujian,
  tadi,
  berikut,
  onMulai,
  onKeluar,
}: AntarBagianProps) => {
  const urutan = bagianUjian(ujian.mode, tes);
  const isi = (b: BagianTes) => {
    const nos = nomor(b);
    const { satuan, soal, lama } = ket?.[b] ?? {};
    const terjawab = jumlahTerjawab(nos, ujian.bagian[b]?.jawaban ?? {});
    return {
      jumlah: satuan ? `${soal} ${satuan}` : `${nos.length} soal`,
      /** Bagian bersatuan sendiri menyebut satuannya. */
      terjawab: `${terjawab} dari ${satuan ? `${nos.length} ${satuan}` : nos.length}`,
      lama: lama ?? `${menit(waktu(b))} menit`,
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
    // "Section" hanya istilah ITP.
    const seksi =
      tes === "itp" ? `${NAMA_BAGIAN[tadi].seksi} · ${pendek}` : pendek;
    const [a, b] = [isi(tadi), isi(berikut)];
    return (
      <LayarUjian
        tes={tes}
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
            <BarisRincian label="Terjawab">{a.terjawab}</BarisRincian>
            <BarisRincian label="Berikutnya">
              {nanti}, {b.jumlah}, {b.lama}
            </BarisRincian>
          </dl>
        </IsiTengah>
      </LayarUjian>
    );
  }

  const selesai = urutan.filter((b) => ujian.bagian[b]?.ditutup).length;
  return (
    <LayarUjian
      tes={tes}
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
        <BilahWaktu
          bagian={urutan.map((b) => ({ bagian: b, ms: waktu(b) }))}
          berikut={berikut}
        />
        <ol className="m-0 list-none p-0">
          {urutan.map((b) => {
            const { jumlah, terjawab, lama } = isi(b);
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
                      ? `${terjawab} terjawab`
                      : `${jumlah}${b === berikut ? ", berikutnya" : ""}`}
                  </span>
                </span>
                <span className="text-sm leading-5 font-semibold text-ink-2">
                  {lama}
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

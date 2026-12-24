import classNames from "classnames";
import React from "react";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import type { BagianIbt, SetIbt } from "@/lib/simulasi/ibt.types";
import { waktuReadingIbt } from "@/lib/simulasi/jadwal-ibt";
import { nomorIbt } from "@/lib/simulasi/soal-ibt";
import { LAMA_DENGAR_2 } from "@/lib/simulasi/tampilan-ibt";
import {
  jumlahTerjawab,
  menit,
  NAMA_BAGIAN,
} from "@/lib/simulasi/tampilan-itp";
import type { CatatanBagian } from "@/lib/simulasi/ujian";

import { BarisUnduh } from "./CekSuara";
import type { Unduhan } from "./hooks";
import LayarUjian, { BarisRincian, IsiTengah, TOMBOL } from "./LayarUjian";

interface AntarModulProps {
  set: SetIbt;
  bagian: BagianIbt;
  catatan: CatatanBagian;
  /** Bagian sesudah ini: "Listening, 47 soal". */
  setelah?: string;
  /** Listening: tombolnya menunggu audionya lengkap, misalnya setelah reload. */
  unduhan?: Unduhan;
  onMulai: () => void;
  onKeluar: () => void;
}

// Di antara kedua modul iBT: waktunya tidak berjalan. Jalur modul 2 tidak
// disebut; jumlah soalnya sama di kedua jalur.
const AntarModul = ({
  set,
  bagian,
  catatan,
  setelah,
  unduhan,
  onMulai,
  onKeluar,
}: AntarModulProps) => {
  const nama = NAMA_BAGIAN[bagian].pendek;
  const nomor1 = nomorIbt(set[bagian].modul1);
  // Listening memang selalu berakhir di jam soal terakhirnya.
  const habis =
    bagian === "reading" && catatan.modul!.tutup1 === catatan.selesai;
  const siap = !unduhan || unduhan.status === "siap";
  return (
    <LayarUjian
      tes="ibt"
      judulHp={nama}
      subHp="Modul 1 dari 2 selesai"
      sub={nama}
      onKeluar={onKeluar}
    >
      <IsiTengah
        className="flex flex-col items-center gap-5 pt-10 md:pt-0 md:pb-[22px]"
        aksi={
          <Button
            variant="accent"
            disabled={!siap}
            onClick={onMulai}
            className={classNames(TOMBOL, "w-full")}
          >
            Mulai modul 2
          </Button>
        }
      >
        <Gegi mood={habis ? "biasa" : "senang"} size={96} />
        <div className="flex flex-col items-center gap-1.5 text-center">
          <h1 className="m-0 text-2xl leading-[30px] font-bold max-md:font-extrabold">
            {habis ? "Waktu modul 1 habis" : "Modul 1 selesai"}
          </h1>
          <p className="m-0 text-ink-2">
            {habis
              ? "Jawabanmu sudah tersimpan. Modul 1 tidak bisa dibuka lagi."
              : "Modul 2 menyesuaikan hasil modul 1. Modul 1 tidak bisa dibuka lagi."}
          </p>
        </div>
        <div className="w-full">
          <dl className="m-0">
            {habis && (
              <BarisRincian label="Terjawab">
                {jumlahTerjawab(nomor1, catatan.jawaban)} dari {nomor1.length}
              </BarisRincian>
            )}
            <BarisRincian label="Modul 2">
              {nomorIbt(set[bagian].mudah).length} soal,{" "}
              {bagian === "reading"
                ? `${menit(waktuReadingIbt(set, 2))} menit`
                : LAMA_DENGAR_2}
            </BarisRincian>
            {setelah && (
              <BarisRincian label="Setelah itu">{setelah}</BarisRincian>
            )}
          </dl>
          {unduhan && !siap && (
            <ul aria-live="polite" className="m-0 list-none p-0">
              <BarisUnduh unduhan={unduhan} />
            </ul>
          )}
        </div>
      </IsiTengah>
    </LayarUjian>
  );
};

export default AntarModul;

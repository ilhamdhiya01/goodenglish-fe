import classNames from "classnames";
import React, { useState } from "react";
import { LuChevronLeft, LuLayoutGrid } from "react-icons/lu";

import Button from "@/components/ui/button";
import type { SetItp } from "@/lib/simulasi/simulasi.types";
import {
  jumlahTerjawab,
  kosongPertama,
  lamaKasar,
  NAMA_BAGIAN,
  nomorBagian,
} from "@/lib/simulasi/tampilan-itp";
import type { CatatanBagian, Pilihan } from "@/lib/simulasi/ujian";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import BacaanSoal from "./BacaanSoal";
import { BarisNomor, LembarNomor } from "./DaftarNomor";
import { useDetak } from "./hooks";
import KalimatSoal from "./KalimatSoal";
import LayarUjian, { TOMBOL } from "./LayarUjian";

interface BagianSoalProps {
  set: SetItp;
  bagian: "structure" | "reading";
  catatan: CatatanBagian;
  sisa: number;
  onKeluar: () => void;
}

// Structure dan Reading: satu soal per layar, bebas maju mundur di dalam
// bagiannya. Next di soal terakhir menanyakan dulu sebelum bagiannya ditutup.
const BagianSoal = ({
  set,
  bagian,
  catatan,
  sisa,
  onKeluar,
}: BagianSoalProps) => {
  const { jawaban } = catatan;
  const nomor = nomorBagian(set, bagian);
  const [i, setI] = useState(() => kosongPertama(nomor, jawaban));
  const [lembar, setLembar] = useState(false);
  useDetak(true);

  const no = nomor[i];
  const nama = NAMA_BAGIAN[bagian];
  const jawab = (p: Pilihan) =>
    useSimulasiStore.getState().jawab(bagian, no, p);

  const selesaikan = async () => {
    const kosong = nomor.length - jumlahTerjawab(nomor, jawaban);
    const ya = await confirmDialog({
      title: `Selesaikan ${nama.pendek}?`,
      message: `${kosong ? `${kosong} soal belum dijawab` : "Semua soal sudah dijawab"} dan waktumu masih ${lamaKasar(sisa)}. Setelah selesai, bagian ini tidak bisa dibuka lagi.`,
      confirmLabel: "Selesaikan",
      cancelLabel: "Periksa lagi",
    });
    if (ya) useSimulasiStore.getState().selesaikan(bagian);
  };

  const ke = set.reading.findIndex((b) => b.soal.some((s) => s.no === no));
  const kalimat = set.structure[i];
  const written = bagian === "structure" && kalimat.tipe === "salah";
  const kepala =
    bagian === "reading"
      ? {
          judulHp: "Section 3 · Reading",
          subHp: `Passage ${ke + 1} of ${set.reading.length}`,
          sub: "Section 3 · Reading",
        }
      : written
        ? {
            judulHp: "Written Expression",
            subHp: "Structure",
            sub: "Section 2 · Written Expression",
          }
        : {
            judulHp: "Structure",
            subHp: nama.panjang,
            sub: "Section 2 · Structure",
          };

  return (
    <LayarUjian {...kepala} sisa={sisa} inggris onKeluar={onKeluar}>
      {bagian === "reading" ? (
        <BacaanSoal
          bacaan={set.reading[ke]}
          soal={set.reading[ke].soal.find((s) => s.no === no)!}
          nilai={jawaban[no]}
          onJawab={jawab}
        />
      ) : (
        <KalimatSoal
          key={no}
          soal={kalimat}
          nilai={jawaban[no]}
          onJawab={jawab}
        />
      )}
      <span role="status" className="sr-only">
        Question {no} of {nomor.length}
      </span>
      <footer className="flex shrink-0 items-center gap-2.5 border-t border-line bg-surface px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] md:h-[72px] md:gap-3 md:px-6 md:py-0">
        <Button
          aria-label={`Question list, ${no} of ${nomor.length}`}
          onClick={() => setLembar(true)}
          className={classNames(TOMBOL, "tabular-nums md:hidden")}
        >
          <LuLayoutGrid aria-hidden size={16} />
          {no} / {nomor.length}
        </Button>
        <BarisNomor nomor={nomor} kini={no} jawaban={jawaban} onPilih={setI} />
        <Button
          aria-label="Back"
          disabled={i === 0}
          onClick={() => setI(i - 1)}
          className={classNames(
            TOMBOL,
            "max-md:ml-auto max-md:w-[52px] max-md:px-0!",
          )}
        >
          <LuChevronLeft aria-hidden size={20} className="md:hidden" />
          <span className="max-md:hidden">Back</span>
        </Button>
        <Button
          variant="accent"
          onClick={() =>
            i + 1 < nomor.length ? setI(i + 1) : void selesaikan()
          }
          className={TOMBOL}
        >
          Next
        </Button>
      </footer>
      {lembar && (
        <LembarNomor
          judul={nama.panjang}
          nomor={nomor}
          kini={no}
          jawaban={jawaban}
          onPilih={setI}
          onTutup={() => setLembar(false)}
        />
      )}
    </LayarUjian>
  );
};

export default BagianSoal;

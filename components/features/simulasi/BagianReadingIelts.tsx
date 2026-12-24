import React, { useRef, useState } from "react";

import type { Versi } from "@/lib/simulasi/data";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import {
  nomorKelompok,
  nomorPart,
  partReading,
} from "@/lib/simulasi/soal-ielts";
import {
  ISI_BAGIAN_IELTS,
  judulNomor,
  petunjukPart,
  ringkasPerintah,
  teksJawaban,
} from "@/lib/simulasi/tampilan-ielts";
import { jumlahTerjawab, kosongPertama } from "@/lib/simulasi/tampilan-itp";
import { type CatatanBagian, sisaWaktu } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import BelahSoal from "./BelahSoal";
import { useDetak } from "./hooks";
import LayarUjian from "./LayarUjian";
import NavIelts from "./NavIelts";
import SoalIelts from "./SoalIelts";
import { tanyaSelesai } from "./tanya";
import TeksIelts from "./TeksIelts";
import TinjauIelts from "./TinjauIelts";
import { useSoalTerbuka } from "./useSoalTerbuka";

/** Warna timer berubah selama ini sebelum waktunya habis. */
const HAMPIR = 10 * 60_000;

interface BagianReadingIeltsProps {
  set: SetIelts;
  versi: Versi;
  catatan: CatatanBagian;
  onKeluar: () => void;
}

// Reading: teks satu part dan semua soalnya, bebas pindah part. Teksnya bisa
// disorot dan diberi catatan.
const BagianReadingIelts = ({
  set,
  versi,
  catatan,
  onKeluar,
}: BagianReadingIeltsProps) => {
  const { jawaban, sorotan = {} } = catatan;
  const semua = partReading(set, versi);
  const nomor = semua.flatMap(nomorPart);
  const { no, kotak, buka, tandai } = useSoalTerbuka(
    nomor[kosongPertama(nomor, jawaban)],
  );
  const [tinjau, setTinjau] = useState(false);
  /** Letak gulir teks tiap part, supaya tidak mulai dari atas lagi. */
  const letak = useRef<Record<number, number>>({});
  useDetak(true);
  const sisa = (now: number) => sisaWaktu(catatan, now);

  const { nama } = ISI_BAGIAN_IELTS[versi].reading;
  const layar = {
    tes: "ielts" as const,
    judulHp: nama,
    sub: nama,
    sisa,
    hampirHabis: HAMPIR,
    inggris: true,
    onKeluar,
  };

  if (tinjau) {
    const selesaikan = async () => {
      const kosong = nomor.length - jumlahTerjawab(nomor, jawaban);
      if (await tanyaSelesai("reading", kosong, sisaWaktu(catatan), false))
        useSimulasiStore.getState().selesaikan("reading");
    };
    return (
      <LayarUjian key="tinjau" {...layar} subHp="Review">
        <TinjauIelts
          bagian="Reading"
          part={semua}
          jawaban={jawaban}
          kini={no}
          onBuka={(n) => {
            setTinjau(false);
            buka(n, true);
          }}
          onSelesai={() => void selesaikan()}
        />
      </LayarUjian>
    );
  }

  const iPart = semua.findIndex((p) => nomorPart(p).includes(no));
  const part = semua[iPart];
  const k = part.kelompok.find((x) => nomorKelompok(x).includes(no))!;
  const teks = part.teks[k.teks ?? 0];
  const ringkas = ringkasPerintah(k, teks);
  const isi = teksJawaban(k, jawaban[no]);

  return (
    <LayarUjian
      key="soal"
      {...layar}
      subHp={`Question ${no} of ${nomor.length}`}
      petunjuk={{ part: `Part ${iPart + 1}`, teks: petunjukPart(part) }}
    >
      <h1 className="sr-only">
        {nama}, Part {iPart + 1}
      </h1>
      <BelahSoal
        no={no}
        awal={iPart}
        label={{
          buka: `${judulNomor(nomorKelompok(k))}${ringkas && ` · ${ringkas}`}`,
          tutup: `Question ${no}${isi && ` · your answer: ${isi}`}`,
        }}
        kelasTeks="bg-surface px-5 pt-4 pb-5 md:pr-8 lg:w-[660px]!"
        kelasSoal="min-w-0"
        teks={
          <TeksIelts
            part={iPart + 1}
            teks={part.teks}
            aktif={k.teks ?? 0}
            sorotan={sorotan}
            letak={letak}
          />
        }
      >
        <div ref={kotak} className="flex flex-col md:gap-10">
          {part.kelompok.map((x, i) => (
            <SoalIelts
              key={`${iPart}-${i}`}
              k={x}
              bagian="reading"
              teks={part.teks[x.teks ?? 0]}
              kini={no}
              jawaban={jawaban}
              onJawab={(n, j) =>
                useSimulasiStore.getState().jawab("reading", n, j)
              }
              onBuka={tandai}
            />
          ))}
        </div>
      </BelahSoal>
      <NavIelts
        part={semua}
        kini={no}
        jawaban={jawaban}
        onBuka={buka}
        onTinjau={() => setTinjau(true)}
      />
    </LayarUjian>
  );
};

export default BagianReadingIelts;

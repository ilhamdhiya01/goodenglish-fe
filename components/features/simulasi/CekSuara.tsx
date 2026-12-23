import classNames from "classnames";
import React from "react";
import {
  LuCheck,
  LuCircleAlert,
  LuHeadphones,
  LuPlay,
  LuSquare,
  LuVolume1,
} from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import ProgressBar from "@/components/ui/progress-bar";
import type { Tes } from "@/lib/simulasi/data";
import { teksUnduh } from "@/lib/simulasi/unduh-audio";

import type { Unduhan } from "./hooks";
import LayarUjian, { IsiTengah, JUDUL_LISTENING, TOMBOL } from "./LayarUjian";

export const KECIL = "px-3.5! max-md:min-h-11 max-md:font-extrabold";

/** Satu baris pemeriksaan sebelum mulai. */
export const Baris = ({
  ikon,
  bahaya,
  judul,
  teks,
  children,
}: {
  ikon: React.ReactNode;
  bahaya?: boolean;
  judul: string;
  teks: string;
  children?: React.ReactNode;
}) => (
  <li className="flex items-center gap-3.5 border-t border-line py-3.5">
    <span className={bahaya ? "text-bad" : "text-accent"}>{ikon}</span>
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="leading-[21px] font-bold max-md:font-extrabold">
        {judul}
      </span>
      <span className="text-[13.5px] leading-[19px] text-ink-2">{teks}</span>
    </span>
    {children}
  </li>
);

/** Baris unduhan: berjalan, gagal, atau sudah tersimpan. */
export const BarisUnduh = ({ unduhan }: { unduhan: Unduhan }) => {
  const { status, masuk, total, pct, cobaLagi } = unduhan;
  const ukuran = teksUnduh(masuk, total);
  if (status === "siap")
    return (
      <Baris
        ikon={<LuCheck aria-hidden size={22} />}
        judul="Audio sudah tersimpan"
        teks="Koneksi putus tidak menghentikan ujian."
      />
    );
  if (status === "gagal")
    return (
      <Baris
        bahaya
        ikon={<LuCircleAlert aria-hidden size={22} />}
        judul="Audio belum terunduh"
        teks={`Koneksinya terputus${ukuran && ` di ${ukuran}`}.`}
      >
        <Button size="sm" className={KECIL} onClick={cobaLagi}>
          Coba lagi
        </Button>
      </Baris>
    );
  return (
    <li className="flex flex-col gap-2 border-t border-line py-3.5">
      <span className="flex items-center gap-3.5">
        <span className="flex-1 leading-[21px] font-bold max-md:font-extrabold">
          Mengunduh audio
        </span>
        <span className="text-sm leading-5 font-semibold text-ink-2 tabular-nums">
          {ukuran}
        </span>
      </span>
      <ProgressBar pct={pct} name="Audio terunduh" />
    </li>
  );
};

interface CekSuaraProps {
  tes: Tes;
  /** "50 soal, 35 menit" */
  ringkas: string;
  unduhan: Unduhan;
  contohJalan: boolean;
  onContoh: () => void;
  onMulai: () => void;
  onKeluar: () => void;
}

// Sebelum Listening: coba suaranya sambil audionya diunduh. Waktu ujian baru
// berjalan setelah "Mulai Listening".
const CekSuara = ({
  tes,
  ringkas,
  unduhan,
  contohJalan,
  onContoh,
  onMulai,
  onKeluar,
}: CekSuaraProps) => (
  <LayarUjian
    tes={tes}
    judulHp={JUDUL_LISTENING[tes]}
    subHp={ringkas}
    sub={JUDUL_LISTENING[tes]}
    onKeluar={onKeluar}
  >
    <IsiTengah
      className="flex flex-col items-center gap-5 pt-9 md:pt-0 md:pb-5"
      aksi={
        <Button
          variant="accent"
          disabled={unduhan.status !== "siap"}
          onClick={onMulai}
          className={classNames(TOMBOL, "w-full")}
        >
          Mulai Listening
        </Button>
      }
    >
      <Gegi
        mood={unduhan.status === "gagal" ? "sedih" : "menyimak"}
        size={96}
      />
      <div className="flex flex-col items-center gap-1.5 text-center">
        <h1 className="m-0 text-2xl leading-[30px] font-bold max-md:font-extrabold">
          Cek suara dulu
        </h1>
        <p className="m-0 text-ink-2">
          Waktu belum berjalan. Setelah mulai, audio tidak bisa diulang.
        </p>
      </div>
      <ul aria-live="polite" className="m-0 w-full list-none p-0">
        <Baris
          ikon={<LuVolume1 aria-hidden size={22} />}
          judul="Putar contoh suara"
          teks="Atur volume sampai jelas."
        >
          <Button size="sm" className={KECIL} onClick={onContoh}>
            {contohJalan ? (
              <LuSquare aria-hidden size={15} />
            ) : (
              <LuPlay aria-hidden size={15} />
            )}
            {contohJalan ? "Berhenti" : "Putar"}
          </Button>
        </Baris>
        <Baris
          ikon={<LuHeadphones aria-hidden size={22} />}
          judul="Pakai earphone kalau ada"
          teks="Supaya suaranya lebih jelas."
        />
        <BarisUnduh unduhan={unduhan} />
      </ul>
    </IsiTengah>
  </LayarUjian>
);

export default CekSuara;

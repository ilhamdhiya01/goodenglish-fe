import React from "react";

import TextButton from "@/components/ui/text-button";
import { accessErrorText } from "@/const/access.constant";
import type { HasilSimulasi } from "@/lib/simulasi/data";
import { NAMA_TUGAS_AI, tidakDijawab } from "@/lib/simulasi/penilaian";

import type { TugasDinilai } from "./usePenilaian";

/** Keadaan penilaian satu tugas; null kalau catatannya sudah ada. */
const teksKabar = (
  h: HasilSimulasi,
  { tugas, nilai, status }: TugasDinilai,
): string | null => {
  // Writing yang kosong tetap dinilai (band 0), tetapi tidak ada catatannya.
  if (tidakDijawab(h, tugas) || status?.jenis === "kosong")
    return "Tidak dijawab, jadi tidak ada catatan AI.";
  if (nilai) return null;
  if (status?.jenis === "tanpa-ai")
    return "Nilai dan catatan AI ada di Premium.";
  if (status?.jenis === "tanpa-rekaman")
    return "Rekamanmu tidak ada di perangkat ini, jadi belum bisa dinilai. Buka hasil ini di perangkat yang kamu pakai saat ujian.";
  if (status?.jenis === "gagal")
    return status.kode === "ai_quota_exceeded"
      ? "Jatah AI hari ini sudah habis, jadi belum dinilai. Coba lagi besok, ya."
      : `Belum berhasil dinilai. ${accessErrorText(status.kode)}`;
  return "Sedang dinilai AI. Kamu boleh membuka halaman lain dulu.";
};

/** Kabar penilaian AI di hasil dan di catatan AI. Nama tugasnya disebut
 * kalau keadaannya berbeda. */
const KabarNilai = ({
  hasil,
  penilaian,
}: {
  hasil: HasilSimulasi;
  penilaian: TugasDinilai[];
}) => {
  const semua = penilaian.map((t) => ({ t, teks: teksKabar(hasil, t) }));
  const kosong = (t: TugasDinilai) => tidakDijawab(hasil, t.tugas);
  // Di iBT Writing juga berisi Build a Sentence, jadi yang kosong disebut.
  const sama =
    semua.every((x) => x.teks === semua[0].teks) &&
    !(hasil.tes === "ibt" && penilaian.length > 1 && penilaian.every(kosong));
  // Writing yang kosong tetap perlu dinilai supaya band-nya 0, jadi ikut dikirim
  // lagi bersama yang lain; tombolnya sendiri hanya membingungkan.
  const gagal = (t: TugasDinilai) => t.status?.jenis === "gagal";
  const cobaLagi = (t: TugasDinilai) =>
    penilaian
      .filter((x) => gagal(x) && (sama || x === t || kosong(x)))
      .forEach((x) => x.cobaLagi());
  const kabar = (sama ? semua.slice(0, 1) : semua).filter((x) => x.teks);
  return (
    <div
      role="status"
      className="flex flex-col gap-1 text-sm leading-[21px] text-ink-2 empty:hidden"
    >
      {kabar.map(({ t, teks }) => (
        <div key={t.tugas}>
          {!sama && <b className="text-ink">{NAMA_TUGAS_AI[t.tugas]}: </b>}
          {teks}{" "}
          {gagal(t) && !kosong(t) && (
            <TextButton
              className="relative text-sm! after:absolute after:-inset-3"
              onClick={() => cobaLagi(t)}
            >
              Coba lagi
              {!sama && (
                <span className="sr-only"> untuk {NAMA_TUGAS_AI[t.tugas]}</span>
              )}
            </TextButton>
          )}
        </div>
      ))}
    </div>
  );
};

export default KabarNilai;

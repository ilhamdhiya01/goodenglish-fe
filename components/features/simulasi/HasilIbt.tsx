import React from "react";

import type { HasilSimulasi, SemuaTugasAi } from "@/lib/simulasi/data";
import type { TujuanAktif } from "@/lib/simulasi/hasil";
import type { SetIbt } from "@/lib/simulasi/ibt.types";
import type { BagianAi } from "@/lib/simulasi/ielts.types";
import { hitungKata } from "@/lib/simulasi/ketik";
import {
  type NilaiAiIbt,
  nilaiJawabanIbt,
  nilaiTugasIbt,
} from "@/lib/simulasi/nilai-ibt";
import { tulisanTugas } from "@/lib/simulasi/penilaian";
import { ringkasanIbt } from "@/lib/simulasi/saran-ibt";
import { barisNilai } from "@/lib/simulasi/saran-itp";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { JUDUL_TUGAS_IBT, NAMA_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import { aturanAi, teksBand } from "@/lib/simulasi/tampilan-ielts";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { INFO_TES } from "@/lib/simulasi/tes";
import { NOMOR_TULIS, soalBicaraIbt } from "@/lib/simulasi/tulis-bicara-ibt";

import {
  BarisAi,
  bisaDibuka,
  labelBuka,
  sebabTanpaSkor,
  TANPA_NILAI,
  tanpaAi,
  TanpaSkor,
  teksSaran,
} from "./HasilAi";
import KerangkaHasil, {
  BarisHasil,
  BilahSkor,
  KELAS_SKOR,
  rata,
  teksRinci,
} from "./KerangkaHasil";
import type { TugasDinilai } from "./usePenilaian";

const BATAS = INFO_TES.ibt.skor.total;
/** Panjang bilah band di tengah rentangnya. */
const persenBand = (r: Rentang | null) =>
  r
    ? (((r[0] + r[1]) / 2 - BATAS[0]) / (BATAS[1] - BATAS[0])) * 100
    : undefined;

/** "Academic Talk" → "Talk" */
const PENDEK = Object.fromEntries(
  Object.values(NAMA_TUGAS_IBT).map((t) => [t.nama, t.pendek]),
);

interface HasilIbtProps {
  set: SetIbt;
  /** Nomor set, 1–3. */
  no: number;
  hasil: HasilSimulasi;
  ulangan: boolean;
  target: TujuanAktif["target"];
  penilaian: TugasDinilai[];
  /** Lihat BAND_AI_IBT_TERUJI. */
  teruji: boolean;
  ke: string;
  lanjut: { label: string; onClick: () => void };
  onBahas: () => void;
  /** Membuka catatan AI satu tugas. */
  onNilai: (tugas: SemuaTugasAi) => void;
  onKembali: () => void;
}

// Hasil TOEFL iBT. Reading dan Listening langsung ada, dengan jalur modul 2-nya.
// Writing dan Speaking menyusul dari penilai AI, dan angkanya baru tampil
// setelah penilainya teruji; jumlah benar Build a Sentence selalu tampil.
const HasilIbt = ({
  set,
  no,
  hasil,
  ulangan,
  target,
  penilaian,
  teruji,
  ke,
  lanjut,
  onBahas,
  onNilai,
  onKembali,
}: HasilIbtProps) => {
  const { mode } = hasil;
  const penuh = mode === "penuh";
  const nilaiAi: NilaiAiIbt = Object.fromEntries(
    penilaian.flatMap((t) => (t.nilai ? [[t.tugas, t.nilai]] : [])),
  );
  const nilai = nilaiJawabanIbt(
    set,
    mode,
    hasil.jawaban,
    hasil.jalur ?? {},
    target,
    nilaiAi,
    teruji,
  );
  const { kalimat, saran, sorot } = ringkasanIbt(nilai, penuh, target);
  const { email, discussion, ulang, wawancara } = nilaiTugasIbt(
    nilaiAi,
    teruji,
  );
  const nama = penuh ? "" : NAMA_BAGIAN[mode].pendek;
  const susun = nilai.ai.find((n) => n.susun)?.susun;

  /** Speaking tampil sama di ujian penuh dan di mode per bagian. */
  const barisAi = (bagian: BagianAi, skor: Rentang | null) => {
    const speaking = bagian === "speaking";
    return (
      <BarisAi
        key={bagian}
        hasil={hasil}
        tugas={penilaian.filter(
          (t) => (t.tugas === "speaking-ibt") === speaking,
        )}
        onNilai={onNilai}
        nama={NAMA_BAGIAN[bagian].pendek}
        ket={`${speaking ? soalBicaraIbt(set).length : NOMOR_TULIS.length} soal`}
        kanan={skor ? teksBand(skor) : undefined}
        persen={persenBand(skor)}
        rinci={
          speaking
            ? ulang === null || wawancara === null
              ? undefined
              : `Listen and Repeat ${rata(ulang)}/5 · Interview ${rata(wawancara)}/5, rata-rata`
            : [
                `Build a Sentence ${susun!.benar}/${susun!.jumlah}`,
                ...(email === null ? [] : [`Email ${email}/5`]),
                ...(discussion === null ? [] : [`Discussion ${discussion}/5`]),
              ].join(" · ")
        }
      />
    );
  };

  const baris = () => {
    if (penuh)
      return [
        ...nilai.bagian.map((n) => (
          <BarisHasil
            key={n.bagian}
            nama={NAMA_BAGIAN[n.bagian].pendek}
            ket={`${n.benar} dari ${n.jumlah}, jalur ${n.jalur}`}
            kanan={teksBand(n.skor)}
            persen={(n.benar / n.jumlah) * 100}
            rinci={teksRinci(
              barisNilai(n).map((b) => ({ ...b, nama: PENDEK[b.nama] })),
            )}
            sorot={sorot === n.bagian}
          />
        )),
        ...nilai.ai.map((n) => barisAi(n.bagian, n.skor)),
      ];
    if (mode === "speaking") return barisAi(mode, nilai.skor);
    const hitungan = susun
      ? [{ nama: JUDUL_TUGAS_IBT.susun, ...susun, rinci: [] }]
      : barisNilai(nilai.bagian[0]);
    return [
      ...hitungan.map((b) => (
        <BarisHasil
          key={b.nama}
          nama={b.nama}
          ket={`${b.benar} dari ${b.jumlah} benar`}
          kanan={`${Math.round((b.benar / b.jumlah) * 100)}%`}
          persen={(b.benar / b.jumlah) * 100}
          rinci={teksRinci(b.rinci) || undefined}
          sorot={sorot === b.nama}
        />
      )),
      ...penilaian.map((t) => {
        const angka = t.tugas === "email" ? email : discussion;
        return (
          <BarisAi
            key={t.tugas}
            hasil={hasil}
            tugas={[t]}
            onNilai={onNilai}
            nama={JUDUL_TUGAS_IBT[t.tugas === "email" ? "email" : "diskusi"]}
            ket={`${hitungKata(tulisanTugas(hasil, t.tugas) ?? "")} kata`}
            kanan={angka === null ? undefined : `${angka}/5`}
            persen={angka === null ? undefined : angka * 20}
          />
        );
      }),
    ];
  };

  const catatan = () => {
    const tabel = "Tabel skor iBT tidak diterbitkan, jadi";
    if (penuh && tanpaAi(penilaian)) return `${tabel} rentangnya kasar.`;
    if (penuh)
      return `${tabel} Reading dan Listening memakai rentang kasar. ${teruji ? "Writing dan Speaking dinilai AI." : aturanAi(teruji)}`;
    const total = teruji ? "Band total hanya keluar di ujian penuh. " : "";
    if (nilai.bagian.length) return `${total}${tabel} rentangnya kasar.`;
    if (tanpaAi(penilaian)) return TANPA_NILAI;
    return teruji
      ? `${total}Dinilai AI memakai rubrik resmi ETS, bukan skor resmi.`
      : "Catatan AI memakai rubrik resmi ETS, tetapi bukan penilaian resmi.";
  };

  const buka = bisaDibuka(hasil, penilaian);
  const ekor = `Set ${no}${ulangan ? " · Ulangan" : ""}`;
  return (
    <KerangkaHasil
      judul="Hasil TOEFL iBT"
      ke={ke}
      atas={
        nilai.skor
          ? penuh
            ? `Perkiraan skor ${ekor}`
            : `Perkiraan band ${nama}, ${ekor}`
          : `Hasil ${nama && `${nama}, `}${ekor}`
      }
      skor={
        nilai.skor ? (
          <h2 className={KELAS_SKOR}>{teksBand(nilai.skor)}</h2>
        ) : (
          <TanpaSkor
            judul={`${penuh ? "Skor total" : `Band ${nama}`} belum tersedia`}
            teks={sebabTanpaSkor(hasil, penilaian, teruji)}
          />
        )
      }
      kalimat={kalimat}
      bilah={
        nilai.skor && (
          <BilahSkor
            skor={nilai.skor}
            patokan={target}
            batas={BATAS}
            teks={teksBand}
          />
        )
      }
      lanjut={lanjut}
      utama={
        // Speaking tidak punya pembahasan per soal.
        mode !== "speaking"
          ? { label: "Lihat pembahasan", onClick: onBahas }
          : buka && {
              label: labelBuka(buka),
              onClick: () => onNilai(buka.tugas),
            }
      }
      catatan={catatan()}
      rinci={
        penuh
          ? "Per bagian"
          : nilai.bagian.length
            ? "Per jenis soal"
            : mode === "writing"
              ? "Per tugas"
              : "Catatan AI"
      }
      baris={baris()}
      saran={teksSaran(saran)}
      onKembali={onKembali}
    />
  );
};

export default HasilIbt;

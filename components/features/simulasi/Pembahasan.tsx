import classNames from "classnames";
import React, { useState } from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Pill from "@/components/ui/pill";
import {
  alasanBahasIbt,
  kunciBahasIbt,
  type SoalBahasIbt,
} from "@/lib/simulasi/bahas-ibt";
import {
  alasanBahas,
  kunciBahas,
  type SoalBahasIelts,
} from "@/lib/simulasi/bahas-ielts";
import { salah, type SoalBahas } from "@/lib/simulasi/bahas-itp";
import type { SoalBahasToeic } from "@/lib/simulasi/bahas-toeic";
import type { SoalSalah } from "@/lib/simulasi/simulasi.types";
import { HURUF, pecahKalimat, sorotKata } from "@/lib/simulasi/tampilan-itp";
import { alamatAudio } from "@/lib/simulasi/unduh-audio";

import { ParagrafAlir } from "./BacaanSoal";
import { BARIS_AKSI, JudulLayar, Layar, TEBAL } from "./Bagian";
import {
  JawabanPilihan,
  KALIMAT,
  KalimatKosong,
  KotakGulir,
  Naskah,
} from "./BahanBahas";
import BahanIbt, { JawabanIbt } from "./BahanIbt";
import BahanIelts from "./BahanIelts";
import BahanToeic from "./BahanToeic";
import DengarkanLagi from "./DengarkanLagi";
import JawabanIelts, { BuktiIelts } from "./JawabanIelts";
import { TOMBOL } from "./LayarUjian";

/** Kalimat Written Expression dengan huruf di bawah tiap bagian bergaris. */
const KalimatSalah = ({ soal }: { soal: SoalSalah }) => (
  <p lang="en" className={classNames(KALIMAT, "leading-[2.4]!")}>
    {pecahKalimat(soal.kalimat).map(({ teks, pilihan }, i) =>
      pilihan === null ? (
        <React.Fragment key={i}>{teks}</React.Fragment>
      ) : (
        <span key={i} className="relative inline-block leading-[1.35]">
          <span
            className={classNames(
              "border-b-2",
              pilihan === soal.kunci ? "border-bad text-bad" : "border-ink",
            )}
          >
            {teks}
          </span>
          <span
            aria-hidden
            className={classNames(
              "absolute inset-x-0 top-full text-center text-xs leading-4 font-bold",
              pilihan === soal.kunci ? "text-bad" : "text-ink-2",
            )}
          >
            {HURUF[pilihan]}
          </span>
        </span>
      ),
    )}
  </p>
);

/** Bahan soal: audio dan naskah, kalimat, atau bacaan dengan pertanyaannya. */
const Bahan = ({ set, s }: { set: string; s: SoalBahas }) => {
  if (s.bagian === "listening")
    return (
      <>
        <DengarkanLagi
          alamat={[s.rekaman.audio, s.soal.audio].map((a) =>
            alamatAudio(set, a),
          )}
        />
        <Naskah naskah={s.rekaman.naskah} tanya={s.soal.tanya} />
      </>
    );
  if (s.bagian === "reading")
    return (
      <>
        <KotakGulir className="border border-line bg-surface px-4 pt-3.5 text-[15px] leading-6">
          <ParagrafAlir
            paragraf={s.bacaan.paragraf}
            sorot={sorotKata(s.bacaan, s.soal.tanya)}
          />
        </KotakGulir>
        <p lang="en" className={classNames("m-0 text-base leading-6", TEBAL)}>
          {s.soal.tanyaHp ?? s.soal.tanya}
        </p>
      </>
    );
  if (s.soal.tipe === "salah") return <KalimatSalah soal={s.soal} />;
  return <KalimatKosong kalimat={s.soal.kalimat} />;
};

type Soal = SoalBahas | SoalBahasToeic | SoalBahasIelts | SoalBahasIbt;

/** Yang dibutuhkan halaman ini dari satu soal tes mana pun. */
const ringkas = (
  s: Soal,
): {
  /** Dua di "pilih dua" IELTS. */
  nomor: number[];
  /** Berapa nomornya yang salah atau tidak dijawab. */
  salah: number;
  kosong: boolean;
  kunci: string;
  bahas: string;
} => {
  if ("tugas" in s)
    return {
      nomor: [s.no],
      salah: s.benar ? 0 : 1,
      kosong: s.jawab === undefined,
      kunci: kunciBahasIbt(s),
      bahas: alasanBahasIbt(s),
    };
  if ("nomor" in s)
    return {
      nomor: s.nomor,
      salah: s.salah,
      kosong: s.jawab.every((j) => j === undefined),
      kunci: kunciBahas(s),
      bahas: alasanBahas(s).bahas,
    };
  return {
    nomor: [s.soal.no],
    salah: salah(s) ? 1 : 0,
    kosong: s.jawab === undefined,
    kunci: HURUF[s.soal.kunci],
    bahas: s.soal.bahas,
  };
};

const BahanSoal = ({ set, s }: { set: string; s: Soal }) => {
  if ("tugas" in s) return <BahanIbt set={set} s={s} />;
  if ("nomor" in s) return <BahanIelts set={set} s={s} />;
  if ("part" in s) return <BahanToeic set={set} s={s} />;
  return <Bahan set={set} s={s} />;
};

const Jawaban = ({ s }: { s: Soal }) => {
  if ("tugas" in s) return <JawabanIbt s={s} />;
  if ("nomor" in s) return <JawabanIelts s={s} />;
  const { soal } = s;
  return (
    <JawabanPilihan
      pilihan={s.pilihan}
      kunci={soal.kunci}
      jawab={s.jawab}
      kenapaSalah={"kenapaSalah" in soal ? soal.kenapaSalah : undefined}
      perbaikan={"betul" in soal ? soal.betul : undefined}
    />
  );
};

interface PembahasanProps {
  /** Kepala layar di HP. */
  judul: string;
  /** Id setnya, untuk alamat audio. */
  set: string;
  no: number;
  soal: Soal[];
  onKembali: () => void;
}

// Pembahasan per soal: bahannya, jawabannya dengan kuncinya, dan alasannya.
const Pembahasan = ({ judul, set, no, soal, onKembali }: PembahasanProps) => {
  const yangSalah = soal.filter((x) => ringkas(x).salah);
  const [hanyaSalah, setHanyaSalah] = useState(yangSalah.length > 0);
  const [ke, setKe] = useState(0);
  const daftar = hanyaSalah ? yangSalah : soal;
  const s = daftar[ke];
  const { nomor, kosong, kunci, bahas } = ringkas(s);
  // Dipasang ulang tiap soal: audionya berhenti, bacaannya digulir lagi.
  const kunciSoal = `${s.letak}-${nomor[0]}`;

  const saring = (x: boolean) => {
    setHanyaSalah(x);
    // Soal yang sedang dibaca tetap terbuka kalau ada di daftar yang baru.
    setKe(Math.max(0, (x ? yangSalah : soal).indexOf(s)));
  };
  const pindah = (i: number) => {
    setKe(i);
    window.scrollTo(0, 0);
  };

  return (
    <Layar
      judul={judul}
      ke="Hasil"
      onKembali={onKembali}
      className="max-w-[960px] gap-4 md:gap-[22px]"
    >
      <div className="flex flex-col gap-3">
        <JudulLayar className="max-md:text-[22px]! max-md:leading-[30px]!">
          Pembahasan Set {no}
        </JudulLayar>
        <div
          role="group"
          aria-label="Soal yang ditampilkan"
          className="flex gap-2"
        >
          <Pill
            on={hanyaSalah}
            disabled={!yangSalah.length}
            className="min-h-11! px-3.5! font-bold!"
            onClick={() => saring(true)}
          >
            Yang salah, {soal.reduce((n, x) => n + ringkas(x).salah, 0)}
          </Pill>
          <Pill
            on={!hanyaSalah}
            className="min-h-11! px-3.5! font-bold!"
            onClick={() => saring(false)}
          >
            Semua, {soal.reduce((n, x) => n + ringkas(x).nomor.length, 0)}
          </Pill>
        </div>
      </div>
      <div className="grid gap-4 @min-[50rem]:grid-cols-[400px_minmax(0,1fr)] @min-[50rem]:items-start @min-[50rem]:gap-12">
        <div className="flex min-w-0 flex-col gap-4">
          <span role="status" className="leading-[21px] font-bold text-ink-2">
            {s.letak} · Soal {nomor.join("–")}
            {kosong && " · Tidak dijawab"}
          </span>
          {"tugas" in s && s.tanpaSkor && (
            <p className="m-0 -mt-3 text-[13.5px] leading-[19px] text-ink-2">
              Soal ini tidak dihitung di skormu. Di tes asli juga ada soal
              seperti ini.
            </p>
          )}
          <BahanSoal key={kunciSoal} set={set} s={s} />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <Jawaban key={kunciSoal} s={s} />
          <div className="flex flex-col gap-1">
            <h3 className="m-0 text-[15px] leading-[21px] font-bold">
              Kenapa {kunci}
            </h3>
            <p className="m-0 leading-[23px]">{bahas}</p>
          </div>
          {"nomor" in s && <BuktiIelts s={s} />}
          <ActionBar className={BARIS_AKSI}>
            <div className="flex gap-2.5">
              <Button
                className={classNames(TOMBOL, "max-md:flex-1")}
                disabled={ke === 0}
                onClick={() => pindah(ke - 1)}
              >
                Sebelumnya
              </Button>
              <Button
                variant="accent"
                className={classNames(TOMBOL, "max-md:flex-1")}
                disabled={ke === daftar.length - 1}
                onClick={() => pindah(ke + 1)}
              >
                Berikutnya
              </Button>
            </div>
          </ActionBar>
        </div>
      </div>
    </Layar>
  );
};

export default Pembahasan;

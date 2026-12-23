import classNames from "classnames";
import React, { useState } from "react";

import AnswerOption from "@/components/shared/patterns/answer-option";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Pill from "@/components/ui/pill";
import { salah, type SoalBahas } from "@/lib/simulasi/bahas-itp";
import type { SoalBahasToeic } from "@/lib/simulasi/bahas-toeic";
import type { SoalSalah } from "@/lib/simulasi/simulasi.types";
import { HURUF, pecahKalimat, sorotKata } from "@/lib/simulasi/tampilan-itp";
import { alamatAudio } from "@/lib/simulasi/unduh-audio";

import { ParagrafAlir } from "./BacaanSoal";
import { BARIS_AKSI, JudulLayar, Layar, TEBAL } from "./Bagian";
import { KALIMAT, KalimatKosong, KotakGulir, Naskah } from "./BahanBahas";
import BahanToeic from "./BahanToeic";
import DengarkanLagi from "./DengarkanLagi";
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

interface PembahasanProps {
  /** Kepala layar di HP. */
  judul: string;
  /** Id setnya, untuk alamat audio. */
  set: string;
  no: number;
  soal: (SoalBahas | SoalBahasToeic)[];
  onKembali: () => void;
}

// Pembahasan per soal: bahannya, empat pilihan dengan kuncinya, dan alasannya.
const Pembahasan = ({ judul, set, no, soal, onKembali }: PembahasanProps) => {
  const yangSalah = soal.filter(salah);
  const [hanyaSalah, setHanyaSalah] = useState(yangSalah.length > 0);
  const [ke, setKe] = useState(0);
  const daftar = hanyaSalah ? yangSalah : soal;
  const s = daftar[ke];
  const { kunci, bahas } = s.soal;
  const perbaikan = "betul" in s.soal ? s.soal.betul : null;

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
            Yang salah, {yangSalah.length}
          </Pill>
          <Pill
            on={!hanyaSalah}
            className="min-h-11! px-3.5! font-bold!"
            onClick={() => saring(false)}
          >
            Semua, {soal.length}
          </Pill>
        </div>
      </div>
      <div className="grid gap-4 @min-[50rem]:grid-cols-[400px_minmax(0,1fr)] @min-[50rem]:items-start @min-[50rem]:gap-12">
        <div className="flex min-w-0 flex-col gap-4">
          <span role="status" className="leading-[21px] font-bold text-ink-2">
            {s.letak} · Soal {s.soal.no}
            {s.jawab === undefined && " · Tidak dijawab"}
          </span>
          {/* Dipasang ulang tiap soal: audionya berhenti, bacaannya digulir
              lagi. */}
          {"part" in s ? (
            <BahanToeic key={s.soal.no} set={set} s={s} />
          ) : (
            <Bahan key={`${s.bagian}-${s.soal.no}`} set={set} s={s} />
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-col gap-2">
            {s.pilihan.map((teks, i) => (
              <AnswerOption
                key={`${s.letak}-${s.soal.no}-${i}`}
                letter={HURUF[i]}
                disabled
                state={
                  i === kunci ? "correct" : i === s.jawab ? "wrong" : "dimmed"
                }
                note={
                  perbaikan !== null && i === kunci ? (
                    <>
                      Seharusnya: <b lang="en">{perbaikan}</b>
                    </>
                  ) : i === s.jawab && "kenapaSalah" in s.soal ? (
                    s.soal.kenapaSalah[i] || null
                  ) : null
                }
                className="min-h-[50px] justify-center py-[10px]! leading-[21px]! max-md:min-h-[50px]!"
                letterClassName={classNames(
                  "size-7! rounded-[8px]! text-xs! font-bold!",
                  i === s.jawab && i !== kunci && "text-bad!",
                )}
              >
                <span lang="en">{teks}</span>
              </AnswerOption>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="m-0 text-[15px] leading-[21px] font-bold">
              Kenapa {HURUF[kunci]}
            </h3>
            <p className="m-0 leading-[23px]">{bahas}</p>
          </div>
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

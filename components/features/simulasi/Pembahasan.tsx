import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import AnswerOption from "@/components/shared/patterns/answer-option";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Pill from "@/components/ui/pill";
import PlayPulse from "@/components/ui/play-pulse";
import { salah, type SoalBahas } from "@/lib/simulasi/bahas-itp";
import type { Bacaan, SoalSalah } from "@/lib/simulasi/simulasi.types";
import { HURUF, pecahKalimat, sorotKata } from "@/lib/simulasi/tampilan-itp";
import { alamatAudio } from "@/lib/simulasi/unduh-audio";

import { ParagrafAlir } from "./BacaanSoal";
import { BARIS_AKSI, JudulLayar, Kotak, Layar, TEBAL } from "./Bagian";
import { TOMBOL } from "./LayarUjian";

/** Memutar beberapa berkas berurutan; ketukan berikutnya menghentikannya. */
const DengarkanLagi = ({ alamat }: { alamat: string[] }) => {
  const [status, setStatus] = useState<"diam" | "jalan" | "gagal">("diam");
  const pemutar = useRef<HTMLAudioElement>(null);
  useEffect(() => () => pemutar.current?.pause(), []);

  const klik = () => {
    if (status === "jalan") {
      pemutar.current?.pause();
      setStatus("diam");
      return;
    }
    const el = new Audio();
    pemutar.current = el;
    let ke = 0;
    const gagal = () => {
      if (pemutar.current === el) setStatus("gagal");
    };
    const putar = () => {
      el.src = alamat[ke];
      // Dihentikan sebelum sempat bunyi bukan kegagalan.
      el.play().catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === "AbortError")) gagal();
      });
    };
    el.onended = () => {
      ke++;
      if (ke < alamat.length) putar();
      else setStatus("diam");
    };
    setStatus("jalan");
    putar();
  };

  return (
    <div className="flex items-center gap-3.5">
      <PlayPulse
        size={56}
        playing={status === "jalan"}
        label={status === "jalan" ? "Berhenti" : "Dengarkan lagi"}
        onClick={klik}
      />
      <div className="flex min-w-0 flex-col gap-px">
        <span className={classNames("text-[15.5px] leading-[22px]", TEBAL)}>
          Dengarkan lagi
        </span>
        <span role="status" className="text-[13.5px] leading-[19px] text-ink-2">
          {status === "gagal"
            ? "Audionya gagal diputar. Cek koneksimu, lalu coba lagi."
            : "Di pembahasan boleh diulang sesering apa pun."}
        </span>
      </div>
    </div>
  );
};

const KALIMAT =
  "m-0 text-lg leading-[1.6] font-semibold md:text-[19px] md:leading-[1.6]";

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

const TeksBacaan = ({ bacaan, tanya }: { bacaan: Bacaan; tanya: string }) => {
  const kotak = useRef<HTMLElement>(null);
  // Kata yang ditanyakan digeser ke tengah kotaknya.
  useEffect(() => {
    const el = kotak.current;
    const kata = el?.querySelector("mark");
    if (!el) return;
    el.scrollTop = kata
      ? el.scrollTop +
        kata.getBoundingClientRect().top -
        el.getBoundingClientRect().top -
        el.clientHeight / 2
      : 0;
  }, [bacaan, tanya]);
  return (
    <article
      ref={kotak}
      tabIndex={0}
      lang="en"
      aria-label="Bacaan"
      className="max-h-[42dvh] overflow-y-auto rounded-md border border-line bg-surface px-4 pt-3.5 text-[15px] leading-6 focus-ring md:max-h-[60dvh]"
    >
      <ParagrafAlir
        paragraf={bacaan.paragraf}
        sorot={sorotKata(bacaan, tanya)}
      />
    </article>
  );
};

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
        <Kotak>
          <div className="flex flex-col gap-1.5">
            <h3 className="m-0 text-sm leading-5 font-bold text-ink-2">
              Naskah
            </h3>
            {s.rekaman.naskah.map((n, i) => (
              <p key={i} lang="en" className="m-0">
                <b>{n.oleh}:</b> {n.teks}
              </p>
            ))}
            <p lang="en" className="m-0">
              <b>Question:</b> {s.soal.tanya}
            </p>
          </div>
        </Kotak>
      </>
    );
  if (s.bagian === "reading")
    return (
      <>
        <TeksBacaan bacaan={s.bacaan} tanya={s.soal.tanya} />
        <p lang="en" className={classNames("m-0 text-base leading-6", TEBAL)}>
          {s.soal.tanyaHp ?? s.soal.tanya}
        </p>
      </>
    );
  if (s.soal.tipe === "salah") return <KalimatSalah soal={s.soal} />;
  const [awal, akhir] = s.soal.kalimat.split("___");
  return (
    <p lang="en" className={KALIMAT}>
      {awal}
      <span
        role="img"
        aria-label="blank"
        className="inline-block w-[72px] border-b-2 border-ink"
      >
        &nbsp;
      </span>
      {akhir}
    </p>
  );
};

interface PembahasanProps {
  /** Id setnya, untuk alamat audio. */
  set: string;
  no: number;
  soal: SoalBahas[];
  onKembali: () => void;
}

// Pembahasan per soal: bahannya, empat pilihan dengan kuncinya, dan alasannya.
const Pembahasan = ({ set, no, soal, onKembali }: PembahasanProps) => {
  const yangSalah = soal.filter(salah);
  const [hanyaSalah, setHanyaSalah] = useState(yangSalah.length > 0);
  const [ke, setKe] = useState(0);
  const daftar = hanyaSalah ? yangSalah : soal;
  const s = daftar[ke];
  const { kunci, bahas } = s.soal;
  const perbaikan =
    s.bagian === "structure" && s.soal.tipe === "salah" ? s.soal.betul : null;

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
      judul="Hasil TOEFL ITP"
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
          {/* Audio soal sebelumnya berhenti saat pindah soal. */}
          <Bahan key={`${s.bagian}-${s.soal.no}`} set={set} s={s} />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-col gap-2">
            {s.pilihan.map((teks, i) => (
              <AnswerOption
                key={`${s.bagian}-${s.soal.no}-${i}`}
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

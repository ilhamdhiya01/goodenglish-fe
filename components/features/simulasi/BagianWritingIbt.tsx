import classNames from "classnames";
import React, { useId, useState } from "react";

import Tabs from "@/components/ui/tabs";
import type {
  DiskusiIbt,
  EmailIbt,
  SetIbt,
  TulisanKelas,
} from "@/lib/simulasi/ibt.types";
import { hitungKata } from "@/lib/simulasi/ketik";
import { JUDUL_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import {
  KALIMAT_DISKUSI,
  KALIMAT_EMAIL,
  kalimatKelas,
  MIN_DISKUSI,
  NO_DISKUSI,
  NO_EMAIL,
  POIN_DISKUSI,
  potonganDari,
  tahapTulis,
  TUGAS_TULIS,
} from "@/lib/simulasi/tulis-bicara-ibt";
import { type CatatanBagian, sisaWaktu } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { TANPA_BANTUAN } from "./BagianWriting";
import { useDetak } from "./hooks";
import LayarIbt from "./LayarIbt";
import SusunKalimat from "./SusunKalimat";
import { tanyaSelesaiTugas } from "./tanya";

/** Warna timer berubah selama ini sebelum tugasnya habis. */
const HAMPIR = 60_000;

const P = "m-0 text-[15px] leading-[22px]";
const LEMBAR =
  "m-0 block min-h-0 w-full flex-1 resize-none px-[18px] py-3.5 text-base leading-[26px] text-ink";

const TugasEmail = ({ email }: { email: EmailIbt }) => (
  <div className="flex flex-col gap-3">
    <p className="m-0 text-base leading-[25px] font-semibold">
      {email.situasi}
    </p>
    <p className={`${P} text-ink-2`}>{email.perintah}</p>
    <ul className="m-0 list-disc pl-5 text-[15.5px] leading-[26px]">
      {email.poin.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
    <p className={`${P} text-ink-2`}>{KALIMAT_EMAIL}</p>
  </div>
);

const Tulisan = ({ nama, teks }: TulisanKelas) => (
  <div className="flex shrink-0 flex-col gap-[3px]">
    <h2 className="m-0 text-[15px] leading-[21px] font-extrabold">{nama}</h2>
    <p className="m-0 text-[15.5px] leading-6">{teks}</p>
  </div>
);

const TugasDiskusi = ({ kelas, dosen, siswa }: DiskusiIbt) => (
  <div className="flex flex-col gap-[18px] md:gap-[22px]">
    <div className="flex flex-col gap-2">
      <p className={P}>{kalimatKelas(kelas)}</p>
      <p className={`${P} font-bold`}>In your response, you should:</p>
      <ul className="m-0 list-disc pl-5 text-[15px] leading-[23px]">
        {POIN_DISKUSI.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p className={P}>{KALIMAT_DISKUSI}</p>
    </div>
    <Tulisan {...dosen} />
    {/* Di desktop kedua siswa ada di atas kotak jawaban. */}
    <div className="flex flex-col gap-3.5 md:hidden">
      {siswa.map((s) => (
        <Tulisan key={s.nama} {...s} />
      ))}
    </div>
  </div>
);

interface TulisProps {
  set: SetIbt;
  no: typeof NO_EMAIL | typeof NO_DISKUSI;
  isi: string;
  kata: number;
}

/** Email dan Academic Discussion. Tiap ketikan langsung tersimpan. Di HP soal
 * dan jawabannya bergantian di dua tab. */
const Tulis = ({ set, no, isi, kata }: TulisProps) => {
  const [tab, setTab] = useState<"soal" | "jawab">(isi ? "jawab" : "soal");
  const id = useId();
  const { email, diskusi } = set.writing;
  const surat = no === NO_EMAIL;
  const kotak = (kelas: string) => (
    <textarea
      aria-label={surat ? "Your email" : "Your post"}
      aria-describedby={`${id}-kata`}
      value={isi}
      onChange={(e) =>
        useSimulasiStore.getState().jawab("writing", no, e.target.value)
      }
      className={classNames(LEMBAR, kelas)}
      {...TANPA_BANTUAN}
    />
  );
  return (
    <>
      <div
        className={classNames(
          "shrink-0 px-4 md:hidden",
          surat ? "pt-4" : "pt-3",
        )}
      >
        <Tabs
          label="Task or answer"
          items={[
            { id: "soal", label: "Task" },
            { id: "jawab", label: "Your answer" },
          ]}
          value={tab}
          onChange={setTab}
          className="rounded-xl! [&>button]:rounded-md"
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <section
          aria-label="Task"
          tabIndex={0}
          className={classNames(
            "min-h-0 flex-1 overflow-y-auto px-4 pb-4 focus-ring focus-visible:-outline-offset-2! md:w-1/2 md:flex-none md:border-r md:border-line md:px-8",
            surat
              ? "pt-3.5 md:py-8 lg:w-[500px]"
              : "pt-[18px] md:py-[30px] lg:w-[460px]",
            tab !== "soal" && "max-md:hidden",
          )}
        >
          {surat ? <TugasEmail email={email} /> : <TugasDiskusi {...diskusi} />}
        </section>
        <section
          aria-label="Your answer"
          className={classNames(
            "flex min-h-0 flex-1 flex-col px-4 pb-4 md:min-w-0 md:overflow-y-auto md:px-8",
            surat ? "gap-3 pt-3.5 md:py-8" : "gap-4 pt-[18px] md:py-[30px]",
            tab !== "jawab" && "max-md:hidden",
          )}
        >
          {surat ? (
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-md border border-control bg-surface md:min-h-[220px]">
              <dl className="m-0 border-b border-line px-[18px] py-[11px] text-[14.5px] leading-[23px]">
                {[
                  ["To", email.kepada],
                  ["Subject", email.subjek],
                ].map(([label, nilai]) => (
                  <div key={label}>
                    <dt className="inline text-ink-2">{label}</dt>
                    <dd className="m-0 inline">{`\u00a0 ${nilai}`}</dd>
                  </div>
                ))}
              </dl>
              {kotak(
                "bg-transparent focus-ring focus-visible:-outline-offset-2!",
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3.5 max-md:hidden">
                {diskusi.siswa.map((s) => (
                  <Tulisan key={s.nama} {...s} />
                ))}
              </div>
              {kotak(
                "rounded-md border border-control bg-surface focus-ring md:min-h-[160px]",
              )}
            </>
          )}
          <p
            id={`${id}-kata`}
            className="m-0 text-sm leading-5 text-ink-2 tabular-nums max-md:sr-only"
          >
            <b className="font-bold">{kata}</b> words
            {!surat && ` · minimum ${MIN_DISKUSI}`}
          </p>
        </section>
      </div>
    </>
  );
};

interface BagianWritingIbtProps {
  set: SetIbt;
  catatan: CatatanBagian;
  onKeluar: () => void;
}

// Writing iBT: tiga tugas dengan jam sendiri-sendiri, dan hanya bisa maju. Next
// di soal terakhir sebuah tugas menanyakan dulu sebelum tugasnya ditutup.
const BagianWritingIbt = ({
  set,
  catatan,
  onKeluar,
}: BagianWritingIbtProps) => {
  const { jawaban } = catatan;
  const { no } = catatan.tulis!;
  const tahap = tahapTulis(no);
  const tugas = TUGAS_TULIS[tahap];
  const isi = String(jawaban[no] ?? "");
  const kata = hitungKata(isi);
  useDetak(true);
  const sisa = (now: number) => sisaWaktu(catatan, now);

  const soal = set.writing.susun.find((s) => s.no === no);
  const next = async () => {
    const s = useSimulasiStore.getState();
    if (no < NO_EMAIL - 1) return s.lanjutSusun(no);
    const kurang = set.writing.susun.filter(
      (x) => potonganDari(jawaban[x.no]).length < x.potongan.length,
    ).length;
    if (
      await tanyaSelesaiTugas(
        tahap,
        tahap === 1 ? kurang : kata,
        sisaWaktu(catatan),
      )
    )
      s.selesaikan("writing", undefined, tahap);
  };

  return (
    <LayarIbt
      bagian="writing"
      tugas={tugas}
      posisi={`${no} of ${NO_DISKUSI}`}
      sisa={sisa}
      hampirHabis={HAMPIR}
      kiri={
        !soal && (
          <span
            aria-hidden
            className="text-sm leading-5 whitespace-nowrap text-ink-2 tabular-nums"
          >
            <b className="font-bold">{kata}</b> words
          </span>
        )
      }
      next={{
        // Klik ganda tidak boleh melewati soal berikutnya: tidak ada Back.
        onClick: (e) => {
          if (e.detail < 2) void next();
        },
      }}
      onKeluar={onKeluar}
    >
      {soal ? (
        <SusunKalimat
          key={no}
          soal={soal}
          urutan={potonganDari(jawaban[no])}
          onUbah={(u) =>
            useSimulasiStore.getState().jawab("writing", no, u.join("") || null)
          }
        />
      ) : (
        <>
          <h1 className="sr-only">{JUDUL_TUGAS_IBT[tugas]}</h1>
          <Tulis
            set={set}
            no={no === NO_EMAIL ? NO_EMAIL : NO_DISKUSI}
            isi={isi}
            kata={kata}
          />
        </>
      )}
      <span role="status" className="sr-only">
        Question {no} of {NO_DISKUSI}
      </span>
    </LayarIbt>
  );
};

export default BagianWritingIbt;

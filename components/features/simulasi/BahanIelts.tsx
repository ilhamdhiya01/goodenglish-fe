import classNames from "classnames";
import React from "react";

import {
  alasanBahas,
  letakBukti,
  letakBuktiNaskah,
  type SoalBahasIelts,
} from "@/lib/simulasi/bahas-ielts";
import type { PotonganDengar, TeksBaca } from "@/lib/simulasi/ielts.types";
import {
  letakPotongan,
  nomorKelompok,
  perintahKelompok,
} from "@/lib/simulasi/soal-ielts";
import { pecahSorotan, type Sorotan } from "@/lib/simulasi/sorotan";
import { pecahPerintah } from "@/lib/simulasi/tampilan-ielts";
import { nomoriRumpang } from "@/lib/simulasi/tampilan-toeic";
import { alamatAudio } from "@/lib/simulasi/unduh-audio";

import { TEBAL } from "./Bagian";
import { KotakGulir } from "./BahanBahas";
import DenahIelts from "./DenahIelts";
import DengarkanLagi from "./DengarkanLagi";
import IsianIelts from "./IsianIelts";
import { IsiTeks } from "./TeksIelts";
import { Rumpang } from "./TeksToeic";

/** Tulisan dengan kutipan buktinya disorot. */
export const Bersorot = ({
  teks,
  mulai = 0,
  bukti,
}: {
  teks: string;
  mulai?: number;
  bukti: Sorotan[];
}) =>
  pecahSorotan(teks, mulai, bukti).map((p, i) =>
    p.sorotan ? (
      <mark key={i} className="bg-sorot text-ink">
        {p.teks}
      </mark>
    ) : (
      <React.Fragment key={i}>{p.teks}</React.Fragment>
    ),
  );

export const Naskah = ({
  naskah,
  bukti,
}: {
  naskah: PotonganDengar["naskah"];
  /** Per baris (letakBuktiNaskah). */
  bukti: Sorotan[][];
}) => (
  <KotakGulir label="Naskah" className="bg-sunken px-4 py-3.5">
    <div className="flex flex-col gap-1.5">
      <h3 lang="id" className="m-0 text-sm leading-5 font-bold text-ink-2">
        Naskah
      </h3>
      {naskah.map((n, i) => (
        <p key={i} className="m-0">
          <b>{n.oleh}:</b> <Bersorot teks={n.teks} bukti={bukti[i]} />
        </p>
      ))}
    </div>
  </KotakGulir>
);

const Teks = ({ teks, bukti }: { teks: TeksBaca; bukti: Sorotan[] }) => {
  const letak = letakPotongan(teks);
  return (
    <KotakGulir className="border border-line bg-surface px-4 pt-3.5 text-[15px] leading-6">
      <IsiTeks
        teks={teks}
        tulis={(urut) => <Bersorot {...letak[urut]} bukti={bukti} />}
      />
    </KotakGulir>
  );
};

/** Pertanyaannya, dengan denah atau isian tempat soalnya berada. */
const Tanya = ({ s }: { s: SoalBahasIelts }) => {
  const { k, i, nomor } = s;
  const tanya =
    k.bentuk === "dua" ? k.tanya : k.bentuk !== "isian" && k.soal[i].tanya;
  const isi =
    k.bentuk === "isian" ? k.isi : k.bentuk === "cocok" && k.isi ? k.isi : null;
  const bernomor = isi && nomoriRumpang(isi, nomorKelompok(k));
  // Kalimat dan jawaban singkat berdiri sendiri, jadi cukup yang ini.
  const sendiri =
    k.bentuk === "isian" &&
    (k.jenis === "Kalimat" || k.jenis === "Jawaban singkat");
  const pilih = s.jawab[0];
  return (
    <div lang="en" className="flex flex-col gap-2.5">
      <p className="m-0 text-sm leading-[21px] text-ink-2">
        {pecahPerintah(k, perintahKelompok(k, s.bagian)).map((p, j) =>
          p.tebal ? (
            <b key={j} className="font-bold">
              {p.teks}
            </b>
          ) : (
            p.teks
          ),
        )}
      </p>
      {k.bentuk === "denah" && (
        <DenahIelts
          denah={k.denah}
          kunci={k.soal[i].kunci}
          pilih={typeof pilih === "number" ? pilih : undefined}
        />
      )}
      {bernomor && (
        <IsianIelts
          jenis={k.bentuk === "isian" ? k.jenis : "Ringkasan"}
          isi={
            sendiri
              ? bernomor.filter(
                  (b) => "teks" in b && b.teks.includes(`___${nomor[0]}___`),
                )
              : bernomor
          }
          kolom={(no) => <Rumpang no={no} kini={nomor[0]} />}
        />
      )}
      {tanya && (
        <p className={classNames("m-0 text-base leading-6", TEBAL)}>{tanya}</p>
      )}
    </div>
  );
};

/** Bahan satu soal IELTS di pembahasan: audio dan naskahnya, atau teksnya,
 * dengan bukti jawabannya disorot, lalu pertanyaannya. */
const BahanIelts = ({ set, s }: { set: string; s: SoalBahasIelts }) => (
  <>
    {s.rekaman && (
      <>
        <DengarkanLagi alamat={[alamatAudio(set, s.rekaman.audio)]} />
        <Naskah
          naskah={s.rekaman.naskah}
          bukti={letakBuktiNaskah(s.rekaman.naskah, alasanBahas(s).bukti)}
        />
      </>
    )}
    {s.teks && <Teks teks={s.teks} bukti={letakBukti(s, s.teks)} />}
    <Tanya s={s} />
  </>
);

export default BahanIelts;

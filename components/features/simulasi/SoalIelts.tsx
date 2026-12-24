import classNames from "classnames";
import React from "react";
import { flushSync } from "react-dom";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import type {
  BagianIelts,
  KelompokCocok,
  KelompokDenah,
  KelompokIelts,
  KelompokIsian,
  TeksBaca,
} from "@/lib/simulasi/ielts.types";
import { PANJANG_KETIKAN } from "@/lib/simulasi/ketik";
import {
  daftarPilihan,
  ketukDua,
  LABEL_BENAR,
  nomorKelompok,
  perintahKelompok,
  tandaPilihan,
} from "@/lib/simulasi/soal-ielts";
import {
  judulNomor,
  pakaiTombolHuruf,
  pecahPerintah,
  satuPerSatu,
} from "@/lib/simulasi/tampilan-ielts";
import { nomoriRumpang } from "@/lib/simulasi/tampilan-toeic";
import type { IsiJawaban, Jawaban, Pilihan } from "@/lib/simulasi/ujian";

import { TEBAL } from "./Bagian";
import DenahIelts from "./DenahIelts";
import IsianIelts from "./IsianIelts";
import Opsi from "./Opsi";

interface SoalIeltsProps {
  k: KelompokIelts;
  bagian: BagianIelts;
  /** Reading: teks yang ditanyakan. */
  teks?: TeksBaca;
  /** Nomor soal yang terbuka. */
  kini: number;
  jawaban: Jawaban;
  /** `isi` null menghapus jawabannya. */
  onJawab: (no: number, isi: IsiJawaban | null) => void;
  /** Soal ini sedang dikerjakan. */
  onBuka: (no: number) => void;
  /** Listening di desktop: panel audio, di samping judulnya. */
  audio?: React.ReactNode;
}

/** Yang diterima tiap bentuk soal. */
type Isi<K> = Omit<SoalIeltsProps, "k" | "bagian" | "audio"> & { k: K };

/** Enter pindah ke kolom ketik berikutnya di part ini. Di Reading HP kelompok
 * lain masih tersembunyi, jadi soalnya dibuka dulu. */
const kolomBerikut = (
  e: React.KeyboardEvent<HTMLInputElement>,
  onBuka: (no: number) => void,
) => {
  if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
  e.preventDefault();
  const semua = [
    ...(e.currentTarget
      .closest("[data-simulasi]")
      ?.querySelectorAll<HTMLInputElement>("input[data-kolom]") ?? []),
  ];
  const tujuan = semua[semua.indexOf(e.currentTarget) + 1];
  if (!tujuan) return;
  flushSync(() => onBuka(Number(tujuan.dataset.kolom)));
  tujuan.focus();
};

/** Garis kolom dan Select: sama dengan mock di semua tema. */
const tepiKolom = (aktif: boolean) =>
  aktif
    ? "border-accent! shadow-[inset_0_0_0_1px_var(--color-accent)]"
    : "border-control!";

const Nomor = ({ no }: { no: number }) => (
  <span aria-hidden className="text-[13px] leading-5 font-bold text-ink-2">
    {no}
  </span>
);

/** Kolom ketik dengan nomornya. */
const Kolom = ({
  no,
  lebar,
  aktif,
  nilai,
  onJawab,
  onBuka,
}: {
  no: number;
  lebar: string;
  aktif: boolean;
  nilai?: IsiJawaban;
  onJawab: SoalIeltsProps["onJawab"];
  onBuka: SoalIeltsProps["onBuka"];
}) => (
  <span
    data-soal={no}
    className="my-[3px] ml-1 inline-flex max-w-full items-center gap-1.5 align-middle"
  >
    <Nomor no={no} />
    <Input
      data-kolom={no}
      aria-label={`Answer ${no}`}
      value={typeof nilai === "string" ? nilai : ""}
      onChange={(e) => onJawab(no, e.target.value)}
      onFocus={() => onBuka(no)}
      onKeyDown={(e) => kolomBerikut(e, onBuka)}
      maxLength={PANJANG_KETIKAN}
      type="text"
      enterKeyHint="next"
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="none"
      spellCheck={false}
      className={classNames(
        "min-h-0! bg-surface! px-2.5! py-0! font-semibold! outline-none! max-md:h-11 md:h-[38px]",
        lebar,
        tepiKolom(aktif),
      )}
    />
  </span>
);

/** Memilih satu tanda dari daftar: "C", "iv". */
const PilihTanda = ({
  no,
  k,
  jumlah,
  aktif,
  nilai,
  onJawab,
  onBuka,
}: {
  no: number;
  k: KelompokIelts;
  jumlah: number;
  aktif: boolean;
  nilai?: IsiJawaban;
  onJawab: SoalIeltsProps["onJawab"];
  onBuka: SoalIeltsProps["onBuka"];
}) => (
  <span className="block w-[92px] shrink-0">
    <Select
      aria-label={`Answer ${no}`}
      value={typeof nilai === "number" ? nilai : ""}
      onFocus={() => onBuka(no)}
      onChange={(e) =>
        onJawab(no, e.target.value === "" ? null : Number(e.target.value))
      }
      className={classNames(
        "min-h-11! bg-surface! py-0! pl-3.5! font-semibold! outline-none!",
        tepiKolom(aktif),
      )}
    >
      <option value="" aria-label="No answer" />
      {Array.from({ length: jumlah }, (_, i) => (
        <option key={i} value={i}>
          {tandaPilihan(k, i)}
        </option>
      ))}
    </Select>
  </span>
);

/** Nomor dan pertanyaannya. */
const Tanya = ({ no, children }: { no: string; children: React.ReactNode }) => (
  <p className="m-0 flex gap-2.5 text-[15.5px] leading-[23px] font-bold md:text-base md:leading-[23px] md:font-semibold">
    <span className="shrink-0 text-ink-2">{no}</span>
    <span className="min-w-0">{children}</span>
  </p>
);

/** Satu soal dengan tombol di bawahnya. Di Reading HP hanya yang terbuka yang
 * tampil. */
const Satu = ({
  nomor,
  kini,
  satu,
  tanya,
  className,
  children,
}: {
  nomor: number[];
  kini: number;
  satu: boolean;
  tanya: string;
  className: string;
  children: React.ReactNode;
}) => (
  <div
    role="group"
    data-soal={nomor.join(" ")}
    aria-label={judulNomor(nomor)}
    className={classNames(
      "flex shrink-0 flex-col gap-[9px]",
      satu && !nomor.includes(kini) && "max-md:hidden",
    )}
  >
    <Tanya no={nomor.join("–")}>{tanya}</Tanya>
    <div className={className}>{children}</div>
  </div>
);

/** Sederet tombol pendek: True, False, Not given, atau huruf paragraf. */
const Tombol = ({
  label,
  on,
  onClick,
}: {
  label: string;
  on: boolean;
  onClick: () => void;
}) => (
  <Button
    aria-pressed={on}
    onClick={onClick}
    className={classNames(
      "min-h-11! px-1! py-0! font-bold! whitespace-nowrap",
      label.length > 1 ? "text-[14.5px]!" : "text-[15px]!",
      on
        ? "border-accent-line! bg-accent-tint! text-accent-edge!"
        : "text-ink!",
    )}
  >
    {label}
  </Button>
);

/** Daftar pilihan bersama. */
const Daftar = ({ k, pilihan }: { k: KelompokCocok; pilihan: string[] }) => (
  <ul className="m-0 flex list-none flex-col rounded-md bg-sunken px-4 py-3 text-[15px] leading-[22px] md:leading-6">
    {pilihan.map((teks, i) => (
      <li key={i} className="flex gap-2.5">
        <span className="w-[22px] shrink-0 font-bold text-ink-2">
          {tandaPilihan(k, i)}
        </span>
        <span className="min-w-0">{teks}</span>
      </li>
    ))}
  </ul>
);

/** Baris soal dengan Select di kanannya. */
const BarisPilih = ({
  k,
  jumlah,
  garis,
  kini,
  jawaban,
  onJawab,
  onBuka,
}: Isi<KelompokCocok | KelompokDenah> & {
  jumlah: number;
  garis?: boolean;
}) => (
  <div>
    {k.soal.map((s) => (
      <div
        key={s.no}
        data-soal={s.no}
        className={classNames(
          "flex items-center gap-3",
          garis ? "border-t border-line py-[5px] md:py-[7px]" : "py-1.5",
        )}
      >
        <span className="w-6 shrink-0 text-[15px] leading-[21px] font-bold text-ink-2">
          {s.no}
        </span>
        <span className="min-w-0 flex-1 text-base leading-[22px] font-semibold">
          {s.tanya}
        </span>
        <PilihTanda
          no={s.no}
          k={k}
          jumlah={jumlah}
          aktif={s.no === kini}
          nilai={jawaban[s.no]}
          onJawab={onJawab}
          onBuka={onBuka}
        />
      </div>
    ))}
  </div>
);

const Cocok = (p: Isi<KelompokCocok>) => {
  const { k, teks, kini, jawaban, onJawab, onBuka } = p;
  const pilihan = daftarPilihan(k, teks);
  if (pakaiTombolHuruf(k, teks))
    return k.soal.map((s) => (
      <Satu
        key={s.no}
        nomor={[s.no]}
        kini={kini}
        satu
        tanya={s.tanya}
        className="grid auto-cols-fr grid-flow-col gap-2"
      >
        {pilihan.map((_, i) => (
          <Tombol
            key={i}
            label={tandaPilihan(k, i)}
            on={jawaban[s.no] === i}
            onClick={() => {
              onBuka(s.no);
              onJawab(s.no, i);
            }}
          />
        ))}
      </Satu>
    ));
  return (
    <div className="flex flex-col gap-3">
      {k.pilihan !== "paragraf" && <Daftar k={k} pilihan={pilihan} />}
      {k.isi ? (
        <IsianIelts
          jenis="Ringkasan"
          isi={nomoriRumpang(k.isi, nomorKelompok(k))}
          kolom={(no) => (
            <span
              data-soal={no}
              className="my-[3px] ml-1 inline-flex items-center gap-1.5 align-middle"
            >
              <Nomor no={no} />
              <PilihTanda
                no={no}
                k={k}
                jumlah={pilihan.length}
                aktif={no === kini}
                nilai={jawaban[no]}
                onJawab={onJawab}
                onBuka={onBuka}
              />
            </span>
          )}
        />
      ) : (
        <BarisPilih {...p} jumlah={pilihan.length} />
      )}
    </div>
  );
};

/** Lebar kolom ketik. Di formulir jawaban angka lebih sempit, seperti mock. */
const lebarKolom = (k: KelompokIsian, no: number): string => {
  const kunci = k.soal.find((s) => s.no === no)!.jawaban[0];
  if (k.jenis === "Formulir" && /^[\d.,]+$/.test(kunci)) return "w-[90px]!";
  return k.batas.kata > 1 ? "w-[170px]!" : "w-[110px]! lg:w-[130px]!";
};

const IsiSoal = ({
  bagian,
  ...p
}: Omit<SoalIeltsProps, "audio">): React.ReactNode => {
  const { k, kini, jawaban, onJawab, onBuka } = p;
  const satu = bagian === "reading";
  const pilih = (no: number, isi: number) => {
    onBuka(no);
    onJawab(no, isi);
  };
  switch (k.bentuk) {
    case "pilihan":
      return k.soal.map((s) => (
        <Satu
          key={s.no}
          nomor={[s.no]}
          kini={kini}
          satu={satu}
          tanya={s.tanya}
          className="flex flex-col gap-2"
        >
          <Opsi
            pilihan={s.pilihan}
            nilai={jawaban[s.no] as Pilihan | undefined}
            onPilih={(i) => pilih(s.no, i)}
            className="shrink-0 max-md:min-h-[46px]! md:min-h-11!"
          />
        </Satu>
      ));
    case "dua": {
      const terpilih = k.no.flatMap((no) => {
        const j = jawaban[no];
        return typeof j === "number" ? [j] : [];
      });
      return (
        <Satu
          nomor={k.no}
          kini={kini}
          satu={satu}
          tanya={k.tanya}
          className="flex flex-col gap-2"
        >
          <Opsi
            pilihan={k.pilihan}
            nilai={terpilih}
            penuh={terpilih.length === 2}
            onPilih={(i) => {
              const ubah = ketukDua(k.no, jawaban, i);
              if (!ubah) return;
              onBuka(ubah.no);
              onJawab(ubah.no, ubah.isi);
            }}
            className="shrink-0 max-md:min-h-[46px]! md:min-h-11!"
          />
        </Satu>
      );
    }
    case "benar":
      return k.soal.map((s) => (
        <Satu
          key={s.no}
          nomor={[s.no]}
          kini={kini}
          satu={satu}
          tanya={s.tanya}
          className="grid grid-cols-[1fr_1fr_1.3fr] gap-2"
        >
          {LABEL_BENAR[k.jenis].map((label, i) => (
            <Tombol
              key={label}
              label={label}
              on={jawaban[s.no] === i}
              onClick={() => pilih(s.no, i)}
            />
          ))}
        </Satu>
      ));
    case "cocok":
      return <Cocok {...p} k={k} />;
    case "denah":
      return <BarisPilih {...p} k={k} jumlah={k.denah.huruf.length} garis />;
    case "isian":
      return (
        <IsianIelts
          jenis={k.jenis}
          isi={nomoriRumpang(k.isi, nomorKelompok(k))}
          kolom={(no) => (
            <Kolom
              no={no}
              lebar={lebarKolom(k, no)}
              aktif={no === kini}
              nilai={jawaban[no]}
              onJawab={onJawab}
              onBuka={onBuka}
            />
          )}
        />
      );
  }
};

// Satu kelompok soal: judul, perintah, lalu soalnya. Di Listening kepalanya
// menempel di atas saat digulir, supaya perintah dan panel audionya tetap
// terlihat. Di Reading HP hanya kelompok yang sedang dibuka yang tampil.
const SoalIelts = ({ audio, ...p }: SoalIeltsProps) => {
  const { k, bagian, teks, kini } = p;
  const nomor = nomorKelompok(k);
  const dengar = bagian === "listening";
  const denah = k.bentuk === "denah";
  const perintah = perintahKelompok(k, bagian);
  // Perintah satu kalimat yang sudah tertulis di judul panelnya.
  const diPanel =
    !dengar &&
    (k.bentuk === "benar" ||
      (pakaiTombolHuruf(k, teks) && /^[^.?]*[.?]$/.test(perintah)));

  return (
    <section
      data-grup
      aria-label={judulNomor(nomor)}
      className={classNames(
        dengar
          ? "mx-auto flex w-full flex-col gap-3 md:w-[min(760px,100%-48px)] md:gap-0"
          : "flex flex-col gap-3",
        denah &&
          "lg:grid lg:w-[min(1120px,100%-160px)] lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12",
        !dengar && !nomor.includes(kini) && "max-md:hidden",
        !dengar && satuPerSatu(k, teks) && "md:gap-6",
      )}
    >
      <div
        data-kepala
        className={classNames(
          !dengar && diPanel && "max-md:hidden",
          dengar &&
            "md:sticky md:top-0 md:z-10 md:bg-paper md:pt-4 md:pb-5 md:max-lg:grid md:max-lg:grid-cols-[minmax(0,1fr)_243px] md:max-lg:gap-5",
          dengar &&
            (denah
              ? "lg:col-start-2 lg:flex lg:flex-col-reverse lg:gap-5"
              : "lg:grid lg:grid-cols-[minmax(0,1fr)_190px] lg:gap-5"),
        )}
      >
        <div
          className={classNames(
            "flex flex-col",
            // Di atas daftar pilihannya sedikit lebih renggang, seperti mock.
            !dengar && k.bentuk === "cocok" && !satuPerSatu(k, teks)
              ? "gap-3"
              : "gap-[3px]",
            dengar && "md:min-h-12",
          )}
        >
          <h2
            className={classNames(
              "m-0 text-[17px] leading-[23px]",
              TEBAL,
              !dengar && "max-md:hidden",
            )}
          >
            {judulNomor(nomor)}
          </h2>
          <p className="m-0 text-ink-2">
            {pecahPerintah(k, perintah).map(({ teks: t, tebal }, i) =>
              tebal ? (
                <b key={i} className="font-bold">
                  {t}
                </b>
              ) : (
                t
              ),
            )}
          </p>
        </div>
        {dengar && <div className="max-md:hidden md:min-h-12">{audio}</div>}
      </div>
      {denah && (
        <div className="max-w-[560px] md:max-lg:pb-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:pt-4">
          <DenahIelts denah={k.denah} />
        </div>
      )}
      <div
        className={classNames(
          "flex min-w-0 flex-col",
          !dengar && satuPerSatu(k, teks) ? "gap-3 md:gap-6" : "gap-5 md:gap-6",
          denah && "lg:col-start-2",
        )}
      >
        <IsiSoal {...p} />
      </div>
    </section>
  );
};

export default SoalIelts;

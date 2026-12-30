import classNames from "classnames";
import React from "react";
import type { IconType } from "react-icons";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import Modal from "@/components/ui/modal";
import PageHeading from "@/components/ui/page-heading";
import Sheet from "@/components/ui/sheet";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

// Potongan yang dipakai beberapa layar Ngobrol Live.

/** Teks tebal: 700 di desktop, 800 di HP. */
export const TEBAL = "font-bold max-md:font-extrabold";

/** Tombol utama: selebar layar di HP. */
export const TOMBOL =
  "whitespace-nowrap max-md:min-h-[52px] max-md:text-base max-md:font-extrabold";

/** Pembungkus ActionBar: tombolnya berjajar di desktop. */
export const JAJAR = "contents md:flex md:gap-2.5";

/** Dua tombol berdampingan di bawah layar HP. */
export const DUA_TOMBOL = "max-md:grid! max-md:grid-cols-2 max-md:gap-2.5!";

export const useHp = () => useMediaQuery("(width < 43.75rem)");

/** Layar sentuh: petunjuknya "ketuk", bukan "tekan Spasi". */
export const useSentuh = () =>
  useMediaQuery("(width < 43.75rem), (pointer: coarse)");

interface LayarProps {
  /** Kepala layar di HP. */
  judul: string;
  onKembali: () => void;
  /** Tautan kembali di atas halaman desktop: "Ngobrol Live". */
  ke?: string;
  children: React.ReactNode;
}

/** Kerangka semua layar di luar obrolan. data-ngobrol memperkecil sudut kotak
 * di HP (globals.css). */
export const Layar = ({ judul, onKembali, ke, children }: LayarProps) => (
  <div
    data-ngobrol
    className="flex w-full max-w-[720px] flex-col text-[15px] leading-[22px] font-medium text-ink md:self-center md:text-sm md:leading-[21px]"
  >
    <FocusHeader title={judul} onBack={onKembali} />
    {ke && (
      <button
        type="button"
        onClick={onKembali}
        className="-mt-2 mb-1 inline-flex min-h-11 cursor-pointer items-center gap-1 self-start rounded-md text-sm font-semibold text-ink-2 focus-ring hover:text-ink max-md:hidden"
      >
        <LuChevronLeft aria-hidden size={16} />
        {ke}
      </button>
    )}
    <div className="flex flex-col gap-[18px] max-md:pt-[18px] md:gap-5">
      {children}
    </div>
  </div>
);

export const Judul = ({
  kecil,
  children,
}: {
  /** Judul di dalam halaman yang di HP sudah punya kepala layar. */
  kecil?: boolean;
  children: React.ReactNode;
}) => (
  <PageHeading
    className={classNames(
      "max-md:text-[21px]! max-md:leading-7! md:text-[22px]! md:leading-[29px]! max-md:flat:font-extrabold! md:flat:font-bold!",
      kecil && "max-md:hidden",
    )}
  >
    {children}
  </PageHeading>
);

/** Judul kecil di atas satu bagian. */
export const JudulBagian = ({
  tone = "ink-2",
  children,
}: {
  tone?: "ink" | "ink-2" | "aksen";
  children: React.ReactNode;
}) => (
  <h3
    className={classNames(
      "m-0 leading-5",
      TEBAL,
      tone === "ink-2"
        ? "text-[13.5px] text-ink-2"
        : "text-[15.5px] md:text-sm",
      tone === "ink" && "text-ink",
      tone === "aksen" && "text-accent-edge",
    )}
  >
    {children}
  </h3>
);

interface BarisProps {
  ikon?: IconType;
  judul: string;
  sub?: string;
  /** Kosong = hanya teks. */
  onClick?: () => void;
}

/** Baris menu: berjajar dengan garis di HP, kotak di desktop. */
export const Baris = ({ ikon: Ikon, judul, sub, onClick }: BarisProps) => {
  const isi = (
    <>
      {Ikon && (
        <Ikon aria-hidden size={20} className="shrink-0 text-ink-2 md:hidden" />
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-px">
        <span className={TEBAL}>{judul}</span>
        {sub && (
          <span className="text-[13.5px] leading-[19px] text-ink-2 md:text-[13px]">
            {sub}
          </span>
        )}
      </span>
      {onClick && (
        <LuChevronRight aria-hidden size={18} className="shrink-0 text-ink-2" />
      )}
    </>
  );
  const kelas =
    "flex min-h-[66px] w-full items-center gap-3 border-b border-line py-2.5 text-left text-ink last:border-b-0 md:min-h-16 md:rounded-xl md:border md:bg-surface md:px-4 md:py-3 md:last:border-b";
  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      className={classNames(
        kelas,
        "cursor-pointer focus-ring md:hover:bg-sunken",
      )}
    >
      {isi}
    </button>
  ) : (
    <div className={kelas}>{isi}</div>
  );
};

/** Kumpulan `Baris`: di desktop dua kolom kalau `dua`. */
export const DaftarBaris = ({
  dua,
  children,
}: {
  dua?: boolean;
  children: React.ReactNode;
}) => (
  <div
    className={classNames(
      "flex flex-col md:gap-3",
      dua && "md:grid md:grid-cols-2",
    )}
  >
    {children}
  </div>
);

/** Gegi, judul, dan satu kalimat: di tengah di HP, menyamping di desktop. */
export const Kabar = ({
  mood,
  judul,
  teks,
}: {
  mood: GegiMood;
  judul: string;
  teks: React.ReactNode;
}) => (
  <div className="flex items-center gap-2.5 max-md:flex-col max-md:pt-1.5 max-md:text-center md:gap-3">
    <Gegi mood={mood} size={104} />
    <div className="flex flex-col gap-1.5 md:gap-1">
      <h2
        className={classNames(
          "m-0 text-[21px] leading-7 text-balance md:text-[22px]",
          TEBAL,
        )}
      >
        {judul}
      </h2>
      <p className="m-0 text-ink-2 max-md:text-balance md:text-[14.5px]">
        {teks}
      </p>
    </div>
  </div>
);

/** Langkah bernomor. */
export const Langkah = ({ isi }: { isi: React.ReactNode[] }) => (
  <ol className="m-0 flex list-none flex-col gap-3 p-0">
    {isi.map((x, i) => (
      <li key={i} className="flex gap-3">
        <span
          aria-hidden
          className={classNames(
            "flex size-[26px] shrink-0 items-center justify-center rounded-full bg-chip text-[13px]",
            TEBAL,
          )}
        >
          {i + 1}
        </span>
        <span className="pt-0.5">{x}</span>
      </li>
    ))}
  </ol>
);

interface LembarProps {
  judul: string;
  /** Di samping judul. */
  ket?: string;
  onTutup: () => void;
  /** Tombol di bawah isinya. */
  aksi?: React.ReactNode;
  children: React.ReactNode;
}

/** Lembar bawah di HP, jendela di tengah di desktop. Isinya sama. */
export const Lembar = ({
  judul,
  ket,
  onTutup,
  aksi,
  children,
}: LembarProps) => {
  const hp = useHp();
  const isi = (
    <div className="flex flex-col gap-3.5 text-[15px] leading-[22px] font-medium text-ink md:gap-[18px] md:text-sm md:leading-[21px]">
      {hp && ket && <p className="m-0 text-[13.5px] text-ink-2">{ket}</p>}
      {children}
      {aksi && <div className="flex justify-end max-md:flex-col">{aksi}</div>}
    </div>
  );
  if (hp)
    return (
      <Sheet label={judul} onClose={onTutup}>
        {isi}
      </Sheet>
    );
  return (
    <Modal label={judul} size="sm" onClose={onTutup}>
      <Card pad="lg">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="m-0 text-lg leading-6 font-bold text-ink">{judul}</h2>
          {ket && <p className="m-0 text-[13.5px] text-ink-2">{ket}</p>}
        </div>
        {isi}
      </Card>
    </Modal>
  );
};

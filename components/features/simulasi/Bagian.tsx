import classNames from "classnames";
import React from "react";
import { LuChevronLeft } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import FocusHeader from "@/components/ui/focus-header";
import PageHeading from "@/components/ui/page-heading";

// Potongan yang dipakai beberapa layar Simulasi di luar ujian.

/** Teks tebal: 700 di desktop, 800 di HP. */
export const TEBAL = "font-bold max-md:font-extrabold";

/** Tombol bawah di HP: jarak 20px dari tepi, berdampingan. */
export const BARIS_AKSI =
  "max-md:pb-[max(20px,env(safe-area-inset-bottom))]! max-md:gap-2.5!";

export const JudulLayar = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <PageHeading
    className={classNames(
      "max-md:text-2xl! max-md:leading-8! md:text-[26px]! md:leading-8! max-md:flat:font-extrabold! md:flat:font-bold!",
      className,
    )}
  >
    {children}
  </PageHeading>
);

/** Kotak abu untuk keterangan. */
export const Kotak = ({
  saran,
  children,
}: {
  /** Latar aksen, untuk saran di halaman hasil. */
  saran?: boolean;
  children: React.ReactNode;
}) => (
  <div
    className={classNames(
      "rounded-md px-4 py-3.5",
      saran ? "bg-accent-tint" : "bg-sunken",
    )}
  >
    {children}
  </div>
);

/** Tanda pilih bulat di kiri baris. */
export const Bulatan = ({ on }: { on: boolean }) => (
  <span
    aria-hidden
    className={classNames(
      "size-5 shrink-0 rounded-full bg-surface",
      on ? "border-[6px] border-accent" : "border border-control",
    )}
  />
);

/** Garis dan latar baris atau kotak yang bisa dipilih. */
export const tepiPilih = (on: boolean) =>
  classNames(
    "rounded-md border text-left text-ink",
    on
      ? "border-accent-line bg-accent-tint"
      : "border-line bg-surface hover:bg-sunken",
  );

interface LayarProps {
  /** Kepala layar di HP. */
  judul: string;
  /** Tujuan tombol kembali di tablet: "Simulasi tes". */
  ke: string;
  onKembali: () => void;
  className?: string;
  children: React.ReactNode;
}

/** Layar di bawah halaman depan: di HP kepala dengan panah kembali (menu
 * bawah hilang), di tablet satu baris tautan. Mulai 1100px kembalinya lewat
 * jejak halaman di bar atas. */
export const Layar = ({
  judul,
  ke,
  onKembali,
  className,
  children,
}: LayarProps) => (
  <>
    <FocusHeader title={judul} onBack={onKembali} />
    <button
      type="button"
      onClick={onKembali}
      className="-mt-2 mb-1 inline-flex min-h-11 cursor-pointer items-center gap-1 self-start rounded-md text-sm font-semibold text-ink-2 focus-ring hover:text-ink max-md:hidden lg:hidden"
    >
      <LuChevronLeft aria-hidden size={16} />
      {ke}
    </button>
    <div className={classNames("flex flex-col max-md:pt-5", className)}>
      {children}
    </div>
  </>
);

/** Isi soal sedang dimuat, atau gagal dimuat. */
export const MuatSoal = ({
  gagal,
  onCoba,
}: {
  gagal: boolean;
  onCoba: () => void;
}) =>
  gagal ? (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 py-12 text-center"
    >
      <Gegi mood="sedih" size={96} />
      <p className="m-0 text-ink-2">
        Soalnya gagal dimuat. Cek koneksimu, lalu coba lagi.
      </p>
      <Button onClick={onCoba}>Coba lagi</Button>
    </div>
  ) : (
    <p role="status" className="m-0 py-12 text-center text-ink-2">
      Memuat soal…
    </p>
  );

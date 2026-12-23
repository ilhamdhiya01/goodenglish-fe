"use client";

import classNames from "classnames";
import React from "react";

import { useJejakStore } from "@/stores/useJejakStore";

/** "/ Skenario", or "/ Simulasi tes / TOEFL ITP / Hasil" with a way back to
 * each screen before the last. */
const JejakHalaman = ({
  halaman,
  className,
  children,
}: {
  /** The page's own name; null when it has none. */
  halaman: string | null;
  className?: string;
  /** Before the page: the level. */
  children?: React.ReactNode;
}) => {
  const jejak = useJejakStore((s) => s.jejak);
  const isi = jejak.length ? jejak : halaman ? [{ label: halaman }] : [];
  return (
    <nav
      aria-label="Jejak halaman"
      className={classNames(
        "flex min-w-0 items-center gap-2 text-[13px] font-semibold whitespace-nowrap max-lg:hidden",
        className,
      )}
    >
      {children}
      {isi.map(({ label, onClick }: (typeof jejak)[number]) => (
        <React.Fragment key={label}>
          <span aria-hidden className="text-ink-3">
            /
          </span>
          {onClick ? (
            <button
              type="button"
              onClick={onClick}
              className="shrink-0 cursor-pointer rounded-sm text-ink focus-ring hover:underline"
            >
              {label}
            </button>
          ) : (
            <span aria-current="page" className="shrink-0 text-ink">
              {label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default JejakHalaman;

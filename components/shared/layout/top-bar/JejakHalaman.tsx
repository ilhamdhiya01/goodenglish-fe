"use client";

import classNames from "classnames";
import React from "react";

import { useJejakStore } from "@/stores/useJejakStore";

/** "/ Skenario", or "/ Simulasi tes / TOEFL ITP / Hasil" with a way back to
 * each screen before the last. The room is fixed (the search beside it never
 * moves): below 1520px a trail of three drops the first, whose name is also on
 * the page tab, and the screens before the last are cut first. */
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
      {isi.map(({ label, onClick }: (typeof jejak)[number], i) => (
        <span
          key={label}
          className={classNames(
            "contents",
            i === 0 && isi.length > 2 && "max-[95rem]:hidden",
          )}
        >
          <span aria-hidden className="text-ink-3">
            /
          </span>
          {onClick ? (
            <button
              type="button"
              onClick={onClick}
              title={label}
              className="min-w-6 shrink-[999] cursor-pointer truncate rounded-sm text-ink focus-ring hover:underline"
            >
              {label}
            </button>
          ) : (
            <span
              aria-current="page"
              className={classNames(
                "text-ink",
                i === 0 ? "shrink-0" : "min-w-0 truncate",
              )}
            >
              {label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
};

export default JejakHalaman;

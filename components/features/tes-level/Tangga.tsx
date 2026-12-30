import classNames from "classnames";
import React from "react";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";

import { CONTOH_TANGGA } from "./isi";
import { JUMLAH, LEVEL } from "./mesin";

const css = (v: Record<string, number>) => v as React.CSSProperties;

interface TanggaProps {
  /** Anak tangga tempat Gegi berdiri, 0 (A1) sampai 4 (C1). */
  di: number;
  mood: GegiMood;
  /** Rentang yang menyala di halaman hasil. Tanpa ini, tangganya berwarna dan
   * tiap level ada contohnya. */
  nyala?: [bawah: number, atas: number];
}

/** Lima level. Hiasan saja: isinya sudah tertulis di dekatnya. */
export const Tangga = ({ di, mood, nyala }: TanggaProps) => (
  <div
    className={classNames("undak", nyala && "nyala")}
    style={css({ "--di": di })}
    aria-hidden="true"
  >
    {!nyala && (
      <>
        <i className="matahari" />
        <i className="awan" />
      </>
    )}
    {LEVEL.map((l, i) => (
      <div
        key={l}
        className={classNames(
          "anak",
          `n${i}`,
          nyala && i >= nyala[0] && i <= nyala[1] && "di",
        )}
        style={css({ "--n": i })}
      >
        {l}
        {!nyala && <small>{CONTOH_TANGGA[i]}</small>}
      </div>
    ))}
    <span className={classNames("pijak-g", nyala && di > 0 && "lompat")}>
      <Gegi mood={mood} size={250} />
    </span>
  </div>
);

/** Satu anak tangga tiap soal. Isinya cuma kemajuan, bukan nilai. */
export const Jalan = ({ di, mood }: { di: number; mood: GegiMood }) => (
  <div className="jalan" style={css({ "--di": di })} aria-hidden="true">
    <i className="tp di" />
    {Array.from({ length: JUMLAH }, (_, i) => (
      <i
        key={i}
        className={classNames("tp", i < di && "di")}
        style={css({ "--n": i + 1 })}
      />
    ))}
    <i className="tp ujung" style={css({ "--n": JUMLAH })}>
      <b />
    </i>
    {/* Kunci baru tiap soal, supaya lompatannya terulang. */}
    <span className="pijak-g">
      <span key={di} className={di ? "lompat" : undefined}>
        <Gegi mood={mood} size={180} />
      </span>
    </span>
  </div>
);

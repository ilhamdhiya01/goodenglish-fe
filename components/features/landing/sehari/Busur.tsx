import classNames from "classnames";
import React from "react";

import { Bola, type Hari } from "./Rencana";

// Oval di belakang HP, dalam px; sama dengan --rx dan --ry di sehari.css.
const RX = 276;
const RY = 326;

interface BusurProps {
  hari: Hari;
  /** Nomor langkah yang terbuka di HP, atau -1. */
  kini: number;
  pilih: (i: number) => void;
}

/** Daftar langkah hari ini: melengkung di samping HP di layar lebar, berjajar di
 * atasnya di HP. */
const Busur = ({ hari: { langkah, beres }, kini, pilih }: BusurProps) => {
  const n = langkah.length;
  const jarak = n > 6 ? 14.2 : n > 4 ? 17.6 : 24;
  const sudut = (((n - 1) / 2) * jarak * Math.PI) / 180;
  const x = (RX + RX * Math.cos(sudut)).toFixed(2);
  const [y1, y2] = [-1, 1].map((a) =>
    (RY + a * RY * Math.sin(sudut)).toFixed(2),
  );
  // Garisnya terisi sampai langkah pertama yang belum selesai.
  const belum = langkah.findIndex((l) => !beres.includes(l.id));
  const terisi = belum < 0 ? 1 : belum / (n - 1);
  return (
    <div className="busur">
      <svg id="jejak-b" aria-hidden="true">
        <path
          d={`M${x} ${y1}A${RX} ${RY} 0 0 1 ${x} ${y2}`}
          pathLength={1}
          strokeDasharray="1 2"
          strokeDashoffset={1 - terisi}
        />
      </svg>
      <ol
        id="busur"
        className={n > 6 ? "rapat" : undefined}
        aria-label="Langkah belajar hari ini"
        style={
          {
            "--n": n,
            "--kl": n > 6 ? 4 : n,
            "--st": `${jarak}deg`,
          } as React.CSSProperties
        }
      >
        {langkah.map((l, i) => {
          const selesai = beres.includes(l.id);
          return (
            <li
              key={l.id}
              data-langkah={l.id}
              className={classNames(selesai && "beres")}
              style={{ "--i": i } as React.CSSProperties}
            >
              <button
                type="button"
                aria-current={i === kini ? "step" : undefined}
                onClick={() => pilih(i)}
              >
                <Bola l={l} beres={selesai} />
                <b>{l.nama}</b>
                <small>{l.ringkas}</small>
                <span className="sr">{selesai && ", selesai"}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default Busur;

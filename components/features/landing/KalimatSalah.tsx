import React, { Fragment } from "react";

import { tandai } from "./periksa";

interface KalimatSalahProps {
  salah: string;
  benar: string;
}

/** Kalimat salah dengan garis bergelombang di kata yang perlu dibetulkan. */
const KalimatSalah = ({ salah, benar }: KalimatSalahProps) => (
  <p className="kal" lang="en">
    {tandai(salah, benar).map((p, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        {p.beda ? <span className="ulir">{p.teks}</span> : p.teks}
      </Fragment>
    ))}
  </p>
);

export default KalimatSalah;

import classNames from "classnames";
import React from "react";
import { LuChevronRight } from "react-icons/lu";

import { namaTopik } from "@/const/ngobrol.constant";
import type { Obrolan } from "@/lib/ngobrol/ngobrol.types";
import { teksHari, teksLama } from "@/lib/ngobrol/tampilan";

import { Judul, Layar, TEBAL } from "./Potongan";

const teksKoreksi = (n: number | null) =>
  n === null ? "Belum ada catatan" : n ? `${n} koreksi` : "Tanpa koreksi";

interface RiwayatProps {
  /** Terbaru dulu. */
  obrolan: Obrolan[];
  onBuka: (id: string) => void;
  onKembali: () => void;
}

const Riwayat = ({ obrolan, onBuka, onKembali }: RiwayatProps) => (
  <Layar judul="Riwayat ngobrol" ke="Ngobrol Live" onKembali={onKembali}>
    <Judul kecil>Riwayat ngobrol</Judul>
    <ul className="m-0 flex list-none flex-col p-0 max-md:-mt-[18px] md:rounded-xl md:border md:border-line md:bg-surface md:px-5 md:py-1">
      {obrolan.map((o) => (
        <li key={o.id} className="border-b border-line last:border-b-0">
          <button
            type="button"
            onClick={() => onBuka(o.id)}
            className="flex min-h-[66px] w-full cursor-pointer items-center gap-3 rounded-sm py-2.5 text-left text-ink focus-ring"
          >
            <span className="flex min-w-0 flex-1 flex-col">
              <span className={classNames("md:text-[14.5px]", TEBAL)}>
                {namaTopik(o.topik)}
              </span>
              <span className="text-[13.5px] leading-[19px] text-ink-2 md:text-[13px]">
                {teksHari(o.mulai)} · {teksLama(o.detik)} · {o.giliran} giliran
              </span>
            </span>
            <span className="shrink-0 text-[13.5px] font-bold text-ink-2 md:text-[13px] md:font-semibold">
              {teksKoreksi(o.koreksi)}
            </span>
            <LuChevronRight
              aria-hidden
              size={18}
              className="shrink-0 text-ink-2"
            />
          </button>
        </li>
      ))}
    </ul>
  </Layar>
);

export default Riwayat;

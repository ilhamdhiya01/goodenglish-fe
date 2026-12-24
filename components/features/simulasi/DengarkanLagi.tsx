import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import PlayPulse from "@/components/ui/play-pulse";

import { TEBAL } from "./Bagian";

/** Memutar beberapa berkas berurutan; ketukan berikutnya menghentikannya. */
const DengarkanLagi = ({ alamat }: { alamat: string[] }) => {
  const [status, setStatus] = useState<"diam" | "jalan" | "gagal">("diam");
  const pemutar = useRef<HTMLAudioElement>(null);
  useEffect(() => () => pemutar.current?.pause(), []);

  const klik = () => {
    if (status === "jalan") {
      pemutar.current?.pause();
      setStatus("diam");
      return;
    }
    const el = new Audio();
    pemutar.current = el;
    let ke = 0;
    const gagal = () => {
      if (pemutar.current === el) setStatus("gagal");
    };
    const putar = () => {
      el.src = alamat[ke];
      // Dihentikan sebelum sempat bunyi bukan kegagalan.
      el.play().catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === "AbortError")) gagal();
      });
    };
    el.onended = () => {
      ke++;
      if (ke < alamat.length) putar();
      else setStatus("diam");
    };
    setStatus("jalan");
    putar();
  };

  return (
    <div className="flex items-center gap-3.5">
      <PlayPulse
        size={56}
        playing={status === "jalan"}
        label={status === "jalan" ? "Berhenti" : "Dengarkan lagi"}
        onClick={klik}
      />
      <div className="flex min-w-0 flex-col gap-px">
        <span className={classNames("text-[15.5px] leading-[22px]", TEBAL)}>
          Dengarkan lagi
        </span>
        <span role="status" className="text-[13.5px] leading-[19px] text-ink-2">
          {status === "gagal"
            ? "Audionya gagal diputar. Cek koneksimu, lalu coba lagi."
            : "Di pembahasan boleh diulang sesering apa pun."}
        </span>
      </div>
    </div>
  );
};

export default DengarkanLagi;

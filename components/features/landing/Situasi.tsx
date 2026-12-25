"use client";

import classNames from "classnames";
import React, { useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import PlayPulse from "@/components/ui/play-pulse/PlayPulse";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import { type Situasi as IsiSituasi, TUJUAN } from "./data";
import { gerakanMinimal } from "./gerak";
import { panah } from "./panah";
import { suaraBaris } from "./rekaman";
import { hentikanSuara, ucap, useSedangBunyi } from "./suara";
import { useLandingStore } from "./useLandingStore";

const SUARA = "situasi";

/** Cuplikan percakapan satu situasi dan misinya. */
const Percakapan = ({ s, hp }: { s: IsiSituasi; hp: boolean }) => {
  const [dibaca, setDibaca] = useState(-1);
  const bunyi = useSedangBunyi(SUARA);

  const putar = (i: number) => {
    setDibaca(i < s.baris.length ? i : -1);
    const b = s.baris[i];
    if (b)
      ucap(b.en, SUARA, {
        selesai: () => putar(i + 1),
        suara: suaraBaris(s, b.siapa),
      });
  };

  return (
    <div className="dialog">
      <p className="di">
        {s.tempat}. Level {s.level}.
      </p>
      <ol className="gel">
        {s.baris.map((b, i) => (
          <li
            key={b.en}
            className={classNames(
              b.siapa === "Kamu" && "aku",
              i === dibaca && "baca",
            )}
          >
            <span className="sr">{b.siapa}: </span>
            <span lang="en">{b.en}</span>
            <small>{b.id}</small>
          </li>
        ))}
      </ol>
      <div className="putar">
        <PlayPulse
          playing={bunyi}
          label="Dengarkan percakapan ini"
          onClick={() => putar(0)}
          size={hp ? 80 : 96}
        />
        <span>Dengarkan percakapannya</span>
      </div>
      <details className="misi" open={!hp}>
        <summary>
          Misimu
          <LuChevronDown className="i" />
        </summary>
        <ol>
          {s.misi.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ol>
      </details>
    </div>
  );
};

/** Tujuan belajar, situasinya, dan cuplikan percakapannya. Tujuannya juga ikut
 * ke pesan WhatsApp. */
const Situasi = () => {
  const tujuan = useLandingStore((s) => s.tujuan);
  const [ke, setKe] = useState(0);
  const hp = useMediaQuery("(max-width: 899px)");
  const daftar = useRef<HTMLDivElement>(null);
  const { situasi } = TUJUAN[tujuan];

  const pilihTujuan = (i: number) => {
    hentikanSuara();
    useLandingStore.setState({ tujuan: i });
    setKe(0);
  };
  const pilihSituasi = (i: number, tombol: HTMLElement) => {
    hentikanSuara();
    setKe(i);
    if (hp)
      daftar.current?.scrollTo({
        left: tombol.offsetLeft - 20,
        behavior: gerakanMinimal() ? "auto" : "smooth",
      });
  };

  return (
    <section className="situasi-s" id="situasi">
      <div className="wrap">
        <div className="kepala">
          <h2>Kamu mau ngomong Inggris di mana?</h2>
          <p className="lead">
            Pilih tujuanmu dan intip percakapannya. Di aplikasi kamu yang
            menjawab, pakai suara atau ketikan. Bingung? Minta contoh
            jawabannya.
          </p>
        </div>
        <div className="meja-s">
          <div
            className="tuju"
            role="tablist"
            aria-label="Tujuan belajar"
            onKeyDown={panah(pilihTujuan)}
          >
            {TUJUAN.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tujuan-${t.id}`}
                aria-controls="daftar-situasi"
                aria-selected={i === tujuan}
                tabIndex={i === tujuan ? 0 : -1}
                onClick={() => pilihTujuan(i)}
              >
                {t.nama}
              </button>
            ))}
          </div>
          <div
            ref={daftar}
            className="daftar-s"
            role="tabpanel"
            id="daftar-situasi"
            aria-labelledby={`tujuan-${TUJUAN[tujuan].id}`}
          >
            {situasi.map((s, i) => (
              <button
                key={s.judul}
                type="button"
                aria-pressed={i === ke}
                onClick={(e) => pilihSituasi(i, e.currentTarget)}
              >
                {s.judul}
              </button>
            ))}
          </div>
          <Percakapan key={situasi[ke].judul} s={situasi[ke]} hp={hp} />
        </div>
      </div>
    </section>
  );
};

export default Situasi;

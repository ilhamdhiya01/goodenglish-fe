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

const SUARA = "situasi";

/** Cuplikan percakapan satu situasi. */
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
          label="Putar obrolan ini"
          onClick={() => putar(0)}
          size={hp ? 64 : 84}
        />
        <span>Putar obrolannya</span>
      </div>
    </div>
  );
};

/** Tujuan belajar, situasinya, cuplikan percakapannya, dan misinya. */
const Situasi = () => {
  const [tujuan, setTujuan] = useState(0);
  const [ke, setKe] = useState(0);
  const hp = useMediaQuery("(max-width: 899px)");
  const daftar = useRef<HTMLDivElement>(null);
  const { situasi } = TUJUAN[tujuan];

  const pilihTujuan = (i: number) => {
    hentikanSuara();
    setTujuan(i);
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
            Pilih satu, lalu intip obrolannya. Di aplikasi, bagian yang biru
            kamu yang jawab, boleh bicara boleh ketik. Kalau buntu, kamu bisa
            minta contoh jawaban. <span className="pkt">Ada di Premium</span>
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
          <details className="misi" open={!hp}>
            <summary>
              Misimu di sini
              <LuChevronDown className="i" />
            </summary>
            <ol>
              {situasi[ke].misi.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </section>
  );
};

export default Situasi;

"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import { LEVEL } from "./data";

/** Lima level sebagai tangga, lalu bukti belajarnya (dilipat di HP). */
const Level = () => {
  const hp = useMediaQuery("(max-width: 899px)");
  const tangga = useRef<HTMLOListElement>(null);
  /** Tangganya sudah terlihat, jadi naik satu per satu. */
  const [tiba, setTiba] = useState(false);

  useEffect(() => {
    const amati = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setTiba(true);
        amati.disconnect();
      },
      { threshold: 0.35 },
    );
    amati.observe(tangga.current!);
    return () => amati.disconnect();
  }, []);

  return (
    <section className="naik" id="level">
      <div className="wrap">
        <div className="kepala">
          <h2>Dari kenalan sampai nego gaji.</h2>
          <p className="lead">
            Materinya 44 minggu dalam lima level, dirancang mengacu pada CEFR,
            ukuran kemampuan bahasa yang dipakai banyak negara. Nggak tahu mulai
            dari mana? Ada tes penempatan.
          </p>
        </div>
        <ol ref={tangga} className={classNames("tangga", tiba && "tiba")}>
          {LEVEL.map((l, i) => (
            <li
              key={l.nama}
              style={
                {
                  "--n": i + 1,
                  "--w": l.latar,
                  "--c": l.teks,
                } as React.CSSProperties
              }
            >
              <b>{l.nama}</b>
              <span>{l.minggu} minggu</span>
              <em>{l.contoh}</em>
              {i === 0 && (
                <Gegi mood="senang" size={300} lazy className="dasar" />
              )}
              {i === LEVEL.length - 1 && (
                <Gegi mood="berhasil" size={300} lazy className="puncak" />
              )}
            </li>
          ))}
        </ol>
        <details className="misi bukti-d" open={!hp}>
          <summary>
            Cek mingguan, ujian, dan sertifikat
            <LuChevronDown className="i" />
          </summary>
          <div className="bukti">
            <ul className="syarat">
              <li>
                <b>Tiap minggu ada cek kecil</b>
                <span>
                  Kosakata, grammar, menyimak, dan satu tugas. Di aplikasi
                  namanya checkpoint.
                </span>
              </li>
              <li>
                <b>Di akhir level ada ujian dan sertifikat</b>
                <span>
                  Lulusnya kalau total nilaimu minimal 75% dan tiap bagian
                  minimal 60%. Sertifikatnya tanda lulus dari GoodEnglish, bukan
                  sertifikat tes resmi.
                </span>
              </li>
            </ul>
            <figure className="sertif">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/sertifikat.webp"
                alt="Contoh sertifikat kelulusan level dari GoodEnglish"
                width={1000}
                height={706}
                loading="lazy"
              />
            </figure>
          </div>
        </details>
      </div>
    </section>
  );
};

export default Level;

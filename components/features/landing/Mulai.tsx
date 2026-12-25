"use client";

import React from "react";

import type { DataPemilik } from "@/const/kontak.constant";

import TombolWa from "./TombolWa";
import { usePesan } from "./useLandingStore";

/** Yang terjadi setelah "Minta akses". Data pemilik yang kosong tidak tampil. */
const Mulai = ({ data }: { data: DataPemilik }) => {
  const pesan = usePesan();
  const { wa, lamaBalasan, pembuat } = data;
  const biaya = [
    data.biaya && `Biaya: ${data.biaya}`,
    data.masaBerlaku && `Berlaku ${data.masaBerlaku}`,
  ].filter(Boolean);

  return (
    <section className="mulai" id="mulai">
      <div className="wrap">
        <div>
          <h2>Setelah kamu menekan tombolnya</h2>
          <ol className="langkah">
            <li>
              <i aria-hidden="true">1</i>
              <div>
                <h3>Kirim pesan ke admin</h3>
                <p>
                  Pesannya sudah kami tulis, isinya ikut pilihanmu di halaman
                  ini.
                </p>
                {wa && (
                  <span className="tanda hp-tidak">WhatsApp admin: +{wa}</span>
                )}
              </div>
            </li>
            <li>
              <i aria-hidden="true">2</i>
              <div>
                <h3>Terima token</h3>
                <p>
                  Token itu kode masuk pribadimu, dibuatkan admin. GoodEnglish
                  tidak punya pendaftaran sendiri.
                </p>
                {biaya.length > 0 && (
                  <span className="tanda">{biaya.join(". ")}</span>
                )}
              </div>
            </li>
            <li>
              <i aria-hidden="true">3</i>
              <div>
                <h3>Masuk dan mulai</h3>
                <p>
                  Pilih tujuan, level, dan waktu belajarmu. Langkah hari pertama
                  langsung muncul.
                </p>
              </div>
            </li>
          </ol>
        </div>
        <div
          className="wa"
          role="group"
          aria-label="Contoh percakapan dengan admin"
        >
          <div className="atas-wa">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/gegi-kepala.webp"
              alt=""
              width={42}
              height={42}
              loading="lazy"
            />
            <div>
              Admin GoodEnglish<small>Contoh percakapan</small>
            </div>
          </div>
          <p className="b aku">{pesan}</p>
          {lamaBalasan && (
            <span className="tanda jeda">Lama balasan: {lamaBalasan}</span>
          )}
          <p className="b">
            Halo! Ini tokenmu: <b>ge_••••••••</b>
            <br />
            Masukkan di halaman Masuk, ya.
          </p>
          <TombolWa wa={wa} className="btn app">
            Minta akses lewat WhatsApp
          </TombolWa>
        </div>
        {pembuat.nama && pembuat.cerita && (
          <div className="pembuat">
            {pembuat.foto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={pembuat.foto}
                alt=""
                width={60}
                height={60}
                loading="lazy"
              />
            )}
            <div>
              <h3>Siapa yang membuat GoodEnglish?</h3>
              <p>
                <b>{pembuat.nama}.</b> {pembuat.cerita}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Mulai;

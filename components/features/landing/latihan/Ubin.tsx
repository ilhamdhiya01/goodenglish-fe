import classNames from "classnames";
import React, { useState } from "react";
import { LuCheck } from "react-icons/lu";

import PlayPulse from "@/components/ui/play-pulse/PlayPulse";

import {
  ARTIKEL,
  KALIMAT,
  KALIMAT_AUDIO,
  KARTU,
  type Kata as IsiKata,
  NAMA_ORANG,
  PASANGAN,
} from "../data";
import { fokuskan } from "../sehari/Layar";
import { ucap, useAdaSuara, useSedangBunyi } from "../suara";
import TombolSuara, { IkonSuara } from "../TombolSuara";

// Enam contoh latihan. Jawabannya contoh tetap, dan tidak ada yang disimpan.

export const Baca = () => {
  // Kata pertama yang terbuka: "introduces".
  const [kata, setKata] = useState(KALIMAT[2][8] as IsiKata);
  const [disimpan, setDisimpan] = useState<string[]>([]);
  return (
    <article className="ubin u-baca">
      <h3>Bacaan baru tiap hari</h3>
      <p className="u-k">Ketuk kata mana saja untuk melihat artinya.</p>
      <p className="par" lang="en">
        {KALIMAT.map((kalimat, i) =>
          kalimat.map((k, j) => {
            if (typeof k === "string") return null;
            const berikut = kalimat[j + 1];
            return (
              <React.Fragment key={`${i}-${j}`}>
                {(i > 0 || j > 0) && " "}
                {/* Tanda bacanya tidak pindah ke awal baris sendirian. */}
                <span className="utuh">
                  <button
                    type="button"
                    className={classNames(
                      k.baru && "kos",
                      k === kata && "pilih",
                    )}
                    onClick={() => setKata(k)}
                  >
                    {k.teks}
                  </button>
                  {typeof berikut === "string" && berikut}
                </span>
              </React.Fragment>
            );
          }),
        )}
      </p>
      <div className="kata-k" aria-live="polite" tabIndex={-1}>
        <div>
          <b lang="en">{kata.dasar}</b>
          {kata.lafal && <span> /{kata.lafal}/</span>}
        </div>
        <TombolSuara teks={kata.dasar} />
        <span>{kata.arti}</span>
        {kata.arti !== NAMA_ORANG &&
          (disimpan.includes(kata.dasar) ? (
            <p className="simpan-ok">
              <LuCheck className="i" />
              Tersimpan. Muncul di Ulang besok.
            </p>
          ) : (
            <button
              className="btn app"
              type="button"
              onClick={(e) => {
                // Tombolnya hilang, jadi fokusnya pindah ke kartunya.
                fokuskan(e.currentTarget.parentElement);
                setDisimpan([...disimpan, kata.dasar]);
              }}
            >
              Simpan ke Ulang
            </button>
          ))}
      </div>
    </article>
  );
};

const NILAI_KARTU = [
  { kelas: "l", nama: "Lupa", jeda: "besok" },
  { kelas: "r", nama: "Ragu", jeda: "2 hari" },
  { kelas: "g", nama: "Ingat", jeda: "7 hari" },
];

export const Kosakata = () => {
  const [ke, setKe] = useState(0);
  const [terbuka, setTerbuka] = useState(false);
  const [disentuh, setDisentuh] = useState(false);
  const k = KARTU[ke % KARTU.length];
  const fokus = disentuh ? fokuskan : undefined;
  return (
    <article className="ubin u-kosa">
      <h3>Sekitar 6.500 kartu kosakata</h3>
      <p className="u-k">Ingat dulu artinya, baru buka.</p>
      {terbuka ? (
        <div key="balik" className="flip balik">
          <span className="kecil" lang="en">
            {k.kata}
          </span>
          <span className="en">{k.arti}</span>
          <b lang="en">{k.contoh}</b>
          <span className="kecil">{k.artiContoh}</span>
          <div className="kaki nilai">
            {NILAI_KARTU.map((n) => (
              <button
                key={n.kelas}
                ref={n.kelas === "g" ? fokus : undefined}
                className={n.kelas}
                type="button"
                onClick={() => {
                  setTerbuka(false);
                  setKe(ke + 1);
                }}
              >
                {n.nama}
                <small>{n.jeda}</small>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div key="depan" className="flip">
          <div className="baris">
            <span className="en" lang="en">
              {k.kata}
            </span>
            <TombolSuara teks={k.kata} />
          </div>
          <span className="kecil">/{k.lafal}/</span>
          <div className="kaki">
            <button
              ref={fokus}
              className="btn app"
              type="button"
              onClick={() => {
                setDisentuh(true);
                setTerbuka(true);
              }}
            >
              Buka jawaban
            </button>
          </div>
        </div>
      )}
    </article>
  );
};

export const Grammar = () => {
  const [dipilih, setDipilih] = useState<number | null>(null);
  return (
    <article className="ubin u-gram gelap">
      <h3>21 topik grammar, sekitar 2.450 soal</h3>
      <div className="isi-gram">
        <p className="soal" lang="en">
          My neighbor has ___ old car.
        </p>
        <div className="opsi">
          {ARTIKEL.map((a, i) => (
            <button
              key={a.teks}
              type="button"
              className={classNames(i === dipilih && (a.benar ? "ok" : "bad"))}
              onClick={() => setDipilih(i)}
            >
              {a.teks}
            </button>
          ))}
        </div>
        <p className="kenapa" role="status">
          {dipilih === null
            ? "Pilih satu. Alasannya langsung muncul, juga kalau salah."
            : ARTIKEL[dipilih].kenapa}
        </p>
      </div>
    </article>
  );
};

const SUARA_SIMAK = "simak";

export const Simak = () => {
  const [didengar, setDidengar] = useState(false);
  const ada = useAdaSuara();
  const bunyi = useSedangBunyi(SUARA_SIMAK);
  return (
    <article className="ubin u-simak">
      <h3>Audio baru tiap hari</h3>
      <p className="u-k">Dari paham isinya sampai menulis ulang kalimatnya.</p>
      {ada && (
        <div className="orb">
          <PlayPulse
            playing={bunyi}
            label="Putar contoh audio"
            onClick={() =>
              ucap(KALIMAT_AUDIO, SUARA_SIMAK, () => setDidengar(true))
            }
            size={132}
          />
        </div>
      )}
      <p className="teks-s" role="status">
        {bunyi ? (
          "Dengarkan dulu…"
        ) : didengar || !ada ? (
          <span lang="en">“{KALIMAT_AUDIO}”</span>
        ) : (
          "Tekan bolanya"
        )}
      </p>
    </article>
  );
};

export const Lafal = () => {
  const [ke, setKe] = useState(0);
  const [target, setTarget] = useState<string | null>(null);
  const [jawaban, setJawaban] = useState<{
    kata: string;
    benar: boolean;
    target: string;
  } | null>(null);
  const ada = useAdaSuara();

  const putar = () => {
    if (target !== null) return ucap(target, "tebak");
    const berikut = (ke + 1) % PASANGAN.length;
    const baru = PASANGAN[berikut][Math.random() < 0.5 ? 0 : 1];
    setKe(berikut);
    setTarget(baru);
    setJawaban(null);
    ucap(baru, "tebak");
  };
  const pilih = (kata: string) => {
    if (target === null) return ucap(kata, "tebak");
    setJawaban({ kata, benar: kata === target, target });
    setTarget(null);
  };

  return (
    <article className="ubin u-lafal gelap">
      <h3>Telingamu bisa bedakan?</h3>
      <p className="u-j" role="status">
        {!ada && "Bunyinya mirip, artinya jauh."}
        {ada && target !== null && "Yang mana?"}
        {ada &&
          target === null &&
          (jawaban
            ? jawaban.benar
              ? "Tepat! Putar lagi untuk pasangan lain."
              : `Bukan, tadi “${jawaban.target}”. Ketuk keduanya dan bandingkan.`
            : "Putar satu kata, lalu tebak yang mana.")}
      </p>
      <div className="dua">
        {PASANGAN[ke].map((k) => (
          <button
            key={k}
            type="button"
            lang="en"
            className={classNames(
              k === jawaban?.kata && (jawaban.benar ? "ok" : "bad"),
            )}
            onClick={() => pilih(k)}
          >
            {k}
          </button>
        ))}
      </div>
      {ada && (
        <button className="btn" type="button" onClick={putar}>
          <IkonSuara />
          Putar satu kata
        </button>
      )}
    </article>
  );
};

export const TanyaAi = () => (
  <article className="ubin u-tanya">
    <h3>Tanya AI, sekalian cek kalimatmu</h3>
    <div className="tny">
      <p className="aku" lang="en">
        Let&apos;s discuss about it tomorrow.
      </p>
      <div className="ai">
        <b lang="en">Let&apos;s discuss it tomorrow.</b>
        <span className="kecil">
          <i lang="en">Discuss</i> tidak butuh <i lang="en">about</i>.
        </span>
      </div>
      <span className="cap">
        <LuCheck className="i" />
        Masuk Buku kesalahanku
      </span>
    </div>
  </article>
);

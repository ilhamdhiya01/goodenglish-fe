import classNames from "classnames";
import React, { useState } from "react";

import PlayPulse from "@/components/ui/play-pulse/PlayPulse";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import {
  ARTIKEL,
  type IdLangkah,
  KALIMAT,
  KALIMAT_AUDIO,
  KARTU,
  type Kata as IsiKata,
  NAMA_ORANG,
} from "../data";
import { kapanLagi } from "../Malam";
import { CONTOH, type Nilai, nilai, polos } from "../periksa";
import { ucap, useAdaSuara, useSedangBunyi } from "../suara";
import { useHariIni } from "../tanggal";
import TombolSuara from "../TombolSuara";
import Layar, { fokuskan } from "./Layar";

// Isi tiap langkah di HP. Naskahnya tetap, bukan AI.

interface LangkahProps {
  /** Langkahnya sudah dijawab. `fokus` memindahkan fokus ke tombol "Lanjut". */
  selesaikan: (fokus?: boolean) => void;
}

const Hasil = ({
  jenis,
  children,
}: {
  jenis: Nilai | null;
  children: React.ReactNode;
}) => (
  <div className={classNames("hsl", jenis)} role="status" hidden={!jenis}>
    {jenis && children}
  </div>
);

const TombolMati = ({ children }: { children: React.ReactNode }) => (
  <button type="button" className="btn app" disabled>
    {children}
  </button>
);

interface PilihanProps {
  isi: React.ReactNode[];
  /** Nomor jawaban yang benar. */
  benar: number;
  dipilih: number | null;
  pilih: (i: number) => void;
}

const Pilihan = ({ isi, benar, dipilih, pilih }: PilihanProps) => (
  <div className="plh">
    {isi.map((x, i) => (
      <button
        key={i}
        type="button"
        className={classNames(i === dipilih && (i === benar ? "ok" : "bad"))}
        onClick={() => pilih(i)}
      >
        {x}
      </button>
    ))}
  </div>
);

const Ulang = ({ selesaikan }: LangkahProps) => {
  const [teks, setTeks] = useState(CONTOH.salah.replace(".", ""));
  const [hasil, setHasil] = useState<Nilai | "sama" | null>(null);
  const hariIni = useHariIni();
  const dinilai = hasil !== null && hasil !== "sama";

  const cek = () => {
    const isi = teks.trim();
    if (!isi || dinilai) return;
    if (polos(isi) === polos(CONTOH.salah)) {
      setHasil("sama");
      return;
    }
    setHasil(nilai(CONTOH, isi));
    selesaikan(true);
  };

  return (
    <Layar
      judul="Ulang hari ini"
      hasil={hasil}
      bawah={
        <button
          type="button"
          className="btn app"
          disabled={!teks.trim()}
          onClick={cek}
        >
          Cek
        </button>
      }
    >
      <div className="krt">
        <small>Kesalahan, dari Main peran kemarin</small>
        <p className="bs" lang="en">
          I want two <span className="ulir">latte.</span>
        </p>
        <label htmlFor="ulang-hp">
          <small className="lbl">Betulkan kalimatnya</small>
        </label>
        <input
          className="isi-t"
          id="ulang-hp"
          lang="en"
          maxLength={60}
          autoComplete="off"
          autoCapitalize="sentences"
          spellCheck={false}
          enterKeyHint="done"
          readOnly={dinilai}
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            cek();
          }}
        />
      </div>
      <Hasil jenis={hasil === "sama" ? "near" : hasil}>
        {hasil === "sama" &&
          "Kalimatnya belum berubah. Latte-nya dua, jadi ada yang kurang di ujungnya."}
        {hasil === "ok" && (
          <>
            <b>Tepat.</b> {kapanLagi("ok", hariIni)}
          </>
        )}
        {hasil === "near" && (
          <>
            <b>Hampir.</b> Yang benar: <span lang="en">{CONTOH.benar}</span>{" "}
            {kapanLagi("near", hariIni)}
          </>
        )}
        {hasil === "bad" && (
          <>
            <b>Belum tepat.</b> Yang benar:{" "}
            <span lang="en">{CONTOH.benar}</span> {CONTOH.kenapa}
          </>
        )}
      </Hasil>
    </Layar>
  );
};

const NILAI_KATA: {
  jenis: Nilai;
  kelas?: string;
  nama: string;
  jeda: string;
}[] = [
  { jenis: "bad", kelas: "l", nama: "Lupa", jeda: "besok" },
  { jenis: "near", nama: "Ragu", jeda: "2 hari" },
  { jenis: "ok", kelas: "g", nama: "Ingat", jeda: "7 hari" },
];

const Kata = ({ selesaikan }: LangkahProps) => {
  const [terbuka, setTerbuka] = useState(false);
  const [hasil, setHasil] = useState<Nilai | null>(null);
  const k = KARTU[0];
  return (
    <Layar
      judul="Kosakata minggu ini"
      hasil={hasil}
      bawah={
        terbuka ? (
          <div className="tgn">
            {NILAI_KATA.map((n) => (
              <button
                key={n.jenis}
                ref={n.jenis === "ok" ? fokuskan : undefined}
                type="button"
                className={n.kelas}
                onClick={() => {
                  setHasil(n.jenis);
                  selesaikan(true);
                }}
              >
                {n.nama}
                <small>{n.jeda}</small>
              </button>
            ))}
          </div>
        ) : (
          <button
            type="button"
            className="btn app"
            onClick={() => setTerbuka(true)}
          >
            Buka jawaban
          </button>
        )
      }
    >
      <div className={classNames("krt", terbuka && "pth")}>
        <div className="brs">
          <p className="bs besar" lang="en">
            {k.kata}
          </p>
          <TombolSuara teks={k.kata} />
        </div>
        <small>/{k.lafal}/</small>
        <p className="jarak">
          {terbuka ? (
            <>
              <span className="bs">{k.arti}</span>
              <br />
              <span lang="en">{k.contoh}</span>
              <small>{k.artiContoh}</small>
            </>
          ) : (
            "Ucapkan artinya dan satu kalimat, lalu buka."
          )}
        </p>
      </div>
      <Hasil jenis={hasil}>
        {hasil === "bad" && (
          <>
            <b>Tidak apa-apa.</b> Kata ini muncul lagi besok.
          </>
        )}
        {hasil === "near" && (
          <>
            <b>Dicatat.</b> Muncul lagi 2 hari lagi.
          </>
        )}
        {hasil === "ok" && (
          <>
            <b>Bagus.</b> Muncul lagi 7 hari lagi.
          </>
        )}
      </Hasil>
    </Layar>
  );
};

/** Digarisbawahi di sini, selain kosakata minggu ini. */
const DIGARIS = ["starts", "hates"];

const Masuk = ({ selesaikan }: LangkahProps) => {
  const [kata, setKata] = useState<IsiKata | null>(null);
  const [disimpan, setDisimpan] = useState<string[]>([]);
  return (
    <Layar
      judul="First day at work"
      hasil={kata && kata.teks + disimpan.length}
      bawah={<TombolMati>Ketuk satu kata</TombolMati>}
    >
      <p className="bca" lang="en">
        {KALIMAT.slice(0, 2).map((kalimat, i) =>
          kalimat.map((k, j) => {
            if (typeof k === "string") return null;
            const berikut = kalimat[j + 1];
            return (
              <React.Fragment key={`${i}-${j}`}>
                {(i > 0 || j > 0) && " "}
                <span className="utuh">
                  <button
                    type="button"
                    className={classNames(
                      (k.baru || DIGARIS.includes(k.teks)) && "kos",
                      k === kata && "pilih",
                    )}
                    onClick={() => {
                      setKata(k);
                      selesaikan();
                    }}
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
      {kata && (
        <div className="lbr" tabIndex={-1}>
          <div className="brs">
            <p>
              <span className="bs" lang="en">
                {kata.dasar}
              </span>
              {kata.lafal && <small>/{kata.lafal}/</small>}
            </p>
            <TombolSuara teks={kata.dasar} />
          </div>
          <p>{kata.arti}</p>
          {kata.arti !== NAMA_ORANG &&
            (disimpan.includes(kata.dasar) ? (
              <p className="hsl ok" role="status">
                <b>Tersimpan.</b> Muncul di Ulang besok.
              </p>
            ) : (
              <button
                type="button"
                className="btn"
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
      )}
    </Layar>
  );
};

const Bentuk = ({ selesaikan }: LangkahProps) => {
  const [dipilih, setDipilih] = useState<number | null>(null);
  const jawaban = dipilih === null ? null : ARTIKEL[dipilih];
  return (
    <Layar
      judul="A atau an?"
      hasil={dipilih}
      bawah={<TombolMati>Pilih satu jawaban</TombolMati>}
    >
      <div className="krt pth">
        <small>Isi yang kosong</small>
        <p className="bs" lang="en">
          My neighbor has {jawaban && dipilih !== 2 ? jawaban.teks : "____"} old
          car.
        </p>
      </div>
      <Pilihan
        isi={ARTIKEL.map((a) => a.teks)}
        benar={1}
        dipilih={dipilih}
        pilih={(i) => {
          setDipilih(i);
          selesaikan();
        }}
      />
      <Hasil jenis={jawaban && (jawaban.benar ? "ok" : "bad")}>
        {jawaban?.kenapa}
      </Hasil>
    </Layar>
  );
};

const Pakai = ({ selesaikan }: LangkahProps) => {
  const [dicek, setDicek] = useState(false);
  return (
    <Layar
      judul="Kalimatmu hari ini"
      hasil={dicek || null}
      bawah={
        <button
          type="button"
          className="btn app"
          onClick={() => {
            setDicek(true);
            selesaikan(true);
          }}
        >
          Cek dengan AI
        </button>
      }
    >
      <div className="krt pth">
        <small>Contoh tulisan, dengan kata discuss</small>
        <p className="isi-t" lang="en">
          Let&apos;s discuss about it tomorrow.
        </p>
      </div>
      <Hasil jenis={dicek ? "near" : null}>
        <span lang="en">
          Let&apos;s discuss <s>about</s> it tomorrow.
        </span>
        <br />
        <b lang="en">Let&apos;s discuss it tomorrow.</b>
        <br />
        Discuss tidak butuh about. Discuss sudah berarti “membahas tentang”.
        <small className="jarak">
          Contoh hasil cek. Di aplikasi, AI memeriksa kalimat buatanmu.
        </small>
      </Hasil>
    </Layar>
  );
};

const BENSIN = "We ran out of gas on the way to the office.";

const Lancar = ({ selesaikan }: LangkahProps) => {
  const [dipilih, setDipilih] = useState<number | null>(null);
  const ada = useAdaSuara();
  const bunyi = useSedangBunyi("lancar");
  const lebar = useMediaQuery("(min-width: 900px)");
  return (
    <Layar
      judul="Dengar dulu, jangan dibaca"
      hasil={dipilih}
      bawah={<TombolMati>Pilih satu jawaban</TombolMati>}
    >
      <div className="dgr">
        {ada ? (
          <>
            <PlayPulse
              playing={bunyi}
              label="Putar kalimatnya"
              onClick={() => ucap(BENSIN, "lancar")}
              size={lebar ? 86 : 78}
            />
            <p>Ketuk untuk memutar.</p>
          </>
        ) : (
          <p className="bs" lang="en">
            We ran out of gas.
          </p>
        )}
      </div>
      <p>
        <b>Apa yang terjadi?</b>
      </p>
      <Pilihan
        isi={[
          "Bensin mereka habis",
          "Mereka lari ke kantor",
          "Kantornya sudah tutup",
        ]}
        benar={0}
        dipilih={dipilih}
        pilih={(i) => {
          setDipilih(i);
          selesaikan();
        }}
      />
      <Hasil jenis={dipilih === null ? null : dipilih === 0 ? "ok" : "bad"}>
        {dipilih === 0 ? <b>Tepat.</b> : "Belum."} Kalimatnya:{" "}
        <span lang="en">{BENSIN}</span>
      </Hasil>
    </Layar>
  );
};

const Tambahan = ({ selesaikan }: LangkahProps) => {
  const [dipilih, setDipilih] = useState<number | null>(null);
  return (
    <Layar
      judul="Satu bacaan lagi"
      hasil={dipilih}
      bawah={<TombolMati>Pilih satu jawaban</TombolMati>}
    >
      <div className="krt pth">
        <p className="bs kecil-18" lang="en">
          {KALIMAT_AUDIO}
        </p>
      </div>
      <p className="jarak">
        <b>Kapan laporannya diselesaikan?</b>
      </p>
      <Pilihan
        isi={["Hari ini", "Besok", "Jumat"]}
        benar={1}
        dipilih={dipilih}
        pilih={(i) => {
          setDipilih(i);
          selesaikan();
        }}
      />
      <Hasil jenis={dipilih === null ? null : dipilih === 1 ? "ok" : "bad"}>
        {dipilih === 1 ? <b>Tepat.</b> : "Belum."} Jumat itu batas akhirnya.
        Laporannya diselesaikan besok.
      </Hasil>
    </Layar>
  );
};

const BALASAN = ["Pretty good, thanks. How about you?", "I very good, thanks."];

const Peran = ({ selesaikan }: LangkahProps) => {
  const [dipilih, setDipilih] = useState<number | null>(null);
  return (
    <Layar
      judul="Small talk sebelum meeting"
      hasil={dipilih}
      bawah={<TombolMati>Pilih balasanmu</TombolMati>}
    >
      <div className="gbg">
        <p lang="en">Hey! How&apos;s it going?</p>
        {dipilih !== null && (
          <>
            <p className="aku" lang="en">
              {BALASAN[dipilih]}
            </p>
            <p lang="en">Not bad. Busy week though.</p>
          </>
        )}
      </div>
      {dipilih === null && (
        <Pilihan
          isi={BALASAN.map((b) => (
            <span key={b} lang="en">
              {b}
            </span>
          ))}
          benar={0}
          dipilih={null}
          pilih={(i) => {
            setDipilih(i);
            selesaikan(true);
          }}
        />
      )}
      <Hasil jenis={dipilih === null ? null : dipilih === 0 ? "ok" : "near"}>
        <b>Setelah ngobrol:</b>{" "}
        {dipilih === 0 ? (
          "tidak ada yang perlu dibetulkan."
        ) : (
          <>
            <span lang="en">I&apos;m very good, thanks.</span> Good itu sifat,
            jadi butuh am. Kalimat ini masuk ke Ulang.
          </>
        )}
      </Hasil>
    </Layar>
  );
};

export const ISI_LANGKAH: Record<IdLangkah, React.FC<LangkahProps>> = {
  ulang: Ulang,
  kata: Kata,
  masuk: Masuk,
  bentuk: Bentuk,
  pakai: Pakai,
  lancar: Lancar,
  plus: Tambahan,
  peran: Peran,
};

"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import { LuMic } from "react-icons/lu";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import ProgressBar from "@/components/ui/progress-bar";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { releaseSpeech, speak, speakAll } from "@/lib/helpers/speech.helper";
import {
  extensionOf,
  type RecordedClip,
  type RecorderError,
  useVoiceRecorder,
} from "@/lib/hooks/useVoiceRecorder";
import { compareWord } from "@/services/stt.service";

import { type Bunyi, susun } from "./data";
import { Gambar, Mulut } from "./gambar";
import Kenalan from "./Kenalan";
import { DUA_TOMBOL, Pentas, Tulisan } from "./Potongan";
import Selesai, { type Hasil } from "./Selesai";

const MAKS_DETIK = 4;
/** Setelah Selesai ditekan, sebentar lagi: huruf terakhirnya jangan terpotong. */
const EKOR_MS = 400;
/** Setelah sekian kali ketukar, lanjut jadi pilihan utamanya. */
const LELAH = 3;

type Tahap =
  | "kenalan"
  | "siap"
  | "rekam"
  | "cek"
  | "pas"
  | "tertukar"
  | "samar"
  | "sepi"
  | "putus"
  | "beres";

interface Kabar {
  judul: string;
  teks: string;
}

const SEPI: Kabar = {
  judul: "Suaramu belum kedengaran.",
  teks: "Dekatkan HP atau mikrofonnya sedikit, lalu ucapkan lagi.",
};
const SAMAR: Kabar = {
  judul: "Katanya belum jelas.",
  teks: "Bisa jadi ucapanmu ada di tengah-tengah, atau ada suara lain. Coba lagi, satu kata saja. Ini nggak dihitung salah.",
};

const RAMAI = "Servernya lagi ramai. Tunggu sebentar, lalu coba lagi, ya.";
const PUTUS: Record<string, string> = {
  stt_busy: RAMAI,
  stt_rate_limited: RAMAI,
  stt_timeout: RAMAI,
  stt_unavailable:
    "Pengecek suaranya lagi nggak bisa dipakai. Coba lagi nanti, ya.",
  stt_bad_audio: "Rekamannya nggak kebaca. Coba ucapkan sekali lagi, ya.",
  "Network Error":
    "Koneksinya putus di tengah jalan. Coba lagi sebentar lagi, ya.",
};

type MikGalat = Exclude<RecorderError, "no-speech"> | "browser";
const MIK: Record<MikGalat, Kabar> = {
  denied: {
    judul: "Mikrofonnya belum diizinkan.",
    teks: "Ketuk ikon di sebelah alamat web, izinkan mikrofonnya, lalu tekan Coba lagi. Kalau GoodEnglish-nya dipasang sebagai aplikasi, izinnya ada di pengaturan HP. Belum bisa juga? Muat ulang halamannya.",
  },
  "no-mic": {
    judul: "Mikrofonnya nggak ketemu.",
    teks: "Pasang mikrofon atau earphone dulu, lalu coba lagi.",
  },
  other: {
    judul: "Mikrofonnya belum bisa dipakai.",
    teks: "Mungkin lagi dipakai aplikasi lain. Tutup dulu aplikasinya, lalu coba lagi.",
  },
  browser: {
    judul: "Browser ini belum bisa merekam.",
    teks: "Buka GoodEnglish lewat Chrome atau Safari versi terbaru, ya.",
  },
};

interface LatihanProps {
  bunyi: Bunyi;
  onKeluar: () => void;
  onBunyiMirip: () => void;
}

// Satu latihan Ucapkan: satu kata diucapkan, lalu gambarnya mengikuti kata yang
// terdengar. Tanpa skor dan tidak ada yang disimpan; ucapan yang tidak jelas
// tidak dihitung salah, dan pelajar boleh bilang ucapannya sudah benar.
const Latihan = ({ bunyi, onKeluar, onBunyiMirip }: LatihanProps) => {
  const [daftar, setDaftar] = useState(() => susun(bunyi));
  const [n, setN] = useState(0);
  const [tahap, setTahap] = useState<Tahap>("kenalan");
  const [hasil, setHasil] = useState<(Hasil | undefined)[]>([]);
  /** Berapa kali kata ini ketukar. */
  const [meleset, setMeleset] = useState(0);
  const [galat, setGalat] = useState("");
  const utama = useRef<HTMLButtonElement>(null);
  const { kata, cara, mirip, caraMirip } = daftar[n];

  // Yang sudah pas tetap pas, juga kalau diucapkan "Sekali lagi".
  const catat = (baru: Hasil) =>
    setHasil((h) => {
      const lama = h[n];
      if (lama === "pas" || lama === "ulang") return h;
      const isi = [...h];
      isi[n] =
        baru === "pas" && lama
          ? "ulang"
          : baru === "samar"
            ? (lama ?? "samar")
            : baru;
      return isi;
    });

  const cek = async ({ blob, mimeType }: RecordedClip) => {
    setTahap("cek");
    try {
      const { data } = await compareWord(
        blob,
        `ucapan.${extensionOf(mimeType)}`,
        kata.teks,
        mirip.teks,
      );
      if (data.heard === kata.teks) {
        catat("pas");
        setTahap("pas");
      } else if (data.heard === mirip.teks) {
        catat("salah");
        setMeleset((m) => m + 1);
        setTahap("tertukar");
      } else {
        catat("samar");
        setTahap("samar");
      }
    } catch (e) {
      const kode = (e as Error).message;
      setGalat(kode);
      setTahap(kode === "stt_no_speech" ? "sepi" : "putus");
    }
  };

  const mik = useVoiceRecorder({
    onRecorded: cek,
    onBeforeRecord: releaseSpeech,
    maxSec: MAKS_DETIK,
  });

  // Galat dari mikrofonnya sendiri, bukan dari server.
  const galatMik: MikGalat | null =
    tahap !== "rekam" && tahap !== "cek"
      ? null
      : !mik.supported
        ? "browser"
        : mik.error === "no-speech"
          ? null
          : mik.error;
  const lihat = galatMik
    ? "halangan"
    : mik.error === "no-speech" && (tahap === "rekam" || tahap === "cek")
      ? "sepi"
      : tahap;

  // Tombol utamanya selalu siap ditekan dari keyboard.
  useEffect(() => {
    utama.current?.focus({ preventScroll: true });
  }, [lihat, n, mik.recording]);
  useEffect(() => releaseSpeech, []);

  const bicara = () => {
    setTahap("rekam");
    if (mik.supported) void mik.start();
  };
  const selesai = () => {
    setTahap("cek");
    setTimeout(mik.stop, EKOR_MS);
  };
  const lanjut = () => {
    releaseSpeech();
    setMeleset(0);
    if (n + 1 < daftar.length) {
      setN(n + 1);
      setTahap("siap");
    } else setTahap("beres");
  };

  const judul = <h1 className="sr-only">Ucapkan: {bunyi.nama}</h1>;

  if (lihat === "kenalan")
    return (
      <Kenalan
        giliran={daftar[0]}
        onMulai={() => setTahap("siap")}
        onKeluar={onKeluar}
      />
    );
  if (lihat === "beres")
    return (
      <Selesai
        daftar={daftar}
        hasil={hasil}
        onUlangi={(kata) => {
          setDaftar(kata);
          setN(0);
          setHasil([]);
          setTahap("siap");
        }}
        onKeluar={onKeluar}
      />
    );

  const lelah = meleset >= LELAH;
  const kabar: Kabar | null =
    lihat === "samar"
      ? SAMAR
      : lihat === "sepi"
        ? SEPI
        : lihat === "putus"
          ? {
              judul: "Ucapanmu belum sempat dicek.",
              teks:
                PUTUS[galat] ??
                "Ada yang nggak beres di servernya. Coba lagi sebentar lagi, ya.",
            }
          : galatMik && MIK[galatMik];
  const merekam = lihat === "rekam" || lihat === "cek";
  const status = {
    siap: "Ucapkan kata ini",
    rekam: mik.recording
      ? "Ayo, Gegi mendengarkan."
      : "Sebentar, mikrofonnya disiapkan.",
    cek: "Sebentar, dicek dulu.",
    pas: "Pas, kedengaran jelas.",
    tertukar: lelah
      ? "Bunyi ini memang susah. Lanjut dulu juga boleh."
      : `Yang kedengaran malah ${mirip.teks}, artinya ${mirip.arti}.`,
    samar: kabar?.judul,
    sepi: kabar?.judul,
    putus: kabar?.judul,
    halangan: kabar?.judul,
  }[lihat];

  const cobaLagi = (
    <Button
      ref={lelah && lihat === "tertukar" ? undefined : utama}
      variant={lelah && lihat === "tertukar" ? "outline" : "dark"}
      size="lg"
      onClick={bicara}
    >
      <LuMic size={18} aria-hidden /> Coba lagi
    </Button>
  );

  return (
    <div className="flex flex-col gap-4">
      {judul}
      <FocusHeader
        title="Ucapkan"
        onBack={onKeluar}
        right={
          <span className="pr-1 text-sm font-bold text-ink-2 tabular-nums">
            {n + 1} dari {daftar.length}
          </span>
        }
      />
      <div className="flex items-center gap-3.5">
        <Button onClick={onKeluar} className="max-md:hidden">
          Keluar
        </Button>
        <ProgressBar
          pct={((n + 1) / daftar.length) * 100}
          name={`Kata ${n + 1} dari ${daftar.length}`}
          className="flex-1"
        />
        <span className="font-bold text-ink-2 tabular-nums max-md:hidden">
          {n + 1} dari {daftar.length}
        </span>
      </div>
      <Card
        plain
        pad="sm"
        className="gap-0! p-0! md:grid! md:min-h-[460px] md:grid-cols-[1.1fr_1fr] md:overflow-clip"
      >
        <Pentas
          gambar={lihat === "tertukar" ? mirip.teks : kata.teks}
          latar={
            lihat === "tertukar" ? "salah" : lihat === "pas" ? "pas" : "biru"
          }
          maunya={lihat === "tertukar" ? kata.teks : undefined}
          mood={
            merekam
              ? "menyimak"
              : lihat === "pas"
                ? "bangga"
                : lihat === "tertukar"
                  ? "berpikir"
                  : lihat === "siap"
                    ? undefined
                    : "biasa"
          }
          kata={
            lihat === "pas"
              ? `Aku dengar ${kata.teks}!`
              : lihat === "tertukar"
                ? `Aku dengarnya ${mirip.teks}…`
                : lihat === "samar"
                  ? "Hmm…"
                  : lihat === "sepi"
                    ? "Kok sepi?"
                    : undefined
          }
        />
        <div className="flex flex-col gap-3 pt-4 md:justify-center md:gap-3.5 md:p-[22px] xl:px-7">
          {/* Selalu ada di halaman, supaya pembaca layar menyebut isinya tiap
              kali berganti. Saat merekam tempatnya di bawah bolanya. */}
          <p
            role="status"
            className={
              lihat === "siap"
                ? "m-0 text-sm font-semibold text-ink-2"
                : merekam
                  ? "order-1 m-0 pb-4 text-center font-semibold text-ink"
                  : "m-0 text-[21px] leading-[1.25] font-extrabold text-balance text-ink md:text-[22px] md:font-bold"
            }
          >
            {status}
          </p>
          {kabar && <p className="m-0 text-pretty text-ink-2">{kabar.teks}</p>}
          {galatMik && (
            <p className="m-0 text-pretty text-ink-2">
              Lagi nggak bisa bersuara? Latihan mendengar bedanya ada di Bunyi
              mirip.
            </p>
          )}

          {lihat !== "tertukar" && lihat !== "halangan" && (
            <div className="flex items-center gap-3.5">
              <Tulisan
                kata={kata}
                className="text-[50px] md:text-[54px] md:max-lg:text-[44px]"
              />
              <SpeakButton
                size="lg"
                text={kata.teks}
                title={`Dengar ${kata.teks}`}
                disabled={merekam}
              />
            </div>
          )}
          {(lihat === "siap" || lihat === "pas") && (
            <span className="text-base text-ink-2">{kata.arti}</span>
          )}

          {lihat === "siap" && (
            <p className="m-0 flex items-center gap-3 border-t border-line pt-3.5 font-semibold text-ink">
              <span
                aria-hidden
                className="grid w-[62px] shrink-0 overflow-clip rounded-md bg-[#dce8ff]"
              >
                <Gambar kata={mirip.teks} />
              </span>
              <span>
                Jangan sampai kedengaran <b lang="en">{mirip.teks}</b>, artinya{" "}
                {mirip.arti}.
              </span>
            </p>
          )}

          {merekam && (
            <PulseOrb
              size={96}
              playing={lihat === "rekam" && mik.recording}
              preparing={lihat === "cek"}
              className="mt-5 mb-2 self-center"
            />
          )}

          {lihat === "tertukar" && (
            <>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { k: kata, c: cara },
                  { k: mirip, c: caraMirip },
                ].map(({ k, c }) => (
                  <div
                    key={k.teks}
                    className={classNames(
                      "rounded-lg border p-3 text-center text-sm leading-5 text-ink-2",
                      k === kata
                        ? "border-active-line bg-active"
                        : "border-line",
                    )}
                  >
                    <Mulut
                      bentuk={c.mulut}
                      className="mx-auto mb-1.5 block w-full max-w-28"
                    />
                    <b lang="en" className="block text-lg text-ink">
                      {k.teks}
                    </b>
                    {c.tip}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4">
                <TextButton
                  className="hit-44 min-h-11 md:min-h-9"
                  onClick={() => void speakAll([kata.teks, mirip.teks])}
                >
                  Dengar bedanya
                </TextButton>
                <TextButton
                  className="hit-44 min-h-11 md:min-h-9"
                  onClick={() => {
                    catat("yakin");
                    lanjut();
                  }}
                >
                  Menurutku sudah benar
                </TextButton>
              </div>
            </>
          )}

          <div
            className={classNames(
              "flex flex-wrap gap-2.5 md:mt-1",
              merekam && "order-2 justify-center",
            )}
          >
            <ActionBar
              className={
                merekam || lihat === "halangan" ? undefined : DUA_TOMBOL
              }
            >
              {lihat === "siap" && (
                <>
                  <Button size="lg" onClick={() => speak(kata.teks)}>
                    Dengar dulu
                  </Button>
                  <Button ref={utama} variant="dark" size="lg" onClick={bicara}>
                    <LuMic size={18} aria-hidden /> Bicara
                  </Button>
                </>
              )}
              {merekam && (
                <Button
                  ref={utama}
                  size="lg"
                  disabled={lihat === "cek" || !mik.recording}
                  onClick={selesai}
                >
                  Selesai
                </Button>
              )}
              {lihat === "pas" && (
                <>
                  <Button size="lg" onClick={bicara}>
                    Sekali lagi
                  </Button>
                  <Button ref={utama} variant="dark" size="lg" onClick={lanjut}>
                    {n + 1 < daftar.length ? "Lanjut" : "Lihat hasil"}
                  </Button>
                </>
              )}
              {lihat === "tertukar" && lelah && (
                <>
                  {cobaLagi}
                  <Button ref={utama} variant="dark" size="lg" onClick={lanjut}>
                    Lanjut
                  </Button>
                </>
              )}
              {((lihat === "tertukar" && !lelah) ||
                lihat === "samar" ||
                lihat === "sepi" ||
                lihat === "putus") && (
                <>
                  <Button size="lg" onClick={lanjut}>
                    Lewati
                  </Button>
                  {cobaLagi}
                </>
              )}
              {lihat === "halangan" &&
                (galatMik === "browser" ? (
                  <Button
                    ref={utama}
                    variant="dark"
                    size="lg"
                    onClick={onBunyiMirip}
                  >
                    Buka Bunyi mirip
                  </Button>
                ) : (
                  <>
                    <Button size="lg" onClick={onBunyiMirip}>
                      Buka Bunyi mirip
                    </Button>
                    {cobaLagi}
                  </>
                ))}
            </ActionBar>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Latihan;

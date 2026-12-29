import classNames from "classnames";
import React, { useEffect, useEffectEvent, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  LuBookOpenText,
  LuCaptions,
  LuClock,
  LuHourglass,
  LuLightbulb,
  LuMic,
  LuMicOff,
  LuPause,
  LuPhoneOff,
  LuRefreshCw,
  LuVolume2,
  LuWifiOff,
} from "react-icons/lu";

import Button from "@/components/ui/button";
import PlayPulse, { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { Keadaan, Ucapan } from "@/lib/ngobrol/ngobrol.types";
import { berhenti, KEADAAN, teksSisa } from "@/lib/ngobrol/tampilan";

import { TEBAL, TOMBOL, useSentuh } from "./Potongan";

/** Suaramu sedang terdengar. */
const Gelombang = () => (
  <span aria-hidden className="flex h-4 items-center gap-[3px]">
    {[7, 14, 10, 16, 8].map((h, i) => (
      <span
        key={h}
        className="w-[3px] animate-[wave-tick_0.7s_ease-in-out_infinite] rounded-full bg-current"
        style={{ height: h, animationDelay: `${i * 0.1}s` }}
      />
    ))}
  </span>
);

const WARNA = {
  ai: "border-accent/30 bg-bubble-a text-accent-edge",
  aku: "border-wave-b/30 bg-bubble-b text-wave-b",
  tenang: "border-line bg-chip text-ink",
  awas: "border-warn/40 bg-warn-bg text-warn",
};
const STATUS: Record<
  Keadaan,
  { ikon: IconType | typeof Gelombang; warna: keyof typeof WARNA }
> = {
  sambung: { ikon: LuRefreshCw, warna: "tenang" },
  ai: { ikon: LuVolume2, warna: "ai" },
  akhir: { ikon: LuVolume2, warna: "ai" },
  ulang: { ikon: LuVolume2, warna: "ai" },
  siap: { ikon: LuMic, warna: "aku" },
  lama: { ikon: LuMic, warna: "aku" },
  aku: { ikon: Gelombang, warna: "aku" },
  ramai: { ikon: Gelombang, warna: "aku" },
  pikir: { ikon: LuHourglass, warna: "tenang" },
  bisu: { ikon: LuMicOff, warna: "awas" },
  lanjut: { ikon: LuRefreshCw, warna: "tenang" },
  putus: { ikon: LuWifiOff, warna: "awas" },
  jeda: { ikon: LuMicOff, warna: "tenang" },
  "jeda-otomatis": { ikon: LuMicOff, warna: "tenang" },
};

const TombolTeks = ({
  ikon: Ikon,
  onClick,
  children,
  ...rest
}: {
  ikon: IconType;
  onClick: () => void;
  "aria-expanded"?: boolean;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-sm font-bold text-link focus-ring hover:underline"
    {...rest}
  >
    <Ikon aria-hidden size={17} />
    {children}
  </button>
);

/** Kontrol obrolan: ikon dalam kotak dan tulisan di bawahnya di HP, tombol
 * biasa di desktop. */
const Kontrol = ({
  ikon: Ikon,
  merah,
  onClick,
  children,
}: {
  ikon: IconType;
  merah?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    // Setelah diklik mouse fokusnya dilepas, supaya Spasi tetap untuk bola.
    onClick={(e) => {
      if ((e.nativeEvent as PointerEvent).pointerType === "mouse")
        e.currentTarget.blur();
      onClick();
    }}
    className={classNames(
      "group flex cursor-pointer items-center rounded-md focus-ring max-md:flex-col max-md:gap-1 max-md:text-[13px] max-md:leading-[18px] max-md:font-bold md:min-h-11 md:gap-2 md:border md:px-3.5 md:text-sm md:font-semibold",
      merah
        ? "text-bad md:ml-auto md:border-bad-line md:bg-bad-bg"
        : "text-ink-2 md:border-line md:bg-surface md:text-ink md:hover:bg-sunken",
    )}
  >
    <span
      className={classNames(
        "flex items-center justify-center max-md:size-[46px] max-md:rounded-md max-md:border",
        merah
          ? "max-md:border-bad-line max-md:bg-bad-bg"
          : "max-md:border-control max-md:bg-surface max-md:text-ink",
      )}
    >
      <Ikon aria-hidden className="size-5 md:size-[17px]" />
    </span>
    {children}
  </button>
);

const Gelembung = ({
  ucapan,
  lama,
  arti,
  children,
}: {
  ucapan: Ucapan;
  /** Sudah lewat: lebih kecil dan pudar. */
  lama: boolean;
  arti: boolean;
  children?: React.ReactNode;
}) => {
  const ai = ucapan.dari === "ai";
  return (
    <li
      className={classNames(
        "flex flex-col gap-0.5",
        ai ? "items-start" : "items-end",
      )}
    >
      <span className="sr-only">{ai ? "AI:" : "Kamu:"}</span>
      <p
        className={classNames(
          "m-0 max-w-[86%] rounded-xl px-3.5 py-2.5 text-pretty",
          ai ? "bg-bubble-a" : "bg-bubble-b",
          lama
            ? "text-[15px] leading-[22px] font-medium text-ink-2"
            : "text-[17px] leading-[25px] font-semibold text-ink",
        )}
      >
        <span lang="en">{ucapan.teks}</span>
        {arti && ai && (
          <span className="mt-1.5 block border-t border-accent-line pt-1.5 text-sm leading-5 font-medium text-ink-2">
            {ucapan.arti ?? "Menerjemahkan …"}
          </span>
        )}
      </p>
      {children}
    </li>
  );
};

interface LayarObrolanProps {
  topik: string;
  keadaan: Keadaan;
  /** Pengganti kalimat di bawah status. */
  petunjuk?: string;
  sisaDetik: number;
  ucapan: Ucapan[];
  /** Teks obrolannya tampil. */
  teks: boolean;
  /** Arti selalu tampil di bawah ucapan AI. */
  artiSelalu?: boolean;
  /** Awalan kalimat saat pelajar lama diam. */
  awalan?: string[];
  onBola: () => void;
  /** Kontrol yang belum ada gunanya tidak tampil. */
  onBantu?: () => void;
  onTeks: () => void;
  onJeda?: () => void;
  onAkhiri: () => void;
  /** Dijeda: lanjut. Putus: coba sekarang. */
  onLanjut?: () => void;
  /** Selama menyambungkan. */
  onBatal: () => void;
  onUlangi?: () => void;
  /** Arti ucapan AI terakhir dibuka. */
  onArti?: () => void;
}

// Layar saat ngobrol: bola dan status di atas (keputusan pemilik), teks di
// bawahnya, kontrol paling bawah. Menutupi seluruh layar di HP; di desktop
// setinggi halaman di samping menu.
const LayarObrolan = ({
  topik,
  keadaan,
  petunjuk: petunjukLain,
  sisaDetik,
  ucapan,
  teks,
  artiSelalu,
  awalan = [],
  onBola,
  onBantu,
  onTeks,
  onJeda,
  onAkhiri,
  onLanjut,
  onBatal,
  onUlangi,
  onArti,
}: LayarObrolanProps) => {
  const sentuh = useSentuh();
  const pendek = useMediaQuery("(height <= 42.5rem)");
  const [artiBuka, setArtiBuka] = useState<string | null>(null);
  const { status, bola, ketuk, ...tampilan } = KEADAAN[keadaan];
  const petunjuk = petunjukLain ?? tampilan.petunjuk;
  const { ikon: Ikon, warna } = STATUS[keadaan];
  const sambung = keadaan === "sambung";
  const henti = berhenti(keadaan);
  const tampil = teks && !sambung;
  const ukuran = sambung ? 132 : !tampil ? 168 : pendek ? 64 : 96;
  const terakhir = ucapan[ucapan.length - 1];

  // Teks terbaru selalu utuh; yang lama naik dan memudar di atas.
  const kotak = useRef<HTMLDivElement>(null);
  const [penuh, setPenuh] = useState(false);
  const isiAkhir = `${terakhir?.id}${terakhir?.teks}${terakhir?.arti}${artiBuka}${keadaan === "lama" && awalan.length}`;
  useEffect(() => {
    const el = kotak.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    setPenuh(el.scrollTop > 0);
  }, [isiAkhir, tampil, artiSelalu, pendek]);

  const spasi = useEffectEvent((e: KeyboardEvent) => {
    const el = e.target as HTMLElement;
    if (e.code !== "Space" || !ketuk) return;
    if (el.closest("button, a, input, textarea, [aria-modal]")) return;
    e.preventDefault();
    if (!e.repeat) onBola();
  });
  useEffect(() => {
    window.addEventListener("keydown", spasi);
    return () => window.removeEventListener("keydown", spasi);
  }, []);

  return (
    <div
      data-ngobrol
      data-focus-screen
      className="z-30 flex flex-col overflow-hidden bg-paper text-[15px] leading-[22px] font-medium text-ink max-md:fixed max-md:inset-0 md:-mx-8 md:-mt-6 md:-mb-20 md:h-[calc(100dvh-var(--shell-top))] md:min-h-[480px]"
    >
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line max-md:min-h-14 max-md:bg-surface max-md:pt-[env(safe-area-inset-top)] max-md:pr-4 max-md:pl-5 md:px-8 md:py-3">
        <h2
          className={classNames(
            "m-0 min-w-0 truncate text-base leading-[22px] md:text-lg",
            TEBAL,
          )}
        >
          {topik}
        </h2>
        <span
          role="timer"
          className={classNames(
            "inline-flex shrink-0 items-center gap-1.5 rounded-md px-[11px] py-[5px] text-sm leading-5 tabular-nums",
            TEBAL,
            sisaDetik < 60 ? "bg-warn-bg text-warn" : "bg-chip text-ink",
          )}
        >
          <LuClock aria-hidden size={15} />
          sisa {teksSisa(sisaDetik)}
        </span>
      </header>
      <section
        aria-label="Keadaan obrolan"
        className={classNames(
          "flex items-center px-5 md:px-8",
          tampil && pendek
            ? "shrink-0 flex-col gap-2 py-3 text-center md:mx-auto md:w-full md:max-w-[784px] md:flex-row md:gap-4 md:text-left"
            : "flex-col text-center",
          tampil
            ? !pendek && "shrink-0 gap-2.5 pt-4 pb-2"
            : "min-h-0 flex-1 justify-center gap-5",
        )}
      >
        {ketuk ? (
          <PlayPulse
            label={ketuk}
            playing={bola === "bicara"}
            preparing={bola === "tunggu"}
            onClick={onBola}
            size={ukuran}
          />
        ) : (
          <PulseOrb
            size={ukuran}
            playing={bola === "bicara"}
            preparing={bola === "tunggu"}
          />
        )}
        <div
          className={classNames(
            "flex flex-col items-center gap-1.5",
            tampil && pendek && "md:items-start md:gap-1",
          )}
        >
          <p
            role="status"
            className={classNames(
              "m-0 inline-flex min-h-[34px] items-center gap-2 rounded-md border px-3 py-1 leading-5",
              TEBAL,
              WARNA[warna],
            )}
          >
            <Ikon aria-hidden size={18} />
            {status}
          </p>
          <p className="m-0 max-w-[320px] text-sm leading-5 text-balance text-ink-2 md:max-w-none">
            {typeof petunjuk === "string"
              ? petunjuk
              : petunjuk[sentuh ? "sentuh" : "tombol"]}
          </p>
        </div>
      </section>
      {tampil && (
        <div
          ref={kotak}
          role="region"
          aria-label="Teks obrolan"
          tabIndex={0}
          onScroll={(e) => setPenuh(e.currentTarget.scrollTop > 0)}
          className={classNames(
            // `relative`: tanpa ini label sr-only di tiap balon ikut
            // memanjangkan halaman, dan seluruh layarnya bisa tergulung.
            "relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-2 pb-2.5 outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-accent)] md:px-8",
            penuh &&
              "[mask-image:linear-gradient(to_bottom,transparent_0,#000_26px)]",
          )}
        >
          <div className="mx-auto flex w-full max-w-[720px] flex-col gap-2.5">
            <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
              {ucapan.map((u) => {
                const kini = u === terakhir && !henti;
                const aksi = kini && u.dari === "ai";
                const buka = artiSelalu || (aksi && artiBuka === u.id);
                return (
                  <Gelembung key={u.id} ucapan={u} lama={!kini} arti={buka}>
                    {aksi && (
                      <div className="flex gap-1 pl-1.5">
                        {onUlangi && (
                          <TombolTeks ikon={LuVolume2} onClick={onUlangi}>
                            Ulangi
                          </TombolTeks>
                        )}
                        {!artiSelalu && (u.arti || onArti) && (
                          <TombolTeks
                            ikon={LuBookOpenText}
                            aria-expanded={buka}
                            onClick={() => {
                              setArtiBuka(buka ? null : u.id);
                              if (!buka) onArti?.();
                            }}
                          >
                            {buka ? "Tutup arti" : "Arti"}
                          </TombolTeks>
                        )}
                      </div>
                    )}
                  </Gelembung>
                );
              })}
            </ol>
            {keadaan === "lama" && awalan.length > 0 && (
              <div className="flex flex-col gap-[7px]">
                <p
                  className={classNames(
                    "m-0 text-[13.5px] leading-5 text-ink-2",
                    TEBAL,
                  )}
                >
                  Ucapkan salah satu
                </p>
                {awalan.map((a) => (
                  <p
                    key={a}
                    lang="en"
                    className="m-0 border-l-[3px] border-wave-b/30 pl-3 text-base leading-[22px] font-bold"
                  >
                    {a}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <div className="shrink-0 border-t border-line bg-surface px-5 pt-3 pb-[max(14px,env(safe-area-inset-bottom))] md:px-8 md:py-3.5">
        {sambung ? (
          <div className="flex justify-end max-md:flex-col">
            <Button onClick={onBatal} className={TOMBOL}>
              Batal
            </Button>
          </div>
        ) : henti ? (
          <div className="flex min-h-[69px] items-center gap-2.5 max-md:grid max-md:grid-cols-[2fr_3fr] md:min-h-0 md:justify-between">
            <Button
              variant="dark"
              disabled={keadaan === "lanjut"}
              onClick={onLanjut}
              className={classNames(TOMBOL, "max-md:order-last")}
            >
              {keadaan === "putus" ? "Coba sekarang" : "Lanjut ngobrol"}
            </Button>
            <Button
              onClick={onAkhiri}
              className={classNames(
                TOMBOL,
                "md:border-bad-line! md:bg-bad-bg! md:text-bad!",
              )}
            >
              <LuPhoneOff aria-hidden size={17} className="max-md:hidden" />
              Akhiri
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2 max-md:grid max-md:auto-cols-fr max-md:grid-flow-col">
            {onBantu && (
              <Kontrol ikon={LuLightbulb} onClick={onBantu}>
                Bantu aku
              </Kontrol>
            )}
            <Kontrol ikon={LuCaptions} onClick={onTeks}>
              {teks ? "Tutup teks" : "Lihat teks"}
            </Kontrol>
            {onJeda && (
              <Kontrol ikon={LuPause} onClick={onJeda}>
                Jeda
              </Kontrol>
            )}
            <Kontrol ikon={LuPhoneOff} merah onClick={onAkhiri}>
              Akhiri
            </Kontrol>
          </div>
        )}
      </div>
    </div>
  );
};

export default LayarObrolan;

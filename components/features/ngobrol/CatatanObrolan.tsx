import classNames from "classnames";
import React, { useState } from "react";

import Gegi from "@/components/brand/Gegi";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import { Bone } from "@/components/ui/skeleton";
import SpeakButton from "@/components/ui/speak-button";
import { levelShort } from "@/const/levels.constant";
import { DETIK_TERHITUNG, namaTopik } from "@/const/ngobrol.constant";
import { bedaKalimat, type Potongan } from "@/lib/ngobrol/beda";
import type {
  Catatan,
  Koreksi,
  TopikId,
  Ucapan,
} from "@/lib/ngobrol/ngobrol.types";
import { teksJatah, teksLama } from "@/lib/ngobrol/tampilan";
import type { LevelId } from "@/lib/types/session.types";

import {
  DUA_TOMBOL,
  JAJAR,
  JudulBagian,
  Kabar,
  Layar,
  TEBAL,
  TOMBOL,
  useHp,
  useSentuh,
} from "./Potongan";

const TAUTAN =
  "min-h-11 cursor-pointer self-start rounded-sm text-left font-bold text-link underline underline-offset-[3px] focus-ring";

const Dengar = ({ teks, polos }: { teks: string; polos?: boolean }) => (
  <SpeakButton
    text={teks}
    title={`Dengarkan: ${teks}`}
    phoneLg
    className={polos ? "flat:bg-surface!" : undefined}
  />
);

/** Satu kalimat, dengan bagian yang salah atau yang dibetulkan ditandai. */
const Kalimat = ({ isi, salah }: { isi: Potongan[]; salah?: boolean }) =>
  isi.map((p, i) => (
    <React.Fragment key={i}>
      {i > 0 && " "}
      {!p.beda ? (
        p.teks
      ) : !salah ? (
        <ins className="rounded-xs bg-ok-bg px-0.5 text-ok decoration-2 underline-offset-[3px]">
          {p.teks}
        </ins>
      ) : p.teks ? (
        <del className="rounded-xs bg-bad-bg px-0.5 font-bold text-bad decoration-2">
          {p.teks}
        </del>
      ) : (
        <span className="font-bold text-bad">
          <span aria-hidden>___</span>
          <span className="sr-only">(kurang kata)</span>
        </span>
      )}
    </React.Fragment>
  ));

const KartuKoreksi = ({
  koreksi: k,
  utama,
  dihapus,
  onHapus,
}: {
  koreksi: Koreksi;
  utama?: boolean;
  dihapus: boolean;
  onHapus: (hapus: boolean) => void;
}) => {
  if (dihapus)
    return (
      <p className="m-0 flex items-center gap-1.5 text-ink-2" role="status">
        Dihapus ·
        <button
          type="button"
          onClick={() => onHapus(false)}
          className={classNames(TAUTAN, "self-auto text-sm")}
        >
          Urungkan
        </button>
      </p>
    );
  const beda = bedaKalimat(k.salah, k.benar);
  return (
    <div className="flex flex-col gap-1">
      {k.fatal && (
        <p className="m-0 self-start rounded-sm bg-bad-bg px-[9px] py-0.5 text-[13px] leading-5 font-bold text-bad">
          Bisa bikin salah paham
        </p>
      )}
      <p lang="en" className="m-0">
        <span lang="id" className="sr-only">
          Kamu bilang:{" "}
        </span>
        <Kalimat isi={beda.salah} salah />
      </p>
      <div className="flex items-center gap-3">
        <p
          lang="en"
          className={classNames(
            "m-0 min-w-0 max-md:flex-1",
            TEBAL,
            utama
              ? "text-[19px] leading-[26px] md:text-lg"
              : "text-[16.5px] leading-[22px] md:text-[15.5px]",
          )}
        >
          <span lang="id" className="sr-only">
            Yang benar:{" "}
          </span>
          <Kalimat isi={beda.benar} />
        </p>
        <Dengar teks={k.benar} polos={utama} />
      </div>
      <div className="flex max-md:flex-col md:items-center md:gap-4">
        <p className="m-0 flex-1 text-sm leading-5 text-ink-2 md:text-[13.5px]">
          {k.alasan}
          {k.kali > 1 && ` Ini muncul ${k.kali} kali.`}
        </p>
        <button
          type="button"
          onClick={() => onHapus(true)}
          className={classNames(
            TAUTAN,
            "shrink-0 text-sm md:min-h-8 md:self-auto md:text-[13px] md:font-semibold",
          )}
        >
          Aku tidak bilang begitu
        </button>
      </div>
    </div>
  );
};

interface CatatanObrolanProps {
  /** Dibuka dari Riwayat ngobrol, jadi kembalinya ke sana. */
  dariRiwayat?: boolean;
  topik: TopikId;
  level: LevelId;
  detik: number;
  giliran: number;
  /** Sisa obrolan; `null` = tanpa batas. */
  sisa: number | null;
  /** Sedang coba gratis. */
  coba?: boolean;
  status: "menyusun" | "jadi" | "gagal" | "singkat";
  catatan?: Catatan;
  transkrip: Ucapan[];
  /** Koreksi yang ditandai "Aku tidak bilang begitu". */
  dihapus: string[];
  onHapus: (id: string, hapus: boolean) => void;
  onCoba: () => void;
  onLagi: () => void;
  onSelesai: () => void;
}

// Setelah ngobrol: catatannya, atau kenapa belum ada.
const CatatanObrolan = ({
  dariRiwayat,
  topik,
  level,
  detik,
  giliran,
  sisa,
  coba,
  status,
  catatan,
  transkrip,
  dihapus,
  onHapus,
  onCoba,
  onLagi,
  onSelesai,
}: CatatanObrolanProps) => {
  const sentuh = useSentuh();
  const hp = useHp();
  const [buka, setBuka] = useState(false);
  const layar = (isi: React.ReactNode) => (
    <Layar
      judul="Catatan obrolan"
      ke={dariRiwayat ? "Riwayat ngobrol" : "Ngobrol Live"}
      onKembali={onSelesai}
    >
      {isi}
    </Layar>
  );

  if (status === "singkat")
    return layar(
      <>
        <Kabar
          mood="bicara"
          judul="Obrolannya masih singkat"
          teks={`Belum ada yang bisa dicatat. Coba jawab beberapa pertanyaan dulu, ya.${
            sisa === null
              ? ""
              : detik < DETIK_TERHITUNG
                ? " Jatahmu tidak berkurang."
                : " Obrolan ini memakai satu jatah."
          }`}
        />
        <div className={JAJAR}>
          <ActionBar className={DUA_TOMBOL}>
            <Button
              onClick={onSelesai}
              className={classNames(TOMBOL, "md:hidden")}
            >
              Selesai
            </Button>
            <Button variant="dark" onClick={onLagi} className={TOMBOL}>
              Ngobrol lagi
            </Button>
          </ActionBar>
        </div>
      </>,
    );

  const label = (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {[
        namaTopik(topik),
        `Level ${levelShort(level)}`,
        `${giliran} giliran bicara`,
        teksJatah(sisa, coba),
      ]
        .filter(Boolean)
        .map((t) => (
          <li
            key={t}
            className="rounded-sm bg-sunken px-[9px] py-[3px] text-[13px] leading-5 font-bold text-ink-2 md:text-[12.5px] md:font-semibold"
          >
            {t}
          </li>
        ))}
    </ul>
  );
  const teksObrolan = transkrip.length > 0 && (
    <section className="flex flex-col">
      <button
        type="button"
        aria-expanded={buka}
        onClick={() => setBuka(!buka)}
        className={TAUTAN}
      >
        {buka
          ? "Tutup transkrip"
          : `Lihat transkrip (${transkrip.length} baris)`}
      </button>
      {buka && (
        <ol className="m-0 mt-1 flex list-none flex-col gap-2 p-0">
          {transkrip.map((u) => (
            <li key={u.id} className="flex gap-3">
              <span className="w-11 shrink-0 font-bold text-ink-2">
                {u.dari === "ai" ? "AI" : "Kamu"}
              </span>
              <span lang="en">{u.teks}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );

  if (status === "gagal")
    return layar(
      <>
        <div className="flex items-center max-md:flex-col max-md:gap-[18px] md:gap-3">
          <Gegi mood="sedih" size={96} />
          <div className="flex flex-col gap-1 max-md:w-full max-md:rounded-md max-md:border max-md:border-warn/40 max-md:bg-warn-bg max-md:px-[15px] max-md:py-[13px]">
            <h2
              className={classNames(
                "m-0 text-[17px] leading-6 max-md:text-warn md:text-[22px] md:leading-[29px]",
                TEBAL,
              )}
            >
              Catatannya belum jadi
            </h2>
            <p className="m-0 md:text-ink-2">
              Obrolanmu aman. Coba buat catatannya sekali lagi, ya.
            </p>
          </div>
        </div>
        {label}
        <div className={JAJAR}>
          <ActionBar className="max-md:grid! max-md:grid-cols-[2fr_3fr] max-md:gap-2.5!">
            <Button
              onClick={onSelesai}
              className={classNames(TOMBOL, "md:order-last")}
            >
              Nanti saja
            </Button>
            <Button variant="dark" onClick={onCoba} className={TOMBOL}>
              Coba lagi
            </Button>
          </ActionBar>
        </div>
        {teksObrolan}
      </>,
    );

  const menyusun = status === "menyusun" || !catatan;
  const [utama, ...lain] = catatan?.koreksi ?? [];
  const perlu = 1 + lain.length - dihapus.length;
  const kartu = (k: Koreksi, u?: boolean) => (
    <KartuKoreksi
      koreksi={k}
      utama={u}
      dihapus={dihapus.includes(k.id)}
      onHapus={(h) => onHapus(k.id, h)}
    />
  );
  return layar(
    <>
      <div className="flex items-center max-md:flex-col max-md:gap-[18px] md:gap-3">
        <Gegi mood="senang" size={96} />
        <div className="flex min-w-0 flex-1 flex-col gap-1 max-md:w-full max-md:rounded-md max-md:bg-ok-bg max-md:px-[15px] max-md:py-[13px]">
          <h2
            className={classNames(
              "m-0 text-[17px] leading-6 max-md:text-ok md:text-[22px] md:leading-[29px]",
              TEBAL,
            )}
          >
            Kamu ngobrol {teksLama(detik)}
          </h2>
          <p role="status" className="m-0 md:text-ink-2">
            {menyusun
              ? "Catatanmu sedang disusun. Boleh ditutup, nanti ada di Riwayat ngobrol."
              : catatan.ringkas}
          </p>
        </div>
        <ActionBar className={menyusun ? undefined : DUA_TOMBOL}>
          <Button
            onClick={onSelesai}
            className={classNames(TOMBOL, !menyusun && "md:hidden")}
          >
            Selesai
          </Button>
          {!menyusun && (
            <Button
              variant={hp ? "dark" : "outline"}
              onClick={onLagi}
              className={TOMBOL}
            >
              Ngobrol lagi
            </Button>
          )}
        </ActionBar>
      </div>
      {label}
      {menyusun ? (
        <>
          {[
            ["w-[42%]", "w-[74%]", "w-[88%] h-5", "w-[60%]"],
            ["w-[34%]", "w-[70%]", "w-[82%] h-5", "w-[56%]"],
          ].map((baris) => (
            <div
              key={baris[0]}
              aria-hidden
              className="flex flex-col gap-3 rounded-xl border border-line p-4 md:px-5"
            >
              {baris.map((w) => (
                <Bone key={w} className={classNames("h-3.5 rounded-sm", w)} />
              ))}
            </div>
          ))}
        </>
      ) : (
        <>
          {utama && perlu > 0 && (
            <p className="m-0">
              <b>{perlu} bagian perlu dibetulkan</b>
              {perlu > 1 && ", dari yang paling penting"}.
            </p>
          )}
          {utama ? (
            <Card
              tone="ink"
              className="max-md:flat:border-transparent max-md:flat:bg-accent-tint"
            >
              <div>
                <JudulBagian tone="aksen">Latih yang ini dulu</JudulBagian>
                <p className="m-0 mt-px text-sm leading-5 text-ink-2 md:text-[13.5px]">
                  Dengarkan, lalu ucapkan ulang.
                </p>
              </div>
              {kartu(utama, true)}
            </Card>
          ) : (
            <p className="m-0">
              Tidak ada yang perlu dikoreksi di obrolan ini. Lanjutkan!
            </p>
          )}
          {utama && (
            <section className="flex flex-col gap-2.5 md:rounded-xl md:border md:border-line md:bg-surface md:px-5 md:py-4">
              {lain.length > 0 && (
                <>
                  <JudulBagian tone="ink">Koreksi lain</JudulBagian>
                  {lain.map((k) => (
                    <div key={k.id} className="border-t border-line pt-3">
                      {kartu(k)}
                    </div>
                  ))}
                </>
              )}
              <p
                className={classNames(
                  "m-0 text-sm leading-5 text-ink-2 md:text-[13.5px]",
                  lain.length > 0 && "border-t border-line pt-3",
                )}
              >
                Koreksi tersimpan di Buku kesalahanku dan muncul lagi di Ulang.
                AI bisa salah dengar. Kalau bukan ucapanmu,{" "}
                {sentuh ? "ketuk" : "klik"} “Aku tidak bilang begitu” supaya
                dihapus.
              </p>
            </section>
          )}
          {catatan.natural && (
            <section className="md:rounded-xl md:border md:border-line md:bg-surface md:px-5 md:py-4">
              <JudulBagian tone="ink">Lebih natural</JudulBagian>
              <p lang="en" className="m-0 mt-1.5 text-ink-2">
                {catatan.natural.dari}
              </p>
              <div className="flex items-center gap-3">
                <p
                  lang="en"
                  className={classNames(
                    "m-0 min-w-0 text-[16.5px] leading-[22px] max-md:flex-1 md:text-[15.5px]",
                    TEBAL,
                  )}
                >
                  → {catatan.natural.jadi}
                </p>
                <Dengar teks={catatan.natural.jadi} />
              </div>
              <p className="m-0 mt-0.5 text-sm leading-5 text-ink-2 md:text-[13.5px]">
                {catatan.natural.alasan}
              </p>
            </section>
          )}
          {teksObrolan}
        </>
      )}
    </>,
  );
};

export default CatatanObrolan;

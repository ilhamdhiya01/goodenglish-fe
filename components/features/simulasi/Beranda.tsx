import classNames from "classnames";
import React, { useEffect } from "react";
import { LuChevronRight } from "react-icons/lu";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import type { SemuaNilaiAi, Tes, Versi } from "@/lib/simulasi/data";
import {
  type HasilSimulasi,
  hasilTerakhir,
  skorPenuh,
  ulangan,
} from "@/lib/simulasi/hasil";
import { sebutkan } from "@/lib/simulasi/saran-ielts";
import { teksBand } from "@/lib/simulasi/tampilan-ielts";
import { lamaTepat, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import {
  INFO_TES,
  isiBagian,
  jumlahIsi,
  jumlahMenit,
  lamaBagian,
} from "@/lib/simulasi/tes";
import {
  bagianUjian,
  keadaan,
  sudahDimulai,
  type Ujian,
} from "@/lib/simulasi/ujian";

import { JudulLayar, TEBAL } from "./Bagian";
import BilahWaktu, { WARNA_BAGIAN } from "./BilahWaktu";
import { useSekarang } from "./hooks";
import { TOMBOL } from "./LayarUjian";

/** "Sisa 14 menit 32 detik". Terpisah, supaya hanya ini yang digambar ulang tiap
 * detik. */
const SisaWaktu = ({ ujian }: { ujian: Ujian }) => {
  const teks = (now: number) => {
    const k = keadaan(ujian, now);
    return k.status === "berjalan" ? `Sisa ${lamaTepat(k.sisa)}` : "";
  };
  return teks(useSekarang(teks));
};

/** Ujian yang belum selesai: waktunya berjalan, atau sedang di antara bagian. */
const Berjalan = ({
  tes,
  ujian,
  no,
  onLanjut,
  onHabis,
}: {
  tes: Tes;
  ujian: Ujian;
  no: number;
  onLanjut: () => void;
  /** Bagian terakhirnya habis waktu selama layar ini terbuka. */
  onHabis: () => void;
}) => {
  const now = useSekarang((t) => {
    const k = keadaan(ujian, t);
    return k.status === "berjalan" ? `${k.status} ${k.tahap}` : k.status;
  });
  const k = keadaan(ujian, now);
  const selesai = k.status === "selesai";
  useEffect(() => {
    if (selesai) onHabis();
  }, [selesai, onHabis]);
  if (k.status === "selesai") return null;

  const { nama, bagian } = INFO_TES[tes];
  // Di iBT waktu dan jedanya per modul, jadi modulnya ikut disebut.
  const { modul } = k;
  const pendek =
    NAMA_BAGIAN[k.bagian].pendek + (modul ? ` Modul ${modul}` : "");
  const berjalan = k.status === "berjalan";
  const perTahap = !!modul || (berjalan && !!k.tahap);
  const i = bagian.findIndex((b) => b.id === k.bagian);
  const lewat = bagian.slice(0, i).map((b) => NAMA_BAGIAN[b.id].pendek);
  const sisa = bagian.slice(i);
  const lagi = bagianUjian(ujian.mode, tes)
    .slice(bagianUjian(ujian.mode, tes).indexOf(k.bagian) + 1)
    .map((b) => NAMA_BAGIAN[b].pendek);
  const terjawab = Object.keys(ujian.bagian[k.bagian]?.jawaban ?? {}).length;
  const { soal, satuan = "soal" } = isiBagian(tes, k.bagian);
  const speaking = k.bagian === "speaking";
  return (
    <section
      aria-label="Ujian yang belum selesai"
      className={classNames(
        "flex gap-3 rounded-xl border px-4 py-3.5 max-md:flex-col md:items-center md:gap-5 md:px-5 md:py-4",
        berjalan
          ? "border-ilustrasi bg-warn-bg"
          : "border-accent-line bg-accent-wash",
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h3 className={classNames("m-0 text-[17px] leading-[23px]", TEBAL)}>
          {berjalan
            ? `${pendek} masih berjalan`
            : `${nama} Set ${no}, ${sisa.length > 1 ? "lanjut" : "tinggal"} ${pendek}`}
        </h3>
        <p className="m-0 text-sm leading-5 text-ink-2 tabular-nums">
          {berjalan && speaking ? (
            // Tidak ada sisa waktu: tiap pertanyaan punya waktunya sendiri.
            `${nama} Set ${no}. ${terjawab} pertanyaan sudah dijawab.`
          ) : berjalan ? (
            <>
              {`${nama} Set ${no}. `}
              <SisaWaktu ujian={ujian} />
              {!perTahap && (
                <span className="max-md:hidden">
                  , {terjawab} dari {soal} {satuan} terjawab
                </span>
              )}
              .
            </>
          ) : modul ? (
            `Modul 1 sudah selesai. ${
              lagi.length ? `Setelah ini ${sebutkan(lagi)}` : "Tinggal Modul 2"
            }.`
          ) : (
            <>
              <span className="max-md:hidden">
                {sebutkan(lewat)} sudah selesai.{" "}
              </span>
              Sisa{" "}
              {sisa.length > 1 || !sisa[0].satuan
                ? `${jumlahIsi(sisa)}, ${jumlahMenit(sisa)} menit`
                : lamaBagian(sisa[0])}
              .
            </>
          )}
        </p>
      </div>
      <Button variant="cta" className={TOMBOL} onClick={onLanjut}>
        Lanjutkan
      </Button>
    </section>
  );
};

interface TesProps {
  tes: Tes;
  set: string[];
  /** Versi IELTS dari tujuannya: tiap versi punya riwayatnya sendiri. */
  versi?: Versi;
  hasil: HasilSimulasi[];
  nilaiAi: SemuaNilaiAi;
  /** Lihat Simulasi. */
  teruji?: boolean;
  onBuka: () => void;
}

const riwayat = ({
  set,
  versi,
  hasil,
}: Pick<TesProps, "set" | "versi" | "hasil">) => {
  const selesai = set.flatMap(
    (id) => hasilTerakhir(hasil, id, "penuh", versi) ?? [],
  );
  const terakhir = selesai.sort((a, b) => a.mulai - b.mulai).at(-1);
  return { selesai: selesai.length, terakhir };
};

/** Skor terakhir dan jumlah set yang sudah selesai. */
const SkorTes = ({
  set,
  versi,
  hasil,
  nilaiAi,
  teruji,
}: Omit<TesProps, "tes" | "onBuka">) => {
  const { selesai, terakhir } = riwayat({ set, versi, hasil });
  const skor = terakhir && skorPenuh(terakhir, nilaiAi[terakhir.id], teruji);
  return (
    terakhir && (
      <span className="flex shrink-0 flex-col items-end text-right">
        {skor && (
          <span className={classNames("leading-5", TEBAL)}>
            Skor {teksBand(skor)}
          </span>
        )}
        <span className="text-[13px] leading-[18px] text-ink-2">
          {selesai} dari {set.length} set selesai
          {ulangan(hasil, terakhir) && ", ulangan"}
        </span>
      </span>
    )
  );
};

const bilah = (tes: Tes) =>
  INFO_TES[tes].bagian.map((b) => ({ bagian: b.id, ms: b.menit * 60_000 }));

/** Tampilan selama baru satu tes yang jadi. */
const KartuTes = ({
  berjalan,
  onBuka,
  ...t
}: TesProps & {
  /** Ada ujian yang belum selesai, jadi ajakan utamanya "Lanjutkan". */
  berjalan: boolean;
}) => {
  const { nama, untuk, bagian, lama } = INFO_TES[t.tes];
  return (
    <Card
      role="group"
      aria-label={nama}
      className="grid! gap-3.5! p-4! md:max-w-[720px] md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-5! md:gap-y-[18px]! md:px-6! md:py-5!"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex min-w-0 flex-1 flex-col gap-px">
          <h3 className={classNames("m-0 text-lg leading-[25px]", TEBAL)}>
            {nama}
          </h3>
          <span className="text-sm leading-5 text-ink-2">{untuk}</span>
        </div>
        <SkorTes {...t} />
      </div>
      <Button
        variant={berjalan ? "outline" : "cta"}
        className={classNames(TOMBOL, "max-md:order-last md:self-center")}
        onClick={onBuka}
      >
        {riwayat(t).terakhir ? "Pilih set" : "Mulai"}
      </Button>
      <div className="min-w-0 md:col-span-2">
        <BilahWaktu bagian={bilah(t.tes)} />
      </div>
      <span className="text-sm leading-5 text-ink-2 md:col-span-2">
        {t.set.length} set · {jumlahIsi(bagian)} ·{" "}
        {lama ?? `${jumlahMenit(bagian)} menit`} tiap set
      </span>
    </Card>
  );
};

// Lama tes terpanjang (IELTS), supaya panjang bilah antar tes sebanding.
const MENIT_TERPANJANG = 166;

/** Satu baris di daftar tes. */
const BarisTes = ({ onBuka, ...t }: TesProps) => {
  const { nama, untuk, bagian, lama } = INFO_TES[t.tes];
  const menit = jumlahMenit(bagian);
  return (
    <li
      className={classNames(
        "border-b border-line",
        // Di mock baris terakhirnya tanpa garis; daftar tanpa iBT tetap bergaris.
        t.tes === "ibt" && "last:border-b-0",
      )}
    >
      <button
        type="button"
        onClick={onBuka}
        className="flex w-full flex-wrap items-center gap-2.5 py-3.5 text-left md:grid md:grid-cols-[240px_minmax(0,1fr)_120px_20px] md:gap-4 md:py-[19px] @3xl:grid-cols-[250px_minmax(0,1fr)_150px_20px] @3xl:gap-7"
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <span
            className={classNames("text-[17px] leading-6 md:text-lg", TEBAL)}
          >
            {nama}
          </span>
          <span className="text-sm leading-[19px] text-ink-2">{untuk}</span>
        </span>
        <span className="max-md:order-last max-md:w-full">
          <span className="sr-only">
            {jumlahIsi(bagian)}, {lama ?? `${menit} menit`}.
          </span>
          <span
            className="block"
            style={{ width: `${(menit / MENIT_TERPANJANG) * 100}%` }}
          >
            <BilahWaktu baris bagian={bilah(t.tes)} />
          </span>
        </span>
        <span className="md:justify-self-end">
          {riwayat(t).terakhir ? (
            <SkorTes {...t} />
          ) : (
            <span className="text-sm leading-5 text-ink-2">Belum dicoba</span>
          )}
        </span>
        <LuChevronRight
          aria-hidden
          className="size-[18px] text-ink-2 max-md:hidden"
        />
      </button>
    </li>
  );
};

/** Arti warna bilah. */
const Keterangan = ({ tes }: { tes: Tes[] }) => (
  <div
    aria-hidden
    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-line pb-1.5 text-[13px] leading-[18px] font-semibold text-ink-2 max-md:pb-2.5"
  >
    <span>Panjang bilah = lama tes, angkanya menit</span>
    <span className="grid grid-cols-3 gap-x-3.5 gap-y-1 md:flex md:flex-wrap">
      {[
        ...new Set(tes.flatMap((t) => INFO_TES[t].bagian.map((b) => b.id))),
      ].map((b) => (
        <span key={b} className="flex items-center gap-1.5">
          <span
            className={classNames(
              "size-3 rounded-[3px] border border-current/25",
              WARNA_BAGIAN[b],
            )}
          />
          {NAMA_BAGIAN[b].pendek}
        </span>
      ))}
    </span>
  </div>
);

interface BerandaProps {
  /** Tes yang sudah jadi, dengan id setnya urut Set 1, 2, 3. */
  daftar: Pick<TesProps, "tes" | "set" | "versi">[];
  hasil: HasilSimulasi[];
  nilaiAi: SemuaNilaiAi;
  teruji?: boolean;
  ujian: Ujian | null;
  onBuka: (tes: Tes) => void;
  onLanjut: () => void;
  onHabis: () => void;
}

// Halaman depan Simulasi. Satu tes tampil sebagai kartu, lebih dari satu sebagai
// daftar.
const Beranda = ({
  daftar,
  hasil,
  nilaiAi,
  teruji,
  ujian,
  onBuka,
  onLanjut,
  onHabis,
}: BerandaProps) => {
  const berjalan = ujian && sudahDimulai(ujian) ? ujian : null;
  const milik = daftar.find((d) => berjalan && d.set.includes(berjalan.set));
  return (
    <div className="flex flex-col gap-4 max-md:pt-0.5 md:gap-[22px]">
      <div className="flex flex-col gap-1">
        <JudulLayar>Simulasi tes</JudulLayar>
        <p className="m-0 text-ink-2">
          Jumlah soal, urutan, dan waktunya mengikuti tes asli.
        </p>
      </div>
      {berjalan && milik && (
        <Berjalan
          tes={milik.tes}
          ujian={berjalan}
          no={milik.set.indexOf(berjalan.set) + 1}
          onLanjut={onLanjut}
          onHabis={onHabis}
        />
      )}
      {daftar.length === 1 ? (
        <KartuTes
          {...daftar[0]}
          {...{ hasil, nilaiAi, teruji }}
          berjalan={!!berjalan}
          onBuka={() => onBuka(daftar[0].tes)}
        />
      ) : (
        // Panel kanan aplikasi bisa mempersempit kolom ini.
        <div className="@container">
          <Keterangan tes={daftar.map((d) => d.tes)} />
          <ul className="m-0 list-none p-0">
            {daftar.map((d) => (
              <BarisTes
                key={d.tes}
                {...d}
                {...{ hasil, nilaiAi, teruji }}
                onBuka={() => onBuka(d.tes)}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Beranda;

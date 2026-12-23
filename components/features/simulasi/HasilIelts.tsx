import classNames from "classnames";
import React from "react";

import type { HasilSimulasi, TugasAi } from "@/lib/simulasi/data";
import type { TujuanAktif } from "@/lib/simulasi/hasil";
import type { BagianAi, SetIelts } from "@/lib/simulasi/ielts.types";
import { hitungKata } from "@/lib/simulasi/ketik";
import type { Letak } from "@/lib/simulasi/nilai";
import {
  bandTugas,
  type NilaiAiUjian,
  nilaiJawabanIelts,
} from "@/lib/simulasi/nilai-ielts";
import { tidakDijawab } from "@/lib/simulasi/penilaian";
import { kabarTarget, ringkasanIelts } from "@/lib/simulasi/saran-ielts";
import { type BarisNilai, barisNilai } from "@/lib/simulasi/saran-itp";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import {
  NAMA_KRITERIA,
  NAMA_TUGAS,
  teksBand,
} from "@/lib/simulasi/tampilan-ielts";
import { awalKecil, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { INFO_TES } from "@/lib/simulasi/tes";

import { TEBAL } from "./Bagian";
import KabarNilai from "./KabarNilai";
import KerangkaHasil, {
  BarisHasil,
  BilahSkor,
  desimal,
  KELAS_SKOR,
  teksRinci,
} from "./KerangkaHasil";
import type { TugasDinilai } from "./usePenilaian";

const [MIN, MAKS] = INFO_TES.ielts.skor.total;
/** Panjang bilah satu band; 0 kalau tidak dijawab. */
const persenBand = (band: number) =>
  Math.max(0, ((band - MIN) / (MAKS - MIN)) * 100);

/** Tempat skor selama skor itu belum ada. */
const TanpaSkor = ({ judul, teks }: { judul: string; teks: string }) => (
  <>
    <h2
      className={classNames(
        "m-0 pt-1 text-xl leading-7 md:text-[22px] md:leading-[30px]",
        TEBAL,
      )}
    >
      {judul}
    </h2>
    <p className="m-0 pb-1 text-ink-2">{teks}</p>
  </>
);

/** Kenapa skor total atau band satu bagian belum ada. */
const sebabTanpaSkor = (
  h: HasilSimulasi,
  penilaian: TugasDinilai[],
  teruji: boolean,
): string => {
  const penuh = h.mode === "penuh";
  if (!teruji)
    return penuh
      ? "Penilai AI untuk Writing dan Speaking masih diuji. Sekarang yang ada baru skor Listening dan Reading."
      : "Penilai AI masih diuji. Sekarang yang ada baru catatannya.";
  const yang = penuh ? "skor total" : "band-nya";
  const belum = penilaian.filter((t) => !t.nilai);
  if (belum.some((t) => t.tugas === "speaking" && tidakDijawab(h, "speaking")))
    return `Speaking tidak dijawab, jadi ${yang} tidak bisa dihitung.`;
  if (belum.some((t) => t.status?.jenis === "tanpa-rekaman"))
    return `Speaking belum bisa dinilai, jadi ${yang} belum bisa dihitung.`;
  return `${penuh ? "Skor total" : "Band-nya"} muncul setelah ${penuh ? "Writing dan Speaking" : NAMA_BAGIAN[h.mode as BagianAi].pendek} selesai dinilai AI.`;
};

/** Urutan rinciannya selalu "True · False · Not given", bukan urutan soal. */
const URUT_BENAR = ["True", "Yes", "False", "No", "Not given"];
const urutkan = (rinci: BarisNilai["rinci"]) =>
  [...rinci].sort(
    (a, b) => URUT_BENAR.indexOf(a.nama) - URUT_BENAR.indexOf(b.nama),
  );

const kriteriaPendek = (t: TugasDinilai, teruji: boolean) =>
  t.nilai && teruji
    ? bandTugas(t.nilai, teruji)
        .kriteria.map(
          (k) => `${NAMA_KRITERIA[k.id]?.pendek ?? k.id} ${desimal(k.band!)}`,
        )
        .join(" · ")
    : undefined;

/** "✓ Target 6 tercapai", kalau targetnya berlaku di tiap bagian. */
const KabarTarget = ({
  target,
  letak,
}: {
  target: number | null;
  letak?: Letak | null;
}) =>
  letak &&
  target !== null && (
    <span
      className={classNames(
        "text-[13px] leading-[18px] font-bold",
        letak === "bawah" ? "text-ok" : "text-bad",
      )}
    >
      <span aria-hidden>{letak === "bawah" ? "✓" : "✕"} </span>
      {kabarTarget(target, letak)}
    </span>
  );

interface HasilIeltsProps {
  set: SetIelts;
  /** Nomor set, 1–3. */
  no: number;
  hasil: HasilSimulasi;
  ulangan: boolean;
  /** Null kalau tujuannya untuk versi lain. */
  tujuan: TujuanAktif | null;
  penilaian: TugasDinilai[];
  /** Lihat BAND_AI_TERUJI. */
  teruji: boolean;
  ke: string;
  lanjut: { label: string; onClick: () => void };
  onBahas: () => void;
  /** Membuka catatan AI satu tugas. */
  onNilai: (tugas: TugasAi) => void;
  onKembali: () => void;
}

// Hasil IELTS. Listening dan Reading langsung ada; Writing dan Speaking menyusul
// dari penilai AI, dan bandnya baru tampil setelah penilainya teruji.
const HasilIelts = ({
  set,
  no,
  hasil,
  ulangan,
  tujuan,
  penilaian,
  teruji,
  ke,
  lanjut,
  onBahas,
  onNilai,
  onKembali,
}: HasilIeltsProps) => {
  const { mode } = hasil;
  const penuh = mode === "penuh";
  const target = tujuan?.target ?? null;
  const tiapBagian = target !== null && !!tujuan?.tiapBagian;
  const nilaiAi: NilaiAiUjian = Object.fromEntries(
    penilaian.flatMap((t) => (t.nilai ? [[t.tugas, t.nilai]] : [])),
  );
  const sasaran = { target, tiapBagian };
  const nilai = nilaiJawabanIelts(
    set,
    hasil.versi!,
    mode,
    hasil.jawaban,
    sasaran,
    nilaiAi,
    teruji,
  );
  const { kalimat, saran, sorot } = ringkasanIelts(
    nilai,
    penuh,
    sasaran,
    nilaiAi,
  );
  const dibaca = !!nilai.bagian.length;
  const nama = penuh ? "" : NAMA_BAGIAN[mode].pendek;

  /** Tugas yang catatannya, atau tulisannya, bisa dibuka. */
  const bisaDibuka = (ts: TugasDinilai[]) => {
    const ada = ts.filter((t) => !tidakDijawab(hasil, t.tugas));
    return ada.find((t) => t.nilai) ?? ada.find((t) => t.tugas !== "speaking");
  };
  const labelBuka = (t: TugasDinilai) =>
    t.nilai ? "Lihat catatan AI" : "Lihat jawabanmu";

  /** Baris Writing atau Speaking, atau satu Part di mode per bagian. */
  const barisAi = (
    b: {
      nama: string;
      ket: string;
      skor: string | null;
      band: number | null;
      rinci?: string;
      sorot?: boolean;
      letak?: Letak | null;
    },
    ts: TugasDinilai[],
  ) => {
    const buka = bisaDibuka(ts);
    return (
      <BarisHasil
        key={b.nama}
        nama={b.nama}
        ket={b.ket}
        kanan={b.skor ?? undefined}
        persen={b.band === null ? undefined : persenBand(b.band)}
        rinci={b.rinci || undefined}
        sorot={b.sorot}
      >
        <KabarTarget target={target} letak={b.letak} />
        <KabarNilai hasil={hasil} penilaian={ts} />
        {buka && (
          <button
            type="button"
            onClick={() => onNilai(buka.tugas)}
            className="relative cursor-pointer self-start rounded-sm text-sm leading-5 font-bold text-ink underline underline-offset-[3px] focus-ring after:absolute after:-inset-3"
          >
            {labelBuka(buka)}
            <span className="sr-only"> {b.nama}</span>
          </button>
        )}
      </BarisHasil>
    );
  };

  const tengah = (r: Rentang | null) => r && (r[0] + r[1]) / 2;
  const tugas = (b: BagianAi) =>
    penilaian.filter((t) => (t.tugas === "speaking") === (b === "speaking"));

  const barisPenuh = () => [
    ...nilai.bagian.map((n) => (
      <BarisHasil
        key={n.bagian}
        nama={NAMA_BAGIAN[n.bagian].pendek}
        ket={`${n.benar} dari ${n.jumlah} benar`}
        kanan={teksBand(n.skor)}
        persen={(n.benar / n.jumlah) * 100}
        rinci={teksRinci(barisNilai(n)).replaceAll("/Not Given", "")}
        sorot={sorot.includes(n.bagian)}
      >
        <KabarTarget target={target} letak={n.letak} />
      </BarisHasil>
    )),
    ...nilai.ai.map((n) => {
      const ts = tugas(n.bagian);
      return barisAi(
        {
          nama: NAMA_BAGIAN[n.bagian].pendek,
          ket: n.bagian === "writing" ? "2 tugas" : "3 bagian",
          skor: n.skor && teksBand(n.skor),
          band: tengah(n.skor),
          letak: n.letak,
          sorot: sorot.includes(n.bagian),
          rinci:
            n.bagian === "speaking"
              ? kriteriaPendek(ts[0], teruji)
              : ts
                  .flatMap(({ tugas, nilai }) => {
                    const band = nilai && bandTugas(nilai, teruji).band;
                    return typeof band === "number"
                      ? [`${NAMA_TUGAS[tugas]} ${desimal(band)}`]
                      : [];
                  })
                  .join(" · "),
        },
        ts,
      );
    }),
  ];

  const barisBagian = () =>
    dibaca
      ? barisNilai(nilai.bagian[0]).map((b) => (
          <BarisHasil
            key={b.nama}
            nama={b.nama}
            ket={`${b.benar} dari ${b.jumlah} benar`}
            kanan={`${Math.round((b.benar / b.jumlah) * 100)}%`}
            persen={(b.benar / b.jumlah) * 100}
            rinci={teksRinci(urutkan(b.rinci))}
            sorot={sorot.includes(b.nama)}
          />
        ))
      : penilaian.map((t) => {
          const band = t.nilai ? bandTugas(t.nilai, teruji).band : null;
          return barisAi(
            {
              nama: NAMA_TUGAS[t.tugas],
              ket:
                t.tugas === "speaking"
                  ? "3 bagian"
                  : `${hitungKata(String(hasil.jawaban.writing?.[t.tugas === "writing-1" ? 1 : 2] ?? ""))} kata`,
              skor: band === null ? null : desimal(band),
              band,
              rinci: kriteriaPendek(t, teruji),
            },
            [t],
          );
        });

  const catatan = () => {
    const bukanResmi = "Hasilnya perkiraan, bukan band resmi.";
    const patokan =
      "Rentangnya dihitung dari patokan resmi IELTS; band tes asli bisa berbeda.";
    if (penuh && tiapBagian)
      return `Tujuan: ${awalKecil(tujuan!.label)}, minimal ${desimal(target!)} di tiap bagian. Skor total tidak dipakai. ${bukanResmi}`;
    if (penuh)
      return teruji
        ? `Writing dan Speaking dinilai AI memakai kriteria resmi IELTS. ${bukanResmi}`
        : `${patokan} Catatan AI memakai kriteria resmi IELTS.`;
    const total = teruji ? "Band total hanya keluar di ujian penuh. " : "";
    if (dibaca) return total + patokan;
    return teruji
      ? `${total}Dinilai AI memakai kriteria resmi IELTS. ${bukanResmi}`
      : "Catatan AI memakai kriteria resmi IELTS, tetapi bukan penilaian resmi.";
  };

  const buka = bisaDibuka(penilaian);
  const ekor = `Set ${no}${ulangan ? " · Ulangan" : ""}`;
  return (
    <KerangkaHasil
      judul="Hasil IELTS"
      ke={ke}
      atas={
        nilai.skor
          ? penuh
            ? `Perkiraan skor ${ekor}`
            : `Perkiraan band ${nama}, ${ekor}`
          : `Hasil ${nama && `${nama}, `}${ekor}`
      }
      skor={
        nilai.skor ? (
          <h2 className={KELAS_SKOR}>{teksBand(nilai.skor)}</h2>
        ) : (
          <TanpaSkor
            judul={`${penuh ? "Skor total" : `Band ${nama}`} belum tersedia`}
            teks={sebabTanpaSkor(hasil, penilaian, teruji)}
          />
        )
      }
      kalimat={kalimat}
      bilah={
        nilai.skor &&
        !(penuh && tiapBagian) && (
          <BilahSkor
            skor={nilai.skor}
            patokan={target}
            batas={[MIN, MAKS]}
            teks={teksBand}
          />
        )
      }
      lanjut={lanjut}
      utama={
        dibaca
          ? { label: "Lihat pembahasan", onClick: onBahas }
          : buka && {
              label: labelBuka(buka),
              onClick: () => onNilai(buka.tugas),
            }
      }
      catatan={catatan()}
      rinci={penuh ? "Per bagian" : dibaca ? "Per jenis soal" : "Catatan AI"}
      baris={penuh ? barisPenuh() : barisBagian()}
      saran={
        saran?.map((p, i) =>
          p.tebal ? (
            <b key={i}>{p.teks}</b>
          ) : (
            <React.Fragment key={i}>{p.teks}</React.Fragment>
          ),
        ) ?? null
      }
      onKembali={onKembali}
    />
  );
};

export default HasilIelts;

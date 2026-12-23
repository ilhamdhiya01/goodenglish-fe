import classNames from "classnames";
import React, {
  type RefObject,
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { LuStickyNote } from "react-icons/lu";

import type { TeksBaca } from "@/lib/simulasi/ielts.types";
import { kunciTeks, letakPotongan, teksPolos } from "@/lib/simulasi/soal-ielts";
import { isiBlok } from "@/lib/simulasi/soal-toeic";
import {
  geserKata,
  hapusSorotan,
  type KunciTeks,
  pecahSorotan,
  type Sorotan,
  tambahSorotan,
  ubahCatatan,
} from "@/lib/simulasi/sorotan";
import type { Blok } from "@/lib/simulasi/toeic.types";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { TEBAL } from "./Bagian";
import CatatanIelts from "./CatatanIelts";
import { bacaRentang, buatRentang, type Pilihan } from "./rentangTeks";

/** Menggambar tulisan ke-`urut` di satu teks (urutannya sama dengan
 * potonganTeks). */
export type Tulis = (urut: number) => React.ReactNode;

const JARAK_SEL = "px-3 py-[7px] align-top whitespace-pre-line";

/** Satu blok; `awal` = urutan tulisan pertamanya. */
const Potongan = ({
  blok,
  awal,
  tulis,
}: {
  blok: Blok;
  awal: number;
  tulis: Tulis;
}) => {
  switch (blok.tipe) {
    case "judul":
      return <h3 className="m-0 text-base font-extrabold">{tulis(awal)}</h3>;
    case "isian":
      return (
        <dl className="m-0 grid grid-cols-[fit-content(45%)_minmax(0,1fr)] gap-x-4 gap-y-0.5">
          {blok.isi.map((_, i) => (
            <React.Fragment key={i}>
              <dt className="text-ink-2">{tulis(awal + i * 2)}</dt>
              <dd className="m-0 font-semibold whitespace-pre-line">
                {tulis(awal + i * 2 + 1)}
              </dd>
            </React.Fragment>
          ))}
        </dl>
      );
    case "daftar":
      return (
        <ul className="m-0 list-disc pl-5">
          {blok.isi.map((_, i) => (
            <li key={i} className="whitespace-pre-line">
              {tulis(awal + i)}
            </li>
          ))}
        </ul>
      );
    case "tabel": {
      const n = blok.kolom.length;
      return (
        <div
          role="group"
          aria-label="Table"
          tabIndex={0}
          className="my-1.5 overflow-x-auto rounded-md border border-line focus-ring"
        >
          <table className="w-full border-collapse text-left text-[15px] leading-[21px]">
            <thead className="bg-sunken">
              <tr>
                {blok.kolom.map((_, i) => (
                  <th
                    key={i}
                    scope="col"
                    className={classNames(JARAK_SEL, "font-bold")}
                  >
                    {tulis(awal + i)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {blok.baris.map((b, i) => (
                <tr key={i} className="border-t border-line">
                  {b.map((_, j) => (
                    <td key={j} className={JARAK_SEL}>
                      {tulis(awal + n + i * n + j)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "pesan":
      return (
        <p className="m-0 whitespace-pre-line">
          <b className="font-bold">{tulis(awal)}</b>{" "}
          <span className="text-[13px] text-ink-2">{tulis(awal + 1)}</span>
          <br />
          {tulis(awal + 2)}
        </p>
      );
    case "paragraf":
      return <p className="m-0 whitespace-pre-line">{tulis(awal)}</p>;
  }
};

const Huruf = ({ i }: { i: number }) => (
  <span className="shrink-0 font-extrabold select-none">
    {"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i]}
  </span>
);

/** Urutan tulisan pertama tiap potongan, mulai dari `awal`. */
const urutan = (jumlah: number[], awal: number) =>
  jumlah.map((_, i) => jumlah.slice(0, i).reduce((n, x) => n + x, awal));

/** Satu pengumuman, jadwal, atau tabel. */
const Pengumuman = ({
  isi,
  awal,
  huruf,
  tulis,
}: {
  isi: Blok[];
  awal: number;
  huruf: number | null;
  tulis: Tulis;
}) => {
  const mulai = urutan(
    isi.map((b) => isiBlok([b]).length),
    awal,
  );
  const blok = isi.map((b, j) => (
    <Potongan key={j} blok={b} awal={mulai[j]} tulis={tulis} />
  ));
  const berjudul = isi[0]?.tipe === "judul";
  return (
    <div className="border-t border-line py-3 md:leading-[26px]">
      {huruf === null ? (
        blok
      ) : (
        <>
          {/* Hurufnya sebaris dengan judul pengumumannya. */}
          <div className="flex gap-2.5 leading-6 md:gap-1.5">
            <Huruf i={huruf} />
            {berjudul && blok[0]}
          </div>
          {berjudul ? blok.slice(1) : blok}
        </>
      )}
    </div>
  );
};

/** Satu teks dengan paragraf atau pengumumannya. */
export const IsiTeks = ({ teks, tulis }: { teks: TeksBaca; tulis: Tulis }) => {
  // Tulisan pertama adalah judulnya.
  const mulai = urutan(
    teks.isi.map((x) => (typeof x === "string" ? 1 : isiBlok(x).length)),
    1,
  );
  return (
    <>
      <h2
        className={classNames(
          "m-0 mb-3.5 text-[19px] leading-7 md:text-[22px]",
          TEBAL,
        )}
      >
        {tulis(0)}
      </h2>
      {teks.isi.map((x, i) =>
        typeof x === "string" ? (
          <div key={i} className="mb-3.5 flex gap-3 md:leading-[27px]">
            {teks.berhuruf && <Huruf i={i} />}
            <p className="m-0 min-w-0 whitespace-pre-line">{tulis(mulai[i])}</p>
          </div>
        ) : (
          <Pengumuman
            key={i}
            isi={x}
            awal={mulai[i]}
            huruf={teks.berhuruf ? i : null}
            tulis={tulis}
          />
        ),
      )}
    </>
  );
};

/** Di mana menunya: di atas atau di bawah pilihannya, relatif ke kotak
 * teksnya; atau di tepi layar teks, untuk layar sentuh. */
type Letak = React.CSSProperties;

type Menu =
  | { jenis: "pilih"; pilihan: Pilihan; letak: Letak }
  /** Sorotan yang sudah ada, ditunjuk dari awalnya. */
  | { jenis: "sorotan"; teks: number; mulai: number; letak: Letak };

/** Ruang yang dibutuhkan menu di atas pilihannya. */
const RUANG = 56;
/** Lebar menunya, dengan huruf tema yang paling lebar. */
const LEBAR = { pilih: 190, sorotan: 250 };

const TombolMenu = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    className="h-11 cursor-pointer px-3.5 text-sm font-bold whitespace-nowrap focus-ring not-first:border-l not-first:border-line hover:bg-sunken focus-visible:-outline-offset-2!"
  >
    {children}
  </button>
);

interface TeksIeltsProps {
  /** Mulai 1. */
  part: number;
  teks: TeksBaca[];
  /** Teks yang ditanyakan soal yang terbuka. */
  aktif: number;
  sorotan: Partial<Record<KunciTeks, Sorotan[]>>;
  /** Letak gulir terakhir tiap part. */
  letak: RefObject<Record<number, number>>;
}

// Teks bacaan yang bisa disorot dan diberi catatan. Pilih teks dengan tetikus,
// sentuhan, atau panah kiri-kanan, lalu muncul menu kecil. Di layar sentuh
// menunya di tepi, karena di dekat pilihannya sudah ada menu bawaan HP.
const TeksIelts = ({ part, teks, aktif, sorotan, letak }: TeksIeltsProps) => {
  const id = useId();
  const kotak = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState<Menu | null>(null);
  /** Catatan yang sedang ditulis. */
  const [tulisan, setTulisan] = useState<{
    pilihan: Pilihan;
    catatan: string;
    baru: boolean;
  } | null>(null);
  /** Terakhir disentuh dengan jari, bukan tetikus. */
  const sentuh = useRef(false);
  /** Tetikus sedang menyeret, atau menunya sedang ditekan. */
  const seret = useRef(false);
  const tekanMenu = useRef(false);

  const polos = teks.map(teksPolos);
  const milik = (i: number) => sorotan[kunciTeks(part, i)] ?? [];
  const artikel = () => kotak.current?.closest("article") ?? null;

  // Kembali ke letak terakhir saat part atau Review ditinggalkan.
  useLayoutEffect(() => {
    const el = kotak.current?.closest("article");
    const simpan = letak.current;
    if (!el) return;
    el.scrollTop = simpan[part] ?? 0;
    return () => {
      simpan[part] = el.scrollTop;
    };
  }, [part, letak]);

  // Soal yang menanyakan teks lain di part ini.
  const lama = useRef(aktif);
  useLayoutEffect(() => {
    if (lama.current === aktif) return;
    lama.current = aktif;
    const el = kotak.current?.closest("article");
    const t = kotak.current?.querySelector(`[data-teks="${aktif}"]`);
    if (el && t)
      el.scrollTop +=
        t.getBoundingClientRect().top - el.getBoundingClientRect().top - 16;
  }, [aktif]);

  const letakMenu = (
    awal: DOMRect,
    akhir: DOMRect,
    lebar: number,
    tepi = false,
  ): Letak => {
    const k = kotak.current!.getBoundingClientRect();
    const a = artikel()!.getBoundingClientRect();
    if (tepi) {
      const bawah = akhir.bottom < a.bottom - RUANG - 24;
      return {
        position: "fixed",
        left: a.left + a.width / 2,
        translate: "-50%",
        top: bawah ? a.bottom - RUANG : a.top + 10,
      };
    }
    return {
      position: "absolute",
      left: `clamp(0px, ${awal.left - k.left}px, 100% - ${lebar}px)`,
      ...(awal.top - a.top >= RUANG
        ? { bottom: k.bottom - awal.top + 6 }
        : { top: akhir.bottom - k.top + 6 }),
    };
  };

  /** Membaca pilihan teks di browser, lalu membuka menunya. */
  const baca = useEffectEvent(() => {
    const sel = window.getSelection();
    if (!kotak.current || !sel?.rangeCount || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    const pilihan = bacaRentang(kotak.current, range, polos);
    if (!pilihan) return;
    const baris = range.getClientRects();
    const awal = baris[0] ?? range.getBoundingClientRect();
    setMenu({
      jenis: "pilih",
      pilihan,
      letak: letakMenu(
        awal,
        baris[baris.length - 1] ?? awal,
        LEBAR.pilih,
        sentuh.current,
      ),
    });
  });

  const tutup = (hapusPilihan: boolean) => {
    // Fokus keyboard tidak ikut hilang bersama menunya.
    if (menuRef.current?.contains(document.activeElement))
      artikel()?.focus({ preventScroll: true });
    if (hapusPilihan) window.getSelection()?.removeAllRanges();
    setMenu(null);
  };

  const papanKetik = useEffectEvent((e: KeyboardEvent) => {
    const el = kotak.current;
    if (!el || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape" && menu) {
      tutup(true);
      return;
    }
    if (e.target !== artikel()) return;
    const kini = menu?.jenis === "pilih" ? menu.pilihan : null;
    if (e.key === "Enter" && kini) {
      e.preventDefault();
      menuRef.current?.querySelector("button")?.focus({ preventScroll: true });
      return;
    }
    const arah = { ArrowRight: 1 as const, ArrowLeft: -1 as const }[e.key];
    if (!arah) return;
    e.preventDefault();
    sentuh.current = false;
    const a = artikel()!.getBoundingClientRect();
    // Tanpa pilihan mulai dari tulisan pertama yang terlihat.
    const mulai =
      [...el.querySelectorAll<HTMLElement>("[data-mulai]")].find(
        (p) => p.getBoundingClientRect().bottom >= a.top,
      ) ?? null;
    const t =
      kini?.teks ??
      Number(mulai?.closest<HTMLElement>("[data-teks]")?.dataset.teks ?? 0);
    const r = geserKata(
      polos[t],
      kini,
      arah,
      e.shiftKey,
      Number(mulai?.dataset.mulai ?? 0),
    );
    // Kata terakhir satu teks dilanjutkan ke teks di sebelahnya.
    const sebelah = t + arah;
    const pilihan = r
      ? { teks: t, ...r }
      : kini && !e.shiftKey && polos[sebelah] !== undefined
        ? {
            teks: sebelah,
            ...(arah === 1
              ? geserKata(polos[sebelah], null, 1, false)!
              : geserKata(
                  polos[sebelah],
                  { mulai: Infinity, akhir: Infinity },
                  -1,
                  false,
                )!),
          }
        : null;
    const range = pilihan && buatRentang(el, pilihan);
    if (!range) return;
    const b = range.getBoundingClientRect();
    if (b.top < a.top + RUANG || b.bottom > a.bottom)
      artikel()!.scrollTop += b.top - a.top - a.height / 3;
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
    baca();
  });

  const pilihanBerubah = useEffectEvent(() => {
    if (tekanMenu.current || seret.current) return;
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed) baca();
    else if (menu?.jenis === "pilih") setMenu(null);
  });

  const tekan = useEffectEvent((e: PointerEvent) => {
    tekanMenu.current = !!menuRef.current?.contains(e.target as Node);
    if (tekanMenu.current) return;
    sentuh.current = e.pointerType !== "mouse";
    seret.current = !sentuh.current;
    if (menu && !(sentuh.current && menu.jenis === "pilih")) setMenu(null);
  });

  useEffect(() => {
    const el = kotak.current?.closest("article");
    if (!el) return;
    let jeda: ReturnType<typeof setTimeout>;
    const berubah = () => {
      clearTimeout(jeda);
      // Di layar sentuh pilihannya masih digeser; ditunggu sampai diam.
      jeda = setTimeout(pilihanBerubah, sentuh.current ? 300 : 0);
    };
    const lepas = () => {
      if (tekanMenu.current) {
        // Kliknya datang setelah ini.
        setTimeout(() => (tekanMenu.current = false), 400);
        return;
      }
      if (!seret.current) return;
      seret.current = false;
      berubah();
    };
    const turun = (e: PointerEvent) => tekan(e);
    const tombol = (e: KeyboardEvent) => papanKetik(e);
    document.addEventListener("pointerdown", turun, true);
    document.addEventListener("pointerup", lepas);
    document.addEventListener("pointercancel", lepas);
    document.addEventListener("selectionchange", berubah);
    el.addEventListener("keydown", tombol);
    return () => {
      clearTimeout(jeda);
      document.removeEventListener("pointerdown", turun, true);
      document.removeEventListener("pointerup", lepas);
      document.removeEventListener("pointercancel", lepas);
      document.removeEventListener("selectionchange", berubah);
      el.removeEventListener("keydown", tombol);
    };
  }, []);

  const ubah = (i: number, f: (d: Sorotan[]) => Sorotan[]) =>
    useSimulasiStore.getState().sorot(kunciTeks(part, i), f);

  const bukaSorotan = (i: number, mulai: number, el: HTMLElement) => {
    // Menyeret melewati sorotan memilih teks, bukan membukanya.
    if (!window.getSelection()?.isCollapsed) return;
    const baris = el.getClientRects();
    const awal = baris[0] ?? el.getBoundingClientRect();
    setMenu({
      jenis: "sorotan",
      teks: i,
      mulai,
      letak: letakMenu(awal, baris[baris.length - 1] ?? awal, LEBAR.sorotan),
    });
  };

  const dibuka =
    menu?.jenis === "sorotan"
      ? milik(menu.teks).find((s) => s.mulai === menu.mulai)
      : undefined;

  return (
    <div ref={kotak} className="relative selection:bg-sorot selection:text-ink">
      <p className="sr-only select-none">
        Press the left and right arrow keys to choose a word, hold Shift to
        choose more words, then press Enter to highlight them or add a note.
      </p>
      <span id={`${id}-sorotan`} hidden>
        Highlighted
      </span>
      <span id={`${id}-catatan`} hidden>
        Highlighted, with a note
      </span>
      {teks.map((t, i) => {
        const letaknya = letakPotongan(t);
        const daftar = milik(i);
        const tulis: Tulis = (urut) => {
          const p = letaknya[urut];
          return (
            <span data-mulai={p.mulai}>
              {pecahSorotan(p.teks, p.mulai, daftar).map((x, j) =>
                x.sorotan ? (
                  <span
                    key={j}
                    role="button"
                    // Sorotan beberapa paragraf cukup satu perhentian Tab.
                    tabIndex={x.sorotan.mulai >= p.mulai ? 0 : -1}
                    aria-describedby={`${id}-${x.sorotan.catatan ? "catatan" : "sorotan"}`}
                    onClick={(e) =>
                      bukaSorotan(i, x.sorotan!.mulai, e.currentTarget)
                    }
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" && e.key !== " ") return;
                      e.preventDefault();
                      bukaSorotan(i, x.sorotan!.mulai, e.currentTarget);
                    }}
                    className={classNames(
                      "cursor-pointer bg-sorot text-ink focus-ring",
                      x.sorotan.catatan &&
                        "underline decoration-accent decoration-2 underline-offset-4",
                    )}
                  >
                    {x.teks}
                    {x.ujung && x.sorotan.catatan && (
                      <LuStickyNote
                        aria-hidden
                        size={15}
                        className="mx-0.5 inline align-[-2px] text-accent-edge"
                      />
                    )}
                  </span>
                ) : (
                  x.teks
                ),
              )}
            </span>
          );
        };
        return (
          <div
            key={i}
            data-teks={i}
            className={classNames("text-base leading-[25px]", i > 0 && "mt-7")}
          >
            <IsiTeks teks={t} tulis={tulis} />
          </div>
        );
      })}
      {menu && (menu.jenis === "pilih" || dibuka) && (
        <div
          ref={menuRef}
          role="group"
          aria-label={menu.jenis === "pilih" ? "Selected text" : "Highlight"}
          // Menekan menunya tidak boleh menghapus pilihan teksnya.
          onMouseDown={(e) => e.preventDefault()}
          style={menu.letak}
          className="z-10 max-w-[min(320px,100%)] overflow-hidden rounded-md border border-control bg-surface shadow-overlay select-none"
        >
          {dibuka?.catatan && (
            <p className="m-0 max-h-32 overflow-y-auto border-b border-line px-3.5 py-2.5 text-[14.5px] leading-[21px] wrap-break-word whitespace-pre-line">
              {dibuka.catatan}
            </p>
          )}
          <div className="flex">
            {menu.jenis === "pilih" ? (
              <>
                <TombolMenu
                  onClick={() => {
                    const { teks: i, mulai, akhir } = menu.pilihan;
                    ubah(i, (d) => tambahSorotan(d, { mulai, akhir }));
                    tutup(true);
                  }}
                >
                  Highlight
                </TombolMenu>
                <TombolMenu
                  onClick={() => {
                    tutup(true);
                    setTulisan({
                      pilihan: menu.pilihan,
                      catatan: "",
                      baru: true,
                    });
                  }}
                >
                  Add note
                </TombolMenu>
              </>
            ) : (
              <>
                <TombolMenu
                  onClick={() => {
                    tutup(false);
                    setTulisan({
                      pilihan: { teks: menu.teks, ...dibuka! },
                      catatan: dibuka!.catatan ?? "",
                      baru: false,
                    });
                  }}
                >
                  {dibuka!.catatan ? "Edit note" : "Add note"}
                </TombolMenu>
                <TombolMenu
                  onClick={() => {
                    ubah(menu.teks, (d) => hapusSorotan(d, menu.mulai));
                    tutup(false);
                  }}
                >
                  Remove highlight
                </TombolMenu>
              </>
            )}
          </div>
        </div>
      )}
      {tulisan && (
        <CatatanIelts
          kutipan={polos[tulisan.pilihan.teks].slice(
            tulisan.pilihan.mulai,
            tulisan.pilihan.akhir,
          )}
          awal={tulisan.catatan}
          onSimpan={(catatan) => {
            const { teks: i, mulai, akhir } = tulisan.pilihan;
            ubah(i, (d) =>
              tulisan.baru
                ? tambahSorotan(d, { mulai, akhir, catatan })
                : ubahCatatan(d, mulai, catatan),
            );
            setTulisan(null);
          }}
          onTutup={() => setTulisan(null)}
        />
      )}
    </div>
  );
};

export default TeksIelts;

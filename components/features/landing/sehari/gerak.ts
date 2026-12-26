import { flushSync } from "react-dom";

import { gerakanMinimal } from "../gerak";

// Gerakan di bagian Sehari yang tidak bisa dibuat dengan CSS saja.

/** Salinan layar HP yang lama, keluar bersamaan dengan masuknya layar baru.
 * `arah`: 1 maju, -1 mundur. Dipanggil sebelum layarnya diganti. */
export const pamit = (apk: HTMLElement, arah: 1 | -1) => {
  if (gerakanMinimal()) return;
  const hp = apk.parentElement!;
  hp.querySelectorAll(".plg").forEach((x) => x.remove());
  hp.style.setProperty("--ar", String(arah));
  const s = document.createElement("div");
  s.className = "apk plg";
  s.inert = true;
  s.setAttribute("aria-hidden", "true");
  s.append(...[...apk.children].map((x) => x.cloneNode(true)));
  s.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id"));
  s.querySelectorAll(".msk").forEach((x) => x.classList.remove("msk"));
  apk.before(s);
  const lama = s.querySelector(".isl");
  if (lama) lama.scrollTop = apk.querySelector(".isl")?.scrollTop ?? 0;
  s.onanimationend = (e) => e.target === s && s.remove();
};

/** Bola langkah di tiga tempat: samping HP, komputer, dan HP. */
const BOLA = ["#busur li", ".km .oval li", ".apk:not(.plg) .oval li"];

const letak = (bagian: HTMLElement) =>
  BOLA.flatMap((tempat) =>
    [...bagian.querySelectorAll<HTMLElement>(tempat)].map((el) => {
      const r = el.querySelector(".bl")!.getBoundingClientRect();
      return {
        kunci: tempat + el.dataset.langkah,
        el,
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        // Bola di orbit mengecil ke belakang, dan geserannya ikut mengecil.
        skala: tempat === "#busur li" ? 1 : r.width / el.offsetWidth || 1,
      };
    }),
  );

/** Menjalankan `ubah`, lalu bolanya bergeser dari tempat lama ke tempat baru.
 * Bola yang baru ada muncul membesar. */
export const geserBola = (bagian: HTMLElement, ubah: () => void) => {
  if (gerakanMinimal()) return ubah();
  const lama = new Map(letak(bagian).map((b) => [b.kunci, b]));
  flushSync(ubah);
  const waktu = { duration: 620, easing: "cubic-bezier(0.3, 0.8, 0.3, 1)" };
  for (const { kunci, el, x, y, skala } of letak(bagian)) {
    const d = lama.get(kunci);
    if (d)
      el.animate(
        [
          {
            transform: `translate(${(d.x - x) / skala}px, ${(d.y - y) / skala}px)`,
          },
          { transform: "none" },
        ],
        waktu,
      );
    else
      el.animate(
        [
          { transform: "scale(0.3)", opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { ...waktu, fill: "backwards" },
      );
  }
};

/** Huruf yang hanya dipakai satu tema: ukurannya dan variabelnya di layout. */
const HURUF: Record<string, [string, string][]> = {
  retro: [
    ["400 20px", "--font-shrikhand"],
    ["600 16px", "--font-dm-sans"],
    ["800 16px", "--font-dm-sans"],
  ],
  buku: [
    ["700 20px", "--font-caveat"],
    ["400 16px", "--font-patrick-hand"],
  ],
};

/** Memuat foto dan huruf satu tema sebelum dipakai, supaya semuanya berganti
 * bersamaan. Hurufnya ditunggu paling lama 0,9 detik. */
export const muatTema = (tema: string, foto: string[]) => {
  const gaya = getComputedStyle(document.body);
  const huruf = (HURUF[tema] ?? []).map(([ukuran, nama]) =>
    document.fonts
      ?.load(`${ukuran} ${gaya.getPropertyValue(nama)}`)
      .catch(() => {}),
  );
  return Promise.all([
    ...foto.map((f) => {
      const gambar = new Image();
      gambar.src = `/landing/${f}.webp`;
      return gambar.decode().catch(() => {});
    }),
    Promise.race([
      Promise.all(huruf),
      new Promise((selesai) => setTimeout(selesai, 900)),
    ]),
  ]);
};

/** Tema lain bisa dipilih selama yang sebelumnya masih memudar. */
let terakhir: ViewTransition | undefined;

/** Menjalankan `ubah`, dan tampilan lamanya memudar ke yang baru. */
export const pudarkan = (bagian: HTMLElement, ubah: () => void) => {
  if (gerakanMinimal()) return ubah();
  if (!document.startViewTransition) {
    flushSync(ubah);
    bagian
      .querySelectorAll(".alat")
      .forEach((a) => a.animate([{ opacity: 0.3 }, { opacity: 1 }], 280));
    return;
  }
  const akar = document.documentElement;
  akar.classList.add("vt");
  const v = document.startViewTransition(() => flushSync(ubah));
  terakhir = v;
  v.ready.catch(() => {});
  v.finished.finally(() => {
    if (terakhir === v) akar.classList.remove("vt");
  });
};

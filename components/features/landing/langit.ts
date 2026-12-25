import { bergerak } from "./gerak";

// Cerita "satu malam berlalu": posisi gulir menggerakkan langit, matahari, dan
// kartunya, yang menyusul dengan halus. Ditulis langsung ke elemen (bukan lewat state React), karena berjalan
// tiap bingkai. Hanya transform dan opacity yang berubah.

const jepit = (x: number) => Math.min(1, Math.max(0, x));
/** 0 sampai 1 selagi p bergerak dari a ke b, halus di kedua ujungnya. */
const ruas = (p: number, a: number, b: number) => {
  const t = jepit((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const hp = () => window.matchMedia("(max-width: 899px)").matches;

const lihat = (el: HTMLElement, opacity: number, transform: string) => {
  el.style.opacity = String(opacity);
  el.style.visibility = opacity > 0.01 ? "visible" : "hidden";
  el.style.transform = transform;
};

/** Memasang ceritanya di `bagian`; hasilnya fungsi untuk melepasnya. */
export const pasangLangit = (bagian: HTMLElement) => {
  if (!bergerak()) return;
  const cari = (s: string) => bagian.querySelector<HTMLElement>(s)!;
  const [malam, pagi, atapMalam, atapPagi, surya, bulan] = [
    ".malam",
    ".pagi",
    ".a-malam",
    ".a-pagi",
    ".surya",
    ".bulan",
  ].map(cari);
  const [slip, buku, kartu, jejak, jam] = [
    ".slip",
    ".buku-k",
    ".pagi-k",
    ".jejak",
    ".jam",
  ].map(cari);
  const tahap = [...cari(".tahap-g").children] as HTMLElement[];
  let dulu = -1;

  /** p: 0 = petang, 1 = besok pagi. */
  const gambar = (p: number) => {
    if (p === dulu) return;
    dulu = p;
    const h = window.innerHeight;
    const gelap = String(ruas(p, 0.14, 0.36));
    const terang = String(ruas(p, 0.56, 0.76));
    malam.style.opacity = atapMalam.style.opacity = gelap;
    pagi.style.opacity = atapPagi.style.opacity = terang;
    const naik = ruas(p, 0.58, 0.84);
    surya.style.transform =
      p < 0.45
        ? `translateY(${ruas(p, 0, 0.3) * h * 0.6}px)`
        : `translate(${window.innerWidth * (hp() ? -0.4 : 0.22)}px,${
            (1 - naik) * h * 0.7 - h * (hp() ? 0.02 : 0.4)
          }px)`;
    lihat(
      bulan,
      ruas(p, 0.26, 0.42) * (1 - ruas(p, 0.54, 0.66)),
      `translateY(${(1 - ruas(p, 0.24, 0.42)) * 90}px)`,
    );
    const masuk = ruas(p, 0.16, 0.38);
    lihat(
      slip,
      1 - ruas(p, 0.33, 0.39),
      `translateY(${masuk * 60}px) rotate(${-1.6 - masuk * 5}deg) scale(${1 - masuk * 0.72})`,
    );
    const muncul = ruas(p, 0.24, 0.34);
    const denyut = Math.sin(Math.PI * jepit((p - 0.36) / 0.1));
    lihat(
      buku,
      muncul * (1 - ruas(p, 0.62, 0.7)),
      `scale(${0.8 + 0.2 * muncul + 0.12 * denyut})`,
    );
    const keluar = ruas(p, 0.62, 0.82);
    lihat(
      kartu,
      ruas(p, 0.62, 0.7),
      `translateY(${(1 - keluar) * 50}px) scale(${0.34 + 0.66 * keluar})`,
    );
    kartu.inert = p < 0.8;
    const jadwal = ruas(p, 0.8, 0.92);
    lihat(jejak, jadwal, `translateY(${(1 - jadwal) * 24}px)`);
    tahap[0].style.opacity = String(1 - ruas(p, 0.2, 0.28));
    tahap[1].style.opacity = String(
      ruas(p, 0.28, 0.36) * (1 - ruas(p, 0.56, 0.63)),
    );
    tahap[2].style.opacity = String(ruas(p, 0.64, 0.72));
    // 20.10 sampai 07.00, dibulatkan ke 10 menit.
    const menit =
      Math.round((20 * 60 + 10 + jepit((p - 0.06) / 0.76) * 650) / 10) * 10;
    const pukul = [Math.floor(menit / 60) % 24, menit % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(".");
    jam.textContent = `${menit >= 24 * 60 ? "Besok" : "Hari ini"}, ${pukul}`;
  };

  /** Posisi cerita menurut gulirnya. Petangnya mulai sebelum bagian ini menempel,
   * jadi seluruh jarak menempelnya terpakai untuk adegan berikutnya. */
  const tujuan = () => {
    const h = window.innerHeight;
    const { top, height } = bagian.getBoundingClientRect();
    return top > 0
      ? 0.16 * jepit(1 - top / (0.3 * h))
      : 0.16 + 0.8 * jepit(-top / (height - h));
  };

  let kini = tujuan();
  let antre = 0;
  let waktu = 0;
  // Menyusul sedikit di belakang gulir, supaya putaran roda atau usapan yang cepat
  // tidak melompati adegannya.
  const susul = (t: number) => {
    const p = tujuan();
    kini += (p - kini) * (1 - Math.exp(-Math.min(t - waktu, 50) / 180));
    waktu = t;
    if (Math.abs(p - kini) < 0.001) kini = p;
    gambar(kini);
    antre = kini === p ? 0 : requestAnimationFrame(susul);
  };
  const gulir = () => {
    antre ||= requestAnimationFrame(susul);
  };
  const ukuran = () => {
    dulu = -1;
    gulir();
  };
  gambar(kini);
  window.addEventListener("scroll", gulir, { passive: true });
  window.addEventListener("resize", ukuran);
  return () => {
    cancelAnimationFrame(antre);
    window.removeEventListener("scroll", gulir);
    window.removeEventListener("resize", ukuran);
  };
};

/** Bergulir pelan melewati malam sampai besok pagi. Berhenti begitu pengunjung
 * menggulir sendiri. */
export const keBesok = () => {
  const bagian = document.getElementById("cara-kerja");
  if (!bagian) return;
  if (!bergerak()) {
    bagian.scrollIntoView();
    return;
  }
  const dari = window.scrollY;
  const atas = bagian.getBoundingClientRect().top + dari;
  const ke = atas + (bagian.offsetHeight - window.innerHeight) * 0.96;
  const henti = new AbortController();
  for (const e of ["wheel", "touchstart", "keydown"])
    window.addEventListener(e, () => henti.abort(), {
      signal: henti.signal,
      passive: true,
    });
  const mulai = performance.now();
  const maju = (t: number) => {
    if (henti.signal.aborted) return;
    const x = jepit((t - mulai) / 5000);
    const halus = x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
    window.scrollTo(0, dari + (ke - dari) * halus);
    if (x < 1) {
      requestAnimationFrame(maju);
      return;
    }
    henti.abort();
    document.getElementById("betul")?.focus({ preventScroll: true });
  };
  requestAnimationFrame(maju);
};

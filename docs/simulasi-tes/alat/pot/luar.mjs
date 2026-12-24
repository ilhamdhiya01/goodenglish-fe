// node luar.mjs [regex] : layar luar IELTS dengan hasil contoh
import { createRequire, register } from "node:module";
const D = "__FE__/";
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://${D}"+s.slice(2)+".ts").href,c)}try{return await n(s,c)}catch(e){if(s.startsWith("."))return n(s+".ts",c);throw e}}`,
    ),
);
const { SET_PENUH_IELTS: SP } = await import(
  D + "lib/simulasi/contoh/set-penuh-ielts.ts"
);
const Q = await import(D + "lib/simulasi/soal-ielts.ts");
const { chromium } = createRequire(D + "package.json")("@playwright/test");
const T = 1_800_000_000_000,
  pola = new RegExp(process.argv[2] ?? "");
const jawab = (v, b, salah) =>
  Object.fromEntries(
    Q.partIelts(SP, v, b).flatMap((p) =>
      p.kelompok.flatMap((k) =>
        Q.nilaiKelompok(k, {}).map(({ no }, i) => {
          const s = salah.includes(no);
          if (k.bentuk === "isian")
            return [no, s ? "wrong words here" : k.soal[i].jawaban[0]];
          if (k.bentuk === "dua")
            return [
              no,
              s
                ? [0, 1, 2, 3, 4].find((x) => !k.kunci.includes(x))
                : k.kunci[i],
            ];
          const { kunci } = k.soal[i];
          return [no, s ? (kunci + 1) % 3 : kunci];
        }),
      ),
    ),
  );
const L = [1, 2, 11, 12, 15, 19, 21, 25, 29, 30, 31],
  R = [1, 2, 4, 7, 9, 10, 14, 15, 19, 21, 22, 27, 35, 36];
const TULIS = {
  1: "The line chart compares how people travelled.\n\nIn 1995, more than half of commuters took the bus, compared with only 22 percent who went by train.",
  2: "Many people work at home. It is good for them. They can save time and money.",
};
const hasil = (mode, versi = "academic") => {
  const s = {
    listening: jawab(versi, "listening", L),
    reading: jawab(versi, "reading", R),
    writing: TULIS,
    speaking: Object.fromEntries(
      Array.from({ length: 12 }, (_, i) => [i + 1, 20]),
    ),
  };
  return {
    id: `contoh-ielts-2:${mode}:${versi}:1`,
    tes: "ielts",
    set: "contoh-ielts-2",
    mode,
    versi,
    mulai: 1,
    selesai: 2,
    jawaban: mode === "penuh" ? s : { [mode]: s[mode] },
    benar:
      mode === "penuh"
        ? { listening: 29, reading: 26 }
        : mode === "listening"
          ? { listening: 29 }
          : mode === "reading"
            ? { reading: 26 }
            : {},
  };
};
const k = (...x) => x.map(([id, band, catatan]) => ({ id, band, catatan }));
const AI = {
  "writing-1": {
    band: 5.625,
    kriteria: k(
      [
        "task-achievement",
        5.5,
        "Dua garis sudah dibandingkan, tetapi angka tahun 2025 tidak disebut.",
      ],
      [
        "coherence",
        5.5,
        "Paragraf ketiga langsung ke data tanpa kalimat penghubung.",
      ],
      ["lexical", 6, "Kata untuk tren sudah bervariasi: rose, fell steadily."],
      ["grammar", 5.5, "Kalimat majemuk masih sedikit."],
    ),
    jumlahKata: 31,
    dinilai: 1,
    contoh: {
      kutipan: "In 1995, more than half of commuters took the bus.",
      perbaikan: "x",
      potongan: [
        {
          teks: "In 1995, more than half of commuters took the bus,",
          berubah: false,
        },
        { teks: "while", berubah: true },
        { teks: "only 22 percent went by train.", berubah: false },
      ],
    },
  },
  "writing-2": {
    band: 5.875,
    kriteria: k(
      [
        "task-response",
        6,
        "Pendapatmu jelas, tetapi alasan keduanya belum diberi contoh.",
      ],
      [
        "coherence",
        5.5,
        "Gagasan sudah jelas, tetapi kalimat antar paragraf belum tersambung.",
      ],
      ["lexical", 6, "Kosakatanya cukup, tetapi kata good terlalu sering."],
      ["grammar", 6, "Kalimatnya benar, tetapi kebanyakan pendek."],
    ),
    jumlahKata: 16,
    dinilai: 1,
    contoh: {
      kutipan: "Many people work at home. It is good for them.",
      perbaikan: "x",
      potongan: [
        { teks: "Many people work at home,", berubah: false },
        {
          teks: "which gives them more time with their families.",
          berubah: true,
        },
      ],
    },
  },
  speaking: {
    band: 6.125,
    kriteria: k(
      ["fluency", 6, "Bicaramu lancar, tetapi sering berhenti mencari kata."],
      ["lexical", 6, "Kata tentang tempat sudah bervariasi."],
      ["grammar", 6, "Bentuk lampau kadang tertukar dengan bentuk sekarang."],
      ["pronunciation", 6.5, "Mudah dipahami, hanya akhiran -ed kurang jelas."],
    ),
    dinilai: 1,
    contoh: {
      nomor: 1,
      kutipan: "Last year I go to the harbour with my friend.",
      perbaikan: "x",
      potongan: [
        { teks: "Last year I", berubah: false },
        { teks: "went", berubah: true },
        { teks: "to the harbour with my friend.", berubah: false },
      ],
    },
  },
};
const data = (...h) => ({
  hasil: h,
  tujuan: {
    ielts: { id: "s2-luar-negeri", isi: null, versi: "academic", diubah: 1 },
  },
  nilaiAi: Object.fromEntries(h.map((x) => [x.id, AI])),
});
const H = [/^IELTS/, /^Set 2/, /^Lihat hasil/],
  B = (x) => [/^IELTS/, /^Set 2/, /^Per bagian/, x, /^Lihat hasil/];
const S = {
  beranda: { d: {} },
  berandaHasil: { d: data(hasil("penuh")), q: "&band=1" },
  tujuan: { d: {}, k: [/^IELTS/] },
  tujuanKanada: { d: {}, k: [/^IELTS/, /^Pindah ke Kanada/] },
  paket: { d: { tujuan: data().tujuan, hasil: [] }, k: [/^IELTS/] },
  paketBagian: {
    d: data(hasil("penuh")),
    k: [/^IELTS/, /^Set 2/, /^Per bagian/],
  },
  hasil: { d: data(hasil("penuh")), k: H },
  hasilBand: { d: data(hasil("penuh")), k: H, q: "&band=1" },
  hasilVisa: {
    d: {
      ...data(hasil("penuh")),
      tujuan: {
        ielts: {
          id: "visa-australia",
          isi: null,
          versi: "academic",
          diubah: 1,
        },
      },
    },
    k: H,
    q: "&band=1",
  },
  visaUji: {
    d: {
      ...data(hasil("penuh")),
      tujuan: {
        ielts: {
          id: "visa-australia",
          isi: null,
          versi: "academic",
          diubah: 1,
        },
      },
    },
    k: H,
  },
  hasilReading: { d: data(hasil("reading")), k: B(/Reading/), q: "&band=1" },
  hasilWriting: { d: data(hasil("writing")), k: B(/Writing/) },
  nilai: { d: data(hasil("penuh")), k: [...H, /^Lihat catatan AI ?Writing$/] },
  nilaiBand: {
    d: data(hasil("penuh")),
    k: [...H, /^Lihat catatan AI ?Writing$/],
    q: "&band=1",
    tab: "Part 2",
  },
  nilaiBicara: {
    d: data(hasil("penuh")),
    k: [...H, /^Lihat catatan AI ?Speaking$/],
  },
  bahas: {
    d: data(hasil("reading")),
    k: [...B(/Reading/), /^Lihat pembahasan/],
  },
  bahasDengar: {
    d: data(hasil("listening")),
    k: [...B(/^Listening/), /^Lihat pembahasan/],
  },
};
const b = await chromium.launch();
for (const [w, h, x] of [
  [390, 844, "H"],
  [1280, 800, "D"],
])
  for (const [n, s] of Object.entries(S)) {
    if (!pola.test(n)) continue;
    const c = await b.newContext({
      viewport: { width: w, height: h },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    await c.addCookies([
      { name: "session", value: "e2e", url: "http://localhost:3002" },
    ]);
    const p = await c.newPage();
    const g = [];
    p.on("pageerror", (e) => g.push(e.message.slice(0, 200)));
    await p.route("**/api/v1/**", (r) => r.abort());
    await p.clock.setFixedTime(T);
    await p.addInitScript((d) => {
      localStorage.setItem("ge-simulasi-v1:dev", JSON.stringify(d));
    }, s.d);
    await p.goto(`http://localhost:3002/dev/simulasi?tes=ielts${s.q ?? ""}`);
    try {
      await p
        .getByRole("button", { name: /^IELTS/ })
        .first()
        .waitFor({ timeout: 60000 });
      for (const t of s.k ?? [])
        await p
          .getByRole("button", { name: t })
          .first()
          .click({ timeout: 12000 });
      if (s.tab) await p.getByRole("tab", { name: s.tab }).click();
      await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
      await p.waitForTimeout(700);
      await p.screenshot({
        path: `${process.argv[1].replace("luar.mjs", "luar")}/${n}-${x}.png`,
        fullPage: true,
      });
      const m = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (m > 0) g.push("meluber " + m);
    } catch (e) {
      g.push(e.message.split("\n").slice(0, 3).join("/"));
    }
    console.log(x, n, g.length ? g : "ok");
    await c.close();
  }
await b.close();

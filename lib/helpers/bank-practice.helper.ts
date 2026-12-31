import type { AskQ, PracticeStage } from "@/lib/types/ask-practice.types";
import type { MistakeForm } from "@/lib/types/mistake.types";

// Soal latihan dari bank tertulis (bukan generator): kalimat dengan satu bagian kosong,
// satu kunci, dan tiga pengecoh yang masing-masing punya alasan salah.
export interface BankItem {
  set: string;
  promptId: string;
  prompt: string;
  hint: string;
  ans: string;
  why: string;
  wrong: [string, string][];
  /** Bentuk lain yang juga benar (mis. versi Amerika); diterima saat mengetik, tidak pernah jadi pengecoh. */
  alt?: string[];
  /** Urutan lain dari kata-kata yang sama yang juga benar (dipakai tahap susun kata). */
  orders?: string[];
}

/** Tampilan soal per tahap: teks utama (besar) dan keterangan kecil di bawahnya. */
export interface StageView {
  main: string;
  sub?: string;
}

export interface PracticeGen {
  make: (
    rule: string,
    n: number,
    seed: number,
    done: Record<string, 1>,
  ) => AskQ[];
  norm: (s: string) => string;
  /** Opsional: cara membandingkan jawaban ketik/susun dengan kunci (default: norm sama). */
  check?: (given: string, q: AskQ, stage: PracticeStage) => boolean;
  explain: (q: AskQ, given: string, stage?: PracticeStage) => string;
  /** Opsional: kalimat utuh jawaban pelajar (tahap ketik bisa hanya isian). */
  full?: (q: AskQ, given: string, stage: PracticeStage) => string;
  /** Opsional: apa yang ditampilkan per tahap (default: prompt + promptId). */
  view?: (q: AskQ, stage: PracticeStage) => StageView;
  /** Opsional: kunci lain yang juga benar; bank soal juga memberi kalimat di sekitar isian. */
  keys?: (
    q: AskQ,
  ) =>
    | { pre?: string; post?: string; alt: string[]; orders: string[] }
    | undefined;
  /** Opsional: soal dengan kunci ini masih dipakai (soal lama yang sudah diganti: tidak). */
  has?: (ans: string) => boolean;
}

/** Soal ini apa adanya untuk Buku kesalahanku, supaya diulang dalam bentuk yang sama. */
export const mistakeForm = (
  g: PracticeGen | null | undefined,
  q: AskQ,
  stage: PracticeStage,
): MistakeForm => {
  const v = g?.view ? g.view(q, stage) : { main: q.prompt, sub: q.promptId };
  // Petunjuknya ikut: tanpa "tanyakan bagian …" soalnya tidak bisa dijawab.
  const sub = [v.sub, q.hint].filter(Boolean).join(" · ") || undefined;
  const k = g?.keys?.(q);
  if (stage === "mc")
    return { kind: "mc", prompt: v.main, sub, options: q.opts };
  if (stage === "order")
    return {
      kind: "order",
      prompt: v.main,
      sub,
      tiles: q.shuffled.map((s) => s.t),
      accept: [...(k?.alt ?? []), ...(k?.orders ?? [])],
    };
  return {
    kind: "type",
    prompt: v.main,
    sub,
    ...(k && { pre: k.pre, post: k.post, accept: k.alt }),
  };
};

export const mulberry = (a: number) => {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
export const shuffle = <T>(r: () => number, arr: T[]): T[] => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Samakan jawaban: huruf kecil, spasi tunggal, tanpa tanda baca, kontraksi tak-ambigu dibuka.
// 's (is / has) dan 'd (had / would) sengaja dibiarkan — ditangani `readings` di bawah.
export const normAnswer = (s: string): string => {
  return (
    String(s || "")
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/\s+/g, " ")
      .trim()
      // Singkatan positif di akhir kalimat/klausa itu salah (Yes, it's. ✗ → Yes, it is.), jadi jangan dibuka.
      // Ditandai agar tidak pernah sama dengan bentuk panjangnya; negatif (No, it isn't.) tetap boleh.
      .replace(/\b(\w+)'(s|re|ve|m|ll|d)(?=\s*([.,!?;:]|$))/g, "$1_$2_end")
      .replace(/[?.!]+$/, "")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bcan't\b/g, "cannot")
      // Learners often write it as two words.
      .replace(/\bcan not\b/g, "cannot")
      .replace(/\b(\w+)n't\b/g, "$1 not")
      .replace(/\bi'm\b/g, "i am")
      .replace(/\b(\w+)'re\b/g, "$1 are")
      .replace(/\b(\w+)'ve\b/g, "$1 have")
      .replace(/\b(\w+)'ll\b/g, "$1 will")
      // Tanda baca di dalam kalimat tidak dinilai (Mr. = Mr, p.m. = pm, koma opsional).
      .replace(/[.,!?;:"]/g, "")
      .replace(/\s+/g, " ")
      .trim()
  );
};

// Semua kemungkinan bacaan 's → is | has | (kepemilikan) dan 'd → had | would.
export const readings = (s: string): string[] => {
  let out = [normAnswer(s)];
  const step = (re: RegExp, a: string, b: string) => {
    out = out.flatMap((x) => {
      const m = x.match(re);
      if (!m || m.index === undefined) return [x];
      const head = x.slice(0, m.index) + m[1] + " ";
      const tail = x.slice(m.index + m[0].length);
      // Bentuk aslinya ikut dipertahankan: 's bisa juga kepemilikan (Rani's car).
      return [x, head + a + tail, head + b + tail];
    });
  };
  // Tiap langkah hanya memproses kontraksi pertama yang tersisa; batasi 3 putaran (cukup untuk satu kalimat).
  for (let i = 0; i < 3; i++) {
    step(/\b(\w+)'s\b/, "is", "has");
    step(/\b(\w+)'d\b/, "had", "would");
  }
  return [...new Set(out)];
};

/** Jawaban dianggap benar kalau salah satu bacaan kontraksinya sama persis dengan kunci. */
export const sameAnswer = (given: string, key: string): boolean => {
  const k = normAnswer(key);
  return readings(given).includes(k);
};

// ---------- Beda kata: jawaban pelajar dibanding kunci ----------

export const toks = (s: string) => normAnswer(s).split(" ").filter(Boolean);

/** Jumlah kata yang harus ditambah, dibuang, atau diganti. */
const distance = (a: string[], b: string[]) => {
  let row = b.map((_, j) => j + 1);
  row.unshift(0);
  a.forEach((x, i) => {
    const next = [i + 1];
    b.forEach((y, j) =>
      next.push(
        Math.min(row[j + 1] + 1, next[j] + 1, row[j] + (x === y ? 0 : 1)),
      ),
    );
    row = next;
  });
  return row[b.length];
};

/** Isi `a` yang tidak ada di `b`, dihitung per kata. */
export const minus = (a: string[], b: string[]) => {
  const left = [...b];
  return a.filter((x) => {
    const at = left.indexOf(x);
    if (at < 0) return true;
    left.splice(at, 1);
    return false;
  });
};

const near = (a: string, b: string) =>
  a.slice(0, 3) === b.slice(0, 3) ||
  (a.length > 3 && distance([...a], [...b]) <= 2);
export const showWord = (w: string) =>
  w === "i" ? "I" : w.replace(/_(\w+)_end$/, "'$1");

/** Jawaban dan kunci yang paling mirip, sudah jadi deretan kata. */
export const closest = (
  given: string,
  keys: string[],
): [given: string[], key: string[]] => {
  let out: [string[], string[]] = [toks(given), toks(keys[0])];
  let best = Infinity;
  for (const k of keys)
    for (const g of readings(given)) {
      const G = g.split(" ").filter(Boolean);
      const K = toks(k);
      // Kata yang beda dulu, baru urutannya.
      const d =
        (minus(G, K).length + minus(K, G).length) * 100 + distance(G, K);
      if (d < best) [best, out] = [d, [G, K]];
    }
  return out;
};

/** Kata yang salah tulis, kurang, atau kelebihan; kosong kalau sama. */
export const wordDiff = (extra: string[], miss: string[]): string[] => {
  const out: string[] = [];
  for (const m of miss) {
    const e = extra.find((w) => near(w, m));
    if (!e) continue;
    out.push(`Tertulis "${showWord(e)}", seharusnya "${showWord(m)}".`);
    extra = minus(extra, [e]);
    miss = minus(miss, [m]);
  }
  const list = (w: string[], sep: string) => w.map(showWord).join(sep);
  if (miss.length && extra.length)
    out.push(`Seharusnya "${list(miss, " ")}", bukan "${list(extra, " ")}".`);
  else if (miss.length) out.push(`Kurang kata: ${list(miss, ", ")}.`);
  else if (extra.length) out.push(`Kelebihan kata: ${list(extra, ", ")}.`);
  return out;
};

// Kata untuk kartu susun kata: tanpa tanda baca di ujung (urutan lain sering memindahkan titik/koma).
const words = (s: string) =>
  s
    .split(" ")
    .map((w) => w.replace(/[.,!?;:"]+$/, ""))
    .filter(Boolean);
// "Tanpa kata" di tahap ketik (isian kosong, mis. tanpa preposisi).
const EMPTY = /^(—|–|-|tanpa( preposisi)?|kosong|none|nothing)?$/i;

interface Meta {
  pre: string;
  post: string;
  /** Kata dalam kurung, ditampilkan di tahap ketik ("" = jangan). */
  cue: string;
  keys: string[]; // kunci + alt (kalimat lengkap)
  orders: string[];
  wrong: [string, string][];
  extra: string[]; // kartu pengecoh
}

// Kata dalam kurung hanya ditampilkan di tahap ketik ("___ (know)"); tahap lain memakai "___".
// Di hint: "lampau (last night)" → "lampau".
export const noCue = (prompt: string) => prompt.replace(/___ \([^)]*\)/, "___");
export const noParen = (s: string) => s.replace(/\s*\([^)]*\)/g, "").trim();

// Bagian sebelum/sesudah "___ (petunjuk)" dan isi bagian kosong pada sebuah opsi.
const split = (prompt: string) => {
  const m = prompt.match(/^(.*?)___ \(([^)]*)\)(.*)$/);
  return m
    ? { pre: m[1], cue: m[2], post: m[3] }
    : { pre: "", cue: "", post: "" };
};
const fillOf = (opt: string, pre: string, post: string) => {
  const a = opt.slice(pre.trimEnd().length),
    b = a.slice(0, a.length - post.trimStart().length);
  return b.trim();
};

// Set yang kata dalam kurungnya sudah jawabannya: "(can)" → can.
const CUE_IS_ANSWER = ["modal1", "modal3", "modal4", "bedo5"];
/** Kata dasar untuk tahap ketik; tidak untuk daftar pilihan ("in / on / at"). */
const typeCue = (set: string, cue: string, fill: string) => {
  const choices = cue.split("/").map((x) => normAnswer(x.replace("—", "")));
  return CUE_IS_ANSWER.includes(set) ||
    (choices.length > 1 && choices.includes(normAnswer(fill)))
    ? ""
    : cue;
};

export const bankGen = (bank: BankItem[]): PracticeGen => {
  const meta = new Map<string, Meta>();
  for (const b of bank) {
    const { pre, cue, post } = split(b.prompt);
    const fill = fillOf(b.ans, pre, post);
    const ansFill = new Set(words(fill).map((w) => w.toLowerCase()));
    const extra: string[] = [];
    for (const [w] of b.wrong)
      for (const t of words(fillOf(w, pre, post)))
        if (
          !ansFill.has(t.toLowerCase()) &&
          !extra.some((e) => e.toLowerCase() === t.toLowerCase())
        )
          extra.push(t);
    meta.set(b.ans, {
      pre,
      post,
      cue: typeCue(b.set, cue, fill),
      keys: [b.ans, ...(b.alt || [])],
      orders: b.orders || [],
      wrong: b.wrong,
      extra: extra.slice(0, 3),
    });
  }
  // Soal dari sesi tersimpan yang kalimatnya sudah diganti di bank.
  const metaOf = (q: AskQ): Meta => {
    const [pre, post = ""] = q.prompt.split("___");
    return (
      meta.get(q.ans) ?? {
        pre,
        post,
        cue: "",
        keys: [q.ans],
        orders: [],
        wrong: [],
        extra: [],
      }
    );
  };
  // Isian ketik → kalimat lengkap, supaya kontraksi / alt / alasan salah tetap dinilai per kalimat.
  const assemble = (m: Meta, given: string) => {
    const g = given.trim();
    return (m.pre + (EMPTY.test(g) ? "" : g) + m.post)
      .replace(/\s+/g, " ")
      .trim();
  };
  return {
    make(rule, n, seed, done) {
      const r = mulberry(seed || 1);
      const pool = bank.filter((b) => b.set === rule);
      const fresh = shuffle(
        r,
        pool.filter((b) => !done[b.ans.toLowerCase()]),
      );
      // Bank habis → isi sisanya dengan soal yang sudah pernah benar supaya set tetap 20 soal.
      const old = shuffle(
        r,
        pool.filter((b) => done[b.ans.toLowerCase()]),
      );
      return fresh
        .concat(old)
        .slice(0, n)
        .map((b) => {
          const explain: Record<string, string> = {
            [b.ans]: "Benar: " + b.why,
          };
          b.wrong.forEach(([w, why]) => (explain[w] = why));
          const tokens = words(b.ans);
          const tiles = tokens.concat(meta.get(b.ans)!.extra);
          return {
            prompt: noCue(b.prompt),
            promptId: b.promptId,
            hint: noParen(b.hint),
            ans: b.ans,
            why: b.why,
            opts: shuffle(r, [b.ans, ...b.wrong.map((w) => w[0])]),
            explain,
            tokens,
            shuffled: shuffle(
              r,
              tiles.map((t, i) => ({ t, i })),
            ),
          };
        });
    },
    norm: normAnswer,
    check(given, q, stage) {
      const m = metaOf(q);
      if (stage === "type")
        return m.keys.some((k) => sameAnswer(assemble(m, given), k));
      return [...m.keys, ...m.orders].some((k) => sameAnswer(given, k));
    },
    full(q, given, stage) {
      const m = metaOf(q);
      return stage === "type" ? assemble(m, given) : given;
    },
    explain(q, given, stage) {
      const m = metaOf(q);
      if (stage === "type") {
        const full = assemble(m, given);
        const hit = m.wrong.find(([w]) => sameAnswer(full, w));
        if (hit) return hit[1];
        const [G, K] = closest(full, m.keys);
        return (
          wordDiff(minus(G, K), minus(K, G)).join(" ") ||
          "Kata-katanya sudah lengkap, tinggal urutannya."
        );
      }
      if (stage === "order") {
        const used = new Set(words(given).map((w) => w.toLowerCase()));
        const bad = m.extra.find(
          (t) =>
            used.has(t.toLowerCase()) &&
            !words(q.ans).some((a) => a.toLowerCase() === t.toLowerCase()),
        );
        if (bad) {
          const hit = m.wrong.find(([w]) =>
            words(fillOf(w, m.pre, m.post)).some(
              (t) => t.toLowerCase() === bad.toLowerCase(),
            ),
          );
          return '"' + bad + '" tidak tepat di sini. ' + (hit ? hit[1] : q.why);
        }
        return "Kata-katanya sudah tepat, tapi urutannya belum benar.";
      }
      const hit = Object.keys(q.explain || {}).find(
        (o) => o !== q.ans && sameAnswer(given, o),
      );
      return hit ? q.explain![hit] : "Bentuknya belum sesuai kunci. " + q.why;
    },
    keys(q) {
      const m = metaOf(q);
      return {
        pre: m.pre,
        post: m.post,
        alt: m.keys.slice(1),
        orders: m.orders,
      };
    },
    view(q, stage) {
      // Susun kata: hanya arti Indonesia (kalimat Inggris disembunyikan).
      if (stage === "order") return { main: q.promptId || q.prompt };
      // Ketik isian: kata dasarnya ikut, supaya tidak menebak kata kerjanya.
      const cue = stage === "type" && metaOf(q).cue;
      return {
        main: cue ? q.prompt.replace("___", `___ (${cue})`) : q.prompt,
        sub: q.promptId,
      };
    },
  };
};

/** A set counts as in progress once something in it was answered (opening
 * a set by mistake leaves no trace). */
export const practiceBegun = (
  P?: { finished: boolean; i: number; picked: string | null } | null,
): boolean => !!P && !P.finished && (P.i > 0 || P.picked !== null);

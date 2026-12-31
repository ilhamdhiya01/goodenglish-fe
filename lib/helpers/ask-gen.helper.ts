import {
  ASK_OBJECT_ROWS,
  ASK_ROWS,
  ASK_SUBJECT_ROWS,
  type AskPart,
  type AskRow,
  type AskSubjectRow,
} from "@/lib/content/ask-bank";
import {
  closest,
  minus,
  mulberry,
  normAnswer,
  type PracticeGen,
  sameAnswer,
  showWord,
  shuffle,
  toks,
  wordDiff,
} from "@/lib/helpers/bank-practice.helper";
import type { AskQ } from "@/lib/types/ask-practice.types";

// Soal Bertanya: kalimat dari ask-bank.ts diubah jadi pertanyaan menurut
// Rumus 1–4. Alasan jawaban salah dibaca dari beda kata antara jawaban
// pelajar dan kunci yang paling mirip, jadi hanya menyebut yang memang salah.

/** Satu soal beserta bagian-bagiannya, dipakai menilai dan menjelaskan. */
interface Item {
  rule: string;
  /** Kalimat asalnya; satu set tidak memakai kalimat yang sama dua kali. */
  src: string;
  prompt: string;
  promptId: string;
  hint: string;
  ans: string;
  ansId: string;
  why: string;
  /** Jawaban lain yang juga benar. */
  alt: string[];
  traps: string[];
  subject: string;
  aux: string;
  form: string;
  base: string;
  /** Kata tanya ("" untuk pertanyaan ya/tidak) dan bagian yang ditanyakan. */
  wh: string;
  part: string;
  opener: string;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Huruf depan kecil, kecuali singkatan ("HP-mu"). */
const low = (s: string) =>
  /^[A-Z]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
const join = (...xs: string[]) => xs.filter(Boolean).join(" ");
const bare = (s: string) => s.replace(/[.?]$/, "");

const DO = ["do", "does", "did"];
const BE = ["am", "is", "are", "was", "were"];
const HAVE = ["have", "has", "had"];
const MODAL = "can could will would shall should must may might".split(" ");
const AUX = [...DO, ...BE, ...HAVE, ...MODAL];
const isDo = (w: string) => DO.includes(w);

const WH_ID: [RegExp, string][] = [
  [/^what time/i, "jam berapa"],
  [/^what kind/i, "jenis apa"],
  [/^how long/i, "berapa lama"],
  [/^how often/i, "seberapa sering"],
  [/^how old/i, "berapa umurnya"],
  [/^how many times/i, "berapa kali"],
  [/^how (many|much)/i, "berapa"],
  [/^how/i, "bagaimana"],
  [/^which/i, "yang mana"],
  [/^whose/i, "milik siapa"],
  [/^who/i, "siapa"],
  [/^where/i, "di mana"],
  [/^when/i, "kapan"],
  [/^why/i, "kenapa"],
  [/^what/i, "apa"],
];
/** Arti kata tanyanya; "ke mana" atau "naik apa" diambil dari pertanyaannya. */
const whId = (wh: string, qId: string) =>
  qId.match(/(ke|dari) mana|(naik|dengan|lewat) apa/i)?.[0].toLowerCase() ??
  WH_ID.find(([re]) => re.test(wh))![1];
const WH_WORDS = "what when where who whom whose why how which".split(" ");

/** Pembuka sopan: [pembuka, tanda akhir, bentuk lain, arti]. */
const OPENERS: [string, string, string[], string][] = [
  ["Could you tell me", "?", [], "Bisa beri tahu saya"],
  ["Can you tell me", "?", [], "Bisa beri tahu saya"],
  ["I'd like to know", ".", ["I would like to know"], "Saya ingin tahu"],
  // Dua ini tidak dipakai untuk "you": "Do you know where you live?" aneh.
  ["Do you know", "?", [], "Apa kamu tahu"],
  ["I wonder", ".", ["I am wondering"], "Saya penasaran"],
];

/** Kata tanya lain yang selalu sama benarnya. */
const whAlso = (wh: string, part: string): string[] => {
  if (wh === "What time") return ["When", "At what time"];
  if (wh === "Who") return ["Whom"];
  if (wh === "How long" && part.startsWith("for ")) return ["For how long"];
  if (wh === "When" && /^on \w+day/.test(part))
    return ["What day", "On what day", "Which day", "On which day"];
  // "How many do they have?"
  if (/^how many (?!times)/i.test(wh)) return ["How many"];
  return [];
};

/** Kalimat tanpa bagian yang ditanyakan. */
const without = (rest: string, part: string, keep = "") =>
  rest.replace(part, keep).replace(/\s+/g, " ").trim();

/** Pasangan [kata tanya, sisa] yang benar untuk satu bagian; yang pertama
 * kuncinya. "to Bali" / "from home" boleh menyisakan to / from, "Why … for
 * work" boleh "What … for", dan "with someone" boleh "With whom". */
const asks = (rest: string, [part, wh, , also = []]: AskPart) => {
  const words = also.filter((w) => !w.endsWith("?"));
  const out = [wh, ...whAlso(wh, part), ...words].map((w) => {
    const [first, keep] = w.split(" … ");
    return [first, without(rest, part, keep)];
  });
  const prep = part.match(/^(to|from|for) /)?.[1];
  if (wh === "Where" && prep) out.push([wh, without(rest, part, prep)]);
  if (wh === "Why" && prep === "for")
    out.push(["What", without(rest, part, prep)]);
  const before =
    wh === "Who" && rest.match(new RegExp(`(next to|to|with|for) ${part}`));
  if (before) out.push([cap(before[1]) + " whom", without(rest, before[0])]);
  return out as [wh: string, left: string][];
};

const statement = ([subject, aux, form, rest]: AskRow) =>
  form
    ? join(subject, form, rest.split(" ").slice(1).join(" "))
    : join(subject, aux, rest);

/** Kalimat biasa di dalam pertanyaan sopan ("she works", "the bus is"). */
const plain = ([subject, aux, form]: AskRow, left: string) =>
  form
    ? join(subject, form, left.split(" ").slice(1).join(" "))
    : join(subject, aux, left);

const wrongBe = (aux: string) =>
  ({ is: "are", are: "is", was: "were", were: "was" })[aux];
const wrongDo = (aux: string) => ({ does: "do", do: "does" })[aux];
/** do yang salah tempat di kalimat yang sudah punya kata bantu. */
const doFor = (aux: string) =>
  /^(was|were)$/.test(aux) ? "did" : /^(is|has)$/.test(aux) ? "does" : "do";
/** be yang cocok dengan waktu dan subjek kata kerja biasa. */
const beFor = (aux: string, subject: string) =>
  aux === "does"
    ? "is"
    : aux === "do"
      ? "are"
      : /^(you|we|they|.*[^s]s)$|^(the kids|your parents)$/.test(subject)
        ? "were"
        : "was";

const parts = (r: AskRow) => ({
  subject: r[0],
  aux: r[1],
  form: r[2],
  base: r[2] ? r[3].split(" ")[0] : "",
});

const rule1 = (r: AskRow): Item => {
  const [subject, aux, form, rest, id] = r;
  const s = statement(r);
  const p = parts(r);
  const q = (a: string, tail: string) => cap(join(a, subject, tail)) + "?";
  const formRest = join(form, rest.split(" ").slice(1).join(" "));
  const traps = form
    ? [
        form !== p.base && q(aux, formRest),
        cap(s) + "?",
        q(beFor(aux, subject), rest),
        wrongDo(aux) && q(wrongDo(aux)!, rest),
      ]
    : [
        cap(s) + "?",
        cap(join(doFor(aux), s)) + "?",
        wrongBe(aux) && q(wrongBe(aux)!, rest),
        HAVE.includes(aux) && q(aux === "has" ? "have" : "has", rest),
        MODAL.includes(aux) && q(aux, "to " + rest),
      ];
  return {
    ...p,
    rule: "r1",
    src: s,
    prompt: cap(s) + ".",
    promptId: id,
    hint: "ubah jadi pertanyaan ya/tidak",
    ans: q(aux, rest),
    ansId: "Apakah " + low(id).replace(/\.$/, "?"),
    why: form
      ? `Belum ada kata bantu, jadi tambahkan ${aux} di depan.` +
        (form === p.base ? "" : ` Lalu ${form} kembali ke ${p.base}.`)
      : `Sudah ada ${aux}, jadi ${aux} tinggal pindah ke depan ${subject}.`,
    alt: [],
    traps: traps.filter((t): t is string => !!t),
    wh: "",
    part: "",
    opener: "",
  };
};

/** "Who met her …?", "Who lives with her?": pelaku dan sasarannya tertukar. */
const whoTo = (form: string, left: string, them: string) =>
  / (with|to|for)$/.test(left)
    ? join(left, them)
    : left.replace(form, join(form, them));

const rule2 = (r: AskRow, a: AskPart, rule = "r2"): Item => {
  const [subject, aux, form, rest, id] = r;
  const [part, wh, qId, also = []] = a;
  const s = statement(r);
  const p = parts(r);
  const [[, left], ...others] = asks(rest, a);
  const q = (w: string, l: string) => join(w, aux, subject, l) + "?";
  const formLeft = join(form, left.split(" ").slice(1).join(" "));
  const them =
    { he: "him", she: "her", they: "them", we: "us" }[subject] ?? subject;
  const traps = form
    ? [
        join(wh, subject, formLeft) + "?",
        form !== p.base && q(wh, formLeft),
        join(wh, beFor(aux, subject), subject, left) + "?",
        // "Who called you?" menanyakan pelakunya, "What said she?" urutannya.
        rule === "r3"
          ? wh === "Who"
            ? join(wh, whoTo(form, formLeft, them)) + "?"
            : join(wh, form, subject, formLeft.replace(form, "").trim()) + "?"
          : q(wh, rest),
      ]
    : [
        join(wh, subject, aux, left) + "?",
        join(wh, doFor(aux), subject, aux, left) + "?",
        left && join(wh, subject, left) + "?",
        rule === "r2" && q(wh, rest),
      ];
  const yesNo = cap(join(aux, subject, rest)) + "?";
  return {
    ...p,
    rule,
    src: s,
    prompt: cap(s) + ".",
    promptId: id,
    hint: `tanyakan bagian "${part}" (${whId(wh, qId)})`,
    ans: q(wh, left),
    ansId: qId,
    why:
      rule === "r3"
        ? `Pelakunya sudah ada (${subject}), yang ditanya sasarannya. Jadi susunannya seperti Rumus 2: ${low(wh)} + ${aux} + ${subject}.`
        : `Buat dulu pertanyaan ya/tidaknya: "${yesNo}" Lalu "${part}" diganti ${low(wh)} di paling depan.`,
    alt: [
      ...others.map(([w, l]) => q(w, l)),
      ...also.filter((w) => w.endsWith("?")),
    ],
    traps: traps.filter((t): t is string => !!t),
    wh,
    part,
    opener: "",
  };
};

const rule3 = ([
  wh,
  someone,
  aux,
  form,
  rest,
  id,
  qId,
  also = [],
]: AskSubjectRow): Item => {
  const r: AskRow = [someone, aux, form, rest, id];
  const s = statement(r);
  const tail = s.slice(someone.length + 1);
  const p = parts(r);
  const traps = form
    ? [
        join(wh, aux, rest) + "?",
        join(wh, aux, tail) + "?",
        join(wh, rest) + "?",
      ]
    : [
        join(wh, doFor(aux), tail) + "?",
        // "Who used my laptop?" juga kalimat yang benar.
        join(wh, aux === "has" ? "have" : "", rest) + "?",
        cap(join(aux, low(wh), rest)) + "?",
      ];
  return {
    ...p,
    subject: "",
    rule: "r3",
    src: s,
    prompt: cap(s) + ".",
    promptId: id,
    hint: `tanyakan bagian "${someone}" (${whId(wh, qId)})`,
    ans: join(wh, tail) + "?",
    ansId: qId,
    why:
      `Yang ditanya pelakunya, jadi ${low(wh)} langsung menggantikan ${someone}. Sisanya tetap` +
      (form ? `, tanpa ${aux}.` : "."),
    alt: [...also, ...whAlso(wh, "").filter((w) => w !== "Whom")].map(
      (w) => join(w, tail) + "?",
    ),
    traps,
    wh,
    part: someone,
    opener: "",
  };
};

const rule4 = (r: AskRow, a: AskPart | null): Item[] => {
  const [subject, aux, form, rest, id] = r;
  const p = parts(r);
  const direct = a ? rule2(r, a) : rule1(r);
  const inner: [string, string][] = a
    ? asks(rest, a).map(([w, l]) => [low(w), plain(r, l)])
    : [
        ["if", statement(r)],
        ["whether", statement(r)],
      ];
  const [[wh, said]] = inner;
  const left = a ? without(rest, a[0]) : rest;
  return OPENERS.filter(
    ([o]) => /tell me|like to/.test(o) || !/^you(r birthday)?$/.test(subject),
  ).map(([opener, end, same, openId]) => {
    const say = (o: string, ...xs: string[]) => join(o, ...xs) + end;
    const q = low(bare(direct.ans));
    const traps = a
      ? [
          say(opener, q),
          say(opener, "if", wh, said),
          form
            ? form !== p.base
              ? say(opener, wh, subject, left)
              : say(opener, wh, beFor(aux, subject), subject, left)
            : BE.includes(aux) && left
              ? say(opener, wh, subject, left)
              : say(opener, wh, doFor(aux), said),
        ]
      : [say(opener, q), say(opener, "if", q), say(opener, said)];
    return {
      ...p,
      rule: "r4",
      src: statement(r),
      prompt: direct.ans,
      promptId: direct.ansId,
      hint: `versi sopan, mulai dengan "${opener}"`,
      ans: say(opener, wh, said),
      ansId:
        join(openId, a ? low(bare(direct.ansId)) : "apakah " + low(bare(id))) +
        end,
      why:
        (a
          ? `Setelah pembuka, urutannya kembali seperti kalimat biasa: "${said}".`
          : `Pertanyaan ya/tidak disambung dengan if, lalu kalimat biasa: "${said}".`) +
        (form
          ? ` ${cap(aux)} hilang` +
            (form === p.base ? "." : `, ${p.base} kembali jadi ${form}.`)
          : "") +
        (end === "." ? " Pembukanya bukan pertanyaan, jadi pakai titik." : ""),
      alt: [opener, ...same]
        .flatMap((o) => inner.map(([w, s]) => say(o, w, s)))
        .slice(1),
      traps,
      wh: a ? wh : "",
      part: a?.[0] ?? "",
      opener,
    };
  });
};

const partsOf = (r: AskRow) => r.slice(5) as AskPart[];

const ITEMS: Record<string, Item[]> = {
  r1: ASK_ROWS.map(rule1),
  r2: ASK_ROWS.flatMap((r) => partsOf(r).map((a) => rule2(r, a))),
  r3: [
    ...ASK_SUBJECT_ROWS.map(rule3),
    ...ASK_OBJECT_ROWS.map((r) => rule2(r, partsOf(r)[0], "r3")),
  ],
  r4: ASK_ROWS.flatMap((r) =>
    [null, ...partsOf(r)].flatMap((a) => rule4(r, a)),
  ),
};
// Jawaban yang sama bisa datang dari dua kalimat ("Who is he talking to?").
const keyOf = (q: { prompt: string; ans: string }) => `${q.prompt}|${q.ans}`;
const BY_Q = new Map(
  Object.values(ITEMS)
    .flat()
    .map((x) => [keyOf(x), x]),
);
const ANSWERS = new Set(
  Object.values(ITEMS)
    .flat()
    .map((x) => x.ans.toLowerCase()),
);
const itemOf = (q: AskQ) => BY_Q.get(keyOf(q));

/** Soal ini masih ada di bank (soal lama buatan mesin acak: tidak). */
export const isAskAnswer = (ans: string) => ANSWERS.has(ans.toLowerCase());
export const ASK_RULES = Object.keys(ITEMS);

// ---------- Kenapa salah ----------

const starts = (a: string[], b: string[]) => b.every((x, i) => a[i] === x);

/** Angka dan ejaan lain ditulis seperti di bank: "at 9" → "at nine". */
const NUMBERS = "one two three four five six seven eight nine ten eleven".split(
  " ",
);
const SPELLED: Record<string, string> = {
  30: "thirty",
  canceled: "cancelled",
  maths: "math",
  learnt: "learned",
};
const usual = (s: string) =>
  s.replace(/[\w]+/g, (w) => NUMBERS[+w - 1] ?? SPELLED[w.toLowerCase()] ?? w);

/** Alasan jawaban salah, paling banyak dua kalimat. */
const reason = (x: Item | undefined, ans: string, given: string): string => {
  const [G, K] = closest(usual(given), [ans, ...(x?.alt ?? [])]);
  let extra = minus(G, K);
  let miss = minus(K, G);
  const out: string[] = [];
  const say = (
    text: string,
    usedExtra: string[] = [],
    usedMiss: string[] = [],
  ) => {
    out.push(text);
    extra = minus(extra, usedExtra);
    miss = minus(miss, usedMiss);
  };
  const { aux, form, base, wh, part, subject, opener, rule } = x ?? {
    aux: "",
    form: "",
    base: "",
    wh: "",
    part: "",
    subject: "",
    opener: "",
    rule: "",
  };

  if (x) {
    const open = toks(opener);
    if (opener && !starts(G, K.slice(0, open.length)))
      say(
        `Mulai dengan pembukanya: "${opener} …".`,
        extra.filter((w) => open.includes(w)),
        miss.filter((w) => open.includes(w)),
      );

    // "… where she's."
    const cut = extra.find((w) => w.endsWith("_end"));
    if (cut)
      say(
        `Di akhir kalimat tidak disingkat: ${join(subject, aux)}, bukan ${showWord(cut)}.`,
        [cut],
        [cut.split("_")[0], aux],
      );

    // Kata tanya.
    const whT = toks(wh);
    const lost = whT.filter((w) => miss.includes(w));
    if (wh && lost.includes(whT[0])) {
      const other = extra.find((w) => WH_WORDS.includes(w));
      say(
        other
          ? `Yang ditanya "${part}", jadi pakai ${low(wh)}, bukan ${other}.`
          : `Kata tanyanya belum ada: ${low(wh)}.`,
        other ? [other] : [],
        lost,
      );
    } else if (
      wh &&
      !opener &&
      !WH_WORDS.some((w) => G[0] === w) &&
      !["at", "on", "in", "for", "to", "with", "next"].includes(G[0])
    )
      say(`Kata tanya ${low(wh)} harus di paling depan.`);
    if (opener && wh && extra.some((w) => w === "if" || w === "whether"))
      say(`Sudah ada kata tanya ${low(wh)}, jadi tidak pakai if.`, [
        "if",
        "whether",
      ]);
    if (opener && !wh && miss.some((w) => w === "if" || w === "whether"))
      say(
        "Pertanyaan ya/tidak disambung dengan if (atau whether) setelah pembuka." +
          (opener === "Do you know" && G.indexOf(aux) !== 3
            ? ' Tanpa if artinya jadi "Apa kamu tahu bahwa …".'
            : ""),
        [],
        ["if", "whether"],
      );

    // Bagian yang ditanyakan masih disebut.
    const partT = toks(part);
    // "to" / "from" di depannya bisa cocok dengan "Where did she go to?".
    const core = partT.filter((w, i) => i || !/^(to|from|for)$/.test(w));
    if (part && core.every((w) => extra.includes(w)))
      say(
        `"${part}" sudah diganti ${low(wh)}, jadi tidak disebut lagi.`,
        partT,
      );

    const help = extra.find((w) => AUX.includes(w) && w !== form && w !== base);
    if (opener || !subject) {
      // Rumus 4 dan pertanyaan pelaku: urutan kalimat biasa, tanpa do.
      if (form && help) {
        say(
          opener
            ? `Setelah pembuka tidak pakai ${help}. Langsung "${join(subject, form)}".`
            : `Yang ditanya pelakunya, jadi ${low(wh)} langsung diikuti ${form}, tanpa ${help}.`,
          [help, base],
          [form],
        );
      } else if (form && miss.includes(form) && extra.includes(base)) {
        say(
          aux === "did"
            ? `Kejadiannya sudah lewat, jadi ${form}, bukan ${base}.`
            : opener
              ? `Untuk ${subject}, kata kerjanya ${form}, bukan ${base}.`
              : `Kata kerjanya tetap ${form} seperti di kalimat soal, bukan ${base}.`,
          [base],
          [form],
        );
      } else if (!form && help) {
        say(
          miss.includes(aux)
            ? `Pakai ${aux} seperti di kalimat soal, bukan ${help}.`
            : `Sudah ada ${aux}, jadi ${help} tidak perlu.`,
          [help],
          [aux],
        );
      }
    } else if (rule === "r3" && miss.includes(aux) && G[1] === form) {
      // "Who met her?" menanyakan pelakunya.
      return `Susunan itu untuk menanyakan pelakunya. Di sini pelakunya sudah ada (${subject}), jadi: "${low(wh)} ${aux} ${subject} ${base} …".`;
    } else if (miss.includes(aux)) {
      const verb = form && form !== base && extra.includes(form);
      const back = verb ? ` Lalu ${form} kembali ke ${base}.` : "";
      const used = verb ? [form] : [];
      const need = verb ? [aux, base] : [aux];
      if (!help)
        say(
          `Kata bantunya belum ada: tambahkan ${aux} sebelum ${subject}.${back}`,
          used,
          need,
        );
      else if (isDo(aux) && isDo(help))
        say(
          (aux === "did"
            ? `Kejadiannya sudah lewat, jadi pakai did, bukan ${help}.`
            : help === "did"
              ? `Ini bukan kejadian yang sudah lewat, jadi pakai ${aux}, bukan did.`
              : `Untuk ${subject} pakai ${aux}, bukan ${help}.`) + back,
          [help, ...used],
          need,
        );
      else if (isDo(aux))
        say(
          `${cap(base)} itu kata kerja biasa, jadi kata bantunya ${aux}, bukan ${help}.${back}`,
          [help, ...used],
          need,
        );
      else if (isDo(help))
        say(
          `Kalimatnya sudah punya ${aux}, jadi ${aux} yang pindah ke depan, bukan ${help}.`,
          [help],
          need,
        );
      else
        say(
          `Untuk kalimat ini kata bantunya ${aux}, bukan ${help}.`,
          [help],
          need,
        );
    } else {
      if (help)
        say(`Cukup satu kata bantu: ${aux}. Kata ${help} tidak perlu.`, [help]);
      if (form && form !== base && extra.includes(form) && miss.includes(base))
        say(
          `Setelah ${aux}, kata kerjanya bentuk dasar: ${base}, bukan ${form}.`,
          [form],
          [base],
        );
      if (MODAL.includes(aux) && extra.includes("to"))
        say(`Setelah ${aux}, kata kerjanya langsung, tanpa "to".`, ["to"]);
    }

    // Urutan subjek dan kata bantu.
    if (!form || !opener) {
      const s = toks(subject);
      const at = s.length
        ? G.findIndex(
            (_, i) => starts(G.slice(i), s) && i >= toks(opener).length,
          )
        : -1;
      const a = G.indexOf(aux, toks(opener).length);
      if (at >= 0 && a >= 0) {
        if (opener && a < at)
          say(
            `Setelah pembuka, ${aux} kembali ke belakang ${subject}: "${join(subject, aux)} …".`,
          );
        if (!opener && a > at)
          say(
            `${cap(aux)} harus di depan ${subject}: "${join(aux, subject)} …".`,
          );
      }
    }
  }

  // Sisanya: tunjuk katanya.
  out.push(...wordDiff(extra, miss));
  if (!out.length) say("Kata-katanya sudah lengkap, tinggal urutannya.");
  return out.slice(0, 2).join(" ");
};

export const ASK_GEN: PracticeGen = {
  make(rule, n, seed, done) {
    const r = mulberry(seed || 1);
    const pool = ITEMS[rule];
    const fresh = shuffle(
      r,
      pool.filter((x) => !done[x.ans.toLowerCase()]),
    );
    // Habis → soal yang sudah pernah benar, supaya set tetap 20 soal.
    const old = shuffle(
      r,
      pool.filter((x) => done[x.ans.toLowerCase()]),
    );
    const seen = new Set<string>();
    const first: Item[] = [];
    const again: Item[] = [];
    for (const x of [...fresh, ...old]) {
      (seen.has(x.src) ? again : first).push(x);
      seen.add(x.src);
    }
    return [...first, ...again].slice(0, n).map((x): AskQ => {
      const opts = shuffle(r, [
        x.ans,
        ...shuffle(
          r,
          x.traps.filter(
            (t) => ![x.ans, ...x.alt].some((k) => sameAnswer(t, k)),
          ),
        ).slice(0, 3),
      ]);
      const tokens = bare(x.ans).split(" ");
      return {
        prompt: x.prompt,
        promptId: x.promptId,
        hint: x.hint,
        ans: x.ans,
        ansId: x.ansId,
        why: x.why,
        opts,
        explain: Object.fromEntries(
          opts.map((o) => [
            o,
            o === x.ans ? "Benar: " + x.why : reason(x, x.ans, o),
          ]),
        ),
        tokens,
        shuffled: shuffle(
          r,
          tokens.map((t, i) => ({ t, i })),
        ),
      };
    });
  },
  norm: normAnswer,
  check: (given, q) =>
    [q.ans, ...(itemOf(q)?.alt ?? [])].some((k) => sameAnswer(usual(given), k)),
  explain: (q, given) => q.explain?.[given] ?? reason(itemOf(q), q.ans, given),
  has: isAskAnswer,
  keys: (q) => ({ alt: itemOf(q)?.alt ?? [], orders: [] }),
};

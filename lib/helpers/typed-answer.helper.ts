import { ALTERNATIVES } from "@/lib/content/alternatives";
import {
  checkDictation,
  normalizeTokens,
  same,
} from "@/lib/helpers/dictation.helper";

// Grading a typed English answer. One judge for every place the learner
// types the word: Ulang, Tandai hafal (KnownProof), Ulang's mistake cards and
// the exams.

// Letters and digits only: "I'll be there." → "illbethere".
export const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

export const editDistance = (a: string, b: string) => {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++)
      row[j] = Math.min(
        prev[j] + 1,
        row[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    prev = row;
  }
  return prev[b.length];
};

// Phone keyboards make apostrophes a chore: a typed "ill" / "dont" / "im"
// counts as the answer's "I'll" / "don't" / "I'm".
const withApostrophes = (en: string, typed: string) => {
  const short = new Map(
    en
      .toLowerCase()
      .replace(/[‘’`]/g, "'")
      .split(/\s+/)
      .map((w) => w.replace(/[^a-z0-9']/g, ""))
      .filter((w) => w.includes("'"))
      .map((w) => [w.replace(/'/g, ""), w] as const),
  );
  return typed
    .split(/\s+/)
    .map((w) => short.get(w.toLowerCase().replace(/[^a-z0-9]/g, "")) ?? w)
    .join(" ");
};

// The blank of a pattern card ("What does … mean?", "My name is …").
const SLOT = /…|\.{3}/;

// Typed words = the pattern's words around each blank, in order, with any
// words (or none) in the blanks.
const fillsSlots = (en: string, typed: string) => {
  const parts = en.split(SLOT).map(normalizeTokens);
  const words = normalizeTokens(typed);
  const fits = (k: number, from: number): boolean => {
    const part = parts[k];
    const last = k === parts.length - 1;
    for (let at = from; at + part.length <= words.length; at++) {
      if (part.every((t, n) => same(t, words[at + n])))
        if (
          last
            ? at + part.length === words.length
            : fits(k + 1, at + part.length)
        )
          return true;
      if (k === 0) return false;
    }
    return false;
  };
  return fits(0, 0);
};

const spaced = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‘’`]/g, "'")
    .replace(/[^a-z0-9' -]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const joined = (s: string) => spaced(s).replace(/[ -]/g, "");

/** In a longer answer, one word joined or split into another ("every day"
 * typed "everyday", "maybe" typed "may be"). */
const joinsAnotherWord = (en: string, typed: string) => {
  const a = spaced(en).split(" ");
  const b = spaced(typed).split(" ");
  // "checkout" typed for "self-checkout" was already in the card.
  const aParts = spaced(en).split(/[ -]/);
  return (
    b.some((w) => SPACING_MATTERS.has(w) && !aParts.includes(w)) ||
    a.some((w) => SPACING_MATTERS.has(w) && !b.includes(w))
  );
};

/** The same letters, only spaces or hyphens differ: "work space" for
 * workspace. */
export const spacedOtherwise = (en: string, typed: string) =>
  joined(en) === joined(typed) && spaced(en) !== spaced(typed);

// Where the split form is another word or another word class ("may be" for
// maybe, the verb "check in" for the noun check-in), the spacing changes the
// meaning: wrong.
const SPACING_MATTERS = new Set([
  "maybe",
  "everyday",
  "already",
  "altogether",
  "anyone",
  "anyway",
  "everyone",
  "nobody",
  "sometime",
  "sometimes",
  "awhile",
  "into",
  "onto",
  "checkin",
  "checkout",
  "carryon",
  "takeout",
  "takeaway",
  "pushback",
  "setup",
  "login",
  "logout",
  "signup",
  "workout",
  "breakdown",
  "backup",
  "takeoff",
  "pickup",
  "makeup",
  "shutdown",
]);

/**
 * Every way the answer may be written. "a / b": either one, or both as
 * written ("commence / start"). "work/school" inside a phrase: one of them
 * in that place ("drive to work"). "(my)": with or without it ("make up my
 * mind").
 * shortcut: a comma inside one alternative ("eat, use") is kept as written,
 * split it here if such cards grow.
 */
export const answerForms = (en: string): string[] => {
  const whole = en.replace(/\s+/g, " ").trim();
  const out = new Set([whole.replace(/\(([^)]*)\)/g, "$1")]);
  for (const alt of whole.split(/\s+\/\s+/)) {
    const optional = [
      alt.replace(/\(([^)]*)\)/g, "$1"),
      alt.replace(/\s*\([^)]*\)\s*/g, " "),
    ];
    for (const o of optional) {
      let forms = [""];
      for (const word of o.trim().split(" ")) {
        // Letters only: "24/7" or "1/2" stays as it is.
        const choices = /^[a-z']+\/[a-z']+$/i.test(word)
          ? word.split("/")
          : [word];
        forms = forms.flatMap((f) => choices.map((c) => `${f} ${c}`));
      }
      forms.forEach((f) => out.add(f.trim()));
    }
  }
  return [...out].filter(Boolean);
};

export type TypedResult = "ok" | "near" | "bad";

// "cafe" for café, "fiance" for fiancé: phone keyboards rarely have accents.
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "");

// British and American spelling of the same word, both read as American.
// Listed by stem: a general rule would also turn "four" into "for".
const SPELLINGS: [RegExp, string][] = [
  [/\b(cand|col|endeav|fav|flav|harb|hum|lab|neighb|rum)our/g, "$1or"],
  [
    /\b(apolog|author|character|civil|emphas|general|maxim|mobil|organ|priorit|real|recogn|summar|util)is(?=e|ing|ation)/g,
    "$1iz",
  ],
  [/\b(cent|fib|kilomet|theat)re/g, "$1er"],
  [/\b(snorkel|travel)l(?=ed|er|ing)/g, "$1"],
  [/\bcancelled\b/g, "canceled"],
  [/\boffence/g, "offense"],
  [/\bpractis/g, "practic"],
  [/\bprogramme/g, "program"],
  [/\bmanoeuv(?:re|er)/g, "maneuver"],
  [/\bsceptic/g, "skeptic"],
  [/\bjudgement/g, "judgment"],
  [/\bgrey/g, "gray"],
  [/\bcosy\b/g, "cozy"],
  [/\bmum\b/g, "mom"],
  [/\bmaths\b/g, "math"],
  [/\bmould/g, "mold"],
  [/\btyre/g, "tire"],
  [/\bpyjamas\b/g, "pajamas"],
  [/\bmoustache/g, "mustache"],
  [/\baluminium\b/g, "aluminum"],
  [/\bokay\b/g, "ok"],
];
const oneSpelling = (s: string) =>
  SPELLINGS.reduce((t, [re, to]) => t.replace(re, to), s.toLowerCase());

// The meaning asks for one register ("membeli (formal)"): only that wording.
const ONE_REGISTER = /formal|sopan|santai|lisan|singkatan/;

/** The same request or thanks, worded as politely: "Could you help me?" for
 * "Can you help me?" (not "can you hear me", an ability), "Thank you for …"
 * for "Thanks for …". */
const oneWording = (s: string) =>
  oneSpelling(s)
    .replace(
      /^((?:excuse me|sorry|next time)[\s,]+|if [^,]*, )?could (?=(?:i|we|you(?! hear| see))\b)/,
      "$1can ",
    )
    .replace(/\b((?:with|to) )?thank you\b/g, (m, before) =>
      before ? m : "thanks",
    )
    .replace(/\bgonna\b/g, "going to");

const judgeOne = (enRaw: string, typedRaw: string): TypedResult => {
  let en = plain(enRaw);
  const typed = plain(typedRaw);
  if (SLOT.test(en)) {
    if (fillsSlots(en, withApostrophes(en, typed))) return "ok";
    // shortcut: a slip next to a filled blank ("what dose it mean") is bad,
    // not near; align the words first if learners hit that.
    en = en.split(SLOT).join(" ");
  }
  // Before checkDictation, which already reads a hyphen as a space.
  if (spacedOtherwise(en, typed))
    return SPACING_MATTERS.has(joined(en)) || joinsAnotherWord(en, typed)
      ? "bad"
      : "ok";
  const { marks } = checkDictation(en, withApostrophes(en, typed));
  if (marks.length && marks.every((m) => m.kind === "correct")) return "ok";
  const want = flat(en);
  const slips = want.length >= 5 ? Math.ceil(want.length / 12) : 0;
  return editDistance(want, flat(typed)) <= slips ? "near" : "bad";
};

/**
 * ok: every word right, ignoring case and punctuation (checkDictation also
 * takes I'm = I am and 10 = ten); a "…" may be filled with any words or left
 * out; spaces and hyphens may differ ("work space"), unless that makes
 * another word (SPACING_MATTERS: bad). near: a slip, one letter per 12
 * ("leson"), none under 5 letters. bad: anything else. Any form from
 * answerForms counts, and so does an answer in ALTERNATIVES ("mad" for
 * angry); the best result wins. British or American spelling is ok; so is
 * can / could or thanks / thank you when the card's meaning is given and asks
 * for no register (a mistake card has none: there, could may be the point). A formal / casual pair ("commence /
 * start", meaning "memulai (formal / santai)") is taught for its formal word:
 * the casual one alone is only near.
 */
export const judgeTyped = (
  en: string,
  typedRaw: string,
  meaning = "",
): TypedResult => {
  const typed = withoutPlease(en, typedRaw);
  const reword =
    meaning && !ONE_REGISTER.test(meaning) ? oneWording : oneSpelling;
  const best = (forms: string[]) => {
    const r = bestOf(forms, typed);
    return r !== "ok" && bestOf(forms.map(reword), reword(typed)) === "ok"
      ? "ok"
      : r;
  };
  const formal = formalWord(en, meaning);
  if (!formal) return best(anyForm(en, meaning));
  const r = best([en, ...answerForms(formal)]);
  if (r !== "bad") return r;
  return best(anyForm(en, meaning)) === "ok" ? "near" : "bad";
};

// A polite "please" before or after a request changes nothing ("Could you
// speak more slowly, please?"); kept when the card itself has one.
const withoutPlease = (en: string, typed: string) =>
  /\bplease\b/i.test(en)
    ? typed
    : typed
        .replace(/^\s*please\b[\s,]*/i, "")
        .replace(/[\s,]*\bplease\s*([?.!]*)\s*$/i, "$1");

/** Other answers just as right as the card's word ("sick|sakit" → ill). */
const alternativesOf = (en: string, meaning: string) =>
  ALTERNATIVES[en] ??
  Object.entries(ALTERNATIVES).find(
    ([k]) =>
      k.startsWith(en + "|") && meaning.startsWith(k.slice(en.length + 1)),
  )?.[1] ??
  [];

const anyForm = (en: string, meaning: string) => [
  ...answerForms(en),
  ...alternativesOf(en, meaning).flatMap(answerForms),
];

/** Right, but not in the card's own words or spelling: worth showing them. */
export const viaAlternative = (en: string, typed: string, meaning: string) =>
  bestOf(answerForms(en), withoutPlease(en, typed)) !== "ok" &&
  judgeTyped(en, typed, meaning) === "ok";

/** The formal word of a formal / casual pair ("commence" of "commence /
 * start", meaning "memulai (formal / santai)"), else null. */
export const formalWord = (en: string, meaning: string) =>
  /formal[^)]*\/\s*(?:santai|langsung)/.test(meaning) && /\s\/\s/.test(en)
    ? en.split(/\s+\/\s+/)[0]
    : null;

/** Typed the casual word of a formal / casual pair: near, but not a slip. */
export const casualOnly = (en: string, typed: string, meaning: string) => {
  const formal = formalWord(en, meaning);
  return (
    !!formal &&
    bestOf([en, ...answerForms(formal)], typed) === "bad" &&
    bestOf(anyForm(en, meaning), typed) === "ok"
  );
};

const bestOf = (forms: string[], typed: string): TypedResult => {
  let best: TypedResult = "bad";
  for (const form of forms) {
    const r = judgeOne(form, typed);
    if (r === "ok") return "ok";
    if (r === "near") best = "near";
  }
  return best;
};

import type { VerbForms } from "@/lib/helpers/verb-forms.helper";
import { formVariants } from "@/lib/helpers/verb-forms.helper";

// Where the card's word appears in its example sentence, so it can be marked:
// "run out of" → "We *ran out of* coffee". Tries the word itself, its V2/V3
// and -ing forms, the regular -s / -es / -ed / -ing endings on the first word
// (phrasal verbs inflect there: "looks forward to"), plurals on the last word
// ("cherry blossoms", "wolves"), a "your" / "the" inside a phrase ("brush
// your teeth") and the words in a pattern's blanks ("prefer tea to coffee").

const SUFFIXES = ["s", "es", "ed", "d", "ing"];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Forms that aren't an ending: "has a cold", "I am here".
const OTHER_FORMS: Record<string, string[]> = {
  have: ["has", "having"],
  be: ["am", "is", "are", "'m", "'s", "'re"],
};

// Spelling changes before an ending: "study" → "studies", "wolf" → "wolves".
const irregularEndings = (w: string) => [
  ...(/[^aeiou]y$/.test(w)
    ? [w.slice(0, -1) + "ies", w.slice(0, -1) + "ied"]
    : []),
  ...(/[^f]f$/.test(w) ? [w.slice(0, -1) + "ves"] : []),
  ...(/fe$/.test(w) ? [w.slice(0, -2) + "ves"] : []),
];

// "Good morning." is found in "Good morning, everyone."; blanks at either end
// go too: "Where is …?" is found as "Where is".
const trimEnds = (s: string) =>
  s
    .trim()
    .replace(/^(?:…|\.{3}|\s)+/, "")
    .replace(/(?:[\s.!?,]|…)+$/, "");

// Each way the card can be said: "Hello. / Hi." → hello, hi; "drive to
// work/school" → both; "make up (my) mind" → with "my"; "PE (Physical
// Education)" → "pe".
const spellings = (en: string): string[] =>
  en
    .toLowerCase()
    .split(/\s+\/\s+/)
    .map((s) =>
      trimEnds(
        s.replace(/\s*\(([^)]*)\)/g, (_, w) =>
          new RegExp(`^${FILLER}$`).test(w) ? ` ${w}` : "",
        ),
      ),
    )
    .flatMap((s) => {
      const m = /(^|\s)([a-z']+)\/([a-z']+)(?=\s|$)/.exec(s);
      return m ? [m[2], m[3]].map((w) => s.replace(m[0], m[1] + w)) : [s];
    })
    .filter(Boolean);

export const targetCandidates = (en: string, f: VerbForms | null) => {
  const all = spellings(en).flatMap((s) => candidatesOf(s, f));
  // Longest first, so "ran out of" wins over "ran".
  return [...new Set(all)].sort((a, b) => b.length - a.length);
};

const candidatesOf = (base: string, f: VerbForms | null) => {
  const [head, ...rest] = base.split(/\s+/);
  const tail = rest.length ? " " + rest.join(" ") : "";
  const firstForms = [
    ...formVariants(f).map((v) => v.split(/\s+/)[0]),
    ...(f?.ing ? [f.ing] : []),
    ...SUFFIXES.map((s) => head + s),
    ...irregularEndings(head),
    ...(OTHER_FORMS[head] ?? []),
    // drop a final e before -ing / -ed ("make" → "making")
    ...(head.endsWith("e") ? [head.slice(0, -1) + "ing"] : []),
  ];
  // Plural of the last word of a phrase: "cherry blossom" → "cherry blossoms".
  const last = rest.at(-1);
  const lead = rest.length ? head + " " + rest.slice(0, -1).join(" ") : "";
  const lastForms = last
    ? ["s", "es"].map((s) => last + s).concat(irregularEndings(last))
    : [];
  return [
    base,
    ...formVariants(f),
    ...firstForms.map((w) => w + tail),
    ...lastForms.map((w) => (lead.trim() + " " + w).trim()),
  ].filter(Boolean);
};

// A word that may sit inside a phrase without changing it: "brush (your)
// teeth", "check (my) phone", "wash (the) dishes".
const FILLER = "(?:my|your|his|her|its|our|their|the|a|an|this|that|some)";
const SLOT = /…|\.{3}/;
const PARTICLE =
  /^(?:up|down|out|off|on|in|into|by|away|back|over|through|apart|around|aside)$/;
const WORD = "[\\p{L}\\d'’-]";

// "prefer … to …" → its words in order, a few words in each blank; a blank
// glued to letters ("…ing") is part of that word.
const slotPattern = (en: string): string | null => {
  const bits = trimEnds(en.toLowerCase()).split(/(\s*(?:…|\.{3})\s*)/);
  if (bits.length < 3) return null;
  return bits
    .map((b, i) => {
      if (i % 2 === 0)
        return b.split(/\s+/).filter(Boolean).map(escape).join("\\s+");
      const before = /^\s/.test(b);
      const after = /\s$/.test(b);
      // "…ing" is part of a word; "have …, please" is a few words.
      const glued =
        (!before && /\p{L}$/u.test(bits[i - 1])) ||
        (!after && /^\p{L}/u.test(bits[i + 1]));
      const blank = glued ? `${WORD}*` : `${WORD}+(?:\\s+${WORD}+){0,5}?`;
      return (before ? "\\s+" : "") + blank + (after ? "\\s+" : "");
    })
    .join("");
};

/** [start, end] of the first whole-word match in the sentence, or null.
 * One alternation regex per card (longest candidate first, so at the same
 * position "ran out of" wins over "ran"): cards render by the hundreds. */
export const findTarget = (
  sentence: string,
  en: string,
  f: VerbForms | null,
): [number, number] | null => {
  const found = targetCandidates(en, f);
  const isFiller = (w: string) => new RegExp(`^${FILLER}$`).test(w);
  // "meet a deadline" in "met the deadline": any article / my / your;
  // "pull someone's leg" in "pulling your leg".
  const word = (w: string) =>
    isFiller(w)
      ? FILLER
      : w === "someone's"
        ? `(?:${FILLER}|${WORD}+'s)`
        : escape(w);
  const withFiller = found.flatMap((c) => {
    const [h, ...r] = c.split(" ");
    if (!r.length) return [];
    const swapped = [h, ...r].map(word).join("\\s+");
    return isFiller(r[0])
      ? [swapped]
      : [swapped, `${escape(h)}\\s+${FILLER}\\s+${r.map(word).join("\\s+")}`];
  });
  // A phrasal verb split by its object: "put your toys away", "think it
  // over", "learn these phrases by heart".
  const split = found.flatMap((c) => {
    const [h, ...r] = c.split(" ");
    return r.length && PARTICLE.test(r[0])
      ? [`${escape(h)}\\s+(?:${WORD}+\\s+){1,3}${r.map(word).join("\\s+")}`]
      : [];
  });
  const slots = SLOT.test(en)
    ? en
        .split(/\s+\/\s+/)
        .map(slotPattern)
        .filter((p) => p !== null)
    : [];
  const alt = [...found.map(escape), ...withFiller, ...split, ...slots]
    .filter(Boolean)
    .join("|");
  if (!alt) return null;
  const m = new RegExp(`(^|[^\\p{L}'])(${alt})(?![\\p{L}])`, "iu").exec(
    sentence,
  );
  if (!m) return null;
  const start = m.index + m[1].length;
  return [start, start + m[2].length];
};

import { contrastVoice } from "@/lib/helpers/listening.helper";
import { wibDay } from "@/lib/helpers/reading.helper";
import type { ListeningItem, ListeningLine } from "@/lib/types/listening.types";

// "Menyimak": one audio worked in steps (mock "Menyimak satu audio"): the
// gist, details, two phrases whose words run together, one dictated line,
// then the transcript. Everything here is pure; the screen is AudioFlow.

export type StepId = "isi" | "detail" | "kata" | "dikte" | "hasil";

export const STEP_NAME: Record<StepId, string> = {
  isi: "Paham isi",
  detail: "Detail",
  kata: "Tangkap kata",
  dikte: "Dikte",
  hasil: "Hasil",
};

/** The steps of an audio; "Tangkap kata" only when it has such phrases. */
export const stepsOf = (gaps: number): StepId[] =>
  gaps
    ? ["isi", "detail", "kata", "dikte", "hasil"]
    : ["isi", "detail", "dikte", "hasil"];

/** Slower replay of one message ("Pelan"). */
export const SLOW = 0.7;

/** Words a dictation must reach (share of words right) for the checkpoint. */
export const DIKTE_PASS = 0.8;

interface Reduced {
  words: [string, string];
  /** How it often sounds. */
  sound: string;
  /** Why, in Indonesian, after "karena". */
  why: string;
  /** Only reduced before a verb ("going to send", not "going to the office"). */
  beforeVerb?: true;
}

// Two words that run together in speech. The server's prompt asks for these
// same phrases (goodenglish-be listening.prompts.ts REDUCED): keep in sync.
const REDUCED: Reduced[] = [
  { words: ["did", "you"], sound: "didja", why: "bunyi d + y melebur" },
  { words: ["would", "you"], sound: "wouldja", why: "bunyi d + y melebur" },
  { words: ["could", "you"], sound: "couldja", why: "bunyi d + y melebur" },
  {
    words: ["don't", "you"],
    sound: "dontcha",
    why: 'bunyi t + y melebur jadi "ch"',
  },
  { words: ["meet", "you"], sound: "meetcha", why: 'bunyi t + y jadi "ch"' },
  { words: ["got", "you"], sound: "gotcha", why: 'bunyi t + y jadi "ch"' },
  {
    words: ["want", "to"],
    sound: "wanna",
    why: 'bunyi t hilang dan "to" melemah',
    beforeVerb: true,
  },
  {
    words: ["going", "to"],
    sound: "gonna",
    why: "dua kata ini diringkas saat bicara cepat",
    beforeVerb: true,
  },
  {
    words: ["have", "to"],
    sound: "hafta",
    why: 'bunyi v berubah jadi f dan "to" melemah',
    beforeVerb: true,
  },
  {
    words: ["has", "to"],
    sound: "hasta",
    why: '"to" melemah dan menempel',
    beforeVerb: true,
  },
  {
    words: ["got", "to"],
    sound: "gotta",
    why: "bunyi t melebur",
    beforeVerb: true,
  },
  {
    words: ["let", "me"],
    sound: "lemme",
    why: 'bunyi t di akhir "let" hilang',
  },
  { words: ["give", "me"], sound: "gimme", why: 'bunyi v di "give" hilang' },
  { words: ["kind", "of"], sound: "kinda", why: '"of" melemah jadi "a"' },
  { words: ["out", "of"], sound: "outta", why: '"of" melemah jadi "a"' },
  { words: ["don't", "know"], sound: "dunno", why: '"don\'t" melemah' },
];

// After "going to", "have to"…: not a verb, so the words keep their full
// sound ("going to the office", "got to work").
const NOT_VERB = new Set(
  "the a an my your his her its our their this that these those some any every no school work bed church town class home hospital university college lunch dinner".split(
    " ",
  ),
);

const tokens = (text: string) =>
  [...text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)?/g)].map((m) => ({
    w: m[0].toLowerCase().replace("’", "'"),
    start: m.index,
    end: m.index + m[0].length,
  }));

const countWords = (text: string) => tokens(text).length;

interface Found {
  start: number;
  end: number;
  r: Reduced;
}

/** First run-together phrase of a text. */
const findReduced = (text: string): Found | null => {
  const t = tokens(text);
  for (let i = 0; i + 1 < t.length; i++) {
    const r = REDUCED.find(
      (x) =>
        x.words[0] === t[i].w &&
        x.words[1] === t[i + 1].w &&
        (!x.beforeVerb || (!!t[i + 2] && !NOT_VERB.has(t[i + 2].w))),
    );
    if (r) return { start: t[i].start, end: t[i + 1].end, r };
  }
  return null;
};

/** A "Tangkap kata" gap: two words missing from one message. */
export interface Gap {
  line: number;
  /** Text around the missing words. */
  pre: string;
  post: string;
  /** The two words as written ("Did you"). */
  shown: string;
  words: [string, string];
  /** "Sering terdengar seperti "didja", karena …". */
  why: string;
}

/** Up to two gaps, each in a different message, different phrases first. */
export const findGaps = (lines: ListeningLine[], max = 2): Gap[] => {
  const found = lines
    .map((l, line) => ({ line, f: findReduced(l.text) }))
    .filter((x): x is { line: number; f: Found } => !!x.f);
  const picked: typeof found = [];
  const sounds = new Set<string>();
  found.forEach((x) => {
    if (picked.length < max && !sounds.has(x.f.r.sound)) {
      picked.push(x);
      sounds.add(x.f.r.sound);
    }
  });
  found.forEach((x) => {
    if (picked.length < max && !picked.includes(x)) picked.push(x);
  });
  return picked
    .sort((a, b) => a.line - b.line)
    .map(({ line, f }) => {
      const text = lines[line].text;
      return {
        line,
        pre: text.slice(0, f.start).trim(),
        post: text.slice(f.end).trim(),
        shown: text.slice(f.start, f.end),
        words: f.r.words,
        why: `Sering terdengar seperti "${f.r.sound}", karena ${f.r.why}.`,
      };
    });
};

const plain = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[’`']/g, "")
    .replace(/[^a-z]/g, "");

/** Both words typed right (case, apostrophes and punctuation ignored). */
export const gapRight = (g: Gap, a: string, b: string) =>
  plain(a) === plain(g.words[0]) && plain(b) === plain(g.words[1]);

/**
 * The message to dictate: not one of the gaps, 4–16 words, nearest 9 words
 * (earlier first on a tie). -1 when there are no lines.
 */
export const pickDikteLine = (
  lines: ListeningLine[],
  gapLines: number[],
): number => {
  const free = lines
    .map((l, i) => ({ i, n: countWords(l.text) }))
    .filter((x) => !gapLines.includes(x.i));
  const fit = free.filter((x) => x.n >= 4 && x.n <= 16);
  const pool = fit.length ? fit : free.length ? free : [];
  if (!pool.length) return lines.length ? 0 : -1;
  return pool.reduce((best, x) =>
    Math.abs(x.n - 9) < Math.abs(best.n - 9) ? x : best,
  ).i;
};

/** A tip when the dictated line has a run-together phrase. */
export const dikteNote = (text: string): string => {
  const f = findReduced(text);
  if (!f) return "";
  const shown = text.slice(f.start, f.end).toLowerCase();
  return `"${shown}" sering terdengar "${f.r.sound}", tulisannya tetap ${shown}.`;
};

/** Who says a line: a name, the voice that reads it and the face shown. */
export interface Speaker {
  name: string;
  voice: string;
  /** Woman, man, or the speaker icon of an announcement. */
  face: "f" | "m" | "ann";
  /** First speaker: left bubbles; second: right. */
  side: "a" | "b";
}

const genderOf = (voice: string): "f" | "m" => (voice[1] === "m" ? "m" : "f");

/**
 * Speaker A or B of an item for the learner's voice: a speaker of the
 * learner's voice gender gets that voice, the other gender the matching
 * voice of the same accent. Older items without speakers: A reads in the
 * learner's voice, B in the other one, and the face follows the voice.
 */
export const speakerOf = (
  item: Pick<ListeningItem, "type" | "speakers">,
  sp: "A" | "B",
  learnerVoice: string,
): Speaker => {
  const side = sp === "A" ? "a" : "b";
  const s = item.speakers?.[sp];
  const ann = item.type === "monolog";
  if (s) {
    const voice =
      s.gender === genderOf(learnerVoice)
        ? learnerVoice
        : contrastVoice(learnerVoice);
    return {
      name: s.name,
      voice,
      face: ann && s.name === "Pengumuman" ? "ann" : s.gender,
      side,
    };
  }
  // An old monolog may be an announcement or a voice message: no way to
  // tell, so it gets a neutral name and a person's face.
  const voice = sp === "B" ? contrastVoice(learnerVoice) : learnerVoice;
  return {
    name: ann ? "Pembicara" : `Pembicara ${sp}`,
    voice,
    face: genderOf(voice),
    side,
  };
};

/** What the audio is: a conversation, an announcement or a voice message;
 * an old monolog without speakers is just "Monolog". */
export const kindLabel = (item: Pick<ListeningItem, "type" | "speakers">) =>
  item.type === "dialog"
    ? "Percakapan"
    : !item.speakers
      ? "Monolog"
      : item.speakers.A.name === "Pengumuman"
        ? "Pengumuman"
        : "Pesan suara";

/**
 * The home lists (the server sends this week's items only): today's audio
 * (today's dialogue, else today's monologue) and the others, newest first.
 */
export const homeAudio = (items: ListeningItem[], now = new Date()) => {
  const today = wibDay(now);
  const sorted = [...items].sort(
    (a, b) =>
      b.day.localeCompare(a.day) ||
      Number(b.type === "dialog") - Number(a.type === "dialog"),
  );
  const todays = sorted.filter((i) => i.day === today);
  const earlier: { day: string; items: ListeningItem[] }[] = [];
  for (const i of sorted) {
    if (i.day === today) continue;
    if (earlier.at(-1)?.day === i.day) earlier.at(-1)!.items.push(i);
    else earlier.push({ day: i.day, items: [i] });
  }
  return { hero: todays[0] ?? null, also: todays.slice(1), earlier };
};

/** Monday to Sunday of this WIB week, as "YYYY-MM-DD". */
export const weekDays = (now = new Date()): string[] => {
  const today = Date.parse(wibDay(now));
  const monday = today - ((new Date(today).getUTCDay() + 6) % 7) * 86_400_000;
  return Array.from({ length: 7 }, (_, k) =>
    new Date(monday + k * 86_400_000).toISOString().slice(0, 10),
  );
};

const ORD = [
  "pertama",
  "kedua",
  "ketiga",
  "keempat",
  "kelima",
  "keenam",
  "ketujuh",
  "kedelapan",
  "kesembilan",
  "kesepuluh",
];
const ord = (k: number) => ORD[k] ?? `ke-${k + 1}`;

/** How the message being worked on is named: "Pesan Rina yang pertama",
 * "… yang terakhir", or "Kalimat ketiga" in an announcement. */
export const messageName = (
  item: Pick<ListeningItem, "type" | "lines">,
  i: number,
  name: string,
) => {
  if (item.type === "monolog") return `Kalimat ${ord(i)}`;
  const own = item.lines
    .map((l, j) => (l.speaker === item.lines[i]?.speaker ? j : -1))
    .filter((j) => j >= 0);
  const k = own.indexOf(i);
  return `Pesan ${name} yang ${own.length > 1 && k === own.length - 1 ? "terakhir" : ord(k)}`;
};

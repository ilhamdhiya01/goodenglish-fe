import { describe, expect, it } from "vitest";

import type { ListeningItem } from "@/lib/types/listening.types";

import {
  dikteNote,
  findGaps,
  gapRight,
  homeAudio,
  kindLabel,
  messageName,
  pickDikteLine,
  speakerOf,
  stepsOf,
  weekDays,
} from "../audio-flow.helper";

const L = (...t: string[]) =>
  t.map((text, i) => ({ speaker: (i % 2 ? "B" : "A") as "A" | "B", text }));

const CONV = L(
  "Morning, Dan. Did you finish the report?",
  "Not yet. I'm going to send it this afternoon.",
  "Okay. What's holding it up?",
  "I'm still waiting for the sales numbers from Maya.",
  "Got it. Can you let me know when it's done?",
  "Sure. I'll message you before three.",
);

describe("findGaps", () => {
  it("finds two phrases in different messages, different ones first", () => {
    const g = findGaps(CONV);
    expect(g.map((x) => [x.line, x.shown])).toEqual([
      [0, "Did you"],
      [1, "going to"],
    ]);
    expect(g[0]).toMatchObject({
      pre: "Morning, Dan.",
      post: "finish the report?",
      words: ["did", "you"],
    });
    expect(g[0].why).toContain('"didja"');
  });

  it("skips going to / got to before a place, not a verb", () => {
    expect(
      findGaps(L("I'm going to the office now.", "We got to work late.")),
    ).toEqual([]);
    expect(findGaps(L("I'm going to call her.")).map((g) => g.shown)).toEqual([
      "going to",
    ]);
  });

  it("takes a repeated phrase only when nothing else is left", () => {
    const g = findGaps(L("Did you eat?", "Did you sleep?", "Let me see."));
    expect(g.map((x) => x.line)).toEqual([0, 2]);
  });

  it("is empty without such phrases", () => {
    expect(findGaps(L("Hello there.", "Good morning."))).toEqual([]);
  });
});

describe("gapRight", () => {
  const [g] = findGaps(L("Please don't you forget it."));
  it("ignores case, spaces and apostrophes", () => {
    expect(gapRight(g, " Dont ", "YOU")).toBe(true);
    expect(gapRight(g, "don’t", "you.")).toBe(true);
    expect(gapRight(g, "do", "you")).toBe(false);
  });
});

describe("pickDikteLine", () => {
  it("takes a free line nearest 9 words", () => {
    expect(pickDikteLine(CONV, [0, 4])).toBe(1);
    expect(pickDikteLine(CONV, [0, 1])).toBe(3);
  });
  it("falls back to any free line, or -1 without lines", () => {
    expect(pickDikteLine(L("Hi.", "Yes."), [0])).toBe(1);
    expect(pickDikteLine([], [])).toBe(-1);
  });
});

describe("dikteNote", () => {
  it("explains a run-together phrase in the dictated line", () => {
    expect(dikteNote(CONV[1].text)).toBe(
      '"going to" sering terdengar "gonna", tulisannya tetap going to.',
    );
    expect(dikteNote(CONV[3].text)).toBe("");
  });
});

describe("stepsOf", () => {
  it("drops Tangkap kata without gaps", () => {
    expect(stepsOf(2)).toHaveLength(5);
    expect(stepsOf(0)).toEqual(["isi", "detail", "dikte", "hasil"]);
  });
});

describe("speakerOf", () => {
  const item = {
    type: "dialog" as const,
    speakers: {
      A: { name: "Rina", gender: "f" as const },
      B: { name: "Dan", gender: "m" as const },
    },
  };
  it("gives a woman the woman's voice and a man the man's", () => {
    expect(speakerOf(item, "A")).toEqual({
      name: "Rina",
      voice: "af_heart",
      face: "f",
      side: "a",
    });
    expect(speakerOf(item, "B")).toEqual({
      name: "Dan",
      voice: "am_michael",
      face: "m",
      side: "b",
    });
    // A man as A, a woman as B: the voice follows the gender, not the letter.
    const swapped = {
      type: "dialog" as const,
      speakers: {
        A: { name: "Dan", gender: "m" as const },
        B: { name: "Rina", gender: "f" as const },
      },
    };
    expect(speakerOf(swapped, "A").voice).toBe("am_michael");
    expect(speakerOf(swapped, "B").voice).toBe("af_heart");
  });
  it("older items: names by letter, A the woman, B the man", () => {
    const old = { type: "dialog" as const, speakers: null };
    expect(speakerOf(old, "A")).toMatchObject({
      name: "Pembicara A",
      voice: "af_heart",
      face: "f",
    });
    expect(speakerOf(old, "B")).toMatchObject({
      voice: "am_michael",
      face: "m",
    });
    expect(speakerOf({ type: "monolog", speakers: null }, "A")).toMatchObject({
      name: "Pembicara",
      face: "f",
    });
  });
  it("labels the kind", () => {
    expect(kindLabel(item)).toBe("Percakapan");
    expect(kindLabel({ type: "monolog", speakers: null })).toBe("Monolog");
    expect(
      kindLabel({
        type: "monolog",
        speakers: { A: { name: "Bu Sari", gender: "f" } },
      }),
    ).toBe("Pesan suara");
    const ann = {
      type: "monolog" as const,
      speakers: { A: { name: "Pengumuman", gender: "f" as const } },
    };
    expect(kindLabel(ann)).toBe("Pengumuman");
    expect(speakerOf(ann, "A").face).toBe("ann");
  });
});

describe("homeAudio", () => {
  const it_ = (o: Partial<ListeningItem>) =>
    ({
      id: Math.random().toString(),
      type: "dialog",
      week: 0,
      day: "2026-12-14",
      ...o,
    }) as ListeningItem;
  const now = new Date("2026-12-15T03:00:00Z"); // 10:00 WIB
  const todayDialog = it_({ day: "2026-12-15" });
  const todayMono = it_({ day: "2026-12-15", type: "monolog" });
  const yesterday = it_({ day: "2026-12-14" });

  it("today's dialogue first, today's rest beside it, earlier days grouped", () => {
    const older = it_({ day: "2026-12-14", type: "monolog" });
    const r = homeAudio([older, yesterday, todayMono, todayDialog], now);
    expect(r.hero).toBe(todayDialog);
    expect(r.also).toEqual([todayMono]);
    expect(r.earlier).toEqual([
      { day: "2026-12-14", items: [yesterday, older] },
    ]);
  });

  it("no audio today: no hero, the others still listed", () => {
    expect(homeAudio([yesterday], now)).toEqual({
      hero: null,
      also: [],
      earlier: [{ day: "2026-12-14", items: [yesterday] }],
    });
  });
});

describe("weekDays", () => {
  it("is Monday to Sunday of the WIB week", () => {
    const days = weekDays(new Date("2026-12-16T03:00:00Z")); // Rabu
    expect(days[0]).toBe("2026-12-14");
    expect(days[6]).toBe("2026-12-20");
  });

  it("turns over at Monday 00:00 WIB, not UTC", () => {
    // Sunday 23:30 UTC = Monday 06:30 WIB
    expect(weekDays(new Date("2026-12-20T23:30:00Z"))[0]).toBe("2026-12-21");
    // Sunday 16:30 UTC = Sunday 23:30 WIB
    expect(weekDays(new Date("2026-12-20T16:30:00Z"))[0]).toBe("2026-12-14");
  });
});

describe("messageName", () => {
  it("names a message by its speaker's turn, the last one as terakhir", () => {
    const item = { type: "dialog" as const, lines: CONV };
    expect(messageName(item, 0, "Rina")).toBe("Pesan Rina yang pertama");
    expect(messageName(item, 2, "Rina")).toBe("Pesan Rina yang kedua");
    expect(messageName(item, 4, "Rina")).toBe("Pesan Rina yang terakhir");
    expect(messageName({ type: "monolog", lines: CONV }, 2, "x")).toBe(
      "Kalimat ketiga",
    );
  });
});

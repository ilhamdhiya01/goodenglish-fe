import { describe, expect, it } from "vitest";

import { ASK_GEN, ASK_RULES, isAskAnswer } from "@/lib/helpers/ask-gen.helper";
import { mistakeForm } from "@/lib/helpers/bank-practice.helper";
import type { AskQ } from "@/lib/types/ask-practice.types";

// Every question of a rule, built once: r4 has some 1,400.
const built: Record<string, AskQ[]> = {};
const all = (rule: string) => (built[rule] ??= ASK_GEN.make(rule, 9999, 1, {}));
const find = (rule: string, ans: string) => {
  const q = all(rule).find((x) => x.ans === ans);
  if (!q) throw new Error("no question " + ans);
  return q;
};
const right = (q: AskQ, given: string) => ASK_GEN.check!(given, q, "type");
const why = (q: AskQ, given: string) => ASK_GEN.explain(q, given, "type");
// A question the bank doesn't have (from the old random generator).
const old = (ans: string): AskQ => ({
  prompt: "",
  hint: "",
  ans,
  opts: [],
  tokens: [],
  shuffled: [],
  why: "",
});

describe("ASK_GEN.make", () => {
  it.each(ASK_RULES)("%s: 60+ questions, each complete", (rule) => {
    const qs = all(rule);
    expect(qs.length).toBeGreaterThanOrEqual(60);
    expect(new Set(qs.map((q) => q.ans.toLowerCase())).size).toBe(qs.length);
    for (const q of qs) {
      const seen = JSON.stringify([q.prompt, q.promptId, q.hint, q.ans, q.why]);
      expect(seen).not.toMatch(/undefined|null|false|\s\s|\s[?.]|…/);
      expect(new Set(q.opts).size, q.ans).toBe(4);
      for (const o of q.opts)
        expect(right(q, o), `${q.ans} ← ${o}`).toBe(o === q.ans);
      expect(q.tokens.join(" ")).toBe(q.ans.replace(/[?.]$/, ""));
    }
  });

  it("a set has 20 questions about 20 different sentences", () => {
    for (const rule of ASK_RULES) {
      const qs = ASK_GEN.make(rule, 20, 5, {});
      expect(qs).toHaveLength(20);
      if (rule !== "r4") expect(new Set(qs.map((q) => q.prompt)).size).toBe(20);
    }
  });

  it("answered right: not asked again until the rest is done", () => {
    const qs = all("r3");
    const done = Object.fromEntries(
      qs.slice(5).map((q) => [q.ans.toLowerCase(), 1 as const]),
    );
    const next = ASK_GEN.make("r3", 20, 9, done);
    expect(next).toHaveLength(20);
    const fresh = qs.slice(0, 5).map((q) => q.ans);
    expect(
      next
        .slice(0, 5)
        .map((q) => q.ans)
        .sort(),
    ).toEqual(fresh.sort());
  });
});

describe("ASK_GEN.check", () => {
  it("accepts the other right question words", () => {
    const shop = find("r2", "What time does the shop open?");
    expect(right(shop, "when does the shop open")).toBe(true);
    expect(right(shop, "At what time does the shop open?")).toBe(true);
    const who = find("r3", "Who did you call last night?");
    expect(right(who, "Whom did you call last night?")).toBe(true);
    const bali = find("r2", "Where did she go last week?");
    expect(right(bali, "Where did she go to last week?")).toBe(true);
    const work = find("r2", "Why are you learning English?");
    expect(right(work, "What are you learning English for?")).toBe(true);
  });

  it("accepts other everyday ways to ask the same", () => {
    for (const [ans, given] of [
      ["How was the weather?", "What was the weather like?"],
      ["How did they pay?", "What did they pay with?"],
      ["When is your birthday?", "What month is your birthday in?"],
      ["Who is he talking to?", "To whom is he talking?"],
      ["Why did they cancel the trip?", "why did they cancel the trip"],
    ])
      expect(right(find("r2", ans), given), given).toBe(true);
    const shop = find("r1", "Does the shop open at nine?");
    expect(right(shop, "Does the shop open at 9?")).toBe(true);
    const trip = find("r4", "I wonder why they cancelled the trip.");
    expect(right(trip, "I wonder why they canceled the trip")).toBe(true);
  });

  it("accepts contractions, and whether for if", () => {
    const bank = find("r2", "Where is the bank?");
    expect(right(bank, "where's the bank")).toBe(true);
    const seat = find("r4", "I'd like to know if this seat is free.");
    expect(right(seat, "I would like to know whether this seat is free")).toBe(
      true,
    );
  });

  it("an old question is still judged by its own answer", () => {
    expect(right(old("Does he like tea?"), "does he like tea")).toBe(true);
    expect(right(old("Does he like tea?"), "do he like tea")).toBe(false);
  });
});

describe("ASK_GEN.explain says what is really wrong", () => {
  it("the asked part is still there (not a wrong verb)", () => {
    const q = find("r2", "Where did they meet?");
    expect(why(q, "where did they meet at a wedding?")).toBe(
      '"at a wedding" sudah diganti where, jadi tidak disebut lagi.',
    );
    const bali = find("r2", "Where did she go last week?");
    expect(why(bali, "Where did she go to Bali last week?")).toBe(
      '"to Bali" sudah diganti where, jadi tidak disebut lagi.',
    );
    // The same slip in a question from before.
    expect(
      why(old("Where did she come?"), "where did she come to the meeting?"),
    ).toBe("Kelebihan kata: to, the, meeting.");
  });

  it("the wrong question word", () => {
    const q = find("r2", "Why is the bus late?");
    expect(why(q, "When is the bus late?")).toBe(
      'Yang ditanya "because of the traffic", jadi pakai why, bukan when.',
    );
  });

  it("a missing small word is named", () => {
    const q = find("r2", "What are they afraid of?");
    expect(why(q, "What are they afraid?")).toBe("Kurang kata: of.");
  });

  it("a typo is a typo", () => {
    const q = find("r2", "Where does she wear a uniform?");
    expect(why(q, "Where does she wear a unifrom?")).toBe(
      'Tertulis "unifrom", seharusnya "uniform".',
    );
  });

  it("auxiliary and verb form", () => {
    const q = find("r1", "Does she work in a hospital?");
    expect(why(q, "Does she works in a hospital?")).toBe(
      "Setelah does, kata kerjanya bentuk dasar: work, bukan works.",
    );
    expect(why(q, "Do she work in a hospital?")).toBe(
      "Untuk she pakai does, bukan do.",
    );
    expect(why(q, "She works in a hospital?")).toBe(
      "Kata bantunya belum ada: tambahkan does sebelum she. Lalu works kembali ke work.",
    );
    const swim = find("r1", "Can you swim?");
    expect(why(swim, "Can you to swim?")).toBe(
      'Setelah can, kata kerjanya langsung, tanpa "to".',
    );
    expect(why(swim, "You can swim?")).toContain("Can harus di depan you");
  });

  it("asking about the doer", () => {
    const q = find("r3", "Who broke the window?");
    expect(why(q, "Who did break the window?")).toContain("tanpa did");
    const met = find("r3", "Who did she meet at the station?");
    expect(why(met, "Who met her at the station?")).toContain(
      "Susunan itu untuk menanyakan pelakunya",
    );
  });

  it("polite questions", () => {
    const q = find("r4", "Do you know where the bank is?");
    expect(why(q, "Do you know where is the bank?")).toBe(
      'Setelah pembuka, is kembali ke belakang the bank: "the bank is …".',
    );
    expect(why(q, "Where the bank is?")).toContain("Mulai dengan pembukanya");
    expect(
      why(
        find("r4", "Do you know when he will call you?"),
        "Do you know when will he call you?",
      ),
    ).toContain("will kembali ke belakang he");
    const keys = find("r4", "Do you know where the keys are?");
    expect(
      why(find("r4", "Do you know where she is?"), "Do you know where she's?"),
    ).toBe("Di akhir kalimat tidak disingkat: she is, bukan she's.");
    expect(why(keys, "Do you know where are the keys?")).toContain(
      "are kembali ke belakang the keys",
    );
    const seat = find("r4", "Do you know if this seat is free?");
    expect(why(seat, "Do you know this seat is free?")).toContain("if");
  });

  // Whatever single word is left out or typed twice, the reason names it.
  it.each(ASK_RULES)("%s: one word missing is always named", (rule) => {
    for (const q of ASK_GEN.make(rule, 200, 3, {})) {
      const w = q.tokens;
      w.forEach((_, i) => {
        const given = w.filter((_, j) => j !== i).join(" ");
        if (right(q, given)) return;
        const names = why(q, given).toLowerCase();
        expect(
          names.includes(w[i].toLowerCase()) || names.includes("would"),
          `${given} → ${names}`,
        ).toBe(true);
      });
    }
  });

  // No reason may claim a word is missing or wrong when it is in its place.
  it.each(ASK_RULES)("%s: words in another order are not blamed", (rule) => {
    for (const q of ASK_GEN.make(rule, 200, 4, {})) {
      const given = [...q.tokens].reverse().join(" ").replace("I'd", "I would");
      if (right(q, given)) continue;
      expect(why(q, given)).not.toMatch(
        /Kurang kata|Kelebihan|seharusnya|belum ada|tidak perlu|bentuk dasar/,
      );
    }
  });
});

describe("in Buku kesalahanku", () => {
  it("the card keeps what to ask about and the other right answers", () => {
    const q = find("r2", "What time does the shop open?");
    const form = mistakeForm(ASK_GEN, q, "type");
    expect(form).toMatchObject({
      kind: "type",
      prompt: "The shop opens at nine.",
      accept: ["When does the shop open?", "At what time does the shop open?"],
    });
    expect(form.sub).toContain('tanyakan bagian "at nine" (jam berapa)');
    // A whole sentence, not a gap.
    expect(form).toMatchObject({ pre: undefined, post: undefined });
  });

  it("knows its own questions from the old random ones", () => {
    expect(isAskAnswer("Where is the bank?")).toBe(true);
    expect(isAskAnswer("Where did the meeting come?")).toBe(false);
  });
});

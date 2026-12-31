import { describe, expect, it } from "vitest";

import { loadBank, type PracticeTopic } from "@/const/practice-sets.constant";
import {
  bankGen,
  type BankItem,
  mistakeForm,
} from "@/lib/helpers/bank-practice.helper";

const gen = async (topic: PracticeTopic) =>
  bankGen((await loadBank(topic)).default as BankItem[]);
const item: BankItem = {
  set: "irr2",
  promptId: "Aku sudah makan.",
  prompt: "I have ___ (eat) already.",
  hint: "have + V3",
  ans: "I have eaten already.",
  why: "Setelah have dipakai V3: eaten.",
  wrong: [["I have ate already.", "Ate itu V2; setelah have dipakai V3."]],
  alt: ["I have had food already."],
};
const one = (b: Partial<BankItem> = {}) => {
  const g = bankGen([{ ...item, ...b }]);
  return { g, q: g.make(b.set ?? "irr2", 1, 1, {})[0] };
};

describe("the base word in the typing stage", () => {
  it("is shown there only", () => {
    const { g, q } = one();
    expect(g.view!(q, "type").main).toBe("I have ___ (eat) already.");
    expect(g.view!(q, "mc").main).toBe("I have ___ already.");
    expect(g.view!(q, "order").main).toBe("Aku sudah makan.");
    // And stays with the card in Ulang, with the hint.
    expect(mistakeForm(g, q, "type")).toMatchObject({
      prompt: "I have ___ (eat) already.",
      sub: "Aku sudah makan. · have + V3",
    });
  });

  it("is not shown when it is a list to choose from, or the answer", async () => {
    for (const [topic, set] of [
      ["prep", "prep1"],
      ["art", "art1"],
      ["modal", "modal1"],
    ] as const) {
      const g = await gen(topic);
      for (const q of g.make(set, 30, 1, {}))
        expect(g.view!(q, "type").main).not.toMatch(/___ \(/);
    }
  });
});

describe("why a typed answer is wrong", () => {
  const why = (given: string) => {
    const { g, q } = one();
    return g.explain(q, given, "type");
  };

  it("a known mistake keeps its own reason", () => {
    expect(why("ate")).toBe("Ate itu V2; setelah have dipakai V3.");
  });

  it("anything else: the word that is wrong, missing or too many", () => {
    expect(why("eatten")).toBe('Tertulis "eatten", seharusnya "eaten".');
    expect(why("been eaten")).toBe("Kelebihan kata: been.");
    expect(why("")).toBe("Kurang kata: eaten.");
    // Compared with the accepted answer that is closest.
    expect(why("had foods")).toBe('Tertulis "foods", seharusnya "food".');
  });
});

it("a question of a saved session that has since been rewritten still works", () => {
  const { g, q } = one();
  const old = { ...q, prompt: "He has ___ it.", ans: "He has eaten it." };
  expect(g.check!("eaten", old, "type")).toBe(true);
  expect(g.check!("ate", old, "type")).toBe(false);
  expect(g.view!(old, "type").main).toBe("He has ___ it.");
});

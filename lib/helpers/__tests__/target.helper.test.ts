import { describe, expect, it } from "vitest";

import { findTarget } from "../target.helper";

const mark = (s: string, en: string, f = null as never) => {
  const r = findTarget(s, en, f);
  return r ? s.slice(r[0], r[1]) : null;
};

describe("findTarget", () => {
  it("finds the word itself, case-insensitively", () => {
    expect(mark("Actually, I have a meeting at ten.", "actually")).toBe(
      "Actually",
    );
  });

  it("finds V2 / V3 forms of a phrasal verb", () => {
    const f = {
      v2: "ran out of",
      v3: "run out of",
      irregular: true,
      same: false,
      ing: "",
    };
    expect(
      findTarget(
        "We ran out of coffee this morning.",
        "run out of",
        f as never,
      ),
    ).toEqual([3, 13]);
  });

  it("finds a regular ending on the first word", () => {
    expect(mark("She looks forward to the weekend.", "look forward to")).toBe(
      "looks forward to",
    );
    expect(mark("I am making breakfast.", "make")).toBe("making");
  });

  it("matches whole words only", () => {
    expect(mark("The cabinet is open.", "cab")).toBeNull();
  });

  it("returns null when the word is not in the sentence", () => {
    expect(mark("Hello there.", "although")).toBeNull();
  });

  it("ignores the card's own final full stop", () => {
    expect(mark("Good morning, everyone.", "Good morning.")).toBe(
      "Good morning",
    );
  });

  it("finds plurals and -ies / -ves forms", () => {
    expect(mark("Wolves hunt in packs.", "wolf")).toBe("Wolves");
    expect(mark("Butterflies are beautiful.", "butterfly")).toBe("Butterflies");
    expect(mark("My sister studies at UI.", "study")).toBe("studies");
    expect(mark("The cherry blossoms are out.", "cherry blossom")).toBe(
      "cherry blossoms",
    );
  });

  it("allows your / the / my inside a phrase", () => {
    expect(
      mark("Don't forget to brush your teeth before bed.", "brush teeth"),
    ).toBe("brush your teeth");
    expect(mark("I wash the dishes after dinner.", "wash dishes")).toBe(
      "wash the dishes",
    );
    // Not any word: "brush the dog's teeth" is not the phrase.
    expect(mark("Brush the dog's teeth.", "brush teeth")).toBeNull();
  });

  it("fills the blanks of a pattern card", () => {
    expect(mark("I prefer tea to coffee.", "prefer … to …")).toBe(
      "prefer tea to",
    );
    expect(
      mark(
        "No sooner had we deployed than it crashed.",
        "No sooner had we … than …",
      ),
    ).toBe("No sooner had we deployed than");
    expect(
      mark("Would you mind opening the window?", "Would you mind …ing?"),
    ).toBe("Would you mind opening");
    expect(mark("Well, I think so.", "Well, …")).toBe("Well");
  });

  it("lets the object sit inside a phrasal verb, and swaps articles", () => {
    expect(mark("Put your toys away, please.", "put away")).toBe(
      "Put your toys away",
    );
    expect(mark("Let me think it over.", "think over")).toBe("think it over");
    expect(
      mark("We met the deadline.", "meet a deadline", {
        v2: "met a deadline",
        v3: "met a deadline",
        irregular: true,
        same: false,
        ing: "",
      } as never),
    ).toBe("met the deadline");
    expect(mark("She has a cold.", "have a cold")).toBe("has a cold");
    expect(mark("I am here.", "be")).toBe("am");
  });

  it("finds any one way of saying the card", () => {
    expect(mark("The meeting will commence.", "commence / start")).toBe(
      "commence",
    );
    expect(mark("Hi, I'm Budi.", "Hello. / Hi.")).toBe("Hi");
    expect(mark("He drives to school.", "drive to work/school")).toBe(
      "drives to school",
    );
    expect(mark("I can't make up my mind.", "make up (my) mind")).toBe(
      "make up my mind",
    );
    expect(mark("PE class is fun.", "PE (Physical Education)")).toBe("PE");
    expect(mark("Could you send it?", "Can you …? / Could you …?")).toBe(
      "Could you",
    );
  });

  it("handles a blank before ? or a comma, someone's and a split collocation", () => {
    expect(mark("Where is the toilet?", "Where is …?")).toBe("Where is");
    expect(mark("Can I have a menu, please?", "Can I have …, please?")).toBe(
      "Can I have a menu, please",
    );
    expect(
      mark("By the time I got there, they left.", "By the time …, …"),
    ).toBe("By the time");
    expect(mark("I'm just pulling your leg.", "pull someone's leg")).toBe(
      "pulling your leg",
    );
    expect(mark("Learn these phrases by heart.", "learn by heart")).toBe(
      "Learn these phrases by heart",
    );
    expect(mark("She talked me into it.", "talk into")).toBe("talked me into");
  });
});

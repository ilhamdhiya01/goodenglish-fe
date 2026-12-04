import { act, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const build = vi.fn((_m: unknown, _g: unknown, level: string) => [
  {
    cat: "x",
    wrong: `salah ${level}`,
    right: `benar ${level}`,
    why: "",
    opts: [`benar ${level}`, `salah ${level}`],
  },
]);
vi.mock("@/lib/helpers/review-quiz.helper", () => ({
  buildReviewQuiz: (...a: [unknown, unknown, string]) => build(...a),
}));
vi.mock("@/lib/helpers/speech.helper", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  speak: vi.fn(),
}));

const { default: ReviewQuiz } = await import("../ReviewQuiz");
const { useLevelStore } = await import("@/stores/useLevelStore");

// Ulang's quiz (nothing due): its questions follow the level, also when the
// level is changed while it is open (top bar), not only on a fresh visit.
describe("ReviewQuiz › level", () => {
  beforeEach(() => {
    build.mockClear();
    act(() => useLevelStore.setState({ level: "pre" }));
  });

  it("rebuilds the questions for a newly picked level", () => {
    const { container } = render(<ReviewQuiz />);
    expect(container.textContent).toContain("benar pre");
    act(() => useLevelStore.setState({ level: "beginner" }));
    expect(build).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.anything(),
      "beginner",
      expect.any(Number),
    );
    expect(container.textContent).toContain("benar beginner");
    expect(container.textContent).not.toContain("benar pre");
  });
});

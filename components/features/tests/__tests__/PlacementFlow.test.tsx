import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The flow between levels only: questions, scoring and the runner are fakes.
// `score` is what the next finished level scores.
const { score, getScore, listenItems, grammar } = vi.hoisted(() => {
  const s = { right: 9 };
  // Stable across renders, like the real hooks: both are effect deps.
  const items = () => Promise.resolve([]);
  const grammar = { gens: {}, error: false };
  return { score: s, getScore: () => s.right, listenItems: items, grammar };
});

vi.mock("../useTestContent", () => ({
  useGrammarGens: () => grammar,
  useListenItems: () => listenItems,
}));
vi.mock("@/lib/helpers/test-engine.helper", async (orig) => ({
  ...(await orig<object>()),
  placementQuestions: () => [{ id: "q" }],
  scoreSections: () => ({ vocab: { right: getScore(), total: 10 } }),
}));
vi.mock("../TestRunner", () => ({
  default: ({
    title,
    onDone,
  }: {
    title: string;
    onDone: (a: unknown[]) => void;
  }) => (
    <div>
      <span>{title}</span>
      <button type="button" onClick={() => onDone([])}>
        jawab semua
      </button>
    </div>
  ),
}));

const { default: PlacementFlow } = await import("../PlacementFlow");
const { useAccessStore } = await import("@/stores/useAccessStore");

const finishLevel = async (right: number) => {
  score.right = right;
  fireEvent.click(await screen.findByRole("button", { name: "jawab semua" }));
};

describe("PlacementFlow", () => {
  beforeEach(() => {
    useAccessStore.setState({
      session: {
        label: "T",
        role: "learner",
        menus: ["plan"],
        levels: ["beginner", "pre", "inter", "upper"],
        expiresAt: null,
      },
    } as never);
  });

  it("shows a passed level's score before the next level starts", async () => {
    render(<PlacementFlow onClose={() => {}} />);
    expect(
      await screen.findByText("Tes penempatan A1 · Beginner"),
    ).toBeInTheDocument();
    await finishLevel(9);

    expect(screen.getByText("Level A1 · Beginner lolos")).toBeInTheDocument();
    expect(screen.getByText("9/10 benar (90%)")).toBeInTheDocument();
    await act(async () =>
      fireEvent.click(
        screen.getByRole("button", { name: "Lanjut ke A2 · Pre-intermediate" }),
      ),
    );
    expect(
      await screen.findByText("Tes penempatan A2 · Pre-intermediate"),
    ).toBeInTheDocument();

    // Below 70%: the test ends, and every level tried is in the result.
    await finishLevel(5);
    expect(screen.getByText("Hasil tes penempatan")).toBeInTheDocument();
    expect(
      screen.getByText("A1 · Beginner: 9/10 benar (90%)"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("A2 · Pre-intermediate: 5/10 benar (50%)"),
    ).toBeInTheDocument();
  });

  it('"Lihat hasil sekarang" ends the test at the level just passed', async () => {
    render(<PlacementFlow onClose={() => {}} />);
    await finishLevel(8);
    fireEvent.click(
      screen.getByRole("button", { name: "Lihat hasil sekarang" }),
    );
    expect(screen.getByText("Hasil tes penempatan")).toBeInTheDocument();
    expect(
      screen.getByText("A1 · Beginner: 8/10 benar (80%)"),
    ).toBeInTheDocument();
  });
});

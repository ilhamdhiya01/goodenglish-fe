import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import Skeleton, { Bone } from "..";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const box = () => document.querySelector("[data-skeleton]")!;

it("says what is loading, and hides its blocks from screen readers", () => {
  render(
    <Skeleton label="Memuat bacaan…">
      <Bone className="h-4" />
    </Skeleton>,
  );
  expect(screen.getByRole("status").textContent).toBe("Memuat bacaan…");
  expect(document.querySelector(".bone")!.getAttribute("aria-hidden")).toBe(
    "true",
  );
});

it("waits before it shows, but not when it takes over from another", () => {
  const { rerender } = render(<Skeleton key="app">a</Skeleton>);
  expect(box().className).toContain("skeleton-wait");
  act(() => void vi.advanceTimersByTime(250));
  rerender(<Skeleton key="page">b</Skeleton>);
  expect(box().className).not.toContain("skeleton-wait");
});

it("waits again after one that never became visible", () => {
  const { rerender } = render(<Skeleton key="app">a</Skeleton>);
  act(() => void vi.advanceTimersByTime(100));
  rerender(<Skeleton key="page">b</Skeleton>);
  expect(box().className).toContain("skeleton-wait");
});

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useConfirmStore } from "@/stores/useConfirmStore";

import Sheet from "../Sheet";

type Unsaved = React.ComponentProps<typeof Sheet>["unsaved"];

const HEIGHT = 400;

const open = (unsaved?: Unsaved) => {
  const onClose = vi.fn();
  render(
    <Sheet label="Pilih minggu" onClose={onClose} unsaved={unsaved}>
      <button type="button">Minggu 1</button>
    </Sheet>,
  );
  const box = screen.getByRole("dialog");
  Object.defineProperty(box, "offsetHeight", { value: HEIGHT });
  return { onClose, box, body: box.lastElementChild as HTMLElement };
};

const at = (y: number, x = 100) => ({ touches: [{ clientX: x, clientY: y }] });

/** A slow pull of `dy` px, held still before the finger lifts. */
const pull = (el: Element, dy: number) => {
  fireEvent.touchStart(el, at(100));
  for (let i = 1; i <= 10; i++) {
    vi.advanceTimersByTime(40);
    fireEvent.touchMove(el, at(100 + (dy * i) / 10));
  }
  vi.advanceTimersByTime(80);
  fireEvent.touchMove(el, at(100 + dy));
  fireEvent.touchEnd(el);
  act(() => vi.advanceTimersByTime(400));
};

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ["setTimeout", "clearTimeout", "performance", "Date"],
  });
});
afterEach(() => {
  vi.useRealTimers();
  useConfirmStore.setState({ request: null });
});

describe("Sheet pulled down", () => {
  it("closes when pulled far by its title", () => {
    const { onClose } = open();
    pull(screen.getByText("Pilih minggu"), 200);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("goes back when pulled only a little", () => {
    const { onClose, box } = open();
    pull(screen.getByText("Pilih minggu"), 60);
    expect(onClose).not.toHaveBeenCalled();
    expect(box.style.transform).toBe("");
  });

  it("closes on a quick swipe", () => {
    const { onClose } = open();
    const title = screen.getByText("Pilih minggu");
    fireEvent.touchStart(title, at(100));
    for (const y of [120, 145, 170]) {
      vi.advanceTimersByTime(16);
      fireEvent.touchMove(title, at(y));
    }
    fireEvent.touchEnd(title);
    act(() => vi.advanceTimersByTime(400));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("is pulled by its content only from the very top", () => {
    const { onClose, body } = open();
    body.scrollTop = 50;
    pull(screen.getByText("Minggu 1"), 200);
    expect(onClose).not.toHaveBeenCalled();
    body.scrollTop = 0;
    pull(screen.getByText("Minggu 1"), 200);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("Sheet without a pull", () => {
  it("closes by a tap on the handle, outside, or Escape", () => {
    for (const close of [
      () => fireEvent.click(screen.getByRole("button", { name: "Tutup" })),
      () =>
        fireEvent.mouseDown(
          screen.getByRole("dialog").previousElementSibling as Element,
        ),
      () => fireEvent.keyDown(window, { key: "Escape" }),
    ]) {
      const { onClose } = open();
      close();
      act(() => vi.advanceTimersByTime(400));
      expect(onClose).toHaveBeenCalledTimes(1);
      cleanup();
    }
  });
});

describe("Sheet to type in", () => {
  const question = { title: "Buang perubahan?" };

  it("closes without a question while nothing changed, never by its content", () => {
    const { onClose } = open(null);
    pull(screen.getByText("Minggu 1"), 200);
    expect(onClose).not.toHaveBeenCalled();
    pull(screen.getByText("Pilih minggu"), 200);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(useConfirmStore.getState().request).toBeNull();
  });

  it("asks first when something changed", async () => {
    const { onClose, box } = open(question);
    pull(screen.getByText("Pilih minggu"), 200);
    expect(useConfirmStore.getState().request?.title).toBe(question.title);
    expect(box.style.transform).toBe("");

    await act(async () => useConfirmStore.getState().settle(false));
    act(() => vi.advanceTimersByTime(400));
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: "Escape" });
    await act(async () => useConfirmStore.getState().settle(true));
    act(() => vi.advanceTimersByTime(400));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

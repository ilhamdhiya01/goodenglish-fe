import {
  act,
  createEvent,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import React, { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import type { HasilHari, StatusLangkah } from "@/lib/rencana/evaluasi";

import PlanOrbit from "../PlanOrbit";

const step = (
  id: StatusLangkah["id"],
  judul: string,
  extra: Partial<StatusLangkah> = {},
): StatusLangkah => ({
  id,
  judul,
  isi: `Isi ${judul}`,
  tautan: `/${id}`,
  selesai: false,
  progres: null,
  ...extra,
});

const ulang = step("ulang", "Ulang", { selesai: true });
const kata = step("kata", "Kata", { progres: { n: 2, dari: 6 } });
const masuk = step("masuk", "Masuk", {
  alternatif: {
    judul: "Tidak ada bahan? Satu audio Menyimak",
    tautan: "/listening",
  },
});
const hari = {
  langkah: [ulang, kata, masuk],
  berikutnya: kata,
  selesai: 1,
  jumlah: 3,
} as unknown as HasilHari;

const Orbit = (p: {
  onOpen?: (l: StatusLangkah) => void;
  pakai?: React.ReactNode;
  h?: HasilHari;
  onSkip?: (l: StatusLangkah) => void;
}) => {
  const [cur, setCur] = useState<StatusLangkah["id"] | null>(null);
  return (
    <PlanOrbit
      hari={p.h ?? hari}
      current={cur}
      onPick={setCur}
      pakai={p.pakai}
      onOpen={p.onOpen ?? (() => {})}
      onSkip={p.onSkip ?? (() => {})}
    />
  );
};

describe("PlanOrbit", () => {
  it("puts the next step in front, with its progress and Buka", () => {
    const onOpen = vi.fn();
    render(<Orbit onOpen={onOpen} />);
    const group = screen.getByRole("radiogroup", { name: "Langkah hari ini" });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "Kata · 2/6" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(
      screen.getByRole("radio", { name: "Ulang, selesai" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Buka" }));
    expect(onOpen).toHaveBeenCalledWith(kata);
  });

  it("offers to skip a step only with the text the step gives", () => {
    const { unmount } = render(<Orbit />);
    expect(screen.queryByRole("button", { name: /lewati/ })).toBeNull();
    unmount();

    const onSkip = vi.fn();
    const penuh = { ...kata, lewati: "Antrean Ulang masih panjang · lewati" };
    render(
      <Orbit
        h={{ ...hari, langkah: [ulang, penuh, masuk], berikutnya: penuh }}
        onSkip={onSkip}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: penuh.lewati }));
    expect(onSkip).toHaveBeenCalledWith(penuh);
  });

  it("the arrows turn to another step; a done step says Selesai", () => {
    render(<Orbit />);
    fireEvent.click(screen.getByRole("button", { name: "Langkah berikutnya" }));
    expect(screen.getByRole("radio", { name: "Masuk" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(
      screen.getByRole("link", {
        name: "Tidak ada bahan? Satu audio Menyimak →",
      }),
    ).toHaveAttribute("href", "/listening");
    fireEvent.click(screen.getByRole("radio", { name: "Ulang, selesai" }));
    expect(screen.getByText("Selesai")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Buka" })).toBeNull();
  });

  // Drags the ring by dx, dy px. 3 steps on a 300px oval: one step ≈ 314px.
  const drag = (dx: number, dy = 0) => {
    const ring = screen.getByRole("radiogroup");
    ring.setPointerCapture = vi.fn();
    Object.defineProperty(ring, "offsetWidth", {
      value: 300,
      configurable: true,
    });
    const at = (clientX: number, clientY: number) => ({
      pointerId: 1,
      isPrimary: true,
      button: 0,
      clientX,
      clientY,
    });
    const x = 500 + Math.sign(dx) * 10;
    fireEvent.pointerDown(ring, at(500, 100));
    fireEvent.pointerMove(ring, at(x, 100 + dy));
    fireEvent.pointerMove(ring, at(x + dx, 100 + dy));
    fireEvent.pointerUp(ring, at(x + dx, 100 + dy));
  };

  it.each([
    ["to the left: the next step", -200, 0, "Masuk"],
    ["to the right: the one before", 200, 0, "Ulang, selesai"],
    ["a short swipe is enough", -50, 0, "Masuk"],
    ["a nudge falls back", -30, 0, "Kata · 2/6"],
    ["two steps far", -600, 0, "Ulang, selesai"],
    ["up or down is a page scroll", -20, 200, "Kata · 2/6"],
  ])("dragging the ring %s", (_, dx, dy, front) => {
    render(<Orbit />);
    drag(dx, dy);
    expect(screen.getByRole("radio", { name: front })).toBeChecked();
  });

  it("swipes in a row, before the turn ends, each go one further", () => {
    render(<Orbit />);
    drag(-50);
    drag(-50);
    expect(screen.getByRole("radio", { name: "Ulang, selesai" })).toBeChecked();
    drag(50);
    expect(screen.getByRole("radio", { name: "Masuk" })).toBeChecked();
  });

  it.each([
    ["a moving finger: the ring goes on at its speed", 0, true],
    ["a finger held still: it starts from rest", 200, false],
  ])("on release, %s", (_, held, moves) => {
    vi.useFakeTimers({
      toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"],
    });
    try {
      render(<Orbit />);
      act(() => vi.advanceTimersByTime(2000));
      const ring = screen.getByRole("radiogroup");
      ring.setPointerCapture = vi.fn();
      Object.defineProperty(ring, "offsetWidth", { value: 300 });
      const send = (
        type: "pointerDown" | "pointerMove" | "pointerUp",
        clientX: number,
        t: number,
      ) => {
        const e = createEvent[type](ring, {
          pointerId: 1,
          isPrimary: true,
          button: 0,
          clientX,
          clientY: 100,
        });
        Object.defineProperty(e, "timeStamp", { value: t });
        fireEvent(ring, e);
      };
      send("pointerDown", 500, 0);
      for (let i = 1; i <= 6; i++) send("pointerMove", 500 - i * 15, i * 16);
      send("pointerUp", 410, 6 * 16 + held);
      const ball = screen.getByRole("radio", { name: "Masuk" });
      const left = () => parseFloat(ball.style.left);
      const was = left();
      act(() => vi.advanceTimersByTime(64));
      expect(Math.abs(left() - was) > 2).toBe(moves);
      act(() => vi.advanceTimersByTime(1000));
      expect(ball).toBeChecked();
    } finally {
      vi.useRealTimers();
    }
  });

  it("a press that leaves the ring doesn't turn it when the mouse is back", () => {
    render(<Orbit />);
    const ring = screen.getByRole("radiogroup");
    ring.setPointerCapture = vi.fn();
    const p = { pointerId: 1, isPrimary: true, button: 0, clientY: 100 };
    fireEvent.pointerDown(ring, { ...p, clientX: 500 });
    fireEvent.pointerLeave(ring, { ...p, clientX: 500 });
    fireEvent.pointerMove(ring, { ...p, clientX: 300 });
    expect(ring.setPointerCapture).not.toHaveBeenCalled();
  });

  it("the sentence step shows its form in place of Buka", () => {
    const pakai = step("pakai", "Pakai", { aksi: "pakai_kalimat" });
    const h = {
      langkah: [ulang, kata, pakai],
      berikutnya: kata,
    } as unknown as HasilHari;
    render(<Orbit h={h} pakai={<div>Formulir kalimat</div>} />);
    expect(screen.queryByText("Formulir kalimat")).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Pakai" }));
    expect(screen.getByText("Formulir kalimat")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Buka" })).toBeNull();
  });

  it("the ‹ › buttons are chevron icons, named by their label", () => {
    render(<Orbit />);
    for (const name of ["Langkah sebelumnya", "Langkah berikutnya"]) {
      const b = screen.getByRole("button", { name });
      expect(b.querySelector("svg")).not.toBeNull();
      expect(b.textContent).toBe("");
    }
  });
});

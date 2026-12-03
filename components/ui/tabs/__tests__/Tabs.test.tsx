import { fireEvent, render, screen } from "@testing-library/react";
import React, { useState } from "react";
import { describe, expect, it } from "vitest";

import Tabs from "../Tabs";

const ITEMS = [
  { id: "a", label: "Arti" },
  { id: "b", label: "Kalimat" },
  { id: "c", label: "Bentuk" },
] as const;

const Harness = () => {
  const [v, setV] = useState<"a" | "b" | "c">("a");
  return <Tabs label="Bagian" items={ITEMS} value={v} onChange={setV} />;
};

describe("Tabs", () => {
  it("marks the picked tab and keeps one tab stop", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("tab", { name: "Kalimat" }));
    const tab = screen.getByRole("tab", { name: "Kalimat" });
    expect(tab).toHaveAttribute("aria-selected", "true");
    expect(tab).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: "Arti" })).toHaveAttribute(
      "tabindex",
      "-1",
    );
  });

  it("arrow keys pick the next tab, wrapping around, and move focus", () => {
    render(<Harness />);
    const list = screen.getByRole("tablist", { name: "Bagian" });
    fireEvent.keyDown(list, { key: "ArrowLeft" });
    const last = screen.getByRole("tab", { name: "Bentuk" });
    expect(last).toHaveAttribute("aria-selected", "true");
    expect(last).toHaveFocus();
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Arti" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import React, { useState } from "react";
import { describe, expect, it } from "vitest";

import LineTabs from "../LineTabs";

const ITEMS = [
  { id: "a", label: "Baca" },
  { id: "b", label: "Kuis" },
  { id: "c", label: "Punyaku" },
] as const;

const Harness = () => {
  const [v, setV] = useState<"a" | "b" | "c">("a");
  return (
    <LineTabs
      label="Bagian"
      items={ITEMS}
      value={v}
      onChange={setV}
      aside={<span>10 kalimat per set</span>}
    />
  );
};

describe("LineTabs", () => {
  it("as tabs: marks the picked one, arrows move and pick", () => {
    render(<Harness />);
    const list = screen.getByRole("tablist", { name: "Bagian" });
    expect(screen.getByRole("tab", { name: "Baca" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.click(screen.getByRole("tab", { name: "Kuis" }));
    expect(screen.getByRole("tab", { name: "Kuis" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Punyaku" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("10 kalimat per set")).toBeInTheDocument();
  });

  it("as links: a navigation whose current page is marked", () => {
    render(
      <LineTabs
        label="Bagian Menyimak"
        items={[
          { id: "dikte", label: "Dikte", href: "/listening/dikte" },
          { id: "dengar", label: "Dengar & jawab", href: "/listening/dengar" },
        ]}
        value="dikte"
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Bagian Menyimak" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dikte" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.getByRole("link", { name: "Dengar & jawab" }),
    ).not.toHaveAttribute("aria-current");
  });
});

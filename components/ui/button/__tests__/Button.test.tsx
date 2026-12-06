import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";

import Button from "../Button";

// Terang on wider screens: the main buttons are ink (as in the Claude-like
// mock); "cta" keeps the accent for the page's one call to action. Phones
// and the other themes are not touched (md: + flat: = Terang ≥700px).
describe("Button", () => {
  it("main buttons turn ink in Terang on wider screens", () => {
    render(<Button variant="green">Lanjut</Button>);
    const cls = screen.getByRole("button", { name: "Lanjut" }).className;
    expect(cls).toContain("bg-accent");
    expect(cls).toContain("md:flat:enabled:bg-ink");
  });

  it("the page's call to action keeps the accent", () => {
    render(<Button variant="cta">Lanjut: Ulang →</Button>);
    const cls = screen.getByRole("button", {
      name: "Lanjut: Ulang →",
    }).className;
    expect(cls).toContain("bg-accent");
    expect(cls).not.toContain("bg-ink");
  });

  it("hovering a disabled ink button keeps it disabled-looking", () => {
    render(
      <Button variant="green" disabled>
        Cek
      </Button>,
    );
    const cls = screen.getByRole("button", { name: "Cek" }).className;
    // The ink hover only for a button that can be pressed.
    expect(cls).not.toMatch(/(^| )md:flat:(hover:)?bg-ink/);
    expect(cls).toContain("md:flat:enabled:hover:bg-ink-2");
  });
});

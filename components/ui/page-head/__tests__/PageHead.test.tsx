import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";

import PageHead from "../PageHead";

describe("PageHead", () => {
  it("shows the title as the page heading, the line under it and the actions", () => {
    render(
      <PageHead
        eyebrow="Senin · Minggu 1"
        title="Kenalan & rutinitas harian"
        lead="6 langkah, 25 menit hari ini."
        actions={<button type="button">Lanjut</button>}
      />,
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Kenalan & rutinitas harian",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Senin · Minggu 1")).toBeInTheDocument();
    expect(
      screen.getByText("6 langkah, 25 menit hari ini."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Lanjut" })).toBeInTheDocument();
  });

  it("leaves out what it isn't given", () => {
    const { container } = render(<PageHead title="Bacaan" />);
    expect(container.querySelectorAll("p")).toHaveLength(0);
  });
});

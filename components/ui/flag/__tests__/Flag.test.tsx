import { render } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";

import Flag from "../Flag";

describe("Flag", () => {
  it("is decoration with the country's colours", () => {
    const { container } = render(
      <>
        <Flag code="gb" />
        <Flag code="id" />
      </>,
    );
    const svgs = container.querySelectorAll("svg");
    expect(svgs).toHaveLength(2);
    svgs.forEach((s) => expect(s).toHaveAttribute("aria-hidden", "true"));
    expect(svgs[0].innerHTML).toContain("#012169");
    expect(svgs[1].innerHTML).toContain("#ce1126");
  });

  it("gives each Union Jack its own clip id", () => {
    const { container } = render(
      <>
        <Flag code="gb" />
        <Flag code="gb" />
      </>,
    );
    const ids = [...container.querySelectorAll("clipPath")].map((c) => c.id);
    expect(new Set(ids).size).toBe(2);
  });
});

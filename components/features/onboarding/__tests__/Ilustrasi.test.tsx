import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Ilustrasi, type NamaIlustrasi } from "../Ilustrasi";

const NAMA: NamaIlustrasi[] = [
  "harian",
  "kerja",
  "luar-negeri",
  "baru",
  "tahu",
  "tes",
  "d15",
  "d25",
  "d40",
];

describe("Ilustrasi", () => {
  it.each(NAMA)("%s: one hidden svg with shapes", (nama) => {
    const { container } = render(<Ilustrasi nama={nama} />);
    const svg = container.querySelectorAll("svg");
    expect(svg).toHaveLength(1);
    expect(svg[0].getAttribute("aria-hidden")).toBe("true");
    expect(svg[0].childElementCount).toBeGreaterThan(2);
  });

  it("the ring's arc follows the minutes", () => {
    const dash = (n: NamaIlustrasi) =>
      render(<Ilustrasi nama={n} />)
        .container.querySelector("[stroke-dasharray]")
        ?.getAttribute("stroke-dasharray");
    expect(dash("d15")).toBe("42.4 200");
    expect(dash("d40")).toBe("113.1 200");
  });
});

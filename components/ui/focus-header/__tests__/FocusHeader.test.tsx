import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import FocusHeader from "../FocusHeader";

describe("FocusHeader", () => {
  it("shows the title and goes back", () => {
    const onBack = vi.fn();
    render(<FocusHeader title="Kata bantu · Set 1" onBack={onBack} />);
    expect(
      screen.getByRole("heading", { name: "Kata bantu · Set 1" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Kembali" }));
    expect(onBack).toHaveBeenCalledOnce();
  });

  it("marks the page as a focus screen (globals.css hides the bars)", () => {
    const { container } = render(<FocusHeader title="Tes" onBack={() => {}} />);
    expect(container.querySelector("[data-focus-screen]")).not.toBeNull();
  });
});

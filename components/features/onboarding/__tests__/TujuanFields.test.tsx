import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { usePlanStore } from "@/stores/usePlanStore";

import TujuanFields from "../TujuanFields";

describe("TujuanFields", () => {
  beforeEach(() => usePlanStore.setState({ plan: { durasi: 15 } }));

  it("saves the new goal only on Simpan, keeping the rest of the plan", () => {
    const onDone = vi.fn();
    render(<TujuanFields onDone={onDone} />);
    // No goal yet = Sehari-hari, already picked.
    expect(screen.getByRole("button", { name: /Sehari-hari/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    const save = screen.getByRole("button", { name: "Simpan tujuan" });
    expect(save).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Untuk kerja/ }));
    expect(screen.getByText("Untuk kerja", { selector: "b" })).toBeVisible();
    expect(usePlanStore.getState().plan.tujuan).toBeUndefined();
    fireEvent.click(save);

    expect(usePlanStore.getState().plan).toEqual({
      durasi: 15,
      tujuan: "kerja",
    });
    expect(onDone).toHaveBeenCalled();
  });
});

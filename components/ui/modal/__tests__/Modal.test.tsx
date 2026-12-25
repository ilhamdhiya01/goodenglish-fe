import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Modal from "../Modal";

const open = () => {
  const onClose = vi.fn();
  const view = render(
    <Modal label="Ubah token" onClose={onClose}>
      <input aria-label="Nama" />
    </Modal>,
  );
  return { onClose, ...view };
};

describe("Modal", () => {
  it("closes on Escape and locks page scroll while open", () => {
    const { onClose, unmount } = open();
    expect(screen.getByRole("dialog", { name: "Ubah token" })).toBeTruthy();
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);

    unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("closes on a click outside the box", () => {
    const { onClose } = open();
    fireEvent.mouseDown(screen.getByRole("dialog").parentElement!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not close when clicking inside the dialog", () => {
    const { onClose } = open();
    fireEvent.mouseDown(screen.getByLabelText("Nama"));
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe("Modal over another Modal", () => {
  it("only the one on top listens to Escape and Tab", () => {
    const below = vi.fn();
    const above = vi.fn();
    const Both = ({ two, onBelow }: { two: boolean; onBelow: () => void }) => (
      <>
        <Modal label="Bawah" onClose={onBelow}>
          <button type="button">Simpan</button>
        </Modal>
        {two && (
          <Modal label="Atas" onClose={above}>
            <button type="button">Batal</button>
            <button type="button">Lanjut</button>
          </Modal>
        )}
      </>
    );
    const { rerender } = render(<Both two onBelow={below} />);
    // A new handler for the box below doesn't put it on top.
    rerender(<Both two onBelow={() => below()} />);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(above).toHaveBeenCalledTimes(1);
    expect(below).not.toHaveBeenCalled();

    screen.getByRole("button", { name: "Lanjut" }).focus();
    fireEvent.keyDown(window, { key: "Tab" });
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Batal" }),
    );

    // The top one gone: the keyboard is the lower one's again, with its
    // latest handler.
    const latest = vi.fn();
    rerender(<Both two={false} onBelow={latest} />);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(latest).toHaveBeenCalledTimes(1);
    expect(below).not.toHaveBeenCalled();
  });
});

describe("Modal focus trap", () => {
  it("keeps Tab inside the dialog and moves focus back on close", () => {
    const outside = document.createElement("button");
    document.body.appendChild(outside);
    outside.focus();

    const { unmount } = render(
      <Modal label="Tes" onClose={() => {}}>
        <button type="button">Satu</button>
        <button type="button">Dua</button>
      </Modal>,
    );
    const [one, two] = screen.getAllByRole("button", { name: /Satu|Dua/ });

    two.focus();
    fireEvent.keyDown(window, { key: "Tab" });
    expect(document.activeElement).toBe(one);

    fireEvent.keyDown(window, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(two);

    unmount();
    expect(document.activeElement).toBe(outside);
    outside.remove();
  });
});

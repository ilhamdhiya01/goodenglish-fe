import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import DialogPrivasi from "../DialogPrivasi";
import Harga from "../Harga";
import IsiPrivasi from "../IsiPrivasi";
import Penutup from "../Penutup";
import Tanya from "../Tanya";

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  // jsdom belum punya showModal dan close.
  HTMLDialogElement.prototype.showModal = vi.fn(function (
    this: HTMLDialogElement,
  ) {
    this.open = true;
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  });
});

describe("simulasi mati", () => {
  it("harga, tanya jawab, menu, catatan merek, dan rekaman Speaking tidak menyebutnya", () => {
    const { container } = render(
      <>
        <Harga simulasi={false} />
        <Tanya simulasi={false} />
        <Penutup simulasi={false} />
        <IsiPrivasi simulasi={false} penanggung="" />
      </>,
    );
    expect(container).not.toHaveTextContent(
      /simulasi|TOEFL|4\.000|Penanggung/i,
    );
  });
});

describe("Privasi", () => {
  it("terbuka dari tautan dan dari alamatnya, lalu alamatnya dibersihkan", () => {
    window.history.replaceState(null, "", "/?a=1#privasi");
    render(
      <>
        <Penutup simulasi />
        <DialogPrivasi>isi</DialogPrivasi>
      </>,
    );
    const tutup = () =>
      fireEvent.click(screen.getByRole("button", { name: "Tutup" }));
    expect(screen.getByRole("dialog", { name: "Privasi" })).toBeTruthy();
    tutup();
    expect(window.location.hash).toBe("");
    expect(window.location.search).toBe("?a=1");
    fireEvent.click(screen.getByRole("link", { name: "Privasi" }));
    expect(window.location.hash).toBe("#privasi");
    expect(screen.getByRole("dialog", { name: "Privasi" })).toBeTruthy();
  });
});

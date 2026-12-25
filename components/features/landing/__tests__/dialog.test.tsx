import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import DialogPrivasi from "../DialogPrivasi";
import DialogWa from "../DialogWa";
import IsiPrivasi from "../IsiPrivasi";
import Penutup from "../Penutup";
import { useLandingStore } from "../useLandingStore";

const AWAL = useLandingStore.getState();

beforeEach(() => {
  useLandingStore.setState(AWAL, true);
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

describe("Minta akses", () => {
  it("tanpa nomor: pesannya dibuka, disalin, dan mengikuti pilihan", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(
      <>
        <Penutup wa="" simulasi />
        <DialogWa />
      </>,
    );
    expect(screen.queryByText(/WhatsApp admin/)).toBeNull();
    act(() => useLandingStore.setState({ tujuan: 1, menit: 40 }));
    fireEvent.click(screen.getByRole("button", { name: /Minta akses/ }));
    const dialog = screen.getByRole("dialog", { name: "Pesan untuk admin" });
    expect(dialog).toHaveTextContent(
      "Tujuan belajarku: untuk kerja. Waktu belajar: 40 menit sehari.",
    );
    fireEvent.click(screen.getByRole("button", { name: "Salin pesan" }));
    expect(
      await screen.findByRole("button", { name: "Tersalin" }),
    ).toBeTruthy();
    expect(writeText.mock.calls[0][0]).toContain("40 menit");
    fireEvent.click(screen.getByRole("button", { name: "Tutup" }));
    expect(useLandingStore.getState().waTerbuka).toBe(false);
    vi.unstubAllGlobals();
  });

  it("dengan nomor: langsung ke WhatsApp, membawa pesannya", () => {
    render(<Penutup wa="620000000000" simulasi />);
    const url = new URL(
      screen
        .getByRole("link", { name: /Minta akses/ })
        .getAttribute("href") as string,
    );
    expect(url.origin + url.pathname).toBe("https://wa.me/620000000000");
    expect(url.searchParams.get("text")).toContain("sehari-hari");
    expect(screen.getByText("WhatsApp admin: +620000000000")).toBeTruthy();
  });
});

describe("simulasi mati", () => {
  it("menu, catatan merek, dan rekaman Speaking tidak disebut", () => {
    const { container } = render(
      <>
        <Penutup wa="" simulasi={false} />
        <IsiPrivasi simulasi={false} penanggung="" />
      </>,
    );
    expect(container).not.toHaveTextContent(/simulasi|TOEFL|Penanggung/i);
  });
});

describe("Privasi", () => {
  it("terbuka dari tautan dan dari alamatnya, lalu alamatnya dibersihkan", () => {
    window.history.replaceState(null, "", "/?a=1#privasi");
    render(
      <>
        <Penutup wa="" simulasi />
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

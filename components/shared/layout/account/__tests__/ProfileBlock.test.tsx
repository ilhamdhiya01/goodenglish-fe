import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { SessionData } from "@/lib/types/session.types";

let session: Partial<SessionData> | undefined;
vi.mock("@/lib/hooks/auth/useSession", () => ({
  useSession: () => ({ session }),
}));

const { today } = await import("@/lib/helpers/storage.helper");
const { usePlanStore } = await import("@/stores/usePlanStore");
const { useLevelStore } = await import("@/stores/useLevelStore");
const { default: ProfileBlock } = await import("../ProfileBlock");

const done = { v2: true, s: true };
const T = today();

describe("ProfileBlock", () => {
  beforeEach(() => {
    session = {
      label: "budi santoso",
      expiresAt: null,
    };
    useLevelStore.setState({ level: "pre", week: 1 });
    usePlanStore.setState({ plan: {} });
  });

  it("shows name and level · week; no token line when it lasts", () => {
    render(<ProfileBlock variant="side" />);
    expect(screen.getByText("budi santoso")).toBeTruthy();
    expect(screen.getByText("B")).toBeTruthy();
    expect(screen.getByText(/· M1$/)).toBeTruthy();
    expect(screen.queryByText(/Token/)).toBeNull();
  });

  it("phone: Minggu; token end date only within 14 days", () => {
    const soon = new Date((T + 10) * 86_400_000).toISOString();
    session = { label: "Sari", expiresAt: soon };
    const { unmount } = render(<ProfileBlock variant="phone" />);
    expect(screen.getByText(/· Minggu 1$/)).toBeTruthy();
    expect(screen.getByText(/^Token habis /)).toBeTruthy();
    unmount();
    session = { label: "Sari", expiresAt: "2099-03-31T00:00:00.000Z" };
    render(<ProfileBlock variant="phone" />);
    expect(screen.queryByText(/Token/)).toBeNull();
  });

  it("free trial: its last day, not the midnight it ends at", () => {
    // 00.00 WIB, two days from now.
    const end = new Date((T + 2) * 86_400_000 - 7 * 3_600_000).toISOString();
    session = {
      label: "Rani",
      expiresAt: end,
      trial: { startedAt: end, ended: false, keptUntil: end },
    };
    render(<ProfileBlock variant="side" />);
    const last = new Date((T + 1) * 86_400_000).getUTCDate();
    expect(screen.getByText(new RegExp(`^Coba sampai ${last} `))).toBeTruthy();
    expect(screen.queryByText(/Token/)).toBeNull();
  });

  it("lit badge when today is done; hidden at streak 0", () => {
    const { unmount } = render(<ProfileBlock variant="side" />);
    expect(screen.queryByRole("img")).toBeNull();
    unmount();
    usePlanStore.setState({
      plan: { days: { [T]: done, [T - 1]: done } } as never,
    });
    const { container } = render(<ProfileBlock variant="side" />);
    expect(screen.getByRole("img", { name: "2 hari beruntun" })).toBeTruthy();
    expect(container.querySelector(".flame-ember")).toBeTruthy();
  });

  it("grey, still flame when today is not done yet", () => {
    usePlanStore.setState({ plan: { days: { [T - 1]: done } } as never });
    const { container } = render(<ProfileBlock variant="side" />);
    expect(screen.getByRole("img", { name: "1 hari beruntun" })).toBeTruthy();
    expect(container.querySelector(".flame-ember")).toBeNull();
  });

  it("linked Google account: its photo; the initial if it fails to load", () => {
    session = {
      label: "budi santoso",
      expiresAt: null,
      googlePicture: "https://lh3.googleusercontent.com/a/budi",
    };
    const { container } = render(<ProfileBlock variant="side" />);
    const img = container.querySelector("img")!;
    expect(img.getAttribute("src")).toBe(session.googlePicture);
    expect(screen.queryByText("B")).toBeNull();
    fireEvent.error(img);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("B")).toBeTruthy();
  });
});

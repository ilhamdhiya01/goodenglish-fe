import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/features/tests/PlacementFlow", () => ({
  default: ({
    onClose,
    onDone,
  }: {
    onClose: () => void;
    onDone: () => void;
  }) => (
    <div>
      <button type="button" onClick={onDone}>
        tes selesai
      </button>
      <button type="button" onClick={onClose}>
        tes keluar
      </button>
    </div>
  ),
}));

const { default: Pembuka } = await import("../Pembuka");
const { useAccessStore } = await import("@/stores/useAccessStore");
const { useExamStore } = await import("@/stores/useExamStore");
const { useLevelStore } = await import("@/stores/useLevelStore");
const { usePlanStore } = await import("@/stores/usePlanStore");

const click = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("Pembuka", () => {
  const onClose = vi.fn();
  beforeEach(() => {
    localStorage.clear();
    onClose.mockClear();
    useAccessStore.setState({
      session: { levels: ["pre", "inter"] },
    } as never);
    useExamStore.setState({ placement: undefined, base: undefined } as never);
    usePlanStore.setState({ plan: {} });
    useLevelStore.setState({ level: "pre", week: 5 });
  });

  it("skipping at once keeps Sehari-hari and the current level", () => {
    render(<Pembuka onClose={onClose} />);
    expect(screen.getByRole("button", { name: /Lanjut/ })).toBeDisabled();
    click("Lewati sisanya");

    expect(usePlanStore.getState().plan).toEqual({ tujuan: "harian" });
    expect(useExamStore.getState().placement?.status).toBe("skipped");
    expect(useExamStore.getState().base).toBe("pre");
    expect(onClose).toHaveBeenCalled();
  });

  it("a finished public level test preselects its lower level", () => {
    localStorage.setItem(
      "ge-tes-level",
      JSON.stringify({ hasil: { jelas: true, bawah: 2, atas: 3 } }),
    );
    render(<Pembuka onClose={onClose} />);
    click(/Untuk kerja/);
    click(/Lanjut/);
    expect(screen.getByText("B1–B2")).toBeInTheDocument();
    expect(screen.getByText(/B1 sudah kupilihkan/)).toBeInTheDocument();
    click(/Lanjut/);
    click(/Mulai belajar/);
    expect(useLevelStore.getState().level).toBe("inter");
  });

  it("a level the token can't open is not suggested", () => {
    localStorage.setItem(
      "ge-tes-level",
      JSON.stringify({ hasil: { jelas: true, bawah: 0, atas: 1 } }),
    );
    render(<Pembuka onClose={onClose} />);
    click(/Untuk kerja/);
    click(/Lanjut/);
    expect(
      screen.getByText("Sekarang, kamu mulai dari level mana?"),
    ).toBeInTheDocument();
  });

  it("goal, own level and daily time are all saved", () => {
    render(<Pembuka onClose={onClose} />);
    click(/Untuk kerja/);
    click(/Lanjut/);
    click(/Aku sudah tahu levelku/);
    // Only the token's levels are offered.
    expect(screen.queryByRole("button", { name: /Beginner/ })).toBeNull();
    expect(screen.getByRole("button", { name: /Lanjut/ })).toBeDisabled();
    click(/^B1 · Intermediate/);
    click(/Lanjut/);
    click(/40 menit/);
    click(/Mulai belajar/);

    expect(usePlanStore.getState().plan).toEqual({
      tujuan: "kerja",
      durasi: 40,
    });
    expect(useLevelStore.getState()).toMatchObject({ level: "inter", week: 1 });
    expect(useExamStore.getState().base).toBe("inter");
    expect(useExamStore.getState().placement?.status).toBe("skipped");
    expect(onClose).toHaveBeenCalled();
  });

  it("brand new: straight to Pemula week 1, no test", () => {
    useAccessStore.setState({
      session: { levels: ["beginner", "pre"] },
    } as never);
    render(<Pembuka onClose={onClose} />);
    click(/Sehari-hari/);
    click(/Lanjut/);
    click(/Baru banget mulai/);
    click(/Lanjut/);
    click(/Mulai belajar/);

    expect(useLevelStore.getState()).toMatchObject({
      level: "beginner",
      week: 1,
    });
    expect(useExamStore.getState().base).toBe("beginner");
    expect(useExamStore.getState().placement?.status).toBe("skipped");
  });

  it("brand new is not offered when the token has no Pemula", () => {
    render(<Pembuka onClose={onClose} />);
    click(/Untuk kerja/);
    click(/Lanjut/);
    expect(
      screen.queryByRole("button", { name: /Baru banget mulai/ }),
    ).toBeNull();
  });

  it("the placement test goes on to step 3; leaving it returns to step 2", () => {
    render(<Pembuka onClose={onClose} />);
    click(/Sehari-hari/);
    click(/Lanjut/);
    click(/Aku nggak yakin/);
    click(/Mulai tes/);
    click("tes keluar");
    expect(screen.getByText("2 / 3 · Level")).toBeInTheDocument();

    click(/Mulai tes/);
    click("tes selesai");
    expect(screen.getByText("3 / 3 · Target harian")).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });
});

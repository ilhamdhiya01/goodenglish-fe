import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// What is being spoken / prepared right now is set by the test.
const h = vi.hoisted(() => ({
  speaking: "",
  preparing: "",
  speak: vi.fn(),
}));
vi.mock("@/lib/hooks/useSpeaking", () => ({
  useSpeaking: (t?: string) => !!t && t === h.speaking,
  usePreparing: (t?: string) => !!t && t === h.preparing,
}));
vi.mock("@/lib/helpers/speech.helper", () => ({ speak: h.speak }));

const { default: SpeakButton } = await import("../SpeakButton");

const button = () => screen.getByRole("button", { name: "Dengarkan" });

describe("SpeakButton", () => {
  beforeEach(() => {
    h.speaking = "";
    h.preparing = "";
    h.speak.mockClear();
  });

  it.each([
    ["sm", "28px"],
    ["md", "36px"],
    ["lg", "44px"],
    ["inline", "20px"],
  ] as const)("size %s is a %s circle", (size, px) => {
    render(<SpeakButton text="Hi." size={size} />);
    expect(button().style.width).toBe(px);
    expect(button().style.height).toBe(px);
  });

  it("is the medium size by default and always has its circle", () => {
    render(<SpeakButton text="Hi." />);
    expect(button().style.width).toBe("36px");
    expect(button().className).toContain("bg-speak");
    // The circle used to disappear on phones in Terang.
    expect(button().className).not.toContain("flat:bg-transparent");
  });

  it("speaks its text when pressed", () => {
    render(<SpeakButton text="Hi." />);
    fireEvent.click(button());
    expect(h.speak).toHaveBeenCalledWith("Hi.");
  });

  it("fades and blinks while its sound is being prepared", () => {
    h.preparing = "Hi.";
    render(<SpeakButton text="Hi." />);
    expect(button().getAttribute("data-state")).toBe("preparing");
    expect(button().getAttribute("aria-busy")).toBe("true");
  });

  it("fills and moves its sound waves while playing", () => {
    h.speaking = "Hi.";
    render(<SpeakButton text="Hi." />);
    expect(button().getAttribute("data-state")).toBe("playing");
    expect(button().querySelector("[data-wave]")).toBeTruthy();
  });

  it("is idle otherwise, with still waves", () => {
    h.speaking = "Something else.";
    render(<SpeakButton text="Hi." />);
    expect(button().getAttribute("data-state")).toBe("idle");
    expect(button().querySelector("[data-wave]")).toBeNull();
  });

  // Buttons with their own onClick (a speed, a second voice, joined forms)
  // used to show nothing while their text played.
  it("shows the same states for an onClick button that names what it speaks", () => {
    h.speaking = "go, went, gone";
    const onClick = vi.fn();
    render(<SpeakButton onClick={onClick} speaks="go, went, gone" />);
    expect(button().getAttribute("data-state")).toBe("playing");
    fireEvent.click(button());
    expect(onClick).toHaveBeenCalled();
    expect(h.speak).not.toHaveBeenCalled();
  });

  it("nested: a span with the button role, and the click stays inside", () => {
    h.speaking = "Hi.";
    const parent = vi.fn();
    render(
      <div onClick={parent}>
        <SpeakButton nested text="Hi." size="sm" />
      </div>,
    );
    const b = button();
    expect(b.tagName).toBe("SPAN");
    expect(b.getAttribute("data-state")).toBe("playing");
    fireEvent.click(b);
    expect(h.speak).toHaveBeenCalledWith("Hi.");
    expect(parent).not.toHaveBeenCalled();
  });
});

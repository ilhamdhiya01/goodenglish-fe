import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The panel's own behaviour only: the data hooks are stubbed.
const { ask, openSaved, removeSaved, older, conversations } = vi.hoisted(
  () => ({
    ask: vi.fn(),
    older: vi.fn(() => Promise.resolve()),
    openSaved: vi.fn(() => Promise.resolve()),
    removeSaved: vi.fn(() => Promise.resolve()),
    conversations: [
      {
        id: "c1",
        title: "Apa itu lesson?",
        updatedAt: "2026-11-14T06:00:00.000Z",
        messageCount: 2,
      },
    ],
  }),
);
vi.mock("@/lib/hooks/ai/useAiChat", () => ({
  MAX_QUESTION: 1000,
  stopAiAnswer: vi.fn(),
  useAiChat: () => ({ ask }),
  useAiUsage: () => undefined,
  // Stable functions, like the real useCallback ones.
  useAiConversationActions: () => ({
    open: openSaved,
    remove: removeSaved,
    older,
  }),
  useAiConversations: () => ({
    data: conversations,
    isLoading: false,
    isError: false,
  }),
}));
vi.mock("@/lib/hooks/ai/useAiSuggestions", () => ({
  useAiSuggestions: () => ["Saran satu", "Saran dua"],
}));

const { default: AiChat } = await import("../AiChat");
const { useAiChatStore } = await import("@/stores/useAiChatStore");
const { useConfirmStore } = await import("@/stores/useConfirmStore");

const openPanel = () => {
  render(
    <>
      <button type="button">Tombol di halaman</button>
      <AiChat />
    </>,
  );
  act(() => useAiChatStore.getState().setOpen(true));
};

describe("AiChat panel", () => {
  beforeEach(() => {
    ask.mockClear();
    openSaved.mockClear();
    removeSaved.mockClear();
    older.mockClear();
    localStorage.clear();
    useAiChatStore.setState({
      open: false,
      view: "chat",
      conversationId: null,
      messages: [],
      hasMore: false,
      pending: null,
    });
  });

  it("offers older messages only when the saved thread has them", () => {
    openPanel();
    act(() =>
      useAiChatStore
        .getState()
        .load("c1", [{ id: "m9", role: "user", text: "Halo" }], false),
    );
    expect(
      screen.queryByRole("button", { name: "Tampilkan pesan sebelumnya" }),
    ).toBeNull();

    act(() =>
      useAiChatStore
        .getState()
        .load("c1", [{ id: "m9", role: "user", text: "Halo" }], true),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tampilkan pesan sebelumnya" }),
    );
    expect(older).toHaveBeenCalledTimes(1);
  });

  it("closes when pressing anywhere outside it", () => {
    openPanel();
    expect(screen.getByRole("dialog", { name: "Tanya AI" })).toBeTruthy();

    fireEvent.pointerDown(screen.getByText("Tombol di halaman"));
    expect(useAiChatStore.getState().open).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("docked in the right panel: shows without being opened; a press outside or Escape leaves it", () => {
    render(
      <>
        <button type="button">Tombol di halaman</button>
        <AiChat docked />
      </>,
    );
    const panel = screen.getByRole("region", { name: "Tanya AI" });
    fireEvent.pointerDown(screen.getByText("Tombol di halaman"));
    fireEvent.keyDown(window, { key: "Escape" });
    expect(panel).toBeInTheDocument();
    // The panel's tab names it; there is no close button of its own.
    expect(screen.queryByRole("button", { name: "Tutup" })).toBeNull();
  });

  it("stays open for presses inside it", () => {
    openPanel();
    fireEvent.pointerDown(screen.getByText("Saran satu"));
    fireEvent.pointerDown(screen.getByPlaceholderText(/Tanya apa saja/));
    expect(useAiChatStore.getState().open).toBe(true);
  });

  it("still closes on Escape", () => {
    openPanel();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(useAiChatStore.getState().open).toBe(false);
  });

  it('sends the sentence right away from a card\'s "cek AI"', () => {
    render(<AiChat />);
    const text = 'Cek kalimatku dengan kata "commute": I commute by bus.';
    const mistake = {
      source: "Kalimatku" as const,
      wrong: "I commute by bus.",
    };
    act(() =>
      useAiChatStore
        .getState()
        .openWith({ word: "commute" }, { text, mistake }),
    );
    // The sentence goes to Buku kesalahanku as Kalimatku if it's wrong.
    expect(ask).toHaveBeenCalledWith(text, mistake);
  });

  it('only focuses the input from a card\'s "tanya AI"', () => {
    render(<AiChat />);
    act(() => useAiChatStore.getState().openWith({ word: "commute" }, {}));
    expect(ask).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(
      screen.getByPlaceholderText(/Tanya apa saja/),
    );
    expect(screen.getByText("Kata: commute")).toBeTruthy();
  });

  it("shows the card a question came from once, above its first question", () => {
    const card = "Are they at the hotel now?";
    useAiChatStore.setState({
      messages: [
        { id: "1", role: "user", text: "coba cek ini", card },
        { id: "2", role: "model", text: "Sudah tepat." },
        { id: "3", role: "user", text: "contoh lain?", card },
      ],
    });
    openPanel();
    expect(screen.getAllByText("Dari kartu Ulang")).toHaveLength(1);
    expect(screen.getAllByText("Are they at the hotel now?")).toHaveLength(1);
  });

  it("reopens the thread this device had open, once", () => {
    localStorage.setItem("ge-ai-chat-v2", "c1");
    render(<AiChat />);
    act(() => useAiChatStore.getState().setOpen(true));
    expect(openSaved).toHaveBeenCalledTimes(1);
    expect(openSaved).toHaveBeenCalledWith("c1", true);
  });

  it("lists saved threads under Riwayat and opens or deletes one", async () => {
    openPanel();
    fireEvent.click(screen.getByRole("button", { name: "Menu Tanya AI" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Riwayat" }));
    expect(screen.queryByPlaceholderText(/Tanya apa saja/)).toBeNull();

    fireEvent.click(screen.getByText("Apa itu lesson?"));
    expect(openSaved).toHaveBeenCalledWith("c1");

    fireEvent.click(
      screen.getByRole("button", { name: "Hapus percakapan: Apa itu lesson?" }),
    );
    // Asks first (the themed confirm dialog), deletes only after "Hapus".
    expect(removeSaved).not.toHaveBeenCalled();
    expect(useConfirmStore.getState().request?.title).toBe(
      "Hapus percakapan ini?",
    );
    await act(async () => useConfirmStore.getState().settle(true));
    expect(removeSaved).toHaveBeenCalledWith("c1");
  });

  it('"Percakapan baru" starts a new thread without deleting the old one', () => {
    openPanel();
    act(() =>
      useAiChatStore
        .getState()
        .load("c1", [{ id: "m1", role: "user", text: "Halo" }], false),
    );
    fireEvent.click(screen.getByRole("button", { name: "Menu Tanya AI" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Percakapan baru" }));
    expect(useAiChatStore.getState().conversationId).toBeNull();
    expect(useAiChatStore.getState().messages).toEqual([]);
    expect(removeSaved).not.toHaveBeenCalled();
  });
});

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const streamChat = vi.fn();
vi.mock("@/services/ai.service", () => ({
  AiError: Error,
  streamChat: (...a: unknown[]) => streamChat(...a),
  getAiUsage: vi.fn(),
  listAiConversations: vi.fn(),
  getAiConversation: vi.fn(),
  deleteAiConversation: vi.fn(),
}));
vi.mock("next/navigation", () => ({ usePathname: () => "/vocab" }));

// The word has a note, but its file isn't loaded yet when the question goes.
let loaded = false;
const loadNotes = vi.fn(async () => {
  loaded = true;
});
vi.mock("@/lib/content", async (orig) => ({
  ...(await orig<typeof import("@/lib/content")>()),
  hasNote: () => true,
  noteOf: () => (loaded ? { core: "Grumpy artinya mudah kesal." } : null),
  loadNotes: () => loadNotes(),
}));

const { useAiChat } = await import("../useAiChat");
const { useAiChatStore } = await import("@/stores/useAiChatStore");

const setup = () => {
  const qc = new QueryClient();
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  );
  return renderHook(() => useAiChat(), { wrapper }).result;
};

describe("a word's note in the first question", () => {
  beforeEach(() => {
    loaded = false;
    loadNotes.mockClear();
    useAiChatStore.getState().reset();
    streamChat.mockReset().mockResolvedValue(undefined);
  });

  it("waits for the note file, so the note goes with the question", async () => {
    useAiChatStore.getState().openWith({ word: "grumpy", meaning: "pemarah" });
    const chat = setup();
    await act(() => chat.current.ask("ini maksudnya apa"));
    expect(loadNotes).toHaveBeenCalledTimes(1);
    expect(streamChat.mock.calls[0][0].context).toMatchObject({
      word: "grumpy",
      note: expect.stringContaining("Grumpy artinya mudah kesal."),
    });
  });

  it("does not wait without a word card", async () => {
    const chat = setup();
    await act(() => chat.current.ask("apa bedanya since dan for?"));
    expect(loadNotes).not.toHaveBeenCalled();
  });
});

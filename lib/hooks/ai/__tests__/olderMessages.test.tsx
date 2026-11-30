import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { getAiConversation } = vi.hoisted(() => ({
  getAiConversation: vi.fn(),
}));
vi.mock("@/services/ai.service", () => ({
  AiError: class extends Error {},
  streamChat: vi.fn(),
  getAiUsage: vi.fn(),
  listAiConversations: vi.fn(),
  getAiConversation,
  deleteAiConversation: vi.fn(),
}));

const { useAiConversationActions } = await import("../useAiChat");
const { useAiChatStore } = await import("@/stores/useAiChatStore");

const msg = (id: string) => ({
  id,
  role: "user" as const,
  text: id,
  createdAt: "2026-11-30T00:00:00.000Z",
});
const page = (id: string, ids: string[], hasMore: boolean) => ({
  data: { id, title: "t", updatedAt: "", hasMore, messages: ids.map(msg) },
});
const ids = () => useAiChatStore.getState().messages.map((m) => m.id);

const actions = () => {
  const qc = new QueryClient();
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  );
  return renderHook(() => useAiConversationActions(), { wrapper }).result;
};

describe("older messages of a saved thread", () => {
  beforeEach(() => {
    getAiConversation.mockReset();
    useAiChatStore.getState().reset();
  });

  it("opens at the last page, then puts the page before it on top", async () => {
    const result = actions();
    getAiConversation.mockResolvedValueOnce(page("c1", ["m3", "m4"], true));
    await act(() => result.current.open("c1"));
    expect(ids()).toEqual(["m3", "m4"]);
    expect(useAiChatStore.getState().hasMore).toBe(true);

    getAiConversation.mockResolvedValueOnce(page("c1", ["m1", "m2"], false));
    await act(() => result.current.older());
    expect(getAiConversation).toHaveBeenLastCalledWith("c1", "m3");
    expect(ids()).toEqual(["m1", "m2", "m3", "m4"]);
    expect(useAiChatStore.getState().hasMore).toBe(false);
  });

  it("drops a page that arrives after another thread was opened", async () => {
    const result = actions();
    useAiChatStore.getState().load("c1", [msg("m3")], true);
    let resolve!: (v: unknown) => void;
    getAiConversation.mockReturnValueOnce(new Promise((r) => (resolve = r)));
    const pending = result.current.older();
    useAiChatStore.getState().load("c2", [msg("x1")], false);
    await act(async () => {
      resolve(page("c1", ["m1", "m2"], false));
      await pending;
    });
    expect(ids()).toEqual(["x1"]);
  });
});

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

class AiError extends Error {
  constructor(
    message: string,
    readonly status = 0,
  ) {
    super(message);
  }
}

// First call: what the test sets up; the next one answers.
const streamChat = vi.fn();
vi.mock("@/services/ai.service", () => ({
  AiError,
  streamChat: (...a: unknown[]) => streamChat(...a),
  getAiUsage: vi.fn(),
  listAiConversations: vi.fn(),
  getAiConversation: vi.fn(),
  deleteAiConversation: vi.fn(),
}));
vi.mock("next/navigation", () => ({ usePathname: () => "/vocab" }));

const { useAiChat } = await import("../useAiChat");
const { useAiChatStore } = await import("@/stores/useAiChatStore");

const answers = (
  _body: { messages: { role: string; text: string }[] },
  { onText }: { onText: (t: string) => void },
) => {
  onText("Neither dipakai untuk dua hal.");
  return Promise.resolve();
};

const setup = () => {
  const qc = new QueryClient();
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  );
  return renderHook(() => useAiChat(), { wrapper }).result;
};

describe("Coba lagi", () => {
  beforeEach(() => {
    useAiChatStore.getState().reset();
    streamChat.mockReset();
  });

  it("sends the failed question again, once, without retyping it", async () => {
    streamChat
      .mockRejectedValueOnce(new AiError("ai_failed"))
      .mockImplementation(answers);
    const chat = setup();

    await act(() => chat.current.ask("cara penggunaan neither gimana?"));
    const failed = useAiChatStore.getState().messages.at(-1)!;
    expect(failed).toMatchObject({ error: true, retry: true });

    await act(async () => chat.current.retry(failed.id));
    const messages = useAiChatStore.getState().messages;
    expect(messages.map((m) => [m.role, m.text])).toEqual([
      ["user", "cara penggunaan neither gimana?"],
      ["model", "Neither dipakai untuk dua hal."],
    ]);
    // The model got the question once, not twice in one turn.
    expect(streamChat.mock.calls[1][0].messages).toEqual([
      { role: "user", text: "cara penggunaan neither gimana?" },
    ]);
  });

  it("offers no retry when another try can't help (quota used up)", async () => {
    streamChat.mockRejectedValueOnce(new AiError("ai_quota_exceeded", 429));
    const chat = setup();

    await act(() => chat.current.ask("since atau for?"));
    expect(useAiChatStore.getState().messages.at(-1)).toMatchObject({
      error: true,
      retry: false,
    });
  });
});

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import React from "react";
import { describe, expect, it, vi } from "vitest";

import { roleplayKeys } from "@/lib/hooks/roleplay/useRoleplayUsage";
import { useAccessStore } from "@/stores/useAccessStore";

const { getRoleplayUsage } = vi.hoisted(() => ({
  getRoleplayUsage: vi.fn(async () => ({ data: { used: 0, limit: 2 } })),
}));
vi.mock("@/services/roleplay.service", () => ({ getRoleplayUsage }));
vi.mock("@/services/rencana.service", () => ({
  getPetaMinggu: async () => ({ data: [] }),
}));

const { useRencana } = await import("../useRencana");

// Rencana and the Main peran pages read the same daily quota: one cache
// entry, so a session started in Main peran (which refreshes that key)
// shows on Rencana at once instead of after a minute.
describe("useRencana · kuota Main peran", () => {
  it("memakai kunci cache yang sama dengan halaman Main peran", async () => {
    useAccessStore.setState({
      session: { menus: ["plan", "roleplay"] } as never,
    });
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    );
    renderHook(() => useRencana(), { wrapper });
    await waitFor(() => expect(getRoleplayUsage).toHaveBeenCalledTimes(1));
    expect(qc.getQueryState(roleplayKeys.usage)?.status).toBe("success");

    await qc.invalidateQueries({ queryKey: roleplayKeys.usage });
    await waitFor(() => expect(getRoleplayUsage).toHaveBeenCalledTimes(2));
  });
});

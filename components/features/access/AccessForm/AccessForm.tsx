"use client";

import type { AxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useId, useState } from "react";

import Jalak from "@/components/brand/Jalak";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Input from "@/components/ui/input";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import { accessErrorText } from "@/const/access.constant";
import { useRedeemToken } from "@/lib/hooks/auth/useRedeemToken";
import { useOnline } from "@/lib/hooks/useOnline";
import { ROUTES } from "@/routes";
import { clearAiChat } from "@/stores/useAiChatStore";

// Only pages of this app. Checked by resolving the URL as the browser will,
// not by its prefix: "/\evil.com" starts with one slash yet opens evil.com.
export const safeCallback = (raw: string | null) => {
  if (!raw?.startsWith("/")) return ROUTES.PLAN;
  const u = new URL(raw, window.location.origin);
  return u.origin === window.location.origin
    ? u.pathname + u.search + u.hash
    : ROUTES.PLAN;
};

const OFFLINE =
  "Tidak bisa terhubung ke server. Periksa koneksi, lalu coba lagi.";
const TITLE = "Masukkan token akses";
const HINT =
  "Token diberikan oleh admin. Progres belajarmu tersimpan di token ini, jadi bisa dilanjutkan dari perangkat lain";

// The token screen: one centered column — logo, title, the ge_… field
// and a full-width "Masuk". Errors sit under the field; an offline device is
// told so before it tries. Phones: the name and one line about the app, then
// the title as the field's label and the hint under the field.
const AccessForm = React.memo(() => {
  const searchParams = useSearchParams();
  const { handleRedeem, isRedeeming } = useRedeemToken();
  const online = useOnline();
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const fieldId = useId();

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const value = token.trim();
      if (!value) return;
      setError("");
      try {
        await handleRedeem({ token: value });
        // A previous token's AI conversation must not carry over.
        clearAiChat();
        // Full load: every store starts fresh for this token's progress.
        window.location.href = safeCallback(searchParams.get("callbackUrl"));
      } catch (err) {
        // No response at all (offline, server down, CORS) — say so instead
        // of the generic "something went wrong".
        setError(
          (err as AxiosError).response
            ? accessErrorText((err as Error).message)
            : OFFLINE,
        );
      }
    },
    [token, handleRedeem, searchParams],
  );

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[392px] flex-col justify-center gap-6 px-4 py-12 max-md:gap-7 max-md:px-6 max-md:pt-0 max-md:pb-10">
      {/* Phones: the name alone (no face) and one line about the app. */}
      <div className="flex flex-col gap-1.5">
        <Logo
          variant="stacked"
          size="lg"
          className="self-center max-md:self-start max-md:[--logo-scale:0.872] max-md:[&>img]:hidden!"
        />
        <span className="text-[15px] font-semibold text-ink-2 md:hidden">
          Belajar bahasa Inggris sedikit setiap hari.
        </span>
      </div>
      <div className="flex flex-col gap-2 max-md:hidden">
        <SectionLabel tone="green">Akses</SectionLabel>
        <PageHeading>{TITLE}</PageHeading>
        <Lead>{HINT} dengan token yang sama.</Lead>
      </div>
      {!online && (
        <Card tone="dashed" pad="sm" className="flex-row items-center gap-3">
          <Jalak mood="sedih" />
          <span className="text-[14px] leading-[19px] font-semibold text-ink-2">
            {OFFLINE}
          </span>
        </Card>
      )}
      <form onSubmit={onSubmit} className="flex flex-col gap-3 max-md:gap-2.5">
        <label
          htmlFor={fieldId}
          className="text-xl leading-[26px] font-extrabold text-ink md:hidden"
        >
          {TITLE}
        </label>
        <Input
          id={fieldId}
          autoFocus
          value={token}
          onChange={(e) => setToken(e.target.value)}
          readOnly={isRedeeming}
          aria-label="Token akses"
          placeholder="ge_…"
          autoComplete="off"
          spellCheck={false}
          error={error || undefined}
          className="font-mono max-md:min-h-[60px] max-md:rounded-lg max-md:px-4 max-md:text-[17px] max-md:tracking-[0.5px]"
        />
        <span className="text-[13px] leading-[18px] text-ink-2 md:hidden">
          {HINT}.
        </span>
        <Button
          type="submit"
          variant="green"
          size="lg"
          disabled={isRedeeming || !token.trim()}
          className="w-full max-md:mt-4"
        >
          {isRedeeming ? "Memeriksa…" : "Masuk"}
        </Button>
      </form>
    </main>
  );
});

AccessForm.displayName = "AccessForm";

export default AccessForm;

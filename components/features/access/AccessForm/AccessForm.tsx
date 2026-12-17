"use client";

import type { AxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import Jalak, { type JalakMood } from "@/components/brand/Jalak";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Input from "@/components/ui/input";
import Lead from "@/components/ui/lead";
import { useDialog } from "@/components/ui/modal/useDialog";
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

type Refusal = { mood: JalakMood; title: string; text: string; ok: string };

// A refused token: a pop-up with Jalak's face for the case (mock "pop-up
// token"). Codes not listed (and a dead server) get the generic one.
const REFUSALS: Record<string, Refusal> = {
  invalid_token: {
    mood: "berpikir",
    title: "Token tidak dikenal",
    text: "Periksa lagi, mungkin ada karakter yang terlewat.",
    ok: "Periksa lagi",
  },
  token_expired: {
    mood: "sedih",
    title: "Masa berlaku token habis",
    text: "Token ini sudah tidak berlaku. Hubungi admin untuk memperpanjangnya.",
    ok: "Mengerti",
  },
  token_revoked: {
    mood: "sedih",
    title: "Token dinonaktifkan",
    text: accessErrorText("token_revoked"),
    ok: "Mengerti",
  },
  device_limit: {
    mood: "biasa",
    title: "Perangkat sudah penuh",
    text: accessErrorText("device_limit"),
    ok: "Mengerti",
  },
};
const OFFLINE_REFUSAL: Refusal = {
  mood: "sedih",
  title: "Tidak bisa terhubung",
  text: OFFLINE,
  ok: "Coba lagi",
};
const refusalOf = (code: string): Refusal =>
  REFUSALS[code] ?? {
    ...OFFLINE_REFUSAL,
    title: "Terjadi kesalahan",
    text: accessErrorText(code),
  };

const RefusalBox = ({ r, onClose }: { r: Refusal; onClose: () => void }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  useDialog(boxRef, onClose);
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex animate-[fade-in_150ms_var(--ease-lompat)] items-center justify-center bg-ink/40 px-4 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={boxRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="refusal-title"
        aria-describedby="refusal-text"
        tabIndex={-1}
        className="flex w-full max-w-[392px] flex-col items-center gap-5 rounded-xl border-2 border-line bg-surface px-5 pt-7 pb-5 text-center shadow-overlay outline-none"
      >
        <Jalak mood={r.mood} size={96} />
        <div className="flex flex-col gap-2">
          <h2
            id="refusal-title"
            className="m-0 text-xl leading-[26px] font-extrabold text-pretty text-ink"
          >
            {r.title}
          </h2>
          <p
            id="refusal-text"
            className="m-0 text-[15px] leading-[22px] text-pretty text-ink-2"
          >
            {r.text}
          </p>
        </div>
        <Button variant="green" size="lg" className="w-full" onClick={onClose}>
          {r.ok}
        </Button>
      </div>
    </div>,
    document.body,
  );
};

// The token screen: one centered column — logo, title, the ge_… field
// and a full-width "Masuk". A refusal opens a pop-up; an offline device is
// told so before it tries. Phones: the name and one line about the app, then
// the title as the field's label and the hint under the field.
const AccessForm = React.memo(() => {
  const searchParams = useSearchParams();
  const { handleRedeem, isRedeeming } = useRedeemToken();
  const online = useOnline();
  const [token, setToken] = useState("");
  const [refusal, setRefusal] = useState<Refusal | null>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const fieldId = useId();
  // Back to typing once the pop-up is gone (after its own focus return).
  const closeRefusal = useCallback(() => {
    setRefusal(null);
    requestAnimationFrame(() => fieldRef.current?.focus());
  }, []);

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const value = token.trim();
      if (!value) return;
      try {
        await handleRedeem({ token: value });
        // A previous token's AI conversation must not carry over.
        clearAiChat();
        // Full load: every store starts fresh for this token's progress.
        window.location.href = safeCallback(searchParams.get("callbackUrl"));
      } catch (err) {
        // No response at all (offline, server down, CORS) — say so instead
        // of the generic "something went wrong".
        setRefusal(
          (err as AxiosError).response
            ? refusalOf((err as Error).message)
            : OFFLINE_REFUSAL,
        );
      }
    },
    [token, handleRedeem, searchParams],
  );

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[392px] flex-col justify-center gap-6 px-4 py-12 max-md:gap-7 max-md:px-6 max-md:pt-0 max-md:pb-10">
      {/* Phones: the face above the name, and one line about the app. */}
      <div className="flex flex-col gap-1.5">
        <Logo
          variant="stacked"
          size="lg"
          className="self-center max-md:items-start max-md:self-start max-md:[--logo-scale:0.872]"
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
          ref={fieldRef}
          autoFocus
          value={token}
          onChange={(e) => setToken(e.target.value)}
          readOnly={isRedeeming}
          aria-label="Token akses"
          placeholder="ge_…"
          autoComplete="off"
          spellCheck={false}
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
      {refusal && <RefusalBox r={refusal} onClose={closeRefusal} />}
    </main>
  );
});

AccessForm.displayName = "AccessForm";

export default AccessForm;

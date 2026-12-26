"use client";

import type { AxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import React, {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";
import GoogleMark from "@/components/brand/GoogleMark";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Input from "@/components/ui/input";
import Lead from "@/components/ui/lead";
import { useDialog } from "@/components/ui/modal/useDialog";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import { accessErrorText } from "@/const/access.constant";
import { isInAppBrowser } from "@/lib/helpers/in-app-browser.helper";
import { useProviders } from "@/lib/hooks/auth/useProviders";
import { useRedeemToken } from "@/lib/hooks/auth/useRedeemToken";
import { useOnline } from "@/lib/hooks/useOnline";
import { API_AUTH_GOOGLE_START, API_AUTH_GOOGLE_TRIAL, ROUTES } from "@/routes";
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

type Refusal = {
  mood: GegiMood;
  title: string;
  text: string;
  ok: string;
  /** A second way on, under the button. */
  other?: { label: string; href: string };
};

// A refused token: a pop-up with Gegi's face for the case (mock "pop-up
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
  google_not_linked: {
    mood: "berpikir",
    title: "Kamu sudah punya token?",
    text: "Akun Google ini belum tertaut. Kalau sudah punya, masukkan tokennya dulu, lalu tautkan akun Google di menu akun.",
    ok: "Masukkan token",
    other: {
      label: "Belum, mulai coba gratis",
      href: API_AUTH_GOOGLE_TRIAL,
    },
  },
  trial_full: {
    mood: "sedih",
    title: "Hari ini sudah penuh",
    text: "Setiap hari ada tempat terbatas untuk peserta coba gratis. Dibuka lagi pukul 00.00 WIB.",
    ok: "Mengerti",
    other: { label: "Langsung pilih paket", href: ROUTES.HARGA },
  },
  trial_used: {
    mood: "biasa",
    title: "Akun ini sudah pernah coba gratis",
    text: "Masuk dengan token, atau pilih paket untuk lanjut.",
    ok: "Mengerti",
    other: { label: "Lihat paket", href: ROUTES.HARGA },
  },
  google_failed: {
    mood: "sedih",
    title: "Gagal masuk dengan Google",
    text: "Coba lagi, atau masuk dengan token.",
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
      className="fixed inset-0 z-[60] flex animate-[fade-in_150ms_var(--ease-lompat)] items-center justify-center bg-scrim px-4 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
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
        <Gegi mood={r.mood} size={96} />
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
        {r.other && (
          // Not next/link: one of these goes to the backend, then Google.
          <a
            href={r.other.href}
            className="-mt-2 flex min-h-11 items-center rounded-sm text-[15px] font-bold text-ink underline underline-offset-4 focus-ring"
          >
            {r.other.label}
          </a>
        )}
      </div>
    </div>,
    document.body,
  );
};

const noop = () => () => {};

// The token screen: one centered column — logo, title, the ge_… field
// and a full-width "Masuk". A refusal opens a pop-up; an offline device is
// told so before it tries. Phones: the name and one line about the app, then
// the title as the field's label and the hint under the field.
const AccessForm = React.memo(() => {
  const searchParams = useSearchParams();
  const { handleRedeem, isRedeeming } = useRedeemToken();
  const online = useOnline();
  const [token, setToken] = useState("");
  // Back from Google: ?google=ok (signed in) or ?google=<code> (refused;
  // "google_cancelled" = the learner closed Google's page, nothing to say).
  const google = searchParams.get("google");
  const [refusal, setRefusal] = useState<Refusal | null>(() =>
    google && google !== "ok" && google !== "google_cancelled"
      ? refusalOf(google)
      : null,
  );
  // A refusal from ?google= exists on the server render too, but the pop-up
  // is a portal into document.body: only render it in the browser.
  const isClient = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const providers = useProviders();
  const [inApp] = useState(
    () =>
      typeof navigator !== "undefined" && isInAppBrowser(navigator.userAgent),
  );

  useEffect(() => {
    if (google !== "ok") return;
    clearAiChat();
    window.location.href = safeCallback(searchParams.get("callbackUrl"));
  }, [google, searchParams]);

  const fieldRef = useRef<HTMLInputElement>(null);
  const fieldId = useId();
  // Back to typing once the pop-up is gone (after its own focus return).
  const closeRefusal = useCallback(() => {
    setRefusal(null);
    // A reload must not show a Google refusal again.
    const url = new URL(window.location.href);
    if (url.searchParams.has("google")) {
      url.searchParams.delete("google");
      window.history.replaceState(null, "", url);
    }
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
      {/* Gegi greets above the name (sad while offline: the card below says
          why); phones add one line about the app. */}
      <div className="flex flex-col items-center gap-3 text-center">
        <Gegi mood={online ? "bicara" : "sedih"} size={150} />
        <Logo variant="word" size="lg" />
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
      {providers?.google && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-[13px] font-semibold text-ink-3">
            <span className="h-px flex-1 bg-line" />
            atau
            <span className="h-px flex-1 bg-line" />
          </div>
          <Button
            size="lg"
            className="w-full"
            onClick={() => {
              // Here, not in render: safeCallback needs window (no SSR).
              window.location.href = `${API_AUTH_GOOGLE_START}?cb=${encodeURIComponent(
                safeCallback(searchParams.get("callbackUrl")),
              )}`;
            }}
          >
            <GoogleMark />
            Masuk dengan Google
          </Button>
          {inApp && (
            <span className="text-center text-[13px] leading-[18px] text-ink-2">
              Kalau gagal, buka halaman ini di Chrome atau Safari.
            </span>
          )}
        </div>
      )}
      {refusal && isClient && <RefusalBox r={refusal} onClose={closeRefusal} />}
    </main>
  );
});

AccessForm.displayName = "AccessForm";

export default AccessForm;

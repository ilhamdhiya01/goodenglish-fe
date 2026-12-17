"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import {
  LuCheck,
  LuCircleCheck,
  LuDownload,
  LuRotateCcw,
  LuX,
} from "react-icons/lu";

import Button from "@/components/ui/button";
import IconButton from "@/components/ui/icon-button";
import ProgressBar from "@/components/ui/progress-bar";
import { loadKokoro, modelCached, weakDevice } from "@/lib/tts/kokoro";
import { useTtsStore } from "@/stores/useTtsStore";

const DONE_FOR_MS = 3000;

// Test browsers (Playwright sets navigator.webdriver) don't download the
// ±90 MB model unasked.
const automated = () =>
  typeof navigator !== "undefined" && navigator.webdriver === true;

// The AI voice model downloads by itself right after login (once; later
// visits load it from the browser's cache), so the first "Putar" or speaker
// tap doesn't wait for it. While it really downloads (its file isn't in the
// browser's cache: first time, or the cache was cleared) a small card shows
// how far it is, then "Suara AI siap" for a moment. A failure can be retried.
const TtsBootstrap = () => {
  const status = useTtsStore((s) => s.status);
  const progress = useTtsStore((s) => s.progress);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);
  // This card starts the download (and so reports its failure) except in
  // automated test browsers and on weak phones: there the browser voice
  // speaks until the learner plays the sample in "Kecepatan suara".
  const autoLoad = !automated() && !weakDevice();
  const shownRef = useRef(false);

  // "Siap" for a moment after a download that was shown; reset on change.
  useEffect(
    () =>
      useTtsStore.subscribe((s, prev) => {
        if (s.status === prev.status) return;
        if (s.status === "loading") setHidden(false);
        if (s.status === "ready" && shownRef.current) {
          setDone(true);
          setTimeout(() => setDone(false), DONE_FOR_MS);
        }
        if (s.status !== "loading") {
          shownRef.current = false;
          setShown(false);
        }
      }),
    [],
  );

  useEffect(() => {
    if (autoLoad) void loadKokoro().catch(() => {});
  }, [autoLoad]);

  // Loading from the browser's cache is no download: show the card only
  // when the model file isn't there.
  useEffect(() => {
    if (status !== "loading") return;
    let alive = true;
    void modelCached().then((cached) => {
      if (!alive || cached) return;
      shownRef.current = true;
      setShown(true);
    });
    return () => {
      alive = false;
    };
  }, [status]);

  const retry = () => void loadKokoro().catch(() => {});
  // Phones: full width above the bottom menu, as in the phone mock.
  const card =
    "fixed bottom-[calc(88px+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[min(380px,calc(100%-32px))] -translate-x-1/2 animate-[fade-in_150ms_var(--ease-lompat)] items-center gap-3 rounded-xl border-2 border-line bg-surface px-4 py-3 shadow-overlay md:bottom-6 max-md:bottom-[calc(var(--nav-h)+var(--action-h,0px)+16px)] max-md:w-[calc(100%-32px)] max-md:rounded-2xl max-md:py-3.5 flat:border";
  const badge = (tone: "accent" | "ok", icon: React.ReactNode) => (
    <span
      aria-hidden
      className={classNames(
        "flex size-9 shrink-0 items-center justify-center rounded-full md:hidden",
        tone === "ok" ? "bg-ok-bg text-ok" : "bg-accent-tint text-accent",
      )}
    >
      {icon}
    </span>
  );

  if (status === "loading" && shown && !hidden) {
    return (
      <div
        role="status"
        className={classNames(
          card,
          "flex-col items-stretch gap-2 max-md:gap-2.5",
        )}
      >
        <div className="flex items-start gap-3">
          {badge("accent", <LuDownload size={18} />)}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-sm font-semibold text-ink max-md:text-[15px] max-md:font-extrabold">
              Mengunduh suara AI…{" "}
              <span className="tabular-nums">{progress}%</span>
            </span>
            <span className="text-[13px] leading-[17px] font-medium text-ink-2">
              ±90 MB, sekali saja. Aplikasi tetap bisa dipakai.
            </span>
          </div>
          <IconButton
            aria-label="Sembunyikan (unduhan tetap jalan)"
            onClick={() => setHidden(true)}
            className="-mt-1 -mr-1"
          >
            <LuX aria-hidden size={16} />
          </IconButton>
        </div>
        <ProgressBar pct={progress} name="Unduhan suara AI" />
      </div>
    );
  }
  if (done) {
    return (
      <div role="status" className={card}>
        {badge("ok", <LuCheck size={18} />)}
        <LuCircleCheck
          aria-hidden
          size={18}
          className="shrink-0 text-ok max-md:hidden"
        />
        <span className="text-sm font-semibold text-ink max-md:text-[15px] max-md:font-extrabold">
          Suara AI siap dipakai.
        </span>
      </div>
    );
  }
  if (status === "error" && autoLoad && !hidden) {
    return (
      <div
        role="alert"
        className={classNames(
          card,
          "max-md:flex-wrap max-md:gap-x-3 max-md:gap-y-2.5",
        )}
      >
        <span className="min-w-0 flex-1 text-sm leading-5 font-semibold text-ink max-md:flex max-md:flex-col max-md:gap-0.5">
          <span className="max-md:text-[15px] max-md:font-extrabold max-md:text-bad">
            Suara AI gagal diunduh<span className="max-md:hidden">.</span>
          </span>{" "}
          <span className="max-md:text-[13px] max-md:leading-[18px] max-md:font-normal max-md:text-ink-2">
            Periksa koneksi internetmu.
          </span>
        </span>
        {/* Phones: a full-width primary button under the text (mock). */}
        <Button
          size="sm"
          className="shrink-0 max-md:order-last max-md:min-h-11 max-md:w-full max-md:rounded-md max-md:border-accent! max-md:bg-accent! max-md:font-extrabold max-md:text-on-accent!"
          onClick={retry}
        >
          <LuRotateCcw aria-hidden size={14} className="max-md:hidden" />
          Coba lagi
        </Button>
        <IconButton
          aria-label="Tutup"
          onClick={() => setHidden(true)}
          className="max-md:-my-2.5 max-md:-mr-2.5 max-md:self-start"
        >
          <LuX aria-hidden size={16} />
        </IconButton>
      </div>
    );
  }
  return null;
};

export default TtsBootstrap;

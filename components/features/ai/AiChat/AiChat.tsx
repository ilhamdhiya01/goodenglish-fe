"use client";

import classNames from "classnames";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  LuArrowUp,
  LuBookOpen,
  LuChevronLeft,
  LuEllipsis,
  LuHistory,
  LuPlus,
  LuRotateCcw,
  LuSendHorizontal,
  LuSquare,
  LuTrash2,
  LuX,
} from "react-icons/lu";

import Jalak from "@/components/brand/Jalak";
import Jalak3D from "@/components/brand/Jalak3D";
import AiText from "@/components/features/ai/AiText";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import { FIELD_CLASS } from "@/components/ui/input/Input";
import Menu from "@/components/ui/menu";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { accessErrorText } from "@/const/access.constant";
import { formatDateTime } from "@/lib/helpers/date.helper";
import {
  MAX_QUESTION,
  stopAiAnswer,
  useAiChat,
  useAiConversationActions,
  useAiConversations,
  useAiUsage,
} from "@/lib/hooks/ai/useAiChat";
import { useAiSuggestions } from "@/lib/hooks/ai/useAiSuggestions";
import { TOUCH_QUERY, useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { AiMessage } from "@/lib/types/ai.types";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { confirmDialog, useConfirmStore } from "@/stores/useConfirmStore";

interface BubbleProps {
  m: AiMessage;
  busy: boolean;
  /** The answer still streaming in: shows a block cursor at its end. */
  live?: boolean;
  /** For a reply: the learner's message it answers. */
  question?: string;
  /** "Coba lagi" on a failed reply (the last one only). */
  onRetry?: () => void;
  /** In the right panel (mock): my message on a soft tint, the answer as
   * plain text beside a small Jalak. */
  docked?: boolean;
}

const Bubble = React.memo(
  ({ m, busy, live, question, onRetry, docked }: BubbleProps) => {
    if (m.role === "user")
      return (
        <div className="flex justify-end">
          <div
            className={
              docked
                ? "max-w-[88%] rounded-[14px] rounded-br-[4px] bg-accent-tint px-3 py-2 text-[13px] leading-normal font-semibold wrap-anywhere whitespace-pre-wrap text-ink"
                : "max-w-[85%] rounded-xl rounded-br-sm bg-bubble-me px-3.5 py-2.5 text-[15px] leading-[22px] font-semibold wrap-anywhere whitespace-pre-wrap text-on-bubble-me max-md:max-w-[290px] max-md:rounded-[16px] max-md:font-bold"
            }
          >
            {m.text}
          </div>
        </div>
      );
    const plain = docked && !m.error;
    const body = (
      <div
        className={classNames(
          "wrap-anywhere",
          plain
            ? "min-w-0 flex-1 text-[13px] leading-[1.6] text-ink"
            : "max-w-[92%] rounded-xl rounded-bl-sm border-2 px-3.5 py-2.5 text-[15px] leading-[22px]",
          // Phone (mock HP): an answer is plain text, a failed one a soft box.
          !plain &&
            (m.error
              ? "border-bad-line bg-bad-bg text-ink max-md:rounded-lg max-md:border-0 max-md:text-sm md:border md:text-[13px]"
              : "border-line bg-surface text-ink max-md:max-w-[330px] max-md:border-0 max-md:bg-transparent max-md:p-0"),
        )}
      >
        {m.error ? (
          <div className="flex items-center gap-3">
            <Jalak mood="sedih" size={48} className="max-md:hidden" />
            <div className="flex flex-col items-start gap-1.5">
              <AiText text={m.text} question={question} />
              {onRetry && (
                <TextButton onClick={onRetry} disabled={busy}>
                  Coba lagi
                </TextButton>
              )}
            </div>
          </div>
        ) : m.text ? (
          <>
            <AiText text={m.text} question={question} />
            {live && (
              <span
                aria-hidden
                className="ml-0.5 inline-block h-4 w-2 animate-pulse rounded-[2px] bg-accent align-[-2px]"
              />
            )}
          </>
        ) : (
          <span className="flex items-center gap-3 text-[13px] font-semibold text-ink-2">
            {live && (
              <Jalak mood="berpikir" size={48} className="max-md:hidden" />
            )}
            {busy ? "Sedang berpikir…" : "—"}
          </span>
        )}
      </div>
    );
    return plain ? (
      <div className="flex items-start gap-2">
        <Jalak3D size={22} className="mt-px shrink-0" />
        {body}
      </div>
    ) : (
      body
    );
  },
);
Bubble.displayName = "Bubble";

interface HistoryProps {
  currentId: string | null;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
}

// "Riwayat": percakapan tersimpan milik token ini, yang terbaru di atas.
const History = ({ currentId, onOpen, onDelete }: HistoryProps) => {
  const { data, isLoading, isError } = useAiConversations(true);
  if (isLoading)
    return (
      <p className="m-0 text-[13px] font-semibold text-ink-2">
        Memuat riwayat…
      </p>
    );
  if (isError)
    return (
      <Card tone="redBg" pad="sm">
        <span className="text-[14px] font-semibold text-ink">
          {accessErrorText("ai_failed")}
        </span>
      </Card>
    );
  if (!data?.length)
    return (
      <p className="m-0 text-[15px] leading-[22px] text-ink-2">
        Belum ada percakapan tersimpan.
      </p>
    );
  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {data.map((c) => (
        <li
          key={c.id}
          className={classNames(
            "flex items-center gap-2 border-b-2 py-1 max-md:min-h-[60px] max-md:py-0 flat:border-b",
            c.id === currentId ? "border-accent-line" : "border-line",
          )}
        >
          <button
            type="button"
            aria-current={c.id === currentId ? "true" : undefined}
            onClick={() => onOpen(c.id)}
            // Plain block layout, not flex: some Safari versions don't lay a
            // <button> out as a flex box, and the long title then spills out
            // of the row instead of ending in "…".
            className="block min-h-12 min-w-0 flex-1 cursor-pointer overflow-hidden rounded-md bg-transparent px-2 py-2 text-left focus-ring hover:bg-sunken max-md:px-0 max-md:hover:bg-transparent"
          >
            <span
              className={classNames(
                "block w-full truncate text-[15px] font-semibold max-md:font-bold",
                c.id === currentId ? "text-accent-edge" : "text-ink",
              )}
            >
              {c.title}
            </span>
            <span className="mt-0.5 block w-full truncate text-[13px] font-semibold text-ink-2 max-md:font-normal">
              {formatDateTime(c.updatedAt)} · {c.messageCount} pesan
            </span>
          </button>
          <IconButton
            aria-label={`Hapus percakapan: ${c.title}`}
            onClick={() =>
              void confirmDialog({
                title: "Hapus percakapan ini?",
                message: c.title,
                confirmLabel: "Hapus",
                tone: "danger",
              }).then((ok) => ok && onDelete(c.id))
            }
          >
            <LuTrash2 aria-hidden size={17} />
          </IconButton>
        </li>
      ))}
    </ul>
  );
};

// "Tanya AI": panel percakapan, dibuka dari tombol di bar atas. Hanya
// dirender AppShell untuk token yang punya menu "ai". ≥1100px panel 400px di
// kanan yang menggeser isi (klik di halaman tidak menutupnya); lebih sempit:
// drawer / layar penuh yang tertutup saat menekan di luarnya.
/** The card a question was asked from (a word, or an Ulang mistake card),
 * above the first question about it. */
const ContextCard = ({ text, card }: { text: string; card: boolean }) => {
  const Icon = card ? LuRotateCcw : LuBookOpen;
  return (
    <div className="flex max-w-[85%] items-center gap-2.5 self-end rounded-xl border-2 border-accent-line bg-accent-tint py-2 pr-3.5 pl-2">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-accent-edge">
        <Icon aria-hidden size={16} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-xs font-semibold text-accent-edge">
          {card ? "Dari kartu Ulang" : "Kata"}
        </span>
        <span className="text-[14px] leading-5 font-semibold wrap-anywhere text-ink">
          {text}
        </span>
      </span>
    </div>
  );
};

// What a question was about: an Ulang card's sentence or a word.
const topicOf = (m: AiMessage) => m.card ?? m.word?.word;

// The topic of the learner's previous question, so the card shows once per topic.
const lastTopicBefore = (messages: AiMessage[], i: number) => {
  for (let j = i - 1; j >= 0; j--)
    if (messages[j].role === "user") return topicOf(messages[j]);
  return undefined;
};

// Phones: a full-screen dialog over the page. ≥700px (docked): the "Tanya
// AI" tab of the right panel (AppShell › RightPanel), which the panel's
// tabs open and close.
const AiChat = React.memo(({ docked = false }: { docked?: boolean }) => {
  const open = useAiChatStore((s) => s.open);
  const shown = open || docked;
  const messages = useAiChatStore((s) => s.messages);
  const word = useAiChatStore((s) => s.word);
  const busy = useAiChatStore((s) => s.busy);
  const pending = useAiChatStore((s) => s.pending);
  const view = useAiChatStore((s) => s.view);
  const conversationId = useAiChatStore((s) => s.conversationId);
  const hasMore = useAiChatStore((s) => s.hasMore);
  const { setOpen, setView, clearWord, reset, hydrate, takePending } =
    useAiChatStore.getState();
  const { ask, retry } = useAiChat();
  const {
    open: openSaved,
    remove: removeSaved,
    older,
  } = useAiConversationActions();
  const [loadingOlder, setLoadingOlder] = useState(false);
  // Distance from the bottom to restore once an older page is put in above.
  const keepFromBottom = useRef<number | null>(null);
  const [historyError, setHistoryError] = useState("");
  const usage = useAiUsage(shown);
  // From the page in view and the words this learner keeps forgetting.
  const pageIdeas = useAiSuggestions();

  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Reopen the thread this device had open (its messages live on the
  // server). One deleted elsewhere is simply forgotten.
  useEffect(() => {
    const id = hydrate();
    if (id) openSaved(id).catch(() => undefined);
  }, [hydrate, openSaved]);

  const openConversation = (id: string) => {
    setHistoryError("");
    openSaved(id).catch((e: Error) =>
      setHistoryError(accessErrorText(e.message)),
    );
  };
  const showOlder = () => {
    const el = listRef.current;
    if (el) keepFromBottom.current = el.scrollHeight - el.scrollTop;
    setHistoryError("");
    setLoadingOlder(true);
    older()
      .catch((e: Error) => {
        keepFromBottom.current = null;
        setHistoryError(accessErrorText(e.message));
      })
      .finally(() => setLoadingOlder(false));
  };
  const deleteConversation = (id: string) => {
    setHistoryError("");
    removeSaved(id).catch((e: Error) =>
      setHistoryError(accessErrorText(e.message)),
    );
  };

  // Opened from a word card: send its sentence for checking right away
  // ("cek AI"), or get ready for a question about it ("tanya AI").
  useEffect(() => {
    if (!shown || !pending) return;
    const p = takePending();
    if (p?.text) void ask(p.text, p.mistake);
    else inputRef.current?.focus();
  }, [shown, pending, takePending, ask]);

  // Phone: Escape or any press outside the panel closes it. A document
  // listener rather than a backdrop, so that same press still reaches the
  // page. Docked, the panel stays until its tab is left.
  useEffect(() => {
    if (!open || docked) return;
    // A confirm dialog opened from the panel ("Hapus percakapan ini?") sits
    // outside it in the DOM: pressing its buttons or Escape answers the
    // dialog and must not close the panel too.
    const asking = () => !!useConfirmStore.getState().request;
    // Escape during a guide tour closes only the tour.
    const touring = () => !!document.querySelector(".driver-popover");
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && !asking() && !touring() && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Element;
      // The top bar's "Tanya AI" button toggles the panel itself; so do the
      // guide tour's popover and overlay (they sit outside it).
      if (
        asking() ||
        t.closest?.("[data-ai-trigger], .driver-popover, .driver-overlay")
      )
        return;
      if (!panelRef.current?.contains(t)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, docked, setOpen]);

  // Keep the newest message (and the streaming answer) in view. An older
  // page put in above keeps the learner where they were reading instead.
  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (keepFromBottom.current !== null) {
      el.scrollTop = el.scrollHeight - keepFromBottom.current;
      keepFromBottom.current = null;
    } else el.scrollTop = el.scrollHeight;
  }, [messages, shown]);

  const send = (text = draft) => {
    if (!text.trim() || busy) return;
    void ask(text);
    setDraft("");
  };

  // Phone (mock HP): the quota as "Sisa n" in the header.
  const phone = useMediaQuery("(width < 43.75rem)");
  const touch = useMediaQuery(TOUCH_QUERY);
  const quotaShort = !usage
    ? ""
    : usage.limit === null
      ? "Tanpa batas"
      : `Sisa ${Math.max(0, usage.limit - usage.used)}`;
  // Phone: the field starts at one line and grows with the text, up to
  // about four (then it scrolls), so a long sentence can be read before
  // it is sent.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "";
    if (!phone && !docked) return;
    const borders = el.offsetHeight - el.clientHeight;
    el.style.height = `${el.scrollHeight + borders}px`;
  }, [draft, phone, docked, shown, view]);

  const quotaText = !usage
    ? "Gemini"
    : usage.limit === null
      ? `tanpa batas · ${usage.used} pertanyaan hari ini`
      : `sisa ${Math.max(0, usage.limit - usage.used)} dari ${usage.limit} pertanyaan hari ini`;
  const ideas = word?.mistake
    ? [
        "Apa yang salah di kartu ini?",
        "Beri 3 contoh kalimat lain dengan pola yang benar.",
        "Aturan apa yang perlu aku ingat di sini?",
      ]
    : word
      ? [
          `Apa bedanya "${word.word}" dengan kata yang mirip?`,
          `Beri 3 contoh kalimat sehari-hari dengan "${word.word}".`,
          `Kesalahan apa yang sering terjadi saat memakai "${word.word}"?`,
        ]
      : pageIdeas;

  const lastId = messages[messages.length - 1]?.id;
  // Out of questions for today: say so, and the field stays closed until
  // tomorrow (history can still be opened).
  const quotaOut = !!usage && usage.limit !== null && usage.used >= usage.limit;

  if (!shown) return null;
  const Root = docked ? "section" : "aside";
  return (
    <Root
      ref={panelRef}
      role={docked ? undefined : "dialog"}
      aria-label="Tanya AI"
      className={
        docked
          ? "flex h-full min-h-0 flex-col"
          : "fixed inset-0 z-50 flex w-full flex-col bg-surface"
      }
    >
      {/* Retro only: same stripe as above the page bar. Below it, the same
          height as the page's top bar (--bar-h), so both bottom lines meet
          in one straight line. */}
      {!docked && <div aria-hidden className="retro-stripe" />}
      <div
        className={classNames(
          "flex shrink-0 items-center gap-2 ai-head px-4 max-md:gap-1 max-md:pr-2",
          docked
            ? "min-h-11 border-b border-line py-1.5"
            : "h-(--bar-h) border-b-2 border-line pt-[env(safe-area-inset-top)] flat:border-b",
        )}
      >
        {/* Phone (mock HP): back sits before the title. */}
        {view === "history" && (
          <IconButton
            aria-label="Kembali"
            title="Kembali"
            onClick={() => setView("chat")}
            disabled={busy}
            className="-ml-3 md:hidden"
          >
            <LuChevronLeft aria-hidden size={22} className="text-ink" />
          </IconButton>
        )}
        {/* Docked, the panel's tab names it; only "Riwayat" is said. */}
        {(!docked || view === "history") && (
          <span
            className={classNames(
              "flex-1 font-bold whitespace-nowrap text-ink",
              docked
                ? "text-[13.5px]"
                : "text-xl leading-[26px] max-md:text-[17px] max-md:font-extrabold",
            )}
          >
            {view === "history" ? "Riwayat" : "Tanya AI"}
          </span>
        )}
        <span
          title={quotaText}
          data-guide={phone ? undefined : "ai-kuota"}
          className={
            docked
              ? "min-w-0 flex-1 truncate text-[11.5px] font-semibold text-ink-3"
              : "hidden min-h-[30px] min-w-0 shrink items-center rounded-full border-2 border-line px-2.5 text-[12px] font-semibold text-ink-2 md:inline-flex"
          }
        >
          <span className="truncate">{quotaText}</span>
        </span>
        {view === "chat" && !!quotaShort && (
          // No title: the themes frame titled spans here (the wide pill).
          <span
            data-guide={phone ? "ai-kuota" : undefined}
            className="shrink-0 pr-1 text-[13px] font-bold text-ink-2 md:hidden"
          >
            {quotaShort}
          </span>
        )}
        {view === "history" ? (
          <IconButton
            aria-label="Kembali"
            title="Kembali"
            onClick={() => setView("chat")}
            disabled={busy}
            className="max-md:hidden"
          >
            <LuChevronLeft aria-hidden size={18} />
          </IconButton>
        ) : (
          <Menu
            label="Menu Tanya AI"
            button={(p) => (
              <IconButton
                aria-label="Menu Tanya AI"
                title="Menu Tanya AI"
                data-guide="ai-menu"
                disabled={busy}
                {...p}
              >
                <LuEllipsis aria-hidden size={18} />
              </IconButton>
            )}
          >
            <Menu.Item
              icon={LuPlus}
              onSelect={reset}
              disabled={messages.length === 0}
            >
              Percakapan baru
            </Menu.Item>
            <Menu.Item
              icon={LuHistory}
              onSelect={() => {
                setHistoryError("");
                setView("history");
              }}
            >
              Riwayat
            </Menu.Item>
          </Menu>
        )}
        {!docked && (
          <IconButton
            aria-label="Tutup"
            title="Tutup"
            onClick={() => setOpen(false)}
          >
            <LuX aria-hidden size={18} />
          </IconButton>
        )}
      </div>

      <div
        ref={listRef}
        className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4 max-md:gap-4 max-md:px-5 max-md:pt-[18px]"
      >
        {historyError && (
          <Card tone="redBg" pad="sm">
            <span className="text-[14px] font-semibold text-ink">
              {historyError}
            </span>
          </Card>
        )}
        {view === "history" && (
          <History
            currentId={conversationId}
            onOpen={openConversation}
            onDelete={deleteConversation}
          />
        )}
        {view === "chat" && messages.length === 0 && (
          <div className="flex flex-col gap-3">
            {/* With the quota gone, the sad face on the quota card is enough. */}
            {!quotaOut && (
              <Jalak3D mood="bicara" size={72} className="max-md:hidden" />
            )}
            <p className="m-0 text-[15px] leading-[22px] text-ink-2 max-md:text-sm max-md:leading-5 md:text-[12.5px] md:leading-normal">
              Tanya apa saja soal bahasa Inggris dan materi GoodEnglish, atau
              tulis kalimat bahasa Inggrismu untuk dicek apakah sudah benar.
            </p>
            <div data-guide="ai-saran" className="flex flex-col gap-2">
              {ideas.map((q) => (
                <button
                  type="button"
                  key={q}
                  onClick={() => void ask(q)}
                  className="min-h-11 press cursor-pointer rounded-lg border-2 border-control bg-surface px-3.5 py-2.5 text-left text-sm font-semibold text-ink edge focus-ring [--edge:var(--color-control)] hover:bg-sunken max-md:min-h-12 max-md:rounded-[12px] max-md:text-[15px] max-md:font-bold md:min-h-0 md:px-3 md:py-2 md:text-[12.5px] flat:border flat:border-line"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {view === "chat" && hasMore && (
          <Button
            size="sm"
            variant="outline"
            className="self-center"
            disabled={loadingOlder || busy}
            onClick={showOlder}
          >
            {loadingOlder ? "Memuat…" : "Tampilkan pesan sebelumnya"}
          </Button>
        )}
        {view === "chat" &&
          messages.map((m, i) => (
            <React.Fragment key={m.id}>
              {m.role === "user" &&
                !!topicOf(m) &&
                topicOf(m) !== lastTopicBefore(messages, i) && (
                  <ContextCard text={topicOf(m)!} card={!!m.card} />
                )}
              <Bubble
                docked={docked}
                m={m}
                busy={busy}
                live={busy && m.id === lastId && m.role === "model"}
                question={
                  m.role === "model" && messages[i - 1]?.role === "user"
                    ? messages[i - 1].text
                    : undefined
                }
                onRetry={
                  m.retry && m.id === lastId ? () => retry(m.id) : undefined
                }
              />
            </React.Fragment>
          ))}
      </div>

      {view === "chat" && (
        <footer
          className={
            docked
              ? "flex flex-col gap-2 border-t border-line px-3 pt-2.5 pb-3"
              : "flex flex-col gap-2 border-t-2 border-line px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] max-md:px-5 max-md:pb-[max(16px,env(safe-area-inset-bottom))] flat:border-t"
          }
        >
          {word && (
            <div className="flex">
              <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border-2 border-accent-line bg-accent-tint py-0.5 pr-1 pl-2.5 text-[13px] font-semibold text-accent-edge max-md:flex max-md:flex-1 max-md:rounded-[12px] max-md:border-0 max-md:bg-sunken max-md:py-1 max-md:pl-3 max-md:font-bold max-md:text-ink">
                <span className="truncate max-md:flex-1">
                  {word.mistake ? "Kalimat" : "Kata"}: {word.word}
                </span>
                <SpeakButton nested size="sm" text={word.word} />
                <button
                  type="button"
                  aria-label="Lepas kata"
                  onClick={clearWord}
                  className="hit-44 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-transparent text-accent-edge focus-ring max-md:size-11 max-md:text-ink-2"
                >
                  <LuX aria-hidden size={phone ? 18 : 14} />
                </button>
              </span>
            </div>
          )}
          {quotaOut && phone && (
            <div className="rounded-lg bg-sunken px-3.5 py-3 text-sm leading-5 text-ink">
              <b className="font-extrabold">Kuota hari ini habis.</b>{" "}
              {accessErrorText("ai_quota_exceeded")}
            </div>
          )}
          {quotaOut && !phone && (
            <Card tone="redBg" pad="sm" className="flex-row items-center gap-3">
              <Jalak mood="sedih" size={48} />
              <span className="flex flex-col gap-1">
                <SectionLabel tone="red">Kuota hari ini habis</SectionLabel>
                <span className="text-[14px] leading-[19px] text-ink">
                  {accessErrorText("ai_quota_exceeded")}
                </span>
              </span>
            </Card>
          )}
          {/* Phone, quota gone: the box above says it, no field. */}
          <div
            className={classNames(
              "flex items-end gap-2",
              quotaOut && "max-md:hidden",
              // Docked (mock): one box holding the field and a small send
              // button.
              docked &&
                "rounded-xl border border-line bg-surface py-1.5 pr-1.5 pl-3 shadow-[0_1px_3px_rgb(31_30_29/0.05)] focus-within:border-ink-3",
            )}
          >
            <textarea
              ref={inputRef}
              value={draft}
              maxLength={MAX_QUESTION}
              onChange={(e) => setDraft(e.target.value)}
              // Enter sends, Shift+Enter is a new line; on a touch screen
              // Enter is a new line and the button sends.
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !touch &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();
                  send();
                }
              }}
              enterKeyHint={touch ? "enter" : "send"}
              aria-label="Pertanyaan"
              data-guide="ai-input"
              disabled={quotaOut}
              rows={phone || docked ? 1 : 2}
              placeholder={
                phone
                  ? "Tanya, atau tulis kalimatmu"
                  : "Tanya apa saja, atau tulis kalimatmu"
              }
              className={
                docked
                  ? "max-h-[92px] min-w-0 flex-1 resize-none border-0 bg-transparent py-1.5 text-[13px] leading-normal text-ink outline-none placeholder:text-ink-3 disabled:cursor-not-allowed"
                  : classNames(
                      FIELD_CLASS,
                      "max-h-40 flex-1 resize-none max-md:max-h-[118px] max-md:min-h-13 max-md:rounded-lg max-md:py-3.5 max-md:leading-[22px] max-md:font-normal",
                    )
              }
            />
            {/* Icon only, like a chat app: a paper plane to send, a square
                to stop the answer that is still streaming. */}
            {busy ? (
              <Button
                variant="green"
                aria-label="Berhenti"
                title="Berhenti"
                onClick={stopAiAnswer}
                className={
                  docked
                    ? "size-8! min-h-0! shrink-0 rounded-md! p-0! disabled:border-transparent! disabled:bg-accent/30! disabled:text-on-accent!"
                    : "h-13 w-13 shrink-0 px-0 max-md:rounded-full! max-md:border-ink max-md:bg-ink max-md:text-surface"
                }
              >
                <LuSquare
                  aria-hidden
                  size={docked ? 12 : 20}
                  fill="currentColor"
                  className="shrink-0"
                />
              </Button>
            ) : (
              <Button
                variant="green"
                aria-label="Kirim"
                title="Kirim (Enter)"
                onClick={() => send()}
                disabled={quotaOut || !draft.trim()}
                className={
                  docked
                    ? "size-8! min-h-0! shrink-0 rounded-md! p-0! disabled:border-transparent! disabled:bg-accent/30! disabled:text-on-accent!"
                    : "h-13 w-13 shrink-0 px-0 max-md:rounded-full!"
                }
              >
                {docked ? (
                  <LuArrowUp aria-hidden size={16} className="shrink-0" />
                ) : (
                  <LuSendHorizontal aria-hidden size={24} />
                )}
              </Button>
            )}
          </div>
        </footer>
      )}
    </Root>
  );
});

AiChat.displayName = "AiChat";

export default AiChat;

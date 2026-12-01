"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, Loader2, Mic, Square, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { greetingMessage, MOMO_LIMITS, type MomoLocale } from "@/lib/momo/shared";
import { cn } from "@/lib/utils";

const IDLE_END_MS = 10 * 60_000;

// crypto.randomUUID only exists in secure contexts (https / localhost). Opening the
// dev server over a LAN IP (phone testing) is plain http, so fall back to a v4 UUID
// built from getRandomValues, which is available everywhere.
function newSessionId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

function textOf(message: UIMessage) {
  return message.parts
    .filter((part): part is { type: "text"; text: string } => part.type === "text")
    .map((part) => part.text)
    .join("")
    .trim();
}

/** Renders Momo's plain text, turning "- " lines (indented 2 spaces per level) into a nested bullet list. */
function MessageText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, index) => {
        const item = /^(\s*)[-•*]\s+(.*)$/.exec(line);
        if (!item) return line.trim() ? <span key={index} className="block">{line}</span> : <span key={index} className="block h-2" />;
        const level = Math.min(Math.floor(item[1].replace(/\t/g, "  ").length / 2), 4);
        return (
          <span key={index} className="flex gap-2" style={{ paddingLeft: `${level * 1.1}rem` }}>
            <span aria-hidden="true" className={cn("mt-[0.6em] size-1.5 shrink-0 rounded-full", level === 0 ? "bg-current" : "border border-current")} />
            <span className="min-w-0">{item[2]}</span>
          </span>
        );
      })}
    </>
  );
}

/** True once Momo ended the chat (wrap-up completed, off-topic or abusive). */
function endedByMomo(messages: UIMessage[]) {
  return messages.some((message) =>
    message.parts.some(
      (part) =>
        part.type === "tool-end_conversation" &&
        "output" in part &&
        (part.output as { ended?: boolean } | undefined)?.ended === true,
    ),
  );
}

export function MomoPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations("Momo");
  const locale = (useLocale() === "zh" ? "zh" : "en") as MomoLocale;
  const [sessionId, setSessionId] = useState(newSessionId);
  const sessionRef = useRef(sessionId);
  useEffect(() => {
    sessionRef.current = sessionId;
  }, [sessionId]);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/momo",
        // Only the newest message goes up; the server keeps the real history.
        // The chat id is the session id.
        prepareSendMessagesRequest: ({ id, messages }) => ({
          body: { sessionId: id, locale, message: messages[messages.length - 1] },
        }),
      }),
    [locale],
  );

  const { messages, sendMessage, status, error, clearError } = useChat({
    id: sessionId,
    messages: [greetingMessage(locale)],
    transport,
  });

  const [input, setInput] = useState("");
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [transcribing, setTranscribing] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const idleRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const busy = status === "submitted" || status === "streaming";
  const ended = endedByMomo(messages);
  const userTurns = messages.filter((message) => message.role === "user").length;
  const atLimit = userTurns >= MOMO_LIMITS.maxUserTurns;
  const serverEnded = Boolean(error && /ended|turn_limit/.test(error.message));

  // Tell the server the chat is over (extraction runs there). Beacon survives page unload.
  const endSession = useCallback(() => {
    if (!sessionRef.current) return;
    navigator.sendBeacon?.("/api/momo/end", new Blob([JSON.stringify({ sessionId: sessionRef.current })], { type: "application/json" }));
  }, []);

  useEffect(() => {
    if (userTurns === 0) return;
    const onHide = () => endSession();
    window.addEventListener("pagehide", onHide);
    return () => window.removeEventListener("pagehide", onHide);
  }, [userTurns, endSession]);

  // Momo closed the chat (e.g. after the wrap-up summary): run the extraction right away.
  const endedSentRef = useRef<string | null>(null);
  useEffect(() => {
    if (!ended || busy || endedSentRef.current === sessionId) return;
    endedSentRef.current = sessionId;
    endSession();
  }, [ended, busy, sessionId, endSession]);

  // After 10 quiet minutes the chat counts as finished.
  useEffect(() => {
    if (userTurns === 0 || busy) return;
    if (idleRef.current) clearTimeout(idleRef.current);
    idleRef.current = setTimeout(endSession, IDLE_END_MS);
    return () => {
      if (idleRef.current) clearTimeout(idleRef.current);
    };
  }, [messages, busy, userTurns, endSession]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const startNewChat = () => {
    endSession();
    clearError();
    setInput("");
    setSessionId(newSessionId());
  };

  const submit = (text: string) => {
    const value = text.trim().slice(0, MOMO_LIMITS.maxMessageChars);
    if (!value || busy || ended || atLimit) return;
    clearError();
    sendMessage({ text: value });
    setInput("");
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const startRecording = async () => {
    setVoiceError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = ["audio/webm", "audio/mp4", "audio/ogg"].find((type) => MediaRecorder.isTypeSupported(type));
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => event.data.size > 0 && chunksRef.current.push(event.data);
      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        stopTimer();
        setRecording(false);
        const type = recorder.mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type });
        if (blob.size === 0) return;
        setTranscribing(true);
        try {
          const ext = type.includes("mp4") ? "mp4" : type.includes("ogg") ? "ogg" : "webm";
          const form = new FormData();
          form.append("audio", blob, `voice.${ext}`);
          const response = await fetch("/api/momo/transcribe", { method: "POST", body: form });
          const data = (await response.json()) as { text?: string };
          if (!response.ok || !data.text) throw new Error("transcription failed");
          // Voice only fills the box: the visitor checks the text, then sends.
          setInput((current) => (current ? `${current} ${data.text}` : (data.text ?? "")).slice(0, MOMO_LIMITS.maxMessageChars));
          inputRef.current?.focus();
        } catch {
          setVoiceError(t("voiceFailed"));
        } finally {
          setTranscribing(false);
        }
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      setSeconds(0);
      timerRef.current = setInterval(() => {
        setSeconds((value) => {
          if (value + 1 >= MOMO_LIMITS.maxRecordSeconds) recorderRef.current?.stop();
          return value + 1;
        });
      }, 1000);
    } catch {
      setVoiceError(t("micDenied"));
    }
  };

  const stopRecording = () => recorderRef.current?.state === "recording" && recorderRef.current.stop();

  useEffect(() => () => stopTimer(), []);

  const lastIsUser = messages[messages.length - 1]?.role === "user";
  const showTyping = status === "submitted" || (status === "streaming" && lastIsUser);
  const disabled = ended || atLimit || serverEnded;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t("title")}
      hidden={!open}
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-white shadow-soft sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-2xl sm:border sm:border-brand-blue/10"
    >
      {/* Header */}
      <div className="flex items-center gap-3 bg-brand-blue px-5 py-4 text-white">
        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white font-display text-lg font-bold text-brand-blue">
          M
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-base leading-tight font-bold">{t("title")}</p>
          <p className="text-xs text-white/80">{t("subtitle")}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={t("close")} className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white/15">
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Messages */}
      <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-brand-white px-4 py-4">
        <p className="rounded-xl bg-brand-neutral/60 px-3 py-2 text-xs leading-relaxed text-brand-text">
          {t.rich("privacy", { link: (chunks) => <Link href="/privacy" className="font-bold text-brand-blue underline">{chunks}</Link> })}
        </p>
        {messages.map((message) => {
          const text = textOf(message);
          if (!text) return null;
          const mine = message.role === "user";
          return (
            <div key={message.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed",
                  mine ? "rounded-br-md bg-brand-blue text-white whitespace-pre-wrap" : "rounded-bl-md border border-brand-blue/10 bg-white text-brand-text",
                )}
              >
                {mine ? text : <MessageText text={text} />}
              </div>
            </div>
          );
        })}
        {showTyping && (
          <div className="flex justify-start" aria-label={t("typing")}>
            <span className="inline-flex gap-1 rounded-2xl rounded-bl-md border border-brand-blue/10 bg-white px-4 py-3.5">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="size-1.5 animate-bounce rounded-full bg-brand-blue/60" style={{ animationDelay: `${dot * 150}ms` }} />
              ))}
            </span>
          </div>
        )}
        {error && !serverEnded && <p className="text-center text-xs text-brand-red">{t("error")}</p>}
        {disabled && (
          <div className="space-y-2 text-center">
            <p className="text-xs text-brand-text">{ended ? t("ended") : t("limit")}</p>
            <button type="button" onClick={startNewChat} className="text-sm font-bold text-brand-blue underline">
              {t("newChat")}
            </button>
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(input);
        }}
        className="border-t border-brand-blue/10 bg-white p-3"
      >
        {(voiceError || recording || transcribing) && (
          <p className={cn("mb-2 flex items-center gap-2 px-1 text-xs", voiceError ? "text-brand-red" : "text-brand-text")}>
            {recording && <span className="size-2 animate-pulse rounded-full bg-brand-red" aria-hidden="true" />}
            {transcribing && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
            {voiceError ?? (recording ? `${t("recording")} 0:${String(seconds).padStart(2, "0")}` : t("transcribing"))}
          </p>
        )}
        <div className="flex items-end gap-2">
          <label htmlFor="momo-input" className="sr-only">
            {t("placeholder")}
          </label>
          <textarea
            id="momo-input"
            ref={inputRef}
            rows={1}
            value={input}
            disabled={disabled || recording}
            maxLength={MOMO_LIMITS.maxMessageChars}
            placeholder={t("placeholder")}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                submit(input);
              }
            }}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-brand-blue/15 bg-brand-white px-3 py-2.5 text-[15px] text-brand-text outline-none placeholder:text-brand-text/60 focus:border-brand-blue disabled:opacity-60"
          />
          <button
            type="button"
            onClick={recording ? stopRecording : startRecording}
            disabled={disabled || transcribing || busy}
            aria-label={recording ? t("stopRecording") : t("record")}
            title={recording ? t("stopRecording") : t("record")}
            className={cn(
              "inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors disabled:opacity-40",
              recording ? "border-brand-red bg-brand-red text-white" : "border-brand-blue/20 text-brand-blue hover:bg-brand-neutral",
            )}
          >
            {recording ? <Square size={16} aria-hidden="true" /> : <Mic size={18} aria-hidden="true" />}
          </button>
          <button
            type="submit"
            disabled={disabled || busy || recording || !input.trim()}
            aria-label={t("send")}
            title={t("send")}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white transition-opacity disabled:opacity-40"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}

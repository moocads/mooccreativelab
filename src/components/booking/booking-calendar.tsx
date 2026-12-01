"use client";

import { ArrowLeft, CalendarCheck, Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type ContactMethod = "video" | "phone" | "wechat" | "whatsapp";
type ClientType = "company" | "agency";
type Step = "pick" | "details" | "done";
type Load = "loading" | "ready" | "error";

const METHODS: ContactMethod[] = ["video", "phone", "wechat", "whatsapp"];
const CLIENT_TYPES: ClientType[] = ["company", "agency"];

const noopSubscribe = () => () => {};
const serverTimeZone = () => "America/Toronto";

function browserTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Toronto";
  } catch {
    return "America/Toronto";
  }
}

/** Chip-style single choice (radio semantics). */
function Choice<T extends string>({ name, options, value, onChange, label }: { name: string; options: readonly T[]; value: T; onChange: (value: T) => void; label: (value: T) => string }) {
  return (
    <div role="radiogroup" aria-labelledby={`${name}-label`} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={value === option}
          onClick={() => onChange(option)}
          className={cn(
            "min-h-11 rounded-full border border-brand-blue/20 bg-white px-4 text-sm font-semibold text-brand-blue transition hover:border-brand-blue",
            value === option && "border-brand-blue bg-brand-blue text-white",
          )}
        >
          {label(option)}
        </button>
      ))}
    </div>
  );
}

/** Intro-call booking: pick a day and time (shown in the visitor's time zone), then leave details. */
export function BookingCalendar({ sourcePage, service = "enterprise" }: { sourcePage: string; service?: "enterprise" | "website" | "shopify" | "other" }) {
  const t = useTranslations("Booking");
  const locale = useLocale() as "en" | "zh";
  const formId = useId();
  // Visitor time zone on the client; MOOC's zone during server render (no hydration mismatch).
  const timeZone = useSyncExternalStore(noopSubscribe, browserTimeZone, serverTimeZone);
  const [slots, setSlots] = useState<string[]>([]);
  const [load, setLoad] = useState<Load>("loading");
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("pick");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "", contactDetail: "", message: "", website: "" });
  const [contactMethod, setContactMethod] = useState<ContactMethod>("video");
  const [clientType, setClientType] = useState<ClientType>("company");

  const intlLocale = locale === "zh" ? "zh-CN" : "en-US";
  const dayKey = useCallback((iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso)), [timeZone]);
  const formatDay = (iso: string) => ({
    weekday: new Intl.DateTimeFormat(intlLocale, { timeZone, weekday: "short" }).format(new Date(iso)),
    date: new Intl.DateTimeFormat(intlLocale, { timeZone, month: "short", day: "numeric" }).format(new Date(iso)),
  });
  const formatTime = (iso: string) => new Intl.DateTimeFormat(intlLocale, { timeZone, hour: "numeric", minute: "2-digit" }).format(new Date(iso));
  const formatFull = (iso: string) => new Intl.DateTimeFormat(intlLocale, { timeZone, weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(iso));

  // Bumped to refetch open slots (retry, or after a slot was taken).
  const [reloadKey, setReloadKey] = useState(0);
  const loadSlots = useCallback(() => {
    setLoad("loading");
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/booking/slots", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<{ slots: string[] }>;
      })
      .then((data) => {
        if (cancelled) return;
        setSlots(data.slots);
        setLoad("ready");
      })
      .catch(() => {
        if (!cancelled) setLoad("error");
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const days = useMemo(() => {
    const groups = new Map<string, string[]>();
    for (const iso of slots) {
      const key = dayKey(iso);
      groups.set(key, [...(groups.get(key) ?? []), iso]);
    }
    return [...groups.entries()].map(([key, times]) => ({ key, times }));
  }, [slots, dayKey]);

  const activeDay = days.find((item) => item.key === day) ?? days[0];
  const needsDetail = contactMethod !== "video";
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!slot) return;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startAt: slot, timeZone, contactMethod, clientType, service, locale, sourcePage }),
      });
      if (response.ok) {
        setStep("done");
        return;
      }
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (body.error === "slot_taken") {
        setError(t("errors.slotTaken"));
        setSlot(null);
        setStep("pick");
        loadSlots();
      } else if (body.error === "contact_detail_required") {
        setError(t("errors.contactDetail"));
      } else if (body.error === "rate_limited") {
        setError(t("errors.rateLimited"));
      } else {
        setError(t("errors.generic"));
      }
    } catch {
      setError(t("errors.generic"));
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "done" && slot) {
    return (
      <div role="status" className="rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-soft sm:p-10">
        <CalendarCheck className="text-brand-green" size={40} strokeWidth={1.5} aria-hidden="true" />
        <h3 className="type-h3 mt-6 text-2xl">{t("done.title")}</h3>
        <p className="type-body mt-2">{t("done.when", { time: formatFull(slot), zone: timeZone })}</p>
        <p className="type-body mt-2">{t("done.copy", { email: form.email })}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-soft sm:p-8">
      {error && (
        <p role="alert" className="mb-6 rounded-xl bg-brand-red/10 px-4 py-3 font-semibold text-brand-red">
          {error}
        </p>
      )}

      {step === "pick" && (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="type-h3">{t("pickTitle")}</h3>
            <p className="text-sm text-brand-text">{t("timezone", { zone: timeZone })}</p>
          </div>

          {load === "loading" && (
            <p className="mt-8 flex items-center gap-2 text-brand-text">
              <Loader2 className="animate-spin" size={20} aria-hidden="true" /> {t("loading")}
            </p>
          )}
          {load === "error" && (
            <div className="mt-8">
              <p className="text-brand-text">{t("errors.load")}</p>
              <Button type="button" variant="outline" className="mt-4" onClick={loadSlots}>{t("retry")}</Button>
            </div>
          )}
          {load === "ready" && days.length === 0 && <p className="mt-8 text-brand-text">{t("noSlots")}</p>}

          {load === "ready" && activeDay && (
            <div className="mt-6 grid gap-8 lg:grid-cols-[2fr_3fr]">
              <div>
                <p id={`${formId}-days`} className="mb-3 text-sm font-semibold text-brand-blue">{t("dayLabel")}</p>
                <ul aria-labelledby={`${formId}-days`} className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
                  {days.map((item) => {
                    const label = formatDay(item.times[0]);
                    const selected = item.key === activeDay.key;
                    return (
                      <li key={item.key}>
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setDay(item.key);
                            setSlot(null);
                          }}
                          className={cn(
                            "flex w-full flex-col items-center rounded-xl border border-brand-blue/15 px-2 py-3 text-brand-blue transition hover:border-brand-blue",
                            selected && "border-brand-blue bg-brand-blue text-white",
                          )}
                        >
                          <span className="text-xs font-semibold uppercase">{label.weekday}</span>
                          <span className="font-display text-sm font-bold">{label.date}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div>
                <p id={`${formId}-times`} className="mb-3 text-sm font-semibold text-brand-blue">{t("timeLabel", { minutes: 30 })}</p>
                <ul aria-labelledby={`${formId}-times`} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {activeDay.times.map((iso) => (
                    <li key={iso}>
                      <button
                        type="button"
                        aria-pressed={slot === iso}
                        onClick={() => {
                          setSlot(iso);
                          setError(null);
                          setStep("details");
                        }}
                        className={cn(
                          "min-h-11 w-full rounded-xl border border-brand-blue/20 px-3 font-semibold text-brand-blue transition hover:border-brand-blue hover:bg-brand-neutral",
                          slot === iso && "border-brand-blue bg-brand-blue text-white",
                        )}
                      >
                        {formatTime(iso)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {step === "details" && slot && (
        <form onSubmit={submit} noValidate={false} className="grid gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-neutral px-4 py-3">
            <p className="font-semibold text-brand-blue">
              {formatFull(slot)} <span className="text-sm font-normal text-brand-text">({timeZone})</span>
            </p>
            <Button type="button" variant="outline" size="sm" onClick={() => setStep("pick")}>
              <ArrowLeft size={16} aria-hidden="true" /> {t("change")}
            </Button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={`${formId}-name`}>{t("fields.name")} *</Label>
              <Input id={`${formId}-name`} required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${formId}-email`}>{t("fields.email")} *</Label>
              <Input id={`${formId}-email`} type="email" required autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${formId}-company`}>{t("fields.company")} *</Label>
              <Input id={`${formId}-company`} required autoComplete="organization" value={form.company} onChange={(event) => update("company", event.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${formId}-role`}>{t("fields.role")}</Label>
              <Input id={`${formId}-role`} autoComplete="organization-title" value={form.role} onChange={(event) => update("role", event.target.value)} placeholder={t("fields.rolePlaceholder")} />
            </div>
          </div>

          <div className="grid gap-3">
            <p id="clientType-label" className="text-sm font-semibold text-brand-blue">{t("fields.clientType")}</p>
            <Choice name="clientType" options={CLIENT_TYPES} value={clientType} onChange={setClientType} label={(value) => t(`clientTypes.${value}`)} />
          </div>

          <div className="grid gap-3">
            <p id="contactMethod-label" className="text-sm font-semibold text-brand-blue">{t("fields.contactMethod")}</p>
            <Choice name="contactMethod" options={METHODS} value={contactMethod} onChange={setContactMethod} label={(value) => t(`methods.${value}`)} />
            {needsDetail && (
              <div className="grid gap-2 md:max-w-md">
                <Label htmlFor={`${formId}-detail`}>{t(`detailLabels.${contactMethod}`)} *</Label>
                <Input id={`${formId}-detail`} required value={form.contactDetail} onChange={(event) => update("contactDetail", event.target.value)} autoComplete={contactMethod === "wechat" ? "off" : "tel"} />
              </div>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor={`${formId}-message`}>{t("fields.message")}</Label>
            <Textarea id={`${formId}-message`} rows={4} maxLength={2000} value={form.message} onChange={(event) => update("message", event.target.value)} placeholder={t("fields.messagePlaceholder")} />
          </div>

          {/* Honeypot: hidden from people and assistive tech. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor={`${formId}-website`}>Website</label>
            <input id={`${formId}-website`} tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update("website", event.target.value)} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting && <Loader2 className="animate-spin" size={20} aria-hidden="true" />}
              {submitting ? t("submitting") : t("submit")}
            </Button>
            <p className="text-sm text-brand-text">{t("privacy")}</p>
          </div>
        </form>
      )}
    </div>
  );
}

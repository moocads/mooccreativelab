"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const steps = ["Basic information", "Company", "Style & references", "Budget & timeline", "Review"] as const;
const services = ["Website", "Ecommerce", "Enterprise FDE + Production", "Ongoing growth", "Not sure yet"] as const;
const styles = ["Bold editorial", "Refined minimal", "Immersive 3D", "System-led", "Warm and expressive"] as const;
const budgets = ["CAD $5k–$10k", "CAD $10k–$20k", "CAD $20k–$40k", "CAD $40k+", "Need guidance"] as const;
const timelines = ["As soon as possible", "1–2 months", "3–4 months", "5+ months", "Flexible"] as const;

type InquiryData = {
  name: string;
  email: string;
  role: string;
  company: string;
  website: string;
  industry: string;
  service: string;
  style: string;
  references: string;
  context: string;
  budget: string;
  timeline: string;
};

const initialData: InquiryData = { name: "", email: "", role: "", company: "", website: "", industry: "", service: "", style: "", references: "", context: "", budget: "", timeline: "" };

function ChoiceGrid({ options, value, onChange, columns = 3 }: { options: readonly string[]; value: string; onChange: (value: string) => void; columns?: 2 | 3 }) {
  return (
    <div className={cn("grid gap-3", columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}>
      {options.map((option) => (
        <button key={option} type="button" onClick={() => onChange(option)} className={cn("min-h-24 rounded-2xl border bg-white/60 p-4 text-left font-semibold text-brand-navy transition hover:border-brand-blue hover:bg-white", value === option && "border-brand-blue bg-brand-blue text-white shadow-soft")}>
          <span className="flex items-center justify-between gap-3">{option}{value === option && <Check size={18} />}</span>
        </button>
      ))}
    </div>
  );
}

export function InquiryWizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<InquiryData>(initialData);
  const [complete, setComplete] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const update = (field: keyof InquiryData, value: string) => setData((current) => ({ ...current, [field]: value }));
  const valid = useMemo(() => {
    if (step === 0) return data.name.trim().length > 1 && data.email.includes("@");
    if (step === 1) return data.company.trim().length > 1 && Boolean(data.service);
    if (step === 2) return Boolean(data.style);
    if (step === 3) return Boolean(data.budget) && Boolean(data.timeline);
    return true;
  }, [data, step]);

  async function submit() {
    setSending(true);
    setError(null);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      setComplete(true);
    } catch {
      setError("We couldn't send your brief. Please try again, or email info@moocads.com.");
    } finally {
      setSending(false);
    }
  }

  if (complete) {
    return (
      <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl rounded-[2rem] border bg-white/65 p-7 shadow-soft sm:p-12">
        <span className="mb-10 grid size-16 place-items-center rounded-full bg-brand-blue text-white"><Check size={28} /></span>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">Brief sent</p>
        <h2 className="font-display text-3xl font-black leading-tight text-brand-navy sm:text-5xl">Thanks — we have your project outline.</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-ink/70">A member of the Mooc team will reply to {data.email} within one business day.</p>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-10 overflow-x-auto pb-2">
        <ol className="grid min-w-[48rem] grid-cols-5 border-y">
          {steps.map((label, index) => (
            <li key={label} className={cn("border-r px-4 py-4 last:border-r-0", index === step && "bg-brand-blue text-white")}>
              <span className={cn("mb-2 block font-display text-xs font-bold", index <= step ? "text-brand-blue" : "text-brand-blue/45")}>0{index + 1}</span>
              <span className="text-sm font-semibold">{label}</span>
            </li>
          ))}
        </ol>
      </div>
      <Progress value={(step + 1) * 20} className="mb-10" />

      <div className="rounded-[2rem] border bg-white/55 p-5 shadow-soft sm:p-8 lg:p-12">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={reduceMotion ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -24 }} transition={{ duration: 0.28 }}>
            {step === 0 && <div><StepHeader index="01" title="Let&apos;s start with you." copy="Who should we speak with about this project?" /><div className="grid gap-5 md:grid-cols-2"><Field label="Your name" id="name"><Input id="name" autoComplete="name" value={data.name} onChange={(event) => update("name", event.target.value)} placeholder="Full name" /></Field><Field label="Work email" id="email"><Input id="email" type="email" autoComplete="email" value={data.email} onChange={(event) => update("email", event.target.value)} placeholder="name@company.com" /></Field><Field label="Role" id="role"><Input id="role" value={data.role} onChange={(event) => update("role", event.target.value)} placeholder="Founder, marketing lead, operations..." /></Field></div></div>}
            {step === 1 && <div><StepHeader index="02" title="Tell us about the company." copy="This helps us understand the context before recommending a service path." /><div className="grid gap-5 md:grid-cols-2"><Field label="Company name" id="company"><Input id="company" value={data.company} onChange={(event) => update("company", event.target.value)} placeholder="Company or organization" /></Field><Field label="Current website" id="website"><Input id="website" type="url" value={data.website} onChange={(event) => update("website", event.target.value)} placeholder="https://" /></Field><Field label="Industry" id="industry"><Input id="industry" value={data.industry} onChange={(event) => update("industry", event.target.value)} placeholder="Hospitality, construction, technology..." /></Field></div><div className="mt-8"><Label className="mb-3 block">What do you need?</Label><ChoiceGrid options={services} value={data.service} onChange={(value) => update("service", value)} /></div></div>}
            {step === 2 && <div><StepHeader index="03" title="Show us the direction." copy="Choose the closest starting point. We use references to understand taste—not to copy another brand." /><ChoiceGrid options={styles} value={data.style} onChange={(value) => update("style", value)} /><div className="mt-8 grid gap-5 md:grid-cols-2"><Field label="Reference links" id="references"><Textarea id="references" value={data.references} onChange={(event) => update("references", event.target.value)} placeholder="Paste one URL per line" /></Field><Field label="What should we notice?" id="context"><Textarea id="context" value={data.context} onChange={(event) => update("context", event.target.value)} placeholder="Tell us what feels right—or what to avoid." /></Field></div></div>}
            {step === 3 && <div><StepHeader index="04" title="Set useful boundaries." copy="A realistic range lets us shape the right scope instead of forcing every project into the same package." /><Label className="mb-3 block">Budget range</Label><ChoiceGrid options={budgets} value={data.budget} onChange={(value) => update("budget", value)} /><Label className="mb-3 mt-8 block">Ideal timeline</Label><ChoiceGrid options={timelines} value={data.timeline} onChange={(value) => update("timeline", value)} /></div>}
            {step === 4 && <div><StepHeader index="05" title="Review the project outline." copy="Check the details below. You can go back and adjust any section before sending." /><div className="grid gap-3 sm:grid-cols-2"><ReviewRow label="Contact" value={`${data.name} · ${data.email}`} /><ReviewRow label="Company" value={`${data.company}${data.industry ? ` · ${data.industry}` : ""}`} /><ReviewRow label="Service" value={data.service} /><ReviewRow label="Style" value={data.style} /><ReviewRow label="Budget" value={data.budget} /><ReviewRow label="Timeline" value={data.timeline} />{data.references && <ReviewRow label="References" value={data.references} wide />}</div></div>}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex items-center justify-between gap-4 border-t pt-6">
          <Button variant="ghost" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}><ArrowLeft size={18} /> Back</Button>
          {step < steps.length - 1 ? <Button onClick={() => setStep((current) => current + 1)} disabled={!valid}>Next <ArrowRight size={18} /></Button> : <Button onClick={submit} disabled={sending}>{sending ? "Sending…" : "Send brief"} <Check size={18} /></Button>}
        </div>
      </div>
      {error ? <p role="alert" className="mt-5 text-sm font-semibold text-[#E52D1F]">{error}</p> : <p className="mt-5 flex items-center gap-2 text-sm text-brand-ink/55"><ExternalLink size={15} /> Your brief goes straight to the Mooc team and is never shared.</p>}
    </div>
  );
}

function StepHeader({ index, title, copy }: { index: string; title: string; copy: string }) {
  return <div className="mb-10"><p className="mb-4 font-display text-sm font-bold text-brand-blue">{index}</p><h2 className="font-display text-3xl font-black leading-tight tracking-[-0.04em] text-brand-navy sm:text-5xl">{title}</h2><p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-ink/65">{copy}</p></div>;
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return <div className="space-y-2"><Label htmlFor={id}>{label}</Label>{children}</div>;
}

function ReviewRow({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return <div className={cn("rounded-2xl bg-brand-neutral p-5", wide && "sm:col-span-2")}><p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-blue">{label}</p><p className="whitespace-pre-line font-semibold text-brand-navy">{value || "Not provided"}</p></div>;
}

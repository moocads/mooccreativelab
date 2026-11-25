"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Loader2, Pause, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type DemoScene = {
  key: "update" | "quote" | "bilingual";
  prompt: string;
  title: string;
  /** "label" or "label|value" */
  rows: string[];
  status: string;
};

type Labels = { pause: string; play: string; working: string; worked: string; description: string };

/** Optional real screenshots per scene (main tile 480×620, back tiles 300×340 and 320×400). Mock pages render until set. */
const TILE_IMAGES: Record<DemoScene["key"], { main?: string; back1?: string; back2?: string }> = {
  update: {},
  quote: {},
  bilingual: {},
};

const ACCENTS: Record<DemoScene["key"], { bg: string; accent: string; soft: string }> = {
  update: { bg: "#fdf3e7", accent: "#e2793a", soft: "#f6dcc0" },
  quote: { bg: "#eef0f7", accent: "#2a3d97", soft: "#dfe2ee" },
  bilingual: { bg: "#eaf6ec", accent: "#329d48", soft: "#cfe9d4" },
};

const WORK_SECONDS: Record<DemoScene["key"], number> = { update: 23, quote: 6, bilingual: 41 };

// Design canvas, scaled to the column width.
const W = 600;
const H = 440;
const TYPE_MS = 38;

/** A tiny website drawn in CSS, used until real screenshots are provided. */
function MockPage({ scene, variant, src }: { scene: DemoScene["key"]; variant: "main" | "back"; src?: string }) {
  const c = ACCENTS[scene];
  if (src) return <Image src={src} alt="" fill sizes="240px" className="object-cover" />;
  return (
    <div className="absolute inset-0 flex flex-col gap-2 p-3" style={{ background: c.bg }}>
      <div className="flex items-center justify-between">
        <span className="h-2.5 w-10 rounded-full" style={{ background: c.accent }} />
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-5 rounded-full bg-white/80" />)}
        </span>
      </div>
      <div className="mt-1 flex-1 rounded-lg" style={{ background: c.soft }}>
        {variant === "main" && (
          <div className="flex h-full flex-col justify-end gap-1.5 p-3">
            <span className="h-3 w-3/4 rounded-full" style={{ background: c.accent }} />
            <span className="h-3 w-1/2 rounded-full" style={{ background: c.accent }} />
            <span className="mt-1 h-1.5 w-2/3 rounded-full bg-white/80" />
            <span className="h-1.5 w-1/2 rounded-full bg-white/80" />
            <span className="mt-2 h-4 w-16 rounded-full" style={{ background: c.accent }} />
          </div>
        )}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => <span key={i} className="h-8 rounded-md bg-white/80" />)}
      </div>
    </div>
  );
}

type Phase = "tiles" | "select" | "typing" | "working" | "panel" | "exit";

export function HeroDemo({ scenes, labels }: { scenes: DemoScene[]; labels: Labels }) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("tiles");
  const [typed, setTyped] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const scene = scenes[index];
  const running = !paused && inView && !reduceMotion;
  const showAll = !!reduceMotion;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const resize = new ResizeObserver(([entry]) => setScale(Math.min(1.2, entry.contentRect.width / W)));
    resize.observe(root);
    const visibility = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    visibility.observe(root);
    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, []);

  // Scene timeline. Restarts the current scene when resumed.
  useEffect(() => {
    if (!running) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const length = scene.prompt.length;
    const typingStart = 1500;
    const typingEnd = typingStart + length * TYPE_MS;

    at(0, () => {
      setPhase("tiles");
      setTyped(0);
    });
    at(900, () => setPhase("select"));
    at(typingStart, () => setPhase("typing"));
    for (let i = 1; i <= length; i += 1) at(typingStart + i * TYPE_MS, () => setTyped(i));
    at(typingEnd + 300, () => setPhase("working"));
    at(typingEnd + 1300, () => setPhase("panel"));
    at(typingEnd + 5600, () => setPhase("exit"));
    at(typingEnd + 6200, () => setIndex((current) => (current + 1) % scenes.length));
    return () => timers.forEach(clearTimeout);
  }, [running, index, scene.prompt.length, scenes.length]);

  const order: Phase[] = ["tiles", "select", "typing", "working", "panel", "exit"];
  const reached = (p: Phase) => showAll || order.indexOf(phase) >= order.indexOf(p);
  const visible = showAll || phase !== "exit";
  const images = TILE_IMAGES[scene.key];

  return (
    <div className="relative w-full">
      <p className="sr-only">{labels.description}</p>
      <div ref={rootRef} aria-hidden="true" className="relative w-full" style={{ height: H * scale }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          {/* grid decoration */}
          <span
            className="absolute bottom-0 right-0 h-40 w-56 opacity-60"
            style={{
              backgroundImage: "linear-gradient(rgba(42,61,151,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(42,61,151,.18) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage: "linear-gradient(135deg, transparent 10%, black 60%)",
            }}
          />
          <AnimatePresence mode="wait">
            {visible && (
              <motion.div key={scene.key} className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                {/* stacked tiles */}
                <motion.div
                  initial={showAll ? false : { opacity: 0, y: 24, rotate: -6 }}
                  animate={{ opacity: 1, y: 0, rotate: -3 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-[150px] top-[24px] h-[170px] w-[150px] overflow-hidden rounded-xl shadow-soft"
                >
                  <MockPage scene={scene.key} variant="back" src={images.back1} />
                </motion.div>
                <motion.div
                  initial={showAll ? false : { opacity: 0, y: 24, rotate: 4 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-[110px] top-[110px] h-[200px] w-[160px] overflow-hidden rounded-xl shadow-soft"
                >
                  <MockPage scene={scene.key} variant="back" src={images.back2} />
                </motion.div>
                <motion.div
                  initial={showAll ? false : { opacity: 0, y: 32, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-[220px] top-[60px] h-[300px] w-[232px] overflow-hidden rounded-sm shadow-float"
                >
                  <MockPage scene={scene.key} variant="main" src={images.main} />
                </motion.div>
                {/* selection outline + handles */}
                {reached("select") && (
                  <motion.div
                    initial={showAll ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute left-[220px] top-[60px] h-[300px] w-[232px] border-2 border-brand-blue"
                  >
                    {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"].map((pos) => (
                      <span key={pos} className={`absolute size-3 rounded-full border-2 border-brand-blue bg-white ${pos}`} />
                    ))}
                  </motion.div>
                )}
                {/* prompt bubble */}
                {reached("typing") && (
                  <motion.div
                    initial={showAll ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute left-0 top-[190px] max-w-[300px] rounded-2xl rounded-bl-sm bg-brand-blue px-4 py-3 text-[15px] leading-snug text-white shadow-float"
                  >
                    {showAll ? scene.prompt : scene.prompt.slice(0, typed)}
                    {!showAll && typed < scene.prompt.length && <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-white" />}
                  </motion.div>
                )}
                {/* result panel */}
                {reached("working") && (
                  <motion.div
                    initial={showAll ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-[120px] w-[250px] rounded-xl bg-[#1b2559] p-4 text-white shadow-float"
                  >
                    <p className="flex items-center gap-1.5 text-[12px] text-white/70">
                      {reached("panel") ? <Sparkles size={13} /> : <Loader2 size={13} className="animate-spin" />}
                      {reached("panel") ? labels.worked.replace("{seconds}", String(WORK_SECONDS[scene.key])) : labels.working}
                    </p>
                    {reached("panel") && (
                      <>
                        <p className="mt-3 font-display text-[15px] font-bold">{scene.title}</p>
                        <ul className="mt-3 grid gap-1.5">
                          {scene.rows.map((row, rowIndex) => {
                            const [label, value] = row.split("|");
                            return (
                              <motion.li
                                key={row}
                                initial={showAll ? false : { opacity: 0, x: 8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.15 + rowIndex * 0.25 }}
                                className="flex items-center justify-between gap-3 rounded-md bg-white/10 px-2.5 py-2 text-[13px]"
                              >
                                <span className="flex items-center gap-1.5">
                                  {!value && <Check size={14} className="shrink-0 text-[#6fd884]" />}
                                  {label}
                                </span>
                                {value && <span className="font-bold text-[#6fd884]">{value}</span>}
                              </motion.li>
                            );
                          })}
                        </ul>
                        <motion.p
                          initial={showAll ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.15 + scene.rows.length * 0.25 }}
                          className="mt-3 flex items-center gap-1.5 border-t border-white/15 pt-2.5 text-[12px] text-[#6fd884]"
                        >
                          <Check size={14} /> {scene.status}
                        </motion.p>
                      </>
                    )}
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? labels.play : labels.pause}
          className="absolute bottom-0 right-0 grid size-8 place-items-center rounded-full border border-brand-blue/20 bg-white/80 text-brand-blue hover:bg-white"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}

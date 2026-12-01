"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, CirclePause, CirclePlay, MoveHorizontal } from "lucide-react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { FocusEvent, MouseEvent, PointerEvent } from "react";
import type { Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export type MarqueeProject = Pick<Project, "slug" | "client" | "category" | "service" | "year" | "image" | "summary" | "deliverables">;

export type WorkMarqueeCopy = {
  eyebrow: string;
  title: string;
  all: string;
  learnMore: string;
  pause: string;
  play: string;
  dragHint: string;
};

/** Auto-scroll speed in px/s. */
const SPEED = 36;
/** Every rendered copy of a row holds at least this many cards, so one copy is wider than the viewport. */
const MIN_PER_SET = 6;
/** The track renders the set three times; the middle one is the focusable copy. */
const SETS = 3;

export function WorkMarquee({ projects, copy }: { projects: MarqueeProject[]; copy: WorkMarqueeCopy }) {
  const reduceMotion = useReducedMotion();
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reduceMotion;

  // 8+ projects: split across the two rows. Fewer: both rows show everything, the lower one offset and reversed.
  const split = projects.length >= 8;
  const upper = split ? projects.filter((_, i) => i % 2 === 0) : projects;
  const half = Math.ceil(projects.length / 2);
  const lower = split
    ? projects.filter((_, i) => i % 2 === 1)
    : [...projects.slice(half), ...projects.slice(0, half)].reverse();

  return (
    <section aria-labelledby="home-work-title" className="overflow-hidden bg-brand-white py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading id="home-work-title" eyebrow={copy.eyebrow} title={copy.title} />
          </Reveal>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-sm text-brand-text sm:inline-flex">
              <MoveHorizontal size={16} aria-hidden="true" />
              {copy.dragHint}
            </span>
            <button
              type="button"
              onClick={() => setUserPlaying(!playing)}
              aria-pressed={!playing}
              aria-label={playing ? copy.pause : copy.play}
              title={playing ? copy.pause : copy.play}
              className="inline-flex size-10 items-center justify-center rounded-full text-brand-blue transition-opacity hover:opacity-70"
            >
              {playing ? <CirclePause size={24} aria-hidden="true" /> : <CirclePlay size={24} aria-hidden="true" />}
            </button>
            <Link href="/works" className="inline-flex items-center gap-2 font-bold text-brand-blue hover:underline">
              {copy.all} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>

      <div className="relative mt-12 space-y-4 sm:space-y-6">
        <MarqueeRow projects={upper} direction={1} paused={!playing} focusable learnMore={copy.learnMore} />
        <MarqueeRow projects={lower} direction={-1} paused={!playing} focusable={split} learnMore={copy.learnMore} />

        {/* Edge fades */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-brand-white to-transparent sm:w-24 lg:w-48" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-brand-white to-transparent sm:w-24 lg:w-48" />
      </div>
    </section>
  );
}

type RowProps = {
  projects: MarqueeProject[];
  /** 1 = content travels left → right, -1 = right → left. */
  direction: 1 | -1;
  paused: boolean;
  /** False when this row only repeats the other row (kept out of the tab order and the a11y tree). */
  focusable: boolean;
  learnMore: string;
};

function MarqueeRow({ projects, direction, paused, focusable, learnMore }: RowProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const setWidth = useRef(0);
  const position = useRef(0);
  const velocity = useRef(direction * SPEED);
  const hovered = useRef(false);
  /** While a card has keyboard focus the row stops wrapping and holds this x. */
  const focusX = useRef<number | null>(null);
  const drag = useRef({ active: false, captured: false, id: -1, startX: 0, lastX: 0, lastT: 0, v: 0 });
  const suppressClick = useRef(false);

  const repeats = Math.max(1, Math.ceil(MIN_PER_SET / Math.max(projects.length, 1)));
  const set = Array.from({ length: repeats }, () => projects).flat();

  useEffect(() => {
    const el = setRef.current;
    if (!el) return;
    const measure = () => {
      setWidth.current = el.offsetWidth;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const width = setWidth.current;
    if (!width) return;
    if (focusX.current !== null) {
      x.set(focusX.current);
      return;
    }
    if (!drag.current.active) {
      const dt = Math.min(delta, 64) / 1000;
      const target = paused || hovered.current ? 0 : direction * SPEED;
      // Ease toward the target speed: smooth stop on hover, smooth resume, and inertia after a fling.
      velocity.current += (target - velocity.current) * (1 - Math.exp(-dt * 3.5));
      position.current += velocity.current * dt;
    }
    const wrapped = ((position.current % width) + width) % width;
    x.set(wrapped - width);
  });

  const leaveFocusMode = () => {
    if (focusX.current === null) return;
    position.current = focusX.current + setWidth.current;
    focusX.current = null;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    leaveFocusMode();
    drag.current = { active: true, captured: false, id: event.pointerId, startX: event.clientX, lastX: event.clientX, lastT: event.timeStamp, v: 0 };
    suppressClick.current = false;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active || event.pointerId !== d.id) return;
    if (!d.captured) {
      // Small movements stay clicks; only capture once the pointer really travels.
      if (Math.abs(event.clientX - d.startX) < 6) return;
      d.captured = true;
      suppressClick.current = true;
      viewportRef.current?.setPointerCapture(event.pointerId);
    }
    const dx = event.clientX - d.lastX;
    const dt = Math.max(event.timeStamp - d.lastT, 1);
    position.current += dx;
    d.v = 0.8 * ((dx / dt) * 1000) + 0.2 * d.v;
    d.lastX = event.clientX;
    d.lastT = event.timeStamp;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active || event.pointerId !== d.id) return;
    d.active = false;
    if (d.captured) {
      const stale = event.timeStamp - d.lastT > 80;
      velocity.current = stale ? 0 : Math.max(-2400, Math.min(2400, d.v));
      if (viewportRef.current?.hasPointerCapture(event.pointerId)) viewportRef.current.releasePointerCapture(event.pointerId);
    }
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  };

  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const viewport = viewportRef.current;
    if (!viewport || !target.matches(":focus-visible")) return;
    viewport.scrollLeft = 0;
    const card = target.getBoundingClientRect();
    const view = viewport.getBoundingClientRect();
    const pad = Math.min(96, view.width * 0.08);
    let next = x.get();
    if (card.left < view.left + pad) next += view.left + pad - card.left;
    else if (card.right > view.right - pad) next -= card.right - (view.right - pad);
    focusX.current = next;
    velocity.current = 0;
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (viewportRef.current?.contains(event.relatedTarget as Node | null)) return;
    leaveFocusMode();
  };

  return (
    <div
      ref={viewportRef}
      aria-hidden={focusable ? undefined : true}
      className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") hovered.current = true;
      }}
      onPointerLeave={() => {
        hovered.current = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        {Array.from({ length: SETS }, (_, setIndex) => (
          <div key={setIndex} ref={setIndex === 0 ? setRef : undefined} className="flex">
            {set.map((project, index) => {
              // Only the first appearance of each project in the middle copy is reachable by keyboard / screen readers.
              const live = focusable && setIndex === 1 && index < projects.length;
              return <WorkCard key={`${setIndex}-${index}`} project={project} live={live} learnMore={learnMore} />;
            })}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function WorkCard({ project, live, learnMore }: { project: MarqueeProject; live: boolean; learnMore: string }) {
  return (
    <Link
      href={`/works/${project.slug}`}
      draggable={false}
      tabIndex={live ? undefined : -1}
      aria-hidden={live ? undefined : true}
      className="group/card relative mr-4 block aspect-[16/11] w-[78vw] max-w-[480px] shrink-0 overflow-hidden rounded-2xl bg-brand-neutral sm:mr-6 sm:w-[420px] lg:w-[480px]"
    >
      <Image
        src={project.image}
        alt={`${project.client} website homepage`}
        fill
        draggable={false}
        sizes="(min-width: 1024px) 480px, (min-width: 640px) 420px, 78vw"
        className="pointer-events-none object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-105 group-focus-visible/card:scale-105"
      />
      {/* Resting state: title only, on a soft bottom scrim for legibility. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#101a4a]/75 to-transparent transition-opacity duration-300 group-hover/card:opacity-0 group-focus-visible/card:opacity-0" />
      <h3 className="absolute bottom-0 left-0 p-5 font-display text-lg leading-snug font-bold text-white transition-opacity duration-300 group-hover/card:opacity-0 group-focus-visible/card:opacity-0 sm:p-6 sm:text-2xl">
        {project.client}
      </h3>

      {/* Hover / focus: solid panel, 20% of the card height, fades in. */}
      <div className="absolute inset-x-0 bottom-0 flex h-[20%] min-h-16 items-center justify-between gap-4 bg-brand-blue px-5 text-white opacity-0 transition-opacity duration-300 ease-out group-hover/card:opacity-100 group-focus-visible/card:opacity-100 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-display text-base leading-tight font-bold sm:text-lg">{project.client}</p>
          <p className="mt-1 truncate text-xs text-white/80 sm:text-sm">{project.service}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-blue">
          {learnMore}
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
      {/* Hover / focus border: an overlay, so the card never changes size. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-3 border-brand-blue opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 group-focus-visible/card:opacity-100" />
    </Link>
  );
}

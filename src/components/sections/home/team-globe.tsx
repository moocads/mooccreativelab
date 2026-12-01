"use client";

import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LAND_DOTS } from "@/data/globe-land-dots";
import { cn } from "@/lib/utils";

export type GlobeCity = {
  key: string;
  name: string;
  lat: number;
  lng: number;
  /** Headquarters gets a larger marker and an extra badge. */
  hq?: boolean;
  /** Label placement relative to the marker, to avoid overlaps (e.g. Shanghai vs Shenzhen). */
  labelSide?: "right" | "left";
  labelDy?: number;
};

type TeamGlobeProps = {
  cities: GlobeCity[];
  hqLabel: string;
  labels: { pause: string; play: string; drag: string };
  className?: string;
};

const DEG = Math.PI / 180;
const GREEN = "50, 157, 72"; // #329D48
const IDLE_SPEED = 0.0016; // radians per frame-ish (scaled by dt)
const TILT = 18 * DEG;

/** Unit vector for lat/lng (y up, z toward viewer at lng = 0). */
function toVec(lat: number, lng: number): [number, number, number] {
  const la = lat * DEG;
  const lo = lng * DEG;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}

// Precompute land dot vectors once.
const DOTS = (() => {
  const n = LAND_DOTS.length / 2;
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const [x, y, z] = toVec(LAND_DOTS[i * 2 + 1] / 10, LAND_DOTS[i * 2] / 10);
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
})();

function slerp(a: number[], b: number[], t: number) {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-4) return a.slice();
  const s = Math.sin(omega);
  const wa = Math.sin((1 - t) * omega) / s;
  const wb = Math.sin(t * omega) / s;
  return [a[0] * wa + b[0] * wb, a[1] * wa + b[1] * wb, a[2] * wa + b[2] * wb];
}

/** Rotation that brings a longitude to the front of the globe. */
const facing = (lng: number) => -lng * DEG;

export function TeamGlobe({ cities, hqLabel, labels, className }: TeamGlobeProps) {
  const reduceMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const hq = cities.find((c) => c.hq) ?? cities[0];
  const state = useRef({
    rot: facing(hq.lng - 45),
    tilt: TILT,
    vel: 0,
    target: null as number | null,
    dragging: false,
    lastX: 0,
    lastY: 0,
    inView: true,
    t: 0,
  });

  const running = !paused && !reduceMotion;
  const runningRef = useRef(running);
  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let size = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = wrap.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      state.current.inView = entry.isIntersecting;
    });
    io.observe(wrap);

    const cityVecs = cities.map((c) => toVec(c.lat, c.lng));
    const hqIndex = Math.max(0, cities.findIndex((c) => c.hq));
    const arcs = cityVecs
      .map((v, i) => ({ i, v }))
      .filter(({ i }) => i !== hqIndex)
      .map(({ i, v }) => {
        const a = cityVecs[hqIndex];
        const dist = Math.acos(Math.min(1, a[0] * v[0] + a[1] * v[1] + a[2] * v[2]));
        const pts: number[][] = [];
        const steps = 48;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const p = slerp(a, v, t);
          const lift = 1 + Math.sin(Math.PI * t) * (0.04 + dist * 0.07);
          pts.push([p[0] * lift, p[1] * lift, p[2] * lift]);
        }
        return { pts, offset: i * 0.23 };
      });

    const font = getComputedStyle(wrap).fontFamily || "sans-serif";
    let raf = 0;
    let last = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const st = state.current;
      const dt = Math.min(48, now - last) / 16.67;
      last = now;
      if (!st.inView || document.hidden) return;

      const animate = runningRef.current;
      if (animate) st.t += dt * 0.012;

      // Rotation: target easing > drag inertia > idle spin
      if (!st.dragging) {
        if (st.target !== null) {
          let d = st.target - st.rot;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          st.rot += d * Math.min(1, 0.08 * dt);
          if (Math.abs(d) < 0.002) st.target = null;
        } else if (Math.abs(st.vel) > 0.0002) {
          st.rot += st.vel * dt;
          st.vel *= Math.pow(0.94, dt);
        } else if (animate) {
          st.rot += IDLE_SPEED * dt;
        }
        st.tilt += (TILT - st.tilt) * 0.03 * dt;
      }

      const W = canvas.width;
      const R = W * 0.37;
      const cx = W / 2;
      const cy = W / 2;
      const cosR = Math.cos(st.rot);
      const sinR = Math.sin(st.rot);
      const cosT = Math.cos(st.tilt);
      const sinT = Math.sin(st.tilt);
      const project = (x0: number, y0: number, z0: number) => {
        const x1 = x0 * cosR + z0 * sinR;
        const z1 = -x0 * sinR + z0 * cosR;
        const y = y0 * cosT - z1 * sinT;
        const z = y0 * sinT + z1 * cosT;
        return [cx + x1 * R, cy - y * R, z, x1, y] as const;
      };

      ctx.clearRect(0, 0, W, W);

      // Atmosphere glow + sphere body
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.22);
      glow.addColorStop(0, "rgba(223,226,238,0.16)");
      glow.addColorStop(1, "rgba(223,226,238,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2);
      ctx.fill();

      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, "rgba(255,255,255,0.14)");
      body.addColorStop(1, "rgba(255,255,255,0.03)");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 1 * dpr;
      ctx.stroke();

      // Land dots, batched into alpha buckets
      const buckets: number[][] = [[], [], [], [], [], []];
      for (let i = 0; i < DOTS.length; i += 3) {
        const [sx, sy, z] = project(DOTS[i], DOTS[i + 1], DOTS[i + 2]);
        const b = z < 0 ? 0 : 1 + Math.min(4, Math.floor(z * 5));
        buckets[b].push(sx, sy);
      }
      const dotR = Math.max(1, R * 0.0105);
      buckets.forEach((pts, b) => {
        if (!pts.length) return;
        ctx.fillStyle = b === 0 ? "rgba(255,255,255,0.10)" : `rgba(255,255,255,${0.3 + b * 0.14})`;
        ctx.beginPath();
        const r = b === 0 ? dotR * 0.75 : dotR;
        for (let k = 0; k < pts.length; k += 2) {
          ctx.moveTo(pts[k] + r, pts[k + 1]);
          ctx.arc(pts[k], pts[k + 1], r, 0, Math.PI * 2);
        }
        ctx.fill();
      });

      // Connection arcs from HQ with a travelling pulse
      const visible = (z: number, x: number, y: number) => z > 0 || x * x + y * y > 1;
      ctx.lineCap = "round";
      for (const arc of arcs) {
        ctx.lineWidth = 1.2 * dpr;
        for (let s = 1; s < arc.pts.length; s++) {
          const a = project(arc.pts[s - 1][0], arc.pts[s - 1][1], arc.pts[s - 1][2]);
          const b = project(arc.pts[s][0], arc.pts[s][1], arc.pts[s][2]);
          if (!visible(b[2], b[3], b[4])) continue;
          ctx.strokeStyle = `rgba(${GREEN},${0.35 + Math.max(0, b[2]) * 0.4})`;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        }
        if (animate || !reduceMotion) {
          const p = (st.t + arc.offset) % 1;
          const idx = Math.floor(p * (arc.pts.length - 1));
          const q = arc.pts[idx];
          const [sx, sy, z, x, y] = project(q[0], q[1], q[2]);
          if (visible(z, x, y)) {
            ctx.fillStyle = "rgba(255,255,255,0.95)";
            ctx.beginPath();
            ctx.arc(sx, sy, 2.2 * dpr, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // City markers + labels
      ctx.textBaseline = "middle";
      cities.forEach((city, i) => {
        const v = cityVecs[i];
        const [sx, sy, z] = project(v[0], v[1], v[2]);
        if (z < -0.05) return;
        const fade = Math.min(1, (z + 0.05) / 0.25);
        const isHq = !!city.hq;
        const r = (isHq ? 5 : 4) * dpr;

        // pulse ring
        const phase = (st.t * 2.2 + i * 0.37) % 1;
        ctx.strokeStyle = `rgba(${GREEN},${(1 - phase) * 0.8 * fade})`;
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.arc(sx, sy, r + phase * 14 * dpr, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `rgba(${GREEN},${fade})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(255,255,255,${fade})`;
        ctx.lineWidth = 1.5 * dpr;
        ctx.stroke();

        // label pill
        const highlight = active === city.key;
        const text = isHq ? `${city.name} · ${hqLabel}` : city.name;
        ctx.font = `${isHq ? 700 : 600} ${12 * dpr}px ${font}`;
        const tw = ctx.measureText(text).width;
        const padX = 7 * dpr;
        const h = 20 * dpr;
        const side = city.labelSide ?? "right";
        const pillW = tw + padX * 2;
        const rawX = side === "right" ? sx + r + 6 * dpr : sx - r - 6 * dpr - pillW;
        const lx = Math.max(4 * dpr, Math.min(W - pillW - 4 * dpr, rawX));
        const ly = sy + (city.labelDy ?? 0) * dpr;
        ctx.fillStyle = highlight || isHq ? `rgba(255,255,255,${0.96 * fade})` : `rgba(18,28,80,${0.72 * fade})`;
        ctx.beginPath();
        ctx.roundRect(lx, ly - h / 2, pillW, h, h / 2);
        ctx.fill();
        ctx.fillStyle = highlight || isHq ? `rgba(42,61,151,${fade})` : `rgba(255,255,255,${fade})`;
        ctx.fillText(text, lx + padX, ly + 0.5 * dpr);
      });
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [cities, hqLabel, active, reduceMotion]);

  const onPointerDown = (e: React.PointerEvent) => {
    const st = state.current;
    st.dragging = true;
    st.target = null;
    st.vel = 0;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const st = state.current;
    if (!st.dragging) return;
    const size = wrapRef.current?.clientWidth || 400;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    const k = Math.PI / size;
    st.rot += dx * k;
    st.vel = dx * k;
    st.tilt = Math.max(-10 * DEG, Math.min(45 * DEG, st.tilt + dy * k * 0.6));
  };
  const onPointerUp = () => {
    state.current.dragging = false;
  };

  const focusCity = useCallback((city: GlobeCity) => {
    state.current.target = facing(city.lng);
    state.current.vel = 0;
    setActive(city.key);
  }, []);

  return (
    <div className={cn("relative mx-auto w-full max-w-[560px]", className)}>
      <div
        ref={wrapRef}
        className="relative aspect-square w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        title={labels.drag}
      >
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0" />
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? labels.play : labels.pause}
            className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-full border border-white/30 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        )}
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {cities.map((city) => (
          <li key={city.key}>
            <button
              type="button"
              onClick={() => focusCity(city)}
              aria-pressed={active === city.key}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                active === city.key ? "border-white bg-white text-brand-blue" : "border-white/30 text-white hover:bg-white/10",
              )}
            >
              <span className="size-2 rounded-full bg-brand-green" aria-hidden="true" />
              {city.name}
              {city.hq && <span className="text-xs font-bold opacity-80">{hqLabel}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

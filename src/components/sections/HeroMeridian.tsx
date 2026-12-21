"use client";

import { AnimatePresence, motion, useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Blueprint wireframe globe that draws itself, then idles. viewBox 600x600. */
const C = 300;
const R = 170;
const RAD = Math.PI / 180;
const TILT = -20;
const ORBIT = { rx: 258, ry: 84 };
const LONS = Array.from({ length: 7 }, (_, i) => (i * Math.PI) / 7);
const LATS = [-60, -30, 0, 30, 60].map((d) => ({ rx: R * Math.cos(d * RAD), cy: C + R * Math.sin(d * RAD) * 0.97 }));
const READOUTS = ["LAT 33.8688 / LON 151.2093", "LAT 37.7749 / LON -122.4194", "LAT 51.5074 / LON -0.1278", "LAT 1.3521 / LON 103.8198"];
const spinRx = (phi: number) => Math.max(0.01, R * Math.abs(Math.cos(phi)));

const orbitPt = (deg: number) => {
  const dx = ORBIT.rx * Math.cos(deg * RAD);
  const dy = ORBIT.ry * Math.sin(deg * RAD);
  const a = TILT * RAD;
  return { x: C + dx * Math.cos(a) - dy * Math.sin(a), y: C + dx * Math.sin(a) + dy * Math.cos(a) };
};
const spherePt = (lat: number, lon: number) => ({ x: C + R * Math.cos(lat * RAD) * Math.sin(lon * RAD), y: C - R * Math.sin(lat * RAD) });

const NODES = [
  { n: "01", label: "CLOUD", ...orbitPt(200), side: "l", ly: 112 },
  { n: "02", label: "AI/ML", ...spherePt(40, 35), side: "r", ly: 112, accent: true },
  { n: "03", label: "SECURITY", ...spherePt(-30, -40), side: "l", ly: 470 },
  { n: "04", label: "SOFTWARE", ...orbitPt(20), side: "r", ly: 470 },
] as const;

const ticks = (n: number, f: (v: number, major: boolean) => string) =>
  Array.from({ length: n }, (_, i) => f(i * 8, (i * 8) % 80 === 0)).join("");
const GRID = Array.from({ length: 11 }, (_, i) => `M${50 + i * 50} 0V600M0 ${50 + i * 50}H600`).join("");
const RULER = ticks(76, (v, m) => `M0 ${v}h${m ? 14 : 7}M${v} 600v${m ? -14 : -7}`);
const ORBIT_TICKS = Array.from({ length: 36 }, (_, i) => {
  const t = i * 10 * RAD;
  const px = ORBIT.rx * Math.cos(t);
  const py = ORBIT.ry * Math.sin(t);
  const nx = Math.cos(t) / ORBIT.rx;
  const ny = Math.sin(t) / ORBIT.ry;
  const k = (i % 3 === 0 ? 10 : 6) / Math.hypot(nx, ny);
  return `M${C + px} ${C + py}l${nx * k} ${ny * k}`;
}).join("");

const ease = "easeInOut" as const;

export default function HeroMeridian({ className }: { className?: string }) {
  const reduce = !!useReducedMotion();
  const uid = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const lons = useRef<(SVGEllipseElement | null)[]>([]);
  const phase = useRef(0);
  const show = useInView(wrap, { once: true, amount: 0.3 });
  const onScreen = useInView(wrap, { amount: 0.1 });
  const [tabVisible, setTabVisible] = useState(true);
  const [idle, setIdle] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [readout, setReadout] = useState(0);
  const running = !reduce && idle && onScreen && tabVisible;

  useEffect(() => {
    const on = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);
  useEffect(() => {
    if (!show || reduce) return;
    const t = setTimeout(() => setIdle(true), 2400);
    return () => clearTimeout(t);
  }, [show, reduce]);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setReadout((r) => (r + 1) % READOUTS.length), 4000);
    return () => clearInterval(t);
  }, [running]);
  // Spin: 24s per half-turn. Only the rx attribute changes (no layout), and only while visible.
  useAnimationFrame((_, delta) => {
    if (!running) return;
    phase.current = (phase.current + (delta / 24000) * Math.PI) % Math.PI;
    lons.current.forEach((el, i) => el?.setAttribute("rx", String(spinRx(LONS[i] + phase.current))));
  });

  const draw = (delay: number, duration: number, stagger = 0) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: show ? 1 : 0 },
    transition: { duration: reduce ? 0 : duration, delay: reduce ? 0 : delay + stagger, ease },
  });
  const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: show ? 1 : 0 },
    transition: { duration: reduce ? 0 : 0.4, delay: reduce ? 0 : delay },
  });
  const stroke = { fill: "none", stroke: "currentColor" } as const;

  return (
    <div ref={wrap} className={cn("min-h-0 flex-1", className)}>
      <svg
        viewBox="0 0 600 600"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-labelledby={`${uid}-t ${uid}-d`}
        className={cn("mx-auto block size-full max-h-[360px] text-ink lg:max-h-none", running && "hm-run", reduce && "hm-still")}
      >
        <title id={`${uid}-t`}>Platform globe</title>
        <desc id={`${uid}-d`}>Wireframe globe linking four practices: Cloud, AI/ML, Security, and Software.</desc>

        <g aria-hidden {...stroke}>
          <motion.path d={GRID} strokeOpacity={0.08} strokeWidth={1} {...draw(0, 0.8)} />
          <motion.path d={RULER} strokeOpacity={0.3} strokeWidth={1} {...draw(1.8, 0.6)} />

          <g strokeOpacity={0.7}>
            <motion.circle cx={C} cy={C} r={R} strokeWidth={1} {...draw(0.5, 1)} />
            {LONS.map((phi, i) => (
              <motion.ellipse
                key={phi}
                ref={(el: SVGEllipseElement | null) => {
                  lons.current[i] = el;
                }}
                cx={C}
                cy={C}
                rx={spinRx(phi)}
                ry={R}
                strokeWidth={i === 0 ? 1.5 : 1}
                {...draw(0.6, 1, i * 0.05)}
              />
            ))}
            {LATS.map((l, i) => (
              <motion.ellipse key={l.cy} cx={C} cy={l.cy} rx={l.rx} ry={Math.max(2, l.rx * 0.16)} strokeWidth={1} {...draw(0.9, 0.9, i * 0.05)} />
            ))}
          </g>

          <g transform={`rotate(${TILT} ${C} ${C})`}>
            <motion.ellipse cx={C} cy={C} rx={ORBIT.rx} ry={ORBIT.ry} strokeWidth={1} strokeOpacity={0.7} {...draw(1.2, 0.9)} />
            <motion.path d={ORBIT_TICKS} strokeOpacity={0.5} {...fade(1.5)} />
            {!reduce && (
              <ellipse className="hm-dot" cx={C} cy={C} rx={ORBIT.rx} ry={ORBIT.ry} pathLength={100} stroke="currentColor" strokeWidth={6} strokeLinecap="round" strokeDasharray="0.01 99.99" />
            )}
          </g>

          <g className="max-sm:hidden" strokeOpacity={0.7}>
            <motion.path d="M130 540H470M130 540l9-4M130 540l9 4M470 540l-9-4M470 540l-9 4M130 528V552M470 528V552" {...draw(1.8, 0.6)} />
          </g>
        </g>

        <g className="max-sm:hidden font-mono text-[18px] uppercase tracking-[0.08em]" aria-hidden>
          <motion.text x={300} y={526} textAnchor="middle" className="fill-muted" {...fade(2.4)}>
            D 340.00
          </motion.text>
          <AnimatePresence mode="wait">
            <motion.text
              key={readout}
              x={44}
              y={578}
              className="fill-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: show ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3, delay: idle || reduce ? 0 : 2.9 }}
            >
              {READOUTS[readout]}
            </motion.text>
          </AnimatePresence>
        </g>

        {NODES.map((nd, i) => {
          const left = nd.side === "l";
          const lx = left ? 36 : 564;
          const w = (nd.n.length + 1 + nd.label.length) * 15;
          const edge = left ? lx + w + 4 : lx - w - 4;
          const on = active === i;
          const clear = () => setActive(null);
          return (
            <motion.g key={nd.label} {...fade(2.4 + i * 0.12)}>
              <g
                tabIndex={0}
                role="group"
                aria-label={`${nd.n} ${nd.label}`}
                className="hm-node cursor-default outline-none"
                style={{ opacity: active === null || on ? 1 : 0.4, transition: "opacity 200ms" }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onPointerLeave={(e) => e.pointerType === "mouse" && clear()}
                onPointerDown={(e) => e.pointerType !== "mouse" && setActive(on ? null : i)}
                onFocus={() => setActive(i)}
                onBlur={clear}
              >
                <rect className="hm-focus" x={left ? lx - 8 : lx - w - 8} y={nd.ly - 28} width={w + 16} height={44} fill="transparent" />
                <circle cx={nd.x} cy={nd.y} r={14} fill="transparent" />
                <line x1={edge} y1={nd.ly - 8} x2={nd.x} y2={nd.y} stroke="currentColor" strokeOpacity={on ? 1 : 0.6} strokeWidth={on ? 2 : 1} />
                <rect x={nd.x - 4} y={nd.y - 4} width={8} height={8} className="fill-ink" />
                {"accent" in nd && (
                  <circle className="hm-ping" cx={nd.x} cy={nd.y} r={8} fill="none" stroke="#f04e23" strokeWidth={1.5} strokeOpacity={reduce ? 1 : 0.6} />
                )}
                <text x={lx} y={nd.ly} textAnchor={left ? "start" : "end"} className="fill-ink font-mono text-[22px] uppercase tracking-[0.08em]">
                  {nd.n} {nd.label}
                </text>
                <line
                  x1={left ? lx : lx - w}
                  x2={left ? lx + w : lx}
                  y1={nd.ly + 8}
                  y2={nd.ly + 8}
                  stroke="currentColor"
                  strokeWidth={2}
                  style={{ transform: `scaleX(${on ? 1 : 0})`, transformBox: "fill-box", transformOrigin: left ? "left" : "right", transition: "transform 200ms" }}
                />
              </g>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

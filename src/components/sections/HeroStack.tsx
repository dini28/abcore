"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** "The Stack": four isometric plates that explode apart, draw on, assemble, then breathe. viewBox 600x600. */
const S = 164; // plate edge
const T = 22; // slab thickness
const PITCH = 48; // assembled spacing between plates
const EXPLODE = 90 + T - PITCH; // extra spacing while exploded (about 90px gaps)
const CX = 215;
const Y0 = 279; // top vertex of the bottom plate
const RAD = Math.PI / 180;
const C30 = Math.cos(30 * RAD);
const ex = (i: number) => (1.5 - i) * EXPLODE; // exploded y offset of plate i (0 = bottom)

/** The one isometric projection: plate-local (x, y, z) to screen. Origin = top vertex of a plate's top face. */
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * C30, (x + y) / 2 - z];
const pt = (p: number[]) => iso(p[0], p[1], p[2]).map((n) => n.toFixed(1)).join(" ");
const poly = (pts: number[][], close = true) => `M${pts.map(pt).join("L")}${close ? "Z" : ""}`;
const lines = (list: number[][][]) => list.map((l) => poly(l, false)).join("");
const arc = (cu: number, cv: number, r: number, a0: number, a1: number, step = 15) =>
  Array.from({ length: Math.round((a1 - a0) / step) + 1 }, (_, k) => [cu + r * Math.cos((a0 + k * step) * RAD), cv + r * Math.sin((a0 + k * step) * RAD)]);

const FACES = [poly([[0, 0], [S, 0], [S, S], [0, S]]), poly([[0, S], [S, S], [S, S, -T], [0, S, -T]]), poly([[S, 0], [S, S], [S, S, -T], [S, 0, -T]])];
const HIT = poly([[0, 0], [S, 0], [S, 0, -T], [S, S, -T], [0, S, -T], [0, S]]);

const rrect = (a: number, r: number) => // rounded rectangle in the plate plane, inset `a`
  poly([[S - a - r, a + r, -90], [S - a - r, S - a - r, 0], [a + r, S - a - r, 90], [a + r, a + r, 180]].flatMap(([u, v, s]) => arc(u, v, r, s, s + 90, 22.5)));
const box = (u: number, v: number, w: number, h: number) => poly([[u, v], [u + w, v], [u + w, v + h], [u, v + h]]);

type Seg = { d: string; cut?: boolean }; // cut = paper-filled so it masks strokes beneath
const N4 = [0.2, 0.4, 0.6, 0.8].map((f) => f * S);
const PHI = Math.asin(5 / 12) / RAD;
const GLYPH = [[[14, 0], [2, 9], [14, 18]], [[26, 18], [32, 0]], [[44, 0], [56, 9], [44, 18]]]; // "</>"

const PATTERNS: Record<string, Seg[]> = {
  cloud: [20, 42, 64].map((a, k) => ({ d: rrect(a, 18 - k * 6) })),
  ai: [
    { d: lines(N4.flatMap((n) => [[[n, N4[0]], [n, N4[3]]], [[N4[0], n], [N4[3], n]]])) },
    ...N4.flatMap((u) => N4.map((v) => ({ d: box(u - 5, v - 5, 10, 10), cut: true }))),
  ],
  security: [
    { d: box(24, 24, S - 48, S - 48) },
    { d: lines(Array.from({ length: 12 }, (_, k) => [[34 + k * 10, 24], [34 + k * 10, S - 24]])) },
    { d: poly([...arc(S / 2, 70, 12, 90 + PHI, 450 - PHI), [S / 2 + 8, 102], [S / 2 - 8, 102]]), cut: true },
  ],
  software: [
    { d: [44, 30, 52, 24, 40, 28].map((len, r) => box(22, 30 + r * 17, len, 6)).join("") },
    { d: lines(GLYPH.map((g) => g.map(([x, y]) => [92 + x, 66 + y]))) },
  ],
};

const PLATES = [
  { id: "cloud", label: "CLOUD", n: "01" },
  { id: "ai", label: "AI/ML", n: "02" },
  { id: "security", label: "SECURITY", n: "03" },
  { id: "software", label: "SOFTWARE", n: "04" },
] as const;

const ISOGRID = Array.from({ length: 25 }, (_, k) => `M0 ${(k - 8) * 46}L600 ${(k - 8) * 46 + 346}M0 ${(k - 8) * 46 + 346}L600 ${(k - 8) * 46}`).join("");
const RULER = Array.from({ length: 76 }, (_, i) => `M0 ${i * 8}h${i % 10 ? 7 : 14}M${i * 8} 600v${i % 10 ? -7 : -14}`).join("");
const SPRING = { type: "spring", stiffness: 120, damping: 18 } as const;
const FADE_MS = "200ms";

export default function HeroStack({ className }: { className?: string }) {
  const reduce = !!useReducedMotion();
  const uid = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const show = useInView(wrap, { once: true, amount: 0.3 });
  const onScreen = useInView(wrap, { amount: 0.1 });
  const [tabVisible, setTabVisible] = useState(true);
  const [idle, setIdle] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const running = !reduce && idle && onScreen && tabVisible;

  useEffect(() => {
    const on = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);
  useEffect(() => {
    if (!show || reduce) return;
    const t = setTimeout(() => setIdle(true), 3300);
    return () => clearTimeout(t);
  }, [show, reduce]);

  const time = (delay: number, duration: number) => ({ duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: "easeInOut" as const });
  const draw = (delay: number, duration: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: show ? 1 : 0 },
    transition: time(delay, duration),
  });
  const fade = (delay: number) => ({ initial: { opacity: 0 }, animate: { opacity: show ? 1 : 0 }, transition: time(delay, 0.4) });
  const dimmed = (i: number) => active !== null && active !== i;

  return (
    <div ref={wrap} className={cn("min-h-0 flex-1", className)}>
      <svg
        viewBox="0 0 600 600"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-labelledby={`${uid}-t ${uid}-d`}
        className={cn("mx-auto block size-full max-h-[360px] text-ink lg:max-h-none", running && "hs-run", reduce && "hs-still")}
      >
        <title id={`${uid}-t`}>The Stack</title>
        <desc id={`${uid}-d`}>Isometric stack of four layers: Cloud, AI/ML, Security, and Software.</desc>

        <g aria-hidden fill="none" stroke="currentColor">
          <motion.path d={ISOGRID} strokeOpacity={0.08} {...draw(0, 0.8)} />
          <motion.path d={RULER} strokeOpacity={0.3} {...draw(1.6, 0.6)} />
        </g>

        <g className="hs-breathe">
          {PLATES.map((p, i) => {
            const on = active === i;
            const lift = on && !reduce;
            const clear = () => setActive(null);
            const w = (p.n.length + 1 + p.label.length) * 14.8;
            const top = i === PLATES.length - 1;
            return (
              <g key={p.id} transform={`translate(${CX} ${Y0 - i * PITCH})`}>
                <g
                  tabIndex={0}
                  role="group"
                  aria-label={`${p.n} ${p.label}`}
                  className="hs-plate cursor-default outline-none"
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && clear()}
                  onPointerDown={(e) => e.pointerType !== "mouse" && setActive(on ? null : i)}
                  onFocus={() => setActive(i)}
                  onBlur={clear}
                >
                  <motion.g
                    style={{ pointerEvents: "none" }}
                    initial={{ x: 0, y: ex(i) }}
                    animate={{ x: lift ? 16 : 0, y: (show ? 0 : ex(i)) + (lift ? -24 : 0) }}
                    transition={reduce ? { duration: 0 } : { ...SPRING, delay: idle ? 0 : 1.5 + i * 0.1 }}
                  >
                    <g fill="none" stroke="currentColor" style={{ strokeOpacity: dimmed(i) ? 0.45 : 1, transition: `stroke-opacity ${FADE_MS}` }}>
                      {FACES.map((d) => (
                        <motion.path key={d} d={d} strokeWidth={1.5} strokeLinejoin="miter" className="fill-paper" {...draw(i * 0.15, 0.5)} />
                      ))}
                    </g>
                    <g aria-hidden style={{ opacity: dimmed(i) ? 0.45 : 1, transition: `opacity ${FADE_MS}` }}>
                      <g className="hs-pat" style={{ "--i": i } as CSSProperties} fill="none" stroke="currentColor" strokeWidth={1}>
                        {PATTERNS[p.id].map((s, k) => (
                          <motion.path key={k} d={s.d} className={s.cut ? "fill-paper" : undefined} {...draw(0.5 + i * 0.15, 0.5)} />
                        ))}
                      </g>
                      {top && (
                        <motion.g {...fade(1.4)}>
                          <rect x={-4} y={S - 14} width={8} height={8} fill="#f04e23" />
                          {!reduce && <circle className="hs-ping" cx={0} cy={S - 10} r={8} fill="none" stroke="#f04e23" strokeWidth={1.5} />}
                        </motion.g>
                      )}
                    </g>
                  </motion.g>

                  <path className="hs-focus" d={HIT} fill="transparent" />

                  <g style={{ opacity: dimmed(i) ? 0.45 : 1, transition: `opacity ${FADE_MS}` }}>
                    <motion.g {...fade(2.3 + i * 0.1)}>
                      <line x1={C30 * S + 6} y1={S / 2 + T / 2} x2={175} y2={S / 2 + T / 2} stroke="currentColor" strokeWidth={on ? 2 : 1} strokeOpacity={on ? 1 : 0.6} />
                      <text x={181} y={S / 2 + T / 2 + 7} className="fill-ink font-mono text-[22px] uppercase tracking-[0.08em]">
                        {p.n} {p.label}
                      </text>
                      <line
                        x1={181}
                        x2={181 + w}
                        y1={S / 2 + T / 2 + 15}
                        y2={S / 2 + T / 2 + 15}
                        stroke="currentColor"
                        strokeWidth={2}
                        style={{ transform: `scaleX(${on ? 1 : 0})`, transformBox: "fill-box", transformOrigin: "left", transition: `transform ${FADE_MS}` }}
                      />
                    </motion.g>
                  </g>
                </g>
              </g>
            );
          })}
        </g>

        {!reduce && <line className="hs-scan" aria-hidden x1={CX - 146} x2={CX + 146} y1={466} y2={466} stroke="currentColor" strokeOpacity={0.6} />}

        <motion.g className="max-sm:hidden" aria-hidden {...fade(2.7)}>
          <path d="M56 135V465M56 135l-4 9M56 135l4 9M56 465l-4-9M56 465l4-9M48 135h16M48 465h16" fill="none" stroke="currentColor" strokeOpacity={0.7} />
          <text transform="rotate(-90 38 300)" x={38} y={300} textAnchor="middle" className="fill-muted font-mono text-[16px] uppercase tracking-[0.08em]">
            H 04 LAYERS
          </text>
        </motion.g>
      </svg>
    </div>
  );
}

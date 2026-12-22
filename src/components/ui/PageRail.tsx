"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const ACCENT = "#f04e23";
const VB = { w: 280, h: 420 };

export type RailKind = "solutions" | "process" | "work" | "about" | "sheet";

export function railKind(eyebrow: string): RailKind {
  const key = eyebrow.trim().toLowerCase();
  if (key === "solutions") return "solutions";
  if (key === "process") return "process";
  if (key.startsWith("case stud")) return "work";
  if (key === "about") return "about";
  return "sheet";
}

type FigureProps = {
  on: boolean;
  reduce: boolean;
  run: boolean;
  focus: number | null;
  onFocus: (index: number | null) => void;
};

function draw(on: boolean, reduce: boolean, delay: number, duration = 0.7) {
  return {
    initial: { pathLength: reduce ? 1 : 0 },
    animate: { pathLength: on ? 1 : 0 },
    transition: { duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: EASE },
  };
}

function fade(on: boolean, reduce: boolean, delay: number) {
  return {
    initial: { opacity: reduce ? 1 : 0 },
    animate: { opacity: on ? 1 : 0 },
    transition: { duration: reduce ? 0 : 0.4, delay: reduce ? 0 : delay, ease: EASE },
  };
}

function Mono({
  x,
  y,
  children,
  on,
  reduce,
  delay,
  muted = false,
  anchor,
}: {
  x: number;
  y: number;
  children: string;
  on: boolean;
  reduce: boolean;
  delay: number;
  muted?: boolean;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <motion.text
      x={x}
      y={y}
      textAnchor={anchor}
      className={cn("font-mono text-[11px] uppercase tracking-[0.08em]", muted ? "fill-muted" : "fill-ink")}
      {...fade(on, reduce, delay)}
    >
      {children}
    </motion.text>
  );
}

const GRID = Array.from({ length: 15 }, (_, i) => `M${20 + i * 16} 16V404M16 ${20 + i * 26}H264`).join("");
const RULER = [
  ...Array.from({ length: 26 }, (_, i) => `M0 ${16 + i * 15}h${i % 5 === 0 ? 12 : 7}`),
  ...Array.from({ length: 16 }, (_, i) => `M${18 + i * 16} 420v${i % 5 === 0 ? -12 : -7}`),
].join("");
const CORNERS = "M10 22V10H22M258 10H270V22M270 398V410H258M22 410H10V398";

function Chrome({ on, reduce }: { on: boolean; reduce: boolean }) {
  return (
    <g fill="none" stroke="currentColor" aria-hidden>
      <motion.path d={GRID} strokeOpacity={0.07} strokeWidth={1} {...draw(on, reduce, 0, 0.9)} />
      <motion.path d={RULER} strokeOpacity={0.35} strokeWidth={1} {...draw(on, reduce, 0.15, 0.7)} />
      <motion.path d={CORNERS} strokeOpacity={0.8} strokeWidth={1} {...draw(on, reduce, 0.35, 0.45)} />
    </g>
  );
}

const PLATE_NOTES = ["LANDING ZONES", "EVALUATION", "ZERO TRUST", "HANDOVER"] as const;

const PLATES = [
  { n: "01", label: "CLOUD", y: 42 },
  { n: "02", label: "AI / ML", y: 132 },
  { n: "03", label: "SECURITY", y: 222 },
  { n: "04", label: "SOFTWARE", y: 312 },
] as const;

function platePattern(label: (typeof PLATES)[number]["label"], x: number, y: number) {
  if (label === "CLOUD") {
    return "M8 42h68M16 42c0-12 8-20 18-20 4-10 22-10 26 0 10 0 16 8 16 20M24 50h10M42 50h10M60 50h8";
  }
  if (label === "AI / ML") {
    return "M10 16h12v12h-12zM54 16h12v12h-12zM10 44h12v12h-12zM54 44h12v12h-12zM32 30h12v12h-12zM22 22L32 36M54 22L44 36M22 50L32 36M54 50L44 36";
  }
  if (label === "SECURITY") {
    return "M38 14l24 8v16c0 14-10 22-24 26-14-4-24-12-24-26V22zM28 38l7 7 14-16";
  }
  return "M8 20h22M36 20h34M8 34h44M58 34h12M8 48h26M40 48h30M20 60h4";
}

function SolutionsFigure({ on, reduce, run, focus, onFocus }: FigureProps) {
  return (
    <g fill="none" stroke="currentColor">
      <Chrome on={on} reduce={reduce} />
      {PLATES.map((plate, i) => {
        const active = focus === i;
        return (
          <g
            key={plate.n}
            onPointerEnter={(e) => e.pointerType === "mouse" && onFocus(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && onFocus(null)}
          >
            <motion.g
              initial={reduce ? false : { y: (1.5 - i) * 16 }}
              animate={{ y: on ? 0 : (1.5 - i) * 16 }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.45 + i * 0.1, ease: EASE }}
            >
              <motion.rect
                x={22}
                y={plate.y}
                width={236}
                height={78}
                className="fill-paper"
                strokeWidth={active ? 1.75 : 1.25}
                {...draw(on, reduce, 0.4 + i * 0.1, 0.55)}
              />
              <g transform={`translate(164 ${plate.y + 6})`}>
                <motion.path d={platePattern(plate.label, 0, 0)} strokeWidth={1.25} {...draw(on, reduce, 0.62 + i * 0.1, 0.5)} />
              </g>
              <Mono x={34} y={plate.y + 32} on={on} reduce={reduce} delay={0.75 + i * 0.08}>
                {`${plate.n}  ${plate.label}`}
              </Mono>
              <Mono x={34} y={plate.y + 52} on={on} reduce={reduce} delay={0.85 + i * 0.08} muted>
                {PLATE_NOTES[i]}
              </Mono>
              {active && <rect x={236} y={plate.y + 12} width={8} height={8} fill={ACCENT} />}
            </motion.g>
          </g>
        );
      })}
      {run && (
        <motion.line
          x1={22}
          x2={258}
          y1={42}
          y2={42}
          stroke="currentColor"
          strokeOpacity={0.4}
          animate={{ y: [0, 348, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        />
      )}
    </g>
  );
}

const STEPS = [
  { n: "01", label: "DISCOVER", time: "1–2 WKS", y: 58 },
  { n: "02", label: "DESIGN", time: "2–3 WKS", y: 148 },
  { n: "03", label: "BUILD", time: "6–12 WKS", y: 238 },
  { n: "04", label: "LAUNCH", time: "ONGOING", y: 328 },
] as const;

function ProcessFigure({ on, reduce, run, focus, onFocus }: FigureProps) {
  return (
    <g fill="none" stroke="currentColor">
      <Chrome on={on} reduce={reduce} />
      <motion.line x1={40} y1={36} x2={40} y2={372} strokeWidth={1.15} {...draw(on, reduce, 0.35, 0.9)} />
      <motion.path d="M32 36h16M32 372h16" strokeWidth={1.15} {...draw(on, reduce, 0.9, 0.3)} />
      {STEPS.map((step, i) => {
        const active = focus === i;
        return (
          <g
            key={step.n}
            onPointerEnter={(e) => e.pointerType === "mouse" && onFocus(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && onFocus(null)}
          >
            <motion.rect
              x={33}
              y={step.y - 7}
              width={14}
              height={14}
              className="fill-paper"
              strokeWidth={active ? 1.75 : 1.25}
              {...draw(on, reduce, 0.55 + i * 0.1, 0.35)}
            />
            <motion.line x1={47} y1={step.y} x2={68} y2={step.y} {...draw(on, reduce, 0.7 + i * 0.1, 0.28)} />
            <Mono x={76} y={step.y - 8} on={on} reduce={reduce} delay={0.8 + i * 0.08}>
              {`${step.n}  ${step.label}`}
            </Mono>
            <motion.path
              d={`M76 ${step.y + 10}h92M76 ${step.y + 22}h68M76 ${step.y + 34}h80`}
              strokeOpacity={0.7}
              {...draw(on, reduce, 0.9 + i * 0.08, 0.4)}
            />
            <Mono x={248} y={step.y - 8} on={on} reduce={reduce} delay={1 + i * 0.08} muted anchor="end">
              {step.time}
            </Mono>
            <motion.line
              x1={76}
              x2={168}
              y1={step.y + 42}
              y2={step.y + 42}
              strokeWidth={1.5}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: active ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
            />
          </g>
        );
      })}
      <motion.rect
        x={36}
        width={8}
        height={8}
        fill={ACCENT}
        stroke="none"
        initial={{ y: 54 }}
        animate={{ y: 54 + (focus ?? 0) * 90 }}
        transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
      />
    </g>
  );
}

const SHEETS = [
  { n: "01", label: "WEB", x: 62, y: 48 },
  { n: "02", label: "APP", x: 44, y: 148 },
  { n: "03", label: "WEB", x: 26, y: 248 },
] as const;

function WorkFigure({ on, reduce, run, focus, onFocus }: FigureProps) {
  return (
    <g fill="none" stroke="currentColor">
      <Chrome on={on} reduce={reduce} />
      {SHEETS.map((sheet, i) => {
        const active = focus === i;
        const closed = { x: 26 - sheet.x, y: 168 - sheet.y };
        return (
          <g
            key={sheet.n}
            onPointerEnter={(e) => e.pointerType === "mouse" && onFocus(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && onFocus(null)}
          >
            <motion.g
              initial={reduce ? false : closed}
              animate={on ? { x: 0, y: 0 } : closed}
              transition={{ duration: reduce ? 0 : 0.75, delay: reduce ? 0 : 0.4 + i * 0.12, ease: EASE }}
            >
              <motion.g
                animate={run && focus === null ? { y: [0, -(i + 1) * 3, 0] } : { y: active ? -6 : 0 }}
                transition={
                  run && focus === null
                    ? { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }
                    : { duration: reduce ? 0 : 0.25, ease: EASE }
                }
              >
                <motion.rect
                  x={sheet.x}
                  y={sheet.y}
                  width={196}
                  height={124}
                  className="fill-paper"
                  strokeWidth={active ? 1.75 : 1.25}
                  {...draw(on, reduce, 0.35 + i * 0.1, 0.55)}
                />
                <motion.path
                  d={`M${sheet.x} ${sheet.y + 28}h196M${sheet.x + 16} ${sheet.y + 50}h108M${sheet.x + 16} ${sheet.y + 66}h84M${sheet.x + 16} ${sheet.y + 82}h124M${sheet.x + 16} ${sheet.y + 98}h64`}
                  strokeOpacity={0.8}
                  {...draw(on, reduce, 0.7 + i * 0.1, 0.45)}
                />
                <Mono x={sheet.x + 16} y={sheet.y + 20} on={on} reduce={reduce} delay={0.8 + i * 0.08}>
                  {`CASE ${sheet.n}`}
                </Mono>
                <Mono x={sheet.x + 180} y={sheet.y + 20} on={on} reduce={reduce} delay={0.9 + i * 0.08} muted anchor="end">
                  {sheet.label}
                </Mono>
                {active && <rect x={sheet.x + 172} y={sheet.y + 100} width={8} height={8} fill={ACCENT} />}
              </motion.g>
            </motion.g>
          </g>
        );
      })}
    </g>
  );
}

function AboutFigure({ on, reduce, run, focus, onFocus }: FigureProps) {
  const nodes = [78, 148, 218];
  return (
    <g fill="none" stroke="currentColor">
      <Chrome on={on} reduce={reduce} />
      {[
        { x: 36, label: "OPERATORS", i: 0 },
        { x: 156, label: "ENGINEERS", i: 1 },
      ].map((col) => (
        <g
          key={col.label}
          onPointerEnter={(e) => e.pointerType === "mouse" && onFocus(col.i)}
          onPointerLeave={(e) => e.pointerType === "mouse" && onFocus(null)}
        >
          <motion.rect x={col.x} y={48} width={88} height={268} className="fill-paper" strokeWidth={1.15} {...draw(on, reduce, 0.4 + col.i * 0.1, 0.6)} />
          <Mono x={col.x + 12} y={72} on={on} reduce={reduce} delay={0.7 + col.i * 0.08}>
            {col.label}
          </Mono>
          {nodes.map((y, n) => (
            <g key={y}>
              <motion.rect x={col.x + 14} y={y} width={12} height={12} {...draw(on, reduce, 0.8 + n * 0.08, 0.3)} />
              <motion.line x1={col.x + 34} y1={y + 6} x2={col.x + 72} y2={y + 6} strokeOpacity={0.45} {...draw(on, reduce, 0.9 + n * 0.08, 0.3)} />
            </g>
          ))}
        </g>
      ))}
      {nodes.map((y, i) => (
        <motion.path
          key={y}
          d={`M124 ${y + 6}H156`}
          strokeWidth={1.15}
          {...draw(on, reduce, 1.05 + i * 0.1, 0.35)}
        />
      ))}
      <motion.rect
        x={132}
        width={8}
        height={8}
        fill={ACCENT}
        stroke="none"
        initial={{ y: 80 }}
        animate={{ y: run ? [80, 150, 220, 80] : 80 }}
        transition={run ? { duration: 6.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
      />
    </g>
  );
}

function SheetFigure({ on, reduce, run }: FigureProps) {
  const rules = [118, 146, 174, 202, 230, 258, 286, 314];
  return (
    <g fill="none" stroke="currentColor">
      <Chrome on={on} reduce={reduce} />
      <motion.rect x={40} y={42} width={200} height={320} className="fill-paper" strokeWidth={1.15} {...draw(on, reduce, 0.35, 0.7)} />
      <motion.path d="M40 78h200M64 42v320" strokeOpacity={0.45} {...draw(on, reduce, 0.6, 0.4)} />
      <Mono x={52} y={66} on={on} reduce={reduce} delay={0.75}>
        SPEC
      </Mono>
      {rules.map((y, i) => (
        <g key={y}>
          <Mono x={48} y={y + 4} on={on} reduce={reduce} delay={0.8 + i * 0.05} muted anchor="middle">
            {String(i + 1).padStart(2, "0")}
          </Mono>
          <motion.line
            x1={78}
            y1={y}
            x2={i % 3 === 2 ? 168 : 220}
            y2={y}
            strokeOpacity={0.7}
            {...draw(on, reduce, 0.85 + i * 0.07, 0.35)}
          />
        </g>
      ))}
      <rect x={220} y={50} width={8} height={8} fill={ACCENT} />
      {run && (
        <motion.rect
          x={78}
          width={10}
          height={2}
          fill={ACCENT}
          stroke="none"
          animate={{ y: [116, 312, 116] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      )}
    </g>
  );
}

const FIGURES: Record<RailKind, (props: FigureProps) => ReactNode> = {
  solutions: SolutionsFigure,
  process: ProcessFigure,
  work: WorkFigure,
  about: AboutFigure,
  sheet: SheetFigure,
};

const CYCLE: Record<RailKind, number> = {
  solutions: 4,
  process: 4,
  work: 3,
  about: 2,
  sheet: 1,
};

/** Spec-sheet drawing for the blank left rail of an inner-page hero. */
export function PageRail({
  kind,
  eyebrow,
  className,
}: {
  kind?: RailKind;
  eyebrow?: string;
  className?: string;
}) {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true, amount: 0.28 });
  const visible = useInView(ref, { amount: 0.15 });
  const [tabVisible, setTabVisible] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const [cycle, setCycle] = useState(0);
  const resolved = kind ?? railKind(eyebrow ?? "");
  const on = reduce || show;
  const run = !reduce && show && visible && tabVisible;
  const focus = hover ?? (run && resolved !== "sheet" ? cycle % CYCLE[resolved] : null);
  const Figure = FIGURES[resolved];

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!run || hover !== null || resolved === "sheet") return;
    const t = setInterval(() => setCycle((c) => c + 1), 2600);
    return () => clearInterval(t);
  }, [run, hover, resolved]);

  return (
    <div ref={ref} className={cn("hidden min-h-0 flex-1 items-center justify-center lg:flex", className)}>
      <svg
        viewBox={`0 0 ${VB.w} ${VB.h}`}
        aria-hidden
        className="h-full max-h-[400px] w-full max-w-[280px] text-ink"
      >
        <Figure on={on} reduce={reduce} run={run} focus={focus} onFocus={setHover} />
      </svg>
    </div>
  );
}

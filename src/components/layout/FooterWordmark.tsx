"use client";

import { useEffect, useRef, useState } from "react";

const WORD = "AB CORE";
const VB_W = 1440;
const VB_H = 420;
const PAD_X = 72;
const TARGET_SIZE = 268;
const BASELINE = 318;
const LOGO_FONT = '"Space Grotesk", "Space Grotesk Fallback", "Helvetica Neue", Arial, sans-serif';

type GlyphBox = {
  char: string;
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
};

type LaidOut = {
  char: string;
  index: number;
  x: number;
  size: number;
};

/**
 * Blueprint wordmark band set in the logo face (Space Grotesk).
 * Construction lines are derived from measured glyph boxes so they read as
 * typographic guides rather than a noisy grid.
 */
export function FooterWordmark() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [laidOut, setLaidOut] = useState<LaidOut[]>([]);
  const [boxes, setBoxes] = useState<GlyphBox[]>([]);

  useEffect(() => {
    let cancelled = false;

    const measureWidths = async () => {
      try {
        await document.fonts?.load(`700 ${TARGET_SIZE}px ${LOGO_FONT}`);
      } catch {
        /* use fallback metrics */
      }
      if (cancelled) return;

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.font = `700 ${TARGET_SIZE}px ${LOGO_FONT}`;

      const chars = Array.from(WORD);
      const probe = chars.map((char) =>
        char === " " ? TARGET_SIZE * 0.36 : ctx.measureText(char).width,
      );
      const natural = probe.reduce((sum, w) => sum + w, 0);
      const usable = VB_W - PAD_X * 2;
      const size = TARGET_SIZE * (usable / Math.max(natural, 1));
      ctx.font = `700 ${size}px ${LOGO_FONT}`;

      const widths = chars.map((char) =>
        char === " " ? size * 0.36 : ctx.measureText(char).width,
      );

      let cursor = PAD_X;
      const next: LaidOut[] = [];
      chars.forEach((char, index) => {
        if (char !== " ") {
          next.push({ char, index, x: cursor, size });
        }
        cursor += widths[index];
      });
      setLaidOut(next);
    };

    measureWidths();
    document.fonts?.addEventListener?.("loadingdone", measureWidths);
    return () => {
      cancelled = true;
      document.fonts?.removeEventListener?.("loadingdone", measureWidths);
    };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || laidOut.length === 0) return;

    const readBoxes = () => {
      const nodes = Array.from(svg.querySelectorAll<SVGTextElement>("[data-glyph]"));
      setBoxes(
        nodes.map((node, index) => {
          const b = node.getBBox();
          return {
            char: node.textContent ?? "",
            index,
            x: b.x,
            y: b.y,
            width: b.width,
            height: b.height,
          };
        }),
      );
    };
    readBoxes();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncStroke = () => {
      const vb = svg.viewBox.baseVal;
      const box = svg.getBoundingClientRect();
      if (!box.width || !vb.width) return;
      const scale = Math.min(box.width / vb.width, box.height / vb.height);
      svg.style.setProperty("--sw", (1 / scale).toFixed(3));
    };
    syncStroke();
    const ro = new ResizeObserver(() => {
      syncStroke();
      readBoxes();
    });
    ro.observe(svg);

    let io: IntersectionObserver | null = null;
    let raf = 0;

    svg.classList.remove("is-armed", "is-drawn");
    if (!reduce.matches) {
      svg.classList.add("is-armed");
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            raf = requestAnimationFrame(() => {
              raf = requestAnimationFrame(() => svg.classList.add("is-drawn"));
            });
            io?.disconnect();
          }
        },
        { threshold: 0.35 },
      );
      io.observe(svg);
    }

    const onMotionChange = () => {
      if (reduce.matches) {
        io?.disconnect();
        svg.classList.remove("is-armed", "is-drawn");
      }
    };
    reduce.addEventListener("change", onMotionChange);

    return () => {
      ro.disconnect();
      io?.disconnect();
      cancelAnimationFrame(raf);
      reduce.removeEventListener("change", onMotionChange);
    };
  }, [laidOut]);

  const byChar = (char: string) => boxes.find((b) => b.char === char);
  const first = boxes[0];
  const last = boxes[boxes.length - 1];

  const cap = first ? first.y : 70;
  const base = first ? first.y + first.height : BASELINE;
  const mean = cap + (base - cap) * 0.52;
  const overhang = 36;
  const guideL = (first?.x ?? PAD_X) - overhang;
  const guideR = (last ? last.x + last.width : VB_W - PAD_X) + overhang;
  const guideTop = 36;
  const guideBottom = VB_H - 36;

  // One vertical per letter edge + word end — not a double fence around every glyph.
  const verticals = boxes.length
    ? [...boxes.map((b) => b.x), last ? last.x + last.width : guideR]
    : [];

  const a = byChar("A");
  const r = byChar("R");
  const o = byChar("O");

  const diagonals: string[] = [];
  if (a) {
    diagonals.push(
      `M${a.x} ${base}L${a.x + a.width * 0.5} ${cap}`,
      `M${a.x + a.width} ${base}L${a.x + a.width * 0.5} ${cap}`,
    );
  }
  if (r) {
    diagonals.push(`M${r.x + r.width * 0.38} ${mean}L${r.x + r.width} ${base}`);
  }

  const circle = o
    ? {
        cx: o.x + o.width / 2,
        cy: o.y + o.height / 2,
        r: Math.min(o.width, o.height) * 0.52,
      }
    : null;

  // Registration marks only where horizontals meet letter columns.
  const tickYs = [cap, mean, base];
  const tickXs = verticals;
  const tickPoints = tickXs.flatMap((x) => tickYs.map((y) => [x, y] as const));

  return (
    <div className="band">
      <span className="ruler ruler--top" aria-hidden="true" />
      <span className="ruler ruler--bottom" aria-hidden="true" />
      <span className="ruler ruler--left" aria-hidden="true" />
      <span className="ruler ruler--right" aria-hidden="true" />
      <span className="cross cross-tl" aria-hidden="true" />
      <span className="cross cross-tr" aria-hidden="true" />
      <span className="cross cross-bl" aria-hidden="true" />
      <span className="cross cross-br" aria-hidden="true" />

      <svg
        ref={svgRef}
        className="wordmark"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-labelledby="wm-title"
      >
        <title id="wm-title">AB core</title>
        <defs>
          <path id="tick" d="M-5 0H5M0 -5V5" />
        </defs>

        {/* Cap / mean / baseline — solid metric rails */}
        <g className="guides guides--rails">
          <path d={`M${guideL} ${cap}H${guideR}`} />
          <path d={`M${guideL} ${mean}H${guideR}`} />
          <path d={`M${guideL} ${base}H${guideR}`} />
          {/* End caps on the rails */}
          {[cap, mean, base].map((y) => (
            <path
              key={`rail-end-${y}`}
              d={`M${guideL - 8} ${y}H${guideL + 8}M${guideR - 8} ${y}H${guideR + 8}`}
            />
          ))}
        </g>

        {/* Letter columns + construction geometry */}
        <g className="guides guides--dash">
          {verticals.map((x) => (
            <path key={`v-${Math.round(x * 10)}`} d={`M${x} ${guideTop}V${guideBottom}`} />
          ))}
          {diagonals.map((d) => (
            <path key={d} d={d} />
          ))}
          {circle ? <circle cx={circle.cx} cy={circle.cy} r={circle.r} /> : null}
        </g>

        <g className="glyphs">
          {laidOut.map((glyph) => (
            <text
              key={`${glyph.char}-${glyph.index}`}
              data-glyph
              className="glyph wordmark-type"
              x={glyph.x}
              y={BASELINE}
              fontFamily={LOGO_FONT}
              fontWeight={700}
              fontSize={glyph.size}
              style={{ "--i": glyph.index } as React.CSSProperties}
            >
              {glyph.char}
            </text>
          ))}
        </g>

        <g className="ticks">
          {tickPoints.map(([x, y]) => (
            <use key={`${x.toFixed(1)}-${y.toFixed(1)}`} href="#tick" x={x} y={y} />
          ))}
        </g>
      </svg>
    </div>
  );
}

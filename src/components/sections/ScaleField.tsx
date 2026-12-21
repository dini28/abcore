import type { CSSProperties } from "react";
import "./ScaleField.css";

/** Monochrome palette — white on black only. */
const W = "rgba(255,255,255,0.55)";
const W_DIM = "rgba(255,255,255,0.18)";
const W_SOFT = "rgba(255,255,255,0.32)";
const W_BRIGHT = "rgba(255,255,255,0.85)";
const BLK = "#0a0a0a";
const PANEL = "rgba(255,255,255,0.04)";

type RackUnit = {
  label: string;
  leds: number;
  drives: number;
};

const RACKS: { title: string; units: RackUnit[] }[] = [
  {
    title: "RACK-A",
    units: [
      { label: "EDGE-01", leds: 4, drives: 6 },
      { label: "EDGE-02", leds: 4, drives: 6 },
      { label: "CACHE-01", leds: 3, drives: 4 },
      { label: "CACHE-02", leds: 3, drives: 4 },
      { label: "API-01", leds: 5, drives: 8 },
      { label: "API-02", leds: 5, drives: 8 },
    ],
  },
  {
    title: "RACK-B",
    units: [
      { label: "DB-PRIM", leds: 6, drives: 10 },
      { label: "DB-REPL", leds: 6, drives: 10 },
      { label: "QUEUE-01", leds: 3, drives: 4 },
      { label: "WORKER-01", leds: 4, drives: 6 },
      { label: "WORKER-02", leds: 4, drives: 6 },
      { label: "WORKER-03", leds: 4, drives: 6 },
    ],
  },
  {
    title: "RACK-C",
    units: [
      { label: "GPU-01", leds: 5, drives: 4 },
      { label: "GPU-02", leds: 5, drives: 4 },
      { label: "ML-SERV", leds: 4, drives: 6 },
      { label: "OBS-01", leds: 3, drives: 4 },
      { label: "LOG-01", leds: 3, drives: 8 },
      { label: "BACKUP", leds: 2, drives: 12 },
    ],
  },
];

const RACK_W = 190;
const RACK_PAD = 18;
const RACK_FRAME_W = RACK_W + RACK_PAD * 2;
const RACK_GAP = 36;
const UNIT_H = 56;
const SPINE_H = 40;
const CONTENT_W = RACKS.length * RACK_FRAME_W + (RACKS.length - 1) * RACK_GAP;
const RACK_BODY_H = 6 * UNIT_H + 36;
const CONTENT_H = 28 + SPINE_H + 28 + RACK_BODY_H + 48 + 180;
const VB_W = 900;
const VB_H = 1200;
const ORIGIN_X = (VB_W - CONTENT_W) / 2;
const ORIGIN_Y = (VB_H - CONTENT_H) / 2;

function ServerUnit({
  y,
  label,
  leds,
  drives,
  unitIndex,
  rackIndex,
}: {
  y: number;
  label: string;
  leds: number;
  drives: number;
  unitIndex: number;
  rackIndex: number;
}) {
  const bootDelay = rackIndex * 0.12 + unitIndex * 0.06;

  return (
    <g className="sf-unit" style={{ "--sf-boot": bootDelay } as CSSProperties}>
      <rect
        className="sf-unit__chassis"
        x={RACK_PAD}
        y={y}
        width={RACK_W}
        height="48"
        fill={PANEL}
        stroke={W_SOFT}
        strokeWidth="1"
      />
      <rect x={RACK_PAD - 10} y={y + 6} width="8" height="36" fill="none" stroke={W_DIM} strokeWidth="1" />
      <rect x={RACK_PAD + RACK_W + 2} y={y + 6} width="8" height="36" fill="none" stroke={W_DIM} strokeWidth="1" />

      <circle className="sf-power" cx={RACK_PAD + 14} cy={y + 14} r="3" />
      <text x={RACK_PAD + 26} y={y + 17} className="sf-label">
        {label}
      </text>

      {Array.from({ length: leds }, (_, i) => (
        <circle
          key={`led-${i}`}
          className={`sf-led sf-led--${(unitIndex + i) % 6}`}
          cx={RACK_PAD + 26 + i * 14}
          cy={y + 34}
          r="3"
        />
      ))}

      {Array.from({ length: Math.min(drives, 6) }, (_, i) => (
        <rect
          key={`drv-${i}`}
          className={`sf-drive sf-drive--${(unitIndex * 3 + i) % 8}`}
          x={RACK_PAD + 100 + i * 13}
          y={y + 10}
          width="10"
          height="12"
          fill="none"
          stroke={W_DIM}
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

/**
 * Centered B&W server-setup field: racks boot in sequence with
 * drive activity and fabric traffic on a shared clock.
 */
export function ScaleField() {
  const rackXs = RACKS.map((_, i) => i * (RACK_FRAME_W + RACK_GAP));
  const spineY = 28;
  const racksY = spineY + SPINE_H + 28;
  const metersY = racksY + RACK_BODY_H + 48;

  return (
    <div className="scale-field" aria-hidden>
      <svg
        className="scale-field__svg"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="sf-floor" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width={VB_W} height={VB_H} fill={BLK} />
        <rect width={VB_W} height={VB_H} fill="url(#sf-floor)" />

        {/* Centered composition */}
        <g transform={`translate(${ORIGIN_X} ${ORIGIN_Y})`}>
          {/* Aisle labels */}
          <g className="sf-label">
            <text x={rackXs[0] + RACK_FRAME_W / 2} y="14" textAnchor="middle">
              COLD AISLE
            </text>
            <text x={CONTENT_W / 2} y="14" textAnchor="middle">
              FABRIC
            </text>
            <text x={rackXs[2] + RACK_FRAME_W / 2} y="14" textAnchor="middle">
              HOT AISLE
            </text>
          </g>

          {/* Spine switch */}
          <g transform={`translate(0 ${spineY})`}>
            <rect width={CONTENT_W} height={SPINE_H} fill={PANEL} stroke={W_SOFT} strokeWidth="1" />
            <text x="14" y="26" className="sf-label">
              SPINE-SW · 100G
            </text>
            {Array.from({ length: 20 }, (_, i) => (
              <rect
                key={i}
                className={`sf-port sf-port--${i % 8}`}
                x={160 + i * 22}
                y="12"
                width="14"
                height="16"
                fill="none"
                stroke={W_DIM}
                strokeWidth="1"
              />
            ))}
            <circle className="sf-power sf-power--always" cx={CONTENT_W - 24} cy="20" r="4" />
          </g>

          {/* Uplinks spine → racks */}
          <g fill="none" strokeWidth="1.25">
            {rackXs.map((x, i) => {
              const cx = x + RACK_FRAME_W / 2;
              const y0 = spineY + SPINE_H;
              const y1 = racksY - 8;
              return (
                <g key={i}>
                  <path d={`M${cx} ${y0} V${y1}`} stroke={W_DIM} />
                  <path
                    className={`sf-packet sf-packet--${i + 1}`}
                    d={`M${cx} ${y0} V${y1}`}
                    stroke={W_BRIGHT}
                    strokeWidth="2"
                    strokeDasharray="8 40"
                  />
                </g>
              );
            })}
          </g>

          {/* Racks */}
          {RACKS.map((rack, ri) => (
            <g key={rack.title} transform={`translate(${rackXs[ri]} ${racksY})`}>
              <rect
                x="0"
                y="-22"
                width={RACK_FRAME_W}
                height={RACK_BODY_H}
                fill={PANEL}
                stroke={W_DIM}
                strokeWidth="1"
              />
              <text x={RACK_FRAME_W / 2} y="-8" textAnchor="middle" className="sf-label">
                {rack.title}
              </text>

              {rack.units.map((u, ui) => (
                <ServerUnit
                  key={u.label}
                  y={ui * UNIT_H}
                  label={u.label}
                  leds={u.leds}
                  drives={u.drives}
                  unitIndex={ui}
                  rackIndex={ri}
                />
              ))}

              <rect
                x="0"
                y={6 * UNIT_H + 2}
                width={RACK_FRAME_W}
                height="10"
                fill="none"
                stroke={W_DIM}
                strokeWidth="1"
              />
              {Array.from({ length: 7 }, (_, i) => (
                <rect
                  key={i}
                  className={`sf-pdu sf-pdu--${(ri + i) % 4}`}
                  x={12 + i * 28}
                  y={6 * UNIT_H + 4}
                  width="20"
                  height="6"
                  fill={W_DIM}
                />
              ))}
            </g>
          ))}

          {/* East-west fabric */}
          <g fill="none" strokeWidth="1">
            {[
              [0, 1, 2 * UNIT_H + 24],
              [1, 2, 2 * UNIT_H + 24],
              [0, 1, 4 * UNIT_H + 24],
              [1, 2, 4 * UNIT_H + 24],
            ].map(([a, b, dy], i) => {
              const x1 = rackXs[a] + RACK_FRAME_W;
              const x2 = rackXs[b];
              const y = racksY + dy;
              return (
                <g key={i}>
                  <path d={`M${x1} ${y} H${x2}`} stroke={W_DIM} />
                  <path
                    className={`sf-packet sf-packet--ew${(i % 4) + 1}`}
                    d={`M${x1} ${y} H${x2}`}
                    stroke={W_BRIGHT}
                    strokeWidth="2"
                    strokeDasharray="10 36"
                  />
                </g>
              );
            })}
          </g>

          {/* Cluster load + throughput — centered under racks */}
          <g transform={`translate(0 ${metersY})`}>
            <text x="0" y="0" className="sf-label">
              CLUSTER LOAD
            </text>
            {[
              { name: "CPU", w: 0.72 },
              { name: "MEM", w: 0.58 },
              { name: "NET", w: 0.84 },
              { name: "DISK", w: 0.41 },
              { name: "GPU", w: 0.66 },
            ].map((m, i) => (
              <g key={m.name} transform={`translate(0 ${22 + i * 28})`}>
                <text x="0" y="10" className="sf-label">
                  {m.name}
                </text>
                <rect x="52" y="0" width="220" height="10" fill="none" stroke={W_DIM} strokeWidth="1" />
                <rect
                  className={`sf-meter sf-meter--${i + 1}`}
                  x="52"
                  y="0"
                  width={220 * m.w}
                  height="10"
                  fill={W}
                />
              </g>
            ))}

            <g transform={`translate(${CONTENT_W / 2 + 20} 0)`}>
              <text x="0" y="0" className="sf-label">
                THROUGHPUT
              </text>
              <text className="sf-counter" x="0" y="42">
                12.4 Gb/s
              </text>
              <text className="sf-label" x="0" y="64">
                PKTS · IN/OUT
              </text>
              <g transform="translate(0 84)">
                {Array.from({ length: 14 }, (_, i) => (
                  <rect
                    key={i}
                    className={`sf-spark sf-spark--${i % 8}`}
                    x={i * 16}
                    y={16 - (i % 5) * 3}
                    width="10"
                    height={10 + (i % 5) * 3}
                    fill={W_SOFT}
                  />
                ))}
              </g>
            </g>
          </g>
        </g>

        {/* Frame brackets */}
        <g stroke={W_SOFT} strokeWidth="1.25" fill="none">
          <path d="M36 36 H96 M36 36 V96" />
          <path d="M864 36 H804 M864 36 V96" />
          <path d="M36 1164 H96 M36 1164 V1104" />
          <path d="M864 1164 H804 M864 1164 V1104" />
        </g>
      </svg>
    </div>
  );
}

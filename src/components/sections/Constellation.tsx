/**
 * Static inline-SVG constellation. Fully visible without JS.
 * Motion is CSS-only (see globals.css). Optional cursor parallax is separate.
 */
export function Constellation() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMaxYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >

        {/* Layer A — sparse left / mid field */}
        <g className="constellation-layer-a" opacity="0.9">
          <g stroke="rgba(26,26,26,0.12)" strokeWidth="1" fill="none">
            <line x1="180" y1="160" x2="260" y2="210" />
            <line x1="260" y1="210" x2="320" y2="140" />
            <line x1="320" y1="140" x2="390" y2="190" />
            <line x1="210" y1="420" x2="290" y2="470" />
            <line x1="290" y1="470" x2="360" y2="400" />
            <line x1="150" y1="620" x2="240" y2="680" />
            <line x1="240" y1="680" x2="310" y2="610" />
            <line x1="420" y1="320" x2="480" y2="380" />
            <line x1="480" y1="380" x2="540" y2="300" />
          </g>
          {[
            [180, 160],
            [260, 210],
            [320, 140],
            [390, 190],
            [210, 420],
            [290, 470],
            [360, 400],
            [150, 620],
            [240, 680],
            [310, 610],
            [420, 320],
            [480, 380],
            [540, 300],
            [120, 280],
            [440, 560],
          ].map(([x, y], i) => (
            <circle
              key={`a-${i}`}
              cx={x}
              cy={y}
              r={i % 3 === 0 ? 2.4 : 1.8}
              fill="rgba(26,26,26,0.18)"
            />
          ))}
        </g>

        {/* Layer B — denser mid-right field */}
        <g className="constellation-layer-b" opacity="0.95">
          <g stroke="rgba(26,26,26,0.14)" strokeWidth="1" fill="none">
            <line x1="620" y1="120" x2="700" y2="180" />
            <line x1="700" y1="180" x2="760" y2="110" />
            <line x1="760" y1="110" x2="840" y2="160" />
            <line x1="580" y1="280" x2="660" y2="340" />
            <line x1="660" y1="340" x2="740" y2="270" />
            <line x1="740" y1="270" x2="820" y2="330" />
            <line x1="600" y1="500" x2="690" y2="560" />
            <line x1="690" y1="560" x2="770" y2="490" />
            <line x1="770" y1="490" x2="850" y2="550" />
            <line x1="640" y1="700" x2="720" y2="760" />
            <line x1="720" y1="760" x2="800" y2="690" />
            <line x1="880" y1="240" x2="940" y2="300" />
            <line x1="940" y1="300" x2="1000" y2="230" />
          </g>
          {[
            [620, 120],
            [700, 180],
            [760, 110],
            [840, 160],
            [580, 280],
            [660, 340],
            [740, 270],
            [820, 330],
            [600, 500],
            [690, 560],
            [770, 490],
            [850, 550],
            [640, 700],
            [720, 760],
            [800, 690],
            [880, 240],
            [940, 300],
            [1000, 230],
            [900, 420],
            [960, 640],
          ].map(([x, y], i) => (
            <circle
              key={`b-${i}`}
              cx={x}
              cy={y}
              r={i % 4 === 0 ? 2.6 : 1.9}
              fill="rgba(26,26,26,0.22)"
            />
          ))}
        </g>

        {/* Layer C — far-right density */}
        <g className="constellation-layer-c">
          <g stroke="rgba(26,26,26,0.2)" strokeWidth="1" fill="none">
            <line x1="1040" y1="140" x2="1120" y2="200" />
            <line x1="1120" y1="200" x2="1200" y2="130" />
            <line x1="1080" y1="360" x2="1160" y2="420" />
            <line x1="1160" y1="420" x2="1240" y2="350" />
            <line x1="1100" y1="580" x2="1180" y2="640" />
            <line x1="1180" y1="640" x2="1280" y2="560" />
            <line x1="1260" y1="220" x2="1340" y2="280" />
            <line x1="1300" y1="480" x2="1380" y2="540" />
          </g>
          {[
            [1040, 140],
            [1120, 200],
            [1200, 130],
            [1080, 360],
            [1160, 420],
            [1240, 350],
            [1100, 580],
            [1180, 640],
            [1280, 560],
            [1260, 220],
            [1340, 280],
            [1300, 480],
            [1380, 540],
            [1320, 720],
            [1060, 760],
          ].map(([x, y], i) => (
            <circle
              key={`c-${i}`}
              cx={x}
              cy={y}
              r={2}
              fill="rgba(26,26,26,0.26)"
            />
          ))}
        </g>

        {/* Accent live cluster — right negative space */}
        <g className="constellation-layer-c">
          <g stroke="#1a1a1a" strokeWidth="1.35" fill="none" opacity="0.85">
            <line x1="1080" y1="300" x2="1145" y2="255" />
            <line x1="1145" y1="255" x2="1210" y2="310" />
            <line x1="1210" y1="310" x2="1175" y2="375" />
            <line x1="1175" y1="375" x2="1105" y2="360" />
            <line x1="1105" y1="360" x2="1080" y2="300" />
            <line x1="1145" y1="255" x2="1175" y2="375" />
          </g>
          <circle cx="1080" cy="300" r="4.2" fill="#1a1a1a" />
          <circle cx="1145" cy="255" r="5.2" fill="#1a1a1a" />
          <circle cx="1210" cy="310" r="4.6" fill="#1a1a1a" />
          <circle cx="1175" cy="375" r="3.8" fill="#1a1a1a" />
          <circle cx="1105" cy="360" r="4" fill="#1a1a1a" />
          <circle cx="1155" cy="320" r="3.2" fill="#1a1a1a" />
        </g>
      </svg>
    </div>
  );
}

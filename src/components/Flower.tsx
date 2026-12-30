import { useId, type CSSProperties } from "react";

type Layer = { n: number; len: number; wide: number; turn?: number; shade: number };
type Kind = { shape: "round" | "notched" | "pointed"; layers: Layer[]; heart: string };

const KINDS: Kind[] = [
  { shape: "notched", heart: "#e8cd9c", layers: [{ n: 8, len: 48, wide: 21, shade: 0 }] }, // cosmos
  {
    shape: "round", // peony
    heart: "#f3dfc0",
    layers: [
      { n: 9, len: 47, wide: 24, shade: 0 },
      { n: 8, len: 36, wide: 20, turn: 20, shade: 1 },
      { n: 6, len: 24, wide: 15, turn: 8, shade: 2 },
    ],
  },
  {
    shape: "pointed", // star lily
    heart: "#e8cd9c",
    layers: [
      { n: 6, len: 52, wide: 19, shade: 1 },
      { n: 6, len: 45, wide: 15, turn: 30, shade: 0 },
    ],
  },
  {
    shape: "round", // anemone
    heart: "#4a3277",
    layers: [
      { n: 6, len: 48, wide: 30, shade: 1 },
      { n: 5, len: 40, wide: 26, turn: 28, shade: 0 },
    ],
  },
];

// Inner colour, outer colour
const COLOURS = [
  ["#b96a85", "#f9d5de"],
  ["#7d5fb0", "#dccbf0"],
  ["#c78aa8", "#fbe6ea"],
  ["#9a74b8", "#eccbe2"],
];

const petalPath = (shape: Kind["shape"], l: number, w: number) => {
  if (shape === "notched")
    return `M0 0C${-w} ${-l * 0.4} ${-w} ${-l} ${-w * 0.4} ${-l}Q0 ${-l * 0.87} ${w * 0.4} ${-l}C${w} ${-l} ${w} ${-l * 0.4} 0 0Z`;
  if (shape === "pointed") return `M0 0C${-w} ${-l * 0.35} ${-w * 0.7} ${-l * 0.75} 0 ${-l}C${w * 0.7} ${-l * 0.75} ${w} ${-l * 0.35} 0 0Z`;
  return `M0 0C${-w} ${-l * 0.3} ${-w} ${-l} 0 ${-l}C${w} ${-l} ${w} ${-l * 0.3} 0 0Z`;
};

/** A bud on a stem that unfurls when `open` becomes true. */
export function Flower({ open, variant, className }: { open: boolean; variant: number; className?: string }) {
  const id = useId();
  const kind = KINDS[variant % KINDS.length];
  const [deep, pale] = COLOURS[(variant + Math.floor(variant / 4)) % COLOURS.length];
  const lean = [10, -12, 6, -7, 13][variant % 5];

  return (
    <svg viewBox="-70 -62 140 232" className={`overflow-visible ${open ? "is-open" : ""} ${className ?? ""}`} aria-hidden>
      <defs>
        {[0, 1, 2].map((s) => (
          <radialGradient key={s} id={`${id}${s}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={52 - s * 6}>
            <stop offset=".05" stopColor={deep} />
            <stop offset={0.62 + s * 0.12} stopColor={pale} />
            <stop offset="1" stopColor={s === 0 ? "#fffaf6" : pale} />
          </radialGradient>
        ))}
      </defs>
      <g className="sway" style={{ animationDelay: `${-variant * 1.7}s` }}>
        <path d={`M0 4C${lean} 55 ${-lean} 110 0 172`} stroke="#7f9a8c" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d={`M${lean * 0.1} 92C-10 72-34 66-46 74C-38 92-16 98 ${lean * 0.1} 92Z`} fill="#7f9a8c" />
        <path d={`M${-lean * 0.2} 122C12 104 32 102 42 110C34 126 14 130 ${-lean * 0.2} 122Z`} fill="#67857a" />
        {kind.layers.map((layer, li) =>
          Array.from({ length: layer.n }, (_, i) => {
            const raw = (360 / layer.n) * i + (layer.turn ?? 0);
            const a = raw > 180 ? raw - 360 : raw;
            return (
              <path
                key={`${li}-${i}`}
                className="petal"
                d={petalPath(kind.shape, layer.len, layer.wide)}
                fill={`url(#${id}${layer.shade})`}
                stroke={deep}
                strokeOpacity=".28"
                strokeWidth=".7"
                style={{ "--shut": `${a * 0.13}deg`, "--wide": `${a}deg`, "--d": `${li * 0.12 + i * 0.025}s` } as CSSProperties}
              />
            );
          }),
        )}
        <g className="stamen">
          <circle r="6.5" fill={kind.heart} />
          {Array.from({ length: 11 }, (_, i) => {
            const a = (i / 11) * 6.283;
            const r = i % 2 ? 11 : 13.5;
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r="1.5" fill={kind.heart} />;
          })}
        </g>
        <path d="M-9 1C-7-11-3-7 0-15C3-7 7-11 9 1C5 10-5 10-9 1Z" fill="#7f9a8c" className="transition-opacity duration-300" opacity={open ? 0 : 1} />
      </g>
    </svg>
  );
}

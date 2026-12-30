import { useId } from "react";

/** phase 0 = new moon, 0.5 = half, 1 = full */
export function Moon({ phase, className, glow = true }: { phase: number; className?: string; glow?: boolean }) {
  const id = useId();
  const k = 1 - 2 * phase;
  const lit = `M0 -50 A50 50 0 0 1 0 50 A${Math.abs(k) * 50} 50 0 0 ${k > 0 ? 0 : 1} 0 -50Z`;
  return (
    <svg viewBox={glow ? "-110 -110 220 220" : "-52 -52 104 104"} className={className} aria-hidden>
      <defs>
        <radialGradient id={`${id}g`}>
          <stop offset=".4" stopColor="#ffe9cf" stopOpacity=".42" />
          <stop offset=".62" stopColor="#f5cfd9" stopOpacity=".16" />
          <stop offset="1" stopColor="#d9c8ec" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}m`} cx=".62" cy=".36" r=".8">
          <stop stopColor="#fffaf2" />
          <stop offset=".6" stopColor="#fbe7d3" />
          <stop offset="1" stopColor="#e9c2c4" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <path d={lit} />
        </clipPath>
      </defs>
      {glow && <circle r="110" fill={`url(#${id}g)`} />}
      <g transform="rotate(-24)">
        <circle r="50" fill="#3b2563" opacity=".6" />
        <circle r="50" fill={`url(#${id}m)`} clipPath={`url(#${id}c)`} />
        <g clipPath={`url(#${id}c)`} fill="#c98fa4" opacity=".2">
          <ellipse cx="20" cy="-20" rx="13" ry="10" />
          <ellipse cx="-14" cy="-6" rx="16" ry="13" />
          <ellipse cx="14" cy="16" rx="9" ry="7" />
          <ellipse cx="-20" cy="25" rx="8" ry="6" />
          <circle cx="36" cy="4" r="4" />
          <circle cx="3" cy="35" r="4" />
        </g>
      </g>
    </svg>
  );
}

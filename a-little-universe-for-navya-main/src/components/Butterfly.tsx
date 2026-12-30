import { motion } from "framer-motion";

/** One small butterfly wandering slowly around the spot where it is placed. */
export function Butterfly({ className, delay = 0, tint = "#f5cfd9" }: { className?: string; delay?: number; tint?: string }) {
  const wing = (
    <g className="wing" style={{ animationDelay: `${-delay}s` }}>
      <path d="M0 0C4-15 19-19 21-10C22-3 11 2 0 1Z" fill={tint} />
      <path d="M0 1C9 1 16 6 12 12C8 17 2 9 0 3Z" fill="#d9c8ec" />
      <circle cx="14" cy="-9" r="2" fill="#fdf5ee" opacity=".8" />
    </g>
  );
  return (
    <motion.svg
      viewBox="-24 -22 48 42"
      aria-hidden
      className={`pointer-events-none absolute w-8 ${className ?? ""}`}
      animate={{ x: [0, 34, 70, 22, -26, 0], y: [0, -26, 4, 30, 8, 0], rotate: [12, 24, 4, -14, -6, 12] }}
      transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {wing}
      <g transform="scale(-1 1)">{wing}</g>
      <path d="M0-6V8M0-6L-4-12M0-6L4-12" stroke="#4a3277" strokeWidth="1.5" strokeLinecap="round" />
    </motion.svg>
  );
}

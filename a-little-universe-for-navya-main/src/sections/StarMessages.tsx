import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { stars } from "../data/personalContent";

// Twelve points that trace a slightly wobbly, hand-placed letter N.
const POINTS = [
  [13, 90], [10, 64], [14, 38], [11, 10],
  [29, 25], [43, 43], [58, 56], [73, 75],
  [89, 91], [86, 63], [90, 37], [87, 9],
];

export function StarMessages() {
  const [found, setFound] = useState<Set<number>>(new Set());
  const [current, setCurrent] = useState<number | null>(null);
  const points = POINTS.slice(0, stars.messages.length);
  const all = found.size === points.length;

  return (
    <section id="stars" className="px-5 py-24 md:py-32">
      <header className="mx-auto max-w-3xl text-center">
        <h2>{stars.title}</h2>
        <p className="mt-4 text-blush">{stars.hint}</p>
      </header>
      <div className="relative mx-auto mt-12 aspect-[5/6] w-full max-w-[27rem] sm:aspect-square">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {points.slice(1).map(([x, y], i) => {
            const [px, py] = points[i];
            const joined = found.has(i) && found.has(i + 1);
            return (
              <motion.line
                key={i}
                x1={px} y1={py} x2={x} y2={y}
                stroke="#e8cd9c"
                strokeWidth={all ? 2 : 1.2}
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ opacity: joined ? (all ? 1 : 0.65) : 0 }}
                transition={{ duration: 1.1 }}
              />
            );
          })}
        </svg>
        {points.map(([x, y], i) => {
          const lit = found.has(i);
          return (
            <button
              key={i}
              type="button"
              aria-label={`Star ${i + 1}`}
              aria-pressed={lit}
              onClick={() => {
                setCurrent(i);
                setFound(new Set(found).add(i));
              }}
              className="group absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className={`absolute rounded-full bg-[radial-gradient(#ffe9cfb0,transparent_68%)] transition-all duration-700 ${current === i ? "size-20" : lit ? "size-12" : "size-8 group-hover:size-12"}`} />
              <svg viewBox="-12 -12 24 24" className={`relative transition-transform duration-500 group-hover:scale-125 ${lit ? "size-8" : "twinkle size-5"}`} style={{ animationDelay: `${-i * 0.7}s` }} aria-hidden>
                <path d="M0-11Q1.6-1.6 11 0Q1.6 1.6 0 11Q-1.6 1.6-11 0Q-1.6-1.6 0-11Z" fill={lit ? "#ffeccb" : "#fdf5ee"} />
              </svg>
            </button>
          );
        })}
      </div>
      <div className="mx-auto mt-10 min-h-36 max-w-xl text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          {current !== null && (
            <motion.p key={current} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="text-balance font-serif text-2xl italic leading-snug sm:text-3xl">
              {stars.messages[current]}
            </motion.p>
          )}
        </AnimatePresence>
        {all && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} className="mt-5 text-champagne">
            {stars.allFound}
          </motion.p>
        )}
      </div>
    </section>
  );
}

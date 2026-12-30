import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Butterfly } from "../components/Butterfly";
import { Flower } from "../components/Flower";
import { garden } from "../data/personalContent";
import type { LoveReason } from "../types";

const HEIGHTS = ["w-[84%]", "w-[70%]", "w-[92%]", "w-[76%]", "w-[88%]"];

/** A few petals that drift away as a flower opens. */
function LoosePetals() {
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-[28%]">
      {[-70, -38, 16, 48, 82].map((x, i) => (
        <motion.span
          key={x}
          className="absolute block h-3 w-2.5 rounded-[70%_30%_60%_40%]"
          style={{ background: i % 2 ? "#d9c8ec" : "#f5cfd9" }}
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
          animate={{ x: [0, x * 0.7, x], y: [0, -46 - i * 7, 130 + i * 12], opacity: [0, 0.95, 0], rotate: x * 4 }}
          transition={{ duration: 3.4, delay: 0.25 + i * 0.09, ease: "easeOut" }}
        />
      ))}
    </span>
  );
}

function Plant({ reason, index }: { reason: LoveReason; index: number }) {
  const [open, setOpen] = useState(false);
  const still = useReducedMotion();
  return (
    <li className="flex flex-col">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? `Close flower ${index + 1}` : `Open flower ${index + 1}`}
        className="relative flex h-56 items-end justify-center sm:h-72"
      >
        <Flower open={open} variant={index} className={`${HEIGHTS[index % HEIGHTS.length]} max-h-full max-w-44`} />
        {open && !still && <LoosePetals />}
      </button>
      {/* The ground runs on from one plant to the next. */}
      <div className="relative min-h-36 flex-1 bg-linear-to-b from-midnight/60 to-transparent px-3 pb-8 pt-5 text-center" aria-live="polite">
        <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute inset-x-0 -top-[13px] h-3.5 w-full" aria-hidden>
          <path d="M0 20V13L5 5L9 14L17 2L21 13L34 8L41 14L52 4L56 13L70 9L78 14L90 1L94 13L108 8L116 14L127 4L131 13L146 7L152 14L166 3L170 13L183 8L190 14L200 13V20Z" fill="#20123f" opacity=".85" />
        </svg>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
              <p className="text-balance font-serif text-xl leading-snug">{reason.title}</p>
              {reason.note && <p className="mt-2 text-balance text-[.95rem] leading-snug text-lilac">{reason.note}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

export function Garden() {
  return (
    <section id="garden" className="relative py-20 md:py-28">
      <header className="mx-auto max-w-3xl px-6 text-center">
        <h2>{garden.title}</h2>
        <p className="mt-4 text-blush">{garden.hint}</p>
      </header>
      <Butterfly className="left-[7%] top-24" />
      <Butterfly className="right-[14%] top-[30rem]" delay={3} tint="#e8cd9c" />
      <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
        {garden.reasons.map((r, i) => (
          <Plant key={i} reason={r} index={i} />
        ))}
      </ul>
    </section>
  );
}

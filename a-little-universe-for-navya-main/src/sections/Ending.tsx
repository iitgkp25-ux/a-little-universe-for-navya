import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Butterfly } from "../components/Butterfly";
import { Clouds } from "../components/Clouds";
import { Flower } from "../components/Flower";
import { Moon } from "../components/Moon";
import { ending } from "../data/personalContent";
import { photoUrl } from "../lib/photos";

// left %, width in rem, flower variety
const BED = [
  [-2, 7, 5], [7, 10, 2], [17, 7.5, 0], [26, 9, 7], [36, 6, 4], [45, 8, 1],
  [54, 6.5, 6], [63, 9.5, 3], [73, 7, 9], [82, 10, 10], [92, 7.5, 8],
];

export function Ending() {
  const garden = useRef<HTMLDivElement>(null);
  const bloom = useInView(garden, { once: true, amount: 0.3 });
  const appear = (delay: number) => ({
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 1.6, delay },
  });

  return (
    <section id="ending" className="relative overflow-hidden pt-24">
      <motion.div
        initial={{ opacity: 0, y: 120 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2.6, ease: "easeOut" }}
        className="mx-auto w-fit"
      >
        <Moon phase={1} className="size-[clamp(17rem,44vw,30rem)]" />
      </motion.div>
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <motion.h2 {...appear(0.3)} className="italic">{ending.title}</motion.h2>
        <div className="mt-12 space-y-7 font-serif text-xl leading-relaxed sm:text-2xl">
          {ending.lines.map((l, i) => (
            <motion.p key={i} {...appear(0.5 + i * 0.5)} className="text-balance">{l}</motion.p>
          ))}
        </div>
        <motion.p {...appear(0.8)} className="mt-12 font-hand text-3xl leading-snug text-champagne">
          {ending.signOff}
          <br />
          {ending.signature}
        </motion.p>
        {photoUrl("photo-13") && (
          <motion.figure
            {...appear(1.1)}
            whileHover={{ y: -8, rotate: 0, scale: 1.035 }}
            whileTap={{ scale: 0.97, rotate: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            className="group relative mx-auto mt-14 w-[min(76vw,18rem)] rotate-[-2deg] bg-[#fffdfb] p-3 pb-5 text-ink shadow-[0_18px_45px_-18px_rgb(0_0_0/.55)] ring-1 ring-white/50 sm:mt-16"
            style={{ transformPerspective: 900, WebkitTapHighlightColor: "transparent" }}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#eee8e2]">
              <img
                src={photoUrl("photo-13")}
                alt="A portrait of Ayush, added as one last memory"
                loading="lazy"
                decoding="async"
                className="h-full w-full origin-top scale-[1.09] object-cover object-top saturate-[1.08] contrast-[1.03] transition-transform duration-700 group-hover:scale-[1.13]"
              />
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-amber-200/10 via-transparent to-white/20 opacity-70" />
              <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/20" />
            </div>
            <figcaption className="px-1 pt-4 text-center font-hand text-xl leading-snug text-[#65465b]">
              And one more little piece of this story. ❤️
            </figcaption>
          </motion.figure>
        )}
      </div>
      <div ref={garden} className="relative mt-16 h-[24rem] sm:h-[28rem]" aria-hidden>
        <Clouds className="absolute inset-x-0 bottom-20 h-64" dim={0.3} />
        <Butterfly className="left-[24%] top-6" />
        <Butterfly className="right-[26%] top-20" delay={4} tint="#e8cd9c" />
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-40 w-full">
          <path d="M0 40Q300 0 620 34T1200 20V120H0Z" fill="#2c1b52" />
        </svg>
        {BED.map(([left, width, variant], i) => (
          <div key={i} className={`absolute bottom-10 -translate-x-1/2 ${i % 2 ? "max-sm:hidden" : ""}`} style={{ left: `${left + 3}%`, width: `${width}rem` }}>
            <DelayedFlower on={bloom} delay={i * 0.22} variant={variant} />
          </div>
        ))}
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-24 w-full">
          <path d="M0 50Q260 10 560 44T1200 30V120H0Z" fill="#140b2b" />
        </svg>
      </div>
    </section>
  );
}

function DelayedFlower({ on, delay, variant }: { on: boolean; delay: number; variant: number }) {
  return (
    <div style={{ ["--wait" as string]: `${delay}s` }} className="bed-flower">
      <Flower open={on} variant={variant} className="w-full" />
    </div>
  );
}

import { motion } from "framer-motion";
import { Clouds } from "../components/Clouds";
import { Moon } from "../components/Moon";
import { opening } from "../data/personalContent";

const line = (delay: number) => ({
  initial: { opacity: 0, filter: "blur(6px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  transition: { duration: 1.3, delay },
});

export function Opening({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.section
      aria-label="Welcome"
      className="fixed inset-0 z-30 overflow-y-auto"
      exit={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
      transition={{ duration: 1.1, ease: "easeIn" }}
    >
      <Clouds className="absolute inset-x-0 bottom-0 h-[30%]" />
      <div className="relative flex min-h-full flex-col items-center justify-center px-6 pb-24 pt-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2.2, ease: "easeOut" }}>
          <Moon phase={0.24} className="-mb-8 size-[clamp(13rem,38vh,24rem)]" />
        </motion.div>
        <motion.h1 {...line(0.5)} className="text-[clamp(3rem,1.8rem+5.4vw,6rem)] italic leading-none">
          {opening.greeting}
        </motion.h1>
        <motion.p {...line(1.3)} className="mt-6 font-serif text-xl sm:text-2xl">
          {opening.line1}
        </motion.p>
        <motion.p {...line(2)} className="mt-3 max-w-md text-balance">
          {opening.line2}
        </motion.p>
        <motion.div {...line(2.7)} className="mt-9">
          <button
            type="button"
            onClick={onOpen}
            className="rounded-full bg-ivory px-8 py-4 font-serif text-lg leading-tight text-ink shadow-[0_0_50px_rgb(255_233_207/.45)] transition-shadow duration-500 hover:shadow-[0_0_80px_rgb(255_233_207/.85)]"
          >
            {opening.button}
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}

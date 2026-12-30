import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Envelope, TONES } from "../components/Envelope";
import { letter, names } from "../data/personalContent";

type Stage = "sealed" | "opening" | "reading";

export function Letter() {
  const [stage, setStage] = useState<Stage>("sealed");
  const [plain, setPlain] = useState(false);
  const still = useReducedMotion();
  const page = useRef<HTMLElement>(null);
  const seal = useRef<HTMLButtonElement>(null);
  const folded = useRef(false);

  useEffect(() => {
    if (stage === "opening") {
      const t = setTimeout(() => setStage("reading"), still ? 0 : 1700);
      return () => clearTimeout(t);
    }
    if (stage === "sealed" && folded.current) {
      document.getElementById("letter")?.scrollIntoView();
      seal.current?.focus({ preventScroll: true });
    }
  }, [stage, still]);

  return (
    <section id="letter" className="px-4 py-24 md:py-32">
      <h2 className="mx-auto max-w-3xl px-2 text-center">{letter.title}</h2>
      <div className="mx-auto mt-10 grid min-h-[24rem] max-w-2xl place-items-center">
        <AnimatePresence mode="wait">
          {stage !== "reading" ? (
            <motion.div key="envelope" exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.45 }} className="w-full max-w-md pt-32">
              <button ref={seal} type="button" onClick={() => setStage("opening")} disabled={stage === "opening"} className="group block w-full px-2 text-center">
                <Envelope open={stage === "opening"} tone={TONES.blush} seal={<span className="font-serif text-[clamp(1.6rem,8vw,2.3rem)] italic leading-none">{names.her[0]}</span>} />
                <span className="mt-8 inline-block border-b border-champagne pb-1 font-serif text-xl group-hover:text-champagne">{letter.hint}</span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="letter"
              ref={page}
              tabIndex={-1}
              aria-label={`Letter to ${names.her}`}
              onAnimationComplete={() => page.current?.focus({ preventScroll: true })}
              initial={{ opacity: 0, y: 50, clipPath: "inset(0% 0% 75% 0%)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(-10% -10% -10% -10%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.3, ease: [0.2, 0.7, 0.2, 1] }}
              className="paper w-full px-6 py-12 shadow-2xl outline-none sm:px-14 sm:py-16"
            >
              <div className={plain ? "space-y-5 text-lg" : "ruled space-y-[2.4rem] font-hand text-[1.55rem] sm:text-[1.7rem]"}>
                <p>{letter.greeting}</p>
                {letter.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p>
                  {letter.signOff}
                  <br />
                  {letter.signature}
                </p>
              </div>
              <div className="mt-12 flex flex-wrap gap-3">
                {[
                  { text: plain ? "Show the handwriting" : "Show in plain type", act: () => setPlain(!plain) },
                  { text: "Fold it away", act: () => { folded.current = true; setStage("sealed"); } },
                ].map((b) => (
                  <button key={b.text} type="button" onClick={b.act} className="min-h-11 rounded-full px-5 text-[.95rem] ring-1 ring-ink/35 transition-colors hover:bg-ink hover:text-ivory">
                    {b.text}
                  </button>
                ))}
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

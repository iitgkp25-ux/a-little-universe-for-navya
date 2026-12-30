import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { menu } from "../data/personalContent";
import { Moon } from "./Moon";

/** The menu button is a moon that grows from a crescent to full as she reads. */
export function MoonMenu() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState(0.14);
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (p) => setPhase(Math.round((0.14 + p * 0.86) * 50) / 50));

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      box.current?.querySelector("button")?.focus();
    };
    addEventListener("pointerdown", away);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("pointerdown", away);
      removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <nav ref={box} aria-label="Sections" className="fixed right-3 top-3 z-40 sm:right-5 sm:top-5">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="ml-auto grid size-14 place-items-center rounded-full bg-night/75 shadow-lg ring-1 ring-ivory/20 transition-shadow hover:ring-ivory/50"
      >
        <Moon phase={phase} glow={false} className="size-9" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 w-56 rounded-2xl bg-night/95 p-2 shadow-2xl ring-1 ring-ivory/15"
          >
            {menu.map((m) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    document.getElementById(m.id)?.scrollIntoView();
                  }}
                  className="block rounded-xl px-4 py-2.5 font-serif text-lg leading-snug hover:bg-ivory/10"
                >
                  {m.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}

import { useReducedMotion } from "framer-motion";
import { Anchor, Cloud, CloudRain, Flower2, Moon, Smile, Sparkles, Sun, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "../components/Dialog";
import { Envelope, TONES } from "../components/Envelope";
import { names, openWhen } from "../data/personalContent";
import type { EnvelopeIcon } from "../types";

const ICONS: Record<EnvelopeIcon, LucideIcon> = {
  rain: CloudRain, moon: Moon, smile: Smile, sleep: Sparkles, cloud: Cloud, anchor: Anchor, sun: Sun, flower: Flower2,
};
const ORDER = [TONES.lilac, TONES.ivory, TONES.blush, TONES.lavender, TONES.lavender, TONES.blush, TONES.ivory, TONES.lilac];

export function OpenWhen() {
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [reading, setReading] = useState<number | null>(null);
  const timer = useRef(0);
  const still = useReducedMotion();
  useEffect(() => () => clearTimeout(timer.current), []);

  const open = (i: number) => {
    clearTimeout(timer.current);
    const wait = opened.has(i) || still ? 0 : 1250;
    setOpened(new Set(opened).add(i));
    timer.current = window.setTimeout(() => setReading(i), wait);
  };

  const note = reading === null ? null : openWhen.letters[reading];

  return (
    <section id="open-when" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <h2 className="max-w-2xl">{openWhen.title}</h2>
      <p className="mt-4 max-w-xl text-blush">{openWhen.hint}</p>
      <ul className="mt-24 grid grid-cols-2 gap-x-5 gap-y-24 sm:mt-36 sm:gap-y-36 md:mt-28 md:grid-cols-4 md:gap-y-28 lg:mt-36 lg:gap-x-9 lg:gap-y-32">
        {openWhen.letters.map((l, i) => {
          const Icon = ICONS[l.icon];
          return (
            <li key={l.label}>
              <button type="button" onClick={() => open(i)} className="group block w-full text-center">
                <span className="block transition-transform duration-500 group-hover:-translate-y-1.5">
                  <Envelope open={opened.has(i)} tone={ORDER[i % ORDER.length]} seal={<Icon strokeWidth={1.6} className="size-[52%]" />} />
                </span>
                <span className="mt-5 block text-balance font-serif text-lg leading-snug sm:text-xl">{l.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {note && (
        <Dialog label={note.label} onClose={() => setReading(null)} className="w-full max-w-lg">
          <div className="paper px-7 py-10 shadow-2xl sm:px-12 sm:py-14">
            <h3 className="font-serif text-2xl leading-tight">{note.label}</h3>
            <div className="mt-6 space-y-5 font-hand text-[1.6rem] leading-[1.45]">
              {note.message.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="text-[#8c4a63]">{names.from}</p>
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
}

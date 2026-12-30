import { useState } from "react";
import { Scene } from "../components/Scene";
import { dateIdeas } from "../data/personalContent";
import type { DateIdea } from "../types";

function Card({ idea }: { idea: DateIdea }) {
  const [turned, setTurned] = useState(false);
  return (
    <button type="button" aria-expanded={turned} onClick={() => setTurned(!turned)} className={`block w-full text-ink [perspective:1100px] transition-[height] duration-500 ${turned ? "h-[25rem] sm:h-[23rem]" : "aspect-[4/5]"}`}>
      <span className={`turn relative block h-full w-full ${turned ? "is-turned" : ""}`}>
        <span className="face paper flex flex-col p-2.5 shadow-[0_20px_40px_-18px_rgb(20_11_43/.9)]">
          <Scene name={idea.scene} className="min-h-0 w-full flex-1" />
          <span className="flex min-h-16 items-center justify-center text-balance px-1 pt-2 text-center font-serif text-base leading-tight sm:text-lg">{idea.title}</span>
        </span>
        <span className="face paper grid place-items-center p-5 text-center [transform:rotateY(180deg)]" aria-hidden={!turned}>
          <span className="text-balance font-hand text-[1.45rem] leading-snug sm:text-[1.6rem]">{idea.note}</span>
        </span>
      </span>
    </button>
  );
}

export function DateIdeas() {
  return (
    <section id="together" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <h2 className="max-w-3xl">{dateIdeas.title}</h2>
      <p className="mt-4 max-w-xl text-blush">{dateIdeas.hint}</p>
      <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {dateIdeas.ideas.map((idea) => (
          <li key={idea.title} className="transition-transform duration-500 lg:even:translate-y-8">
            <Card idea={idea} />
          </li>
        ))}
      </ul>
    </section>
  );
}

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImagePlus } from "lucide-react";
import { useRef, useState } from "react";
import { Dialog } from "../components/Dialog";
import { scrapbook } from "../data/personalContent";
import { photoUrl, savePhoto } from "../lib/photos";
import type { Photo } from "../types";

const TILTS = [-1.6, 1.8, -2.2, 2, -1.4, 1.3];
const TAPES = ["#d9c8ecb8", "#f5cfd9c4", "#e8cd9ca8"];
const photos = scrapbook.photos;

/** The picture, or an obvious placeholder until there is one. */
function Picture({ photo, index, whole }: { photo: Photo; index: number; whole?: boolean }) {
  const url = photoUrl(photo.id);
  const shape = photo.shape === "wide" ? "aspect-[4/3]" : "aspect-[4/5]";
  if (url)
    return (
      <img
        src={url}
        alt={photo.title}
        loading="lazy"
        decoding="async"
        className={whole ? "mx-auto block max-h-[66dvh] w-auto max-w-full" : `${shape} block w-full object-cover`}
      />
    );
  return (
    <span className={`${shape} ${whole ? "mx-auto w-[min(76vw,26rem)]" : "w-full"} grid place-items-center bg-linear-to-br from-[#d9c8ec] to-[#f5cfd9] whitespace-nowrap font-serif text-lg text-ink`}>
      [PHOTO {index + 1}]
    </span>
  );
}

/** Shown only on your own computer while `npm run dev` is running. */
function AddPhoto({ photo }: { photo: Photo }) {
  const [status, setStatus] = useState("");
  return (
    <label className="absolute left-3 top-3 z-10 flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-ink px-4 text-sm text-ivory shadow-lg focus-within:outline-2 focus-within:outline-rose">
      <ImagePlus size={16} />
      {status || (photoUrl(photo.id) ? "Replace photo" : "Add photo")}
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setStatus("Saving...");
          try {
            await savePhoto(photo.id, file);
            setStatus("");
          } catch {
            setStatus("Couldn't read it. Try a JPG or PNG.");
          }
        }}
      />
    </label>
  );
}

function Polaroid({ photo, index, onOpen }: { photo: Photo; index: number; onOpen: () => void }) {
  const wide = photo.shape === "wide";
  return (
    <motion.figure
      className={`relative w-[78vw] max-w-sm shrink-0 snap-center lg:w-auto lg:max-w-none ${wide ? "lg:col-span-2 lg:mx-[9%]" : ""}`}
      style={{ rotate: TILTS[index % TILTS.length] }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 160, damping: 16 }}
    >
      {import.meta.env.DEV && <AddPhoto photo={photo} />}
      <button type="button" onClick={onOpen} aria-label={`Open photo ${index + 1}: ${photo.title}`} className="block w-full bg-[#fffdfb] p-3 pb-4 text-left text-ink shadow-[0_14px_30px_-12px_rgb(56_38_79/.5)]">
        {/* Fades up from white, the way an instant photo develops. */}
        <motion.span
          className="block overflow-hidden"
          initial={{ filter: "brightness(1.6) saturate(0) contrast(.4)", opacity: 0.35 }}
          whileInView={{ filter: "brightness(1) saturate(1) contrast(1)", opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        >
          <Picture photo={photo} index={index} />
        </motion.span>
        <figcaption className="px-1 pt-3 font-hand text-[1.35rem] leading-tight">
          <span className="block">{photo.title}</span>
          <span className="mt-1 line-clamp-2 text-lg leading-[1.6] text-ink/80 [clip-path:inset(0_0_5px)]">{photo.caption}</span>
          {photo.date && <span className="mt-1 block text-lg text-[#8c4a63]">{photo.date}</span>}
        </figcaption>
      </button>
      <span aria-hidden className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 rotate-[-3deg]" style={{ background: TAPES[index % TAPES.length], clipPath: "polygon(0 0,3% 25%,0 50%,3% 75%,0 100%,100% 100%,97% 75%,100% 50%,97% 25%,100% 0)" }} />
    </motion.figure>
  );
}

function Viewer({ index, setIndex }: { index: number; setIndex: (i: number | null) => void }) {
  const startX = useRef(0);
  const go = (step: number) => setIndex((index + step + photos.length) % photos.length);
  const photo = photos[index];
  const arrow = "grid size-12 place-items-center rounded-full bg-ivory text-ink";
  return (
    <Dialog
      label="Photo viewer"
      onClose={() => setIndex(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => (startX.current = e.changedTouches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(d) > 60) go(d < 0 ? 1 : -1);
      }}
    >
      <motion.figure key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="max-w-[min(92vw,60rem)] bg-[#fffdfb] p-3 pb-6 text-ink shadow-2xl sm:p-5">
        <Picture photo={photo} index={index} whole />
        <figcaption className="mx-auto max-w-xl px-2 pt-5 text-center font-hand text-2xl leading-snug" aria-live="polite">
          {photo.title}
          <span className="mt-2 block text-xl">{photo.caption}</span>
          {photo.date && <span className="mt-2 block text-xl text-[#8c4a63]">{photo.date}</span>}
        </figcaption>
      </motion.figure>
      <div className="mt-5 flex justify-center gap-4">
        <button type="button" className={arrow} onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft /></button>
        <button type="button" className={arrow} onClick={() => go(1)} aria-label="Next photo"><ChevronRight /></button>
      </div>
    </Dialog>
  );
}

/** A pressed flower tucked into the page. */
const Pressed = ({ className }: { className: string }) => (
  <svg viewBox="0 0 100 160" className={`pointer-events-none absolute w-24 ${className}`} aria-hidden fill="none">
    <path d="M50 50C46 90 58 120 48 158" stroke="#8d9c8c" strokeWidth="2" />
    <path d="M49 104C36 90 22 92 14 100C26 110 40 110 49 104ZM53 126C64 112 78 112 86 118C76 130 62 132 53 126Z" fill="#a9b5a2" opacity=".8" />
    {Array.from({ length: 7 }, (_, i) => (
      <path key={i} d="M50 46C38 34 40 12 50 10C60 12 62 34 50 46Z" transform={`rotate(${i * 51.4} 50 46)`} fill={i % 2 ? "#c9a3cf" : "#d7a0b7"} opacity=".72" />
    ))}
    <circle cx="50" cy="46" r="6" fill="#c9a45f" opacity=".85" />
  </svg>
);

export function Scrapbook() {
  const [viewing, setViewing] = useState<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const pages = Array.from({ length: Math.ceil(photos.length / 3) }, (_, p) => photos.slice(p * 3, p * 3 + 3));
  const slide = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.82, behavior: "smooth" });
  const arrow = "grid size-11 place-items-center rounded-full bg-ink text-ivory";

  return (
    <section id="scrapbook" className="py-20 md:px-6">
      <div className="paper mx-auto max-w-6xl py-14 shadow-[0_40px_90px_-30px_rgb(20_11_43/.9)] md:rounded-md md:py-16">
        <header className="px-6 md:px-14">
          <h2 className="max-w-2xl">{scrapbook.title}</h2>
          <p className="mt-4">{scrapbook.hint}</p>
        </header>
        <div className="relative mt-10">
          <div
            ref={strip}
            className="no-bar flex snap-x snap-mandatory items-center gap-7 overflow-x-auto px-[11vw] py-8 lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-0 lg:overflow-visible lg:p-0"
          >
            {pages.map((page, p) => (
              <div
                key={p}
                className="contents lg:grid lg:grid-cols-2 lg:content-start lg:gap-x-8 lg:gap-y-12 lg:px-14 lg:py-6"
              >
                {page.map((photo, i) => (
                  <Polaroid key={photo.id} photo={photo} index={p * 3 + i} onOpen={() => setViewing(p * 3 + i)} />
                ))}
              </div>
            ))}
          </div>
          {/* The fold down the middle of the open book. */}
          <div aria-hidden className="absolute inset-y-0 left-1/2 hidden w-20 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(74_50_119/.22)_48%,rgb(74_50_119/.34)_50%,rgb(74_50_119/.14)_54%,transparent)] [mask-image:linear-gradient(transparent,#000_18%,#000_85%,transparent)] lg:block" />
          <Pressed className="-right-3 -top-40 hidden rotate-[24deg] lg:block" />
        </div>
        <div className="flex justify-center gap-4 lg:hidden">
          <button type="button" className={arrow} onClick={() => slide(-1)} aria-label="Previous photos"><ChevronLeft size={20} /></button>
          <button type="button" className={arrow} onClick={() => slide(1)} aria-label="More photos"><ChevronRight size={20} /></button>
        </div>
      </div>
      {viewing !== null && <Viewer index={viewing} setIndex={setViewing} />}
    </section>
  );
}

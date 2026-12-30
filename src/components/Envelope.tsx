import type { ReactNode } from "react";

export type EnvelopeTone = { back: string; front: string; fold: string; flap: string; seal: string };

export const TONES: Record<"blush" | "lilac" | "ivory" | "lavender", EnvelopeTone> = {
  blush: { back: "#d99fb2", front: "#f7d8e0", fold: "#f1c8d4", flap: "#f9e0e6", seal: "#a4536f" },
  lilac: { back: "#a98fcb", front: "#e2d4f1", fold: "#d5c3e9", flap: "#eadff5", seal: "#6b4b9c" },
  ivory: { back: "#d8bfa6", front: "#fbf1e8", fold: "#f3e4d8", flap: "#fef8f2", seal: "#c29a56" },
  lavender: { back: "#8d72b8", front: "#cdb9e6", fold: "#bfa8dc", flap: "#d8c7ec", seal: "#a4536f" },
};

/** Purely visual. Put it inside a button and pass `open`. */
export function Envelope({ open, tone, seal, className }: { open: boolean; tone: EnvelopeTone; seal: ReactNode; className?: string }) {
  const layer = "absolute inset-0 h-full w-full overflow-visible";
  return (
    <span aria-hidden className={`envelope relative block aspect-[3/2] w-full ${open ? "is-open" : ""} ${className ?? ""}`}>
      <span className="absolute inset-0 rounded-[3%] shadow-[0_18px_40px_-14px_rgb(20_11_43/.7)]" style={{ background: tone.back }} />
      <svg viewBox="0 0 300 200" className={`${layer} flap`}>
        <path d="M2 0H298L163 106Q150 116 137 106Z" fill={tone.flap} stroke={tone.back} strokeOpacity=".55" strokeLinejoin="round" />
      </svg>
      <span className="slip paper absolute inset-x-[6%] top-[8%] z-[1] block h-[84%] rounded-sm shadow-md" />
      <svg viewBox="0 0 300 200" className={`${layer} z-[2]`}>
        <path d="M0 4L136 104Q150 114 164 104L300 4V194Q300 200 294 200H6Q0 200 0 194Z" fill={tone.front} />
        <path d="M3 198L134 98Q150 86 166 98L297 198Z" fill={tone.fold} stroke={tone.back} strokeOpacity=".35" />
      </svg>
      <span
        className="seal absolute left-1/2 top-[53%] z-[4] grid aspect-square w-[19%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[47%_53%_50%_50%/52%_48%_54%_46%] text-ivory shadow-[inset_0_2px_4px_rgb(255_255_255/.35),inset_0_-3px_5px_rgb(0_0_0/.25),0_3px_8px_rgb(20_11_43/.4)]"
        style={{ background: tone.seal }}
      >
        {seal}
      </span>
    </span>
  );
}

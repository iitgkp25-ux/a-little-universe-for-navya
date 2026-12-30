import { useId } from "react";

const BANKS = [
  { y: 70, o: 0.35, c: "#e9c4dd", puffs: [[40, 60], [130, 84], [250, 66], [370, 92], [500, 70], [620, 96], [760, 72], [890, 90], [1010, 66], [1130, 84]] },
  { y: 125, o: 0.55, c: "#f6d3dc", puffs: [[0, 90], [120, 66], [220, 90], [350, 62], [460, 84], [590, 60], [710, 88], [840, 64], [960, 92], [1100, 72], [1200, 86]] },
];

/** A soft bank of clouds along the bottom of a scene. */
export function Clouds({ className, dim = 1 }: { className?: string; dim?: number }) {
  const id = useId();
  return (
    <div aria-hidden className={`pointer-events-none overflow-hidden ${className ?? ""}`}>
      {BANKS.map((bank, i) => (
        <svg
          key={i}
          viewBox="0 0 1200 240"
          preserveAspectRatio="xMidYMax slice"
          className="cloud absolute bottom-0 left-[-5%] h-full w-[110%]"
          style={{ opacity: bank.o * dim, animationDuration: `${50 - i * 14}s` }}
        >
          <defs>
            <linearGradient id={`${id}${i}`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="220">
              <stop stopColor="#fff6f2" />
              <stop offset=".45" stopColor={bank.c} />
              <stop offset="1" stopColor={bank.c} stopOpacity=".25" />
            </linearGradient>
          </defs>
          <g fill={`url(#${id}${i})`} style={{ filter: "blur(7px)" }}>
            {bank.puffs.map(([x, r]) => (
              <ellipse key={x} cx={x} cy={bank.y + 90} rx={r * 1.25} ry={r} />
            ))}
          </g>
        </svg>
      ))}
    </div>
  );
}

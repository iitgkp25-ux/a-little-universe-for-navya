import type { ReactNode } from "react";
import type { SceneName } from "../types";

const Bg = ({ id, stops }: { id: string; stops: string[] }) => (
  <>
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
      {stops.map((s, i) => (
        <stop key={i} offset={i / (stops.length - 1)} stopColor={s} />
      ))}
    </linearGradient>
    <rect width="240" height="250" fill={`url(#${id})`} />
  </>
);

const dots = (list: number[][], fill = "#fdf5ee") => list.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />);

const SCENES: Record<SceneName, ReactNode> = {
  sunset: (
    <>
      <Bg id="sc-sunset" stops={["#7d5fb0", "#d48fb0", "#f7c9b9", "#fbe3c4"]} />
      <circle cx="120" cy="150" r="58" fill="#fff" opacity=".18" />
      <circle cx="120" cy="150" r="40" fill="#fdeed3" />
      <path d="M0 152H240V250H0Z" fill="#8a67ad" />
      <path d="M88 164h64M96 176h48M82 190h76M102 204h36M92 220h56" stroke="#fbe3c4" strokeWidth="4" strokeLinecap="round" opacity=".75" />
      <path d="M0 176Q50 160 92 250H0Z" fill="#4a3277" />
      <path d="M240 190Q200 186 172 250H240Z" fill="#38264f" />
      <path d="M40 60q8-8 14 0q6-8 14 0M74 42q6-6 10 0q4-6 10 0" stroke="#4a3277" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  ),
  movie: (
    <>
      <Bg id="sc-movie" stops={["#2b1a50", "#4a3277"]} />
      <path d="M50 38H190V122H50Z" fill="#fdf0e6" />
      <path d="M50 122L16 206H224L190 122Z" fill="#fdf0e6" opacity=".13" />
      <circle cx="146" cy="66" r="14" fill="#f5cfd9" />
      <path d="M50 122Q86 78 116 104Q150 82 190 122Z" fill="#a98fd0" />
      <path d="M26 176Q26 158 44 158H196Q214 158 214 176V250H26Z" fill="#b96a85" />
      <path d="M12 194Q12 180 26 180T42 194V250H12ZM198 194Q198 180 212 180T228 194V250H198Z" fill="#a0546f" />
      <path d="M42 208Q80 194 120 210T198 206V250H42Z" fill="#f5cfd9" />
      <path d="M60 206V250M92 202V250M124 211V250M156 212V250M184 207V250" stroke="#fdf5ee" strokeWidth="4" opacity=".7" />
      <path d="M104 184h32l-4 28h-24z" fill="#fdf5ee" />
      {dots([[108, 180, 7], [120, 176, 8], [132, 181, 7]], "#f6dfb0")}
      <path d="M20 26Q70 46 120 24T220 28" stroke="#e8cd9c" fill="none" opacity=".6" />
      {dots([[46, 35, 3], [84, 33, 3], [120, 24, 3], [158, 19, 3], [194, 24, 3]], "#f9e3b4")}
    </>
  ),
  walk: (
    <>
      <Bg id="sc-walk" stops={["#c9b3e4", "#f5cfd9", "#fbe9df"]} />
      <circle cx="176" cy="56" r="20" fill="#fffaf2" />
      <path d="M0 150Q60 120 120 144T240 132V250H0Z" fill="#b49ad6" />
      <path d="M0 176Q80 152 150 172T240 164V250H0Z" fill="#8f73ba" />
      <path d="M104 250Q92 214 128 196T126 160Q152 176 146 198T178 250Z" fill="#fbe9df" />
      {[[34, 158, 1], [70, 150, 0.7], [204, 154, 0.95], [178, 150, 0.6]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 24V-30" stroke="#5b4089" strokeWidth="5" />
          <ellipse cx="0" cy="-46" rx="26" ry="32" fill="#d48fb0" />
          <ellipse cx="-7" cy="-54" rx="14" ry="17" fill="#f0b9cb" />
        </g>
      ))}
      {dots([[52, 206, 4], [70, 226, 4], [196, 212, 4], [214, 232, 4], [30, 232, 4]], "#f5cfd9")}
    </>
  ),
  explore: (
    <>
      <Bg id="sc-explore" stops={["#5b4089", "#a881b8", "#f0c3cb"]} />
      {dots([[30, 30, 1.6], [80, 18, 1.2], [200, 40, 1.8], [160, 22, 1.2], [214, 84, 1.2]])}
      <path d="M0 180L52 104L88 152L132 78L186 160L214 126L240 164V250H0Z" fill="#7d5fa8" />
      <path d="M132 78L112 112L126 106L136 118L150 106Z" fill="#fdf5ee" opacity=".85" />
      <path d="M0 206Q70 176 130 200T240 192V250H0Z" fill="#4a3277" />
      <path d="M78 44Q78 14 108 14T138 44Q138 62 116 80H100Q78 62 78 44Z" fill="#fbe3e8" />
      <path d="M94 17Q86 48 101 80H115Q130 48 122 17Q108 10 94 17Z" fill="#d48fb0" />
      <path d="M101 80L103 92M115 80L113 92" stroke="#fdf5ee" />
      <path d="M100 92h16v10q0 3-3 3h-10q-3 0-3-3z" fill="#e8cd9c" />
      <path d="M20 250Q90 214 128 226T226 204" stroke="#e8cd9c" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
    </>
  ),
  food: (
    <>
      <Bg id="sc-food" stops={["#f7dfe2", "#ecd6ea"]} />
      <path d="M0 160H240V250H0Z" fill="#b99cd8" />
      <path d="M0 160H240V172H0Z" fill="#a585c9" />
      <circle cx="120" cy="0" r="1" />
      <path d="M120 0V34" stroke="#5b4089" strokeWidth="2.5" />
      <path d="M92 58Q94 34 120 34T148 58Z" fill="#b96a85" />
      <path d="M92 58L46 160H194L148 58Z" fill="#fff6e4" opacity=".65" />
      {[[74, "#b96a85"], [168, "#6b4b9c"]].map(([x, c]) => (
        <g key={x} transform={`translate(${x} 178)`}>
          <ellipse cx="0" cy="30" rx="42" ry="7" fill="#7d5fa8" opacity=".5" />
          <path d="M-36 0H36Q34 30 0 31T-36 0Z" fill={c as string} />
          <ellipse rx="36" ry="9" fill="#fdf5ee" />
          <path d="M-26 0Q-14-13 0-3T26 0Q14 7 0 5T-26 0Z" fill="#f3cf98" />
          {dots([[-10, -3, 4], [8, -2, 4], [17, 1, 3]], "#d48fb0")}
          <path d="M-10-18q-6-8 0-15t0-14M8-18q-6-8 0-15t0-14" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".85" />
        </g>
      ))}
    </>
  ),
  songs: (
    <>
      <Bg id="sc-songs" stops={["#d9a5c4", "#a98fd0", "#6b4b9c"]} />
      <circle cx="120" cy="134" r="74" fill="#2b1a50" />
      {[64, 54, 44].map((r) => (
        <circle key={r} cx="120" cy="134" r={r} fill="none" stroke="#5b4089" strokeWidth="1.5" />
      ))}
      <path d="M74 88A64 64 0 0 1 120 70L120 100A34 34 0 0 0 96 110Z" fill="#fff" opacity=".1" />
      <circle cx="120" cy="134" r="27" fill="#f5cfd9" />
      <circle cx="120" cy="134" r="4" fill="#2b1a50" />
      <path d="M212 48V104L160 158" stroke="#fdf5ee" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="212" cy="46" r="11" fill="#e8cd9c" />
      <path d="M150 154l14-2 6 12-14 4z" fill="#fdf5ee" />
      <g fill="#fdf5ee">
        <ellipse cx="38" cy="66" rx="8" ry="6" transform="rotate(-20 38 66)" />
        <path d="M44 64V30L62 36V44L47 39V64Z" />
        <ellipse cx="30" cy="222" rx="7" ry="5" transform="rotate(-20 30 222)" />
        <path d="M35 220V192H38V220Z" />
      </g>
    </>
  ),
  pictures: (
    <>
      <Bg id="sc-pictures" stops={["#f9dfe4", "#dcc9ee"]} />
      <g transform="rotate(-11 80 90)">
        <path d="M34 34H124V146H34Z" fill="#fffaf6" />
        <path d="M42 42H116V118H42Z" fill="#a98fd0" />
        <circle cx="79" cy="80" r="23" fill="#fbe3c4" />
        <path d="M66 76q5-6 10 0M84 74l9 5M66 86q13 16 27 0z" stroke="#5b4089" strokeWidth="3" fill="#b96a85" strokeLinecap="round" />
      </g>
      <g transform="rotate(9 166 110)">
        <path d="M122 52H212V164H122Z" fill="#fffaf6" />
        <path d="M130 60H204V136H130Z" fill="#d48fb0" />
        <circle cx="167" cy="98" r="23" fill="#fbe3c4" />
        <path d="M154 92l8 4-8 4M182 92l-8 4 8 4" stroke="#5b4089" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M157 108H177Q176 122 167 122T157 108Z" fill="#b96a85" />
      </g>
      <path d="M66 184q0-8 8-8h18l8-12h40l8 12h18q8 0 8 8v50q0 8-8 8H74q-8 0-8-8z" fill="#4a3277" />
      <circle cx="120" cy="208" r="25" fill="#fdf5ee" />
      <circle cx="120" cy="208" r="18" fill="#7d5fb0" />
      <circle cx="113" cy="201" r="5" fill="#fff" opacity=".8" />
      <circle cx="160" cy="188" r="4" fill="#e8cd9c" />
    </>
  ),
  stars: (
    <>
      <Bg id="sc-stars" stops={["#170d30", "#3b2766", "#7d5fa8"]} />
      {dots([[24, 36, 1.4], [60, 84, 1.6], [38, 132, 1.2], [212, 30, 1.6], [196, 142, 1.4], [98, 24, 1.2], [226, 98, 1.2], [104, 156, 1.4], [16, 88, 1]])}
      <path d="M66 52L104 74L132 56L170 82L160 122L126 112L132 56" stroke="#e8cd9c" fill="none" opacity=".7" />
      {dots([[66, 52, 3.4], [104, 74, 3], [132, 56, 4], [170, 82, 3.4], [160, 122, 3], [126, 112, 3]], "#fff2d6")}
      <path d="M206 58L176 74" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M0 200Q70 166 140 190T240 178V250H0Z" fill="#241547" />
      <path d="M74 206L166 200L182 230L60 236Z" fill="#b96a85" />
      <path d="M84 212l20-1M112 210l20-1M140 208l18-1M78 224l26-2M114 221l26-2M148 218l22-2" stroke="#f5cfd9" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 214V188M28 192h16M31 188q5-9 10 0v20H31z" stroke="#e8cd9c" fill="#f9e3b4" strokeWidth="2" />
    </>
  ),
};

export function Scene({ name, className }: { name: SceneName; className?: string }) {
  return (
    <svg viewBox="0 0 240 250" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      {SCENES[name]}
    </svg>
  );
}

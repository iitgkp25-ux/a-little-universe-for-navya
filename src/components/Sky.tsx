import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const WARP = 2.2; // seconds the stars rush past when the universe opens

type Star = { x: number; y: number; r: number; tw: number; sp: number; gold: boolean };
type Petal = { x: number; y: number; s: number; vy: number; sway: number; ph: number; rot: number; vr: number; rose: boolean };

/** The night behind everything: it deepens from lavender dusk to midnight as she scrolls. */
export function Sky({ opened }: { opened: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const openedAt = useRef<number | null>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const midnight = useTransform(scrollYProgress, [0.35, 0.92], [0, 1]);

  useEffect(() => {
    if (opened) openedAt.current = performance.now();
  }, [opened]);

  useEffect(() => {
    const el = canvas.current!;
    const c = el.getContext("2d")!;
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let petals: Petal[] = [];
    let frame = 0;
    let last = performance.now();
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const size = () => {
      const changedWidth = el.clientWidth !== w;
      w = el.clientWidth;
      h = el.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      el.width = w * dpr;
      el.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (changedWidth) {
        stars = Array.from({ length: Math.min(190, Math.round((w * h) / 6200)) }, () => ({
          x: Math.random(),
          y: Math.random() ** 1.25,
          r: Math.random() < 0.08 ? rnd(1.3, 1.9) : rnd(0.4, 1.1),
          tw: rnd(0, 6.3),
          sp: rnd(0.4, 1.4),
          gold: Math.random() < 0.2,
        }));
        petals = Array.from({ length: w < 640 ? 7 : 13 }, () => ({
          x: rnd(0, w), y: rnd(0, h), s: rnd(5, 10), vy: rnd(9, 20), sway: rnd(10, 30),
          ph: rnd(0, 6.3), rot: rnd(0, 6.3), vr: rnd(-0.5, 0.5), rose: Math.random() < 0.5,
        }));
      }
      if (still) draw(performance.now());
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      c.clearRect(0, 0, w, h);

      // While opening, stars stream outward, then a calm sky settles in.
      let spread = 1;
      let tail = 0;
      let fade = 1;
      if (openedAt.current !== null && !still) {
        const p = (now - openedAt.current) / 1000 / WARP;
        if (p < 0.6) {
          const e = (p / 0.6) ** 2.4;
          spread = 1 + e * 5;
          tail = e * 0.9;
          fade = 1 - Math.max(0, p - 0.45) / 0.15;
        } else if (p < 1) {
          const e = 1 - (1 - (p - 0.6) / 0.4) ** 3;
          spread = 0.82 + 0.18 * e;
          fade = e;
        }
      }

      c.lineCap = "round";
      for (const s of stars) {
        const dx = (s.x - 0.5) * w;
        const dy = (s.y - 0.45) * h;
        const x = w / 2 + dx * spread;
        const y = h * 0.45 + dy * spread;
        const a = (0.55 + 0.45 * Math.sin(t * s.sp + s.tw)) * fade;
        const colour = s.gold ? "255,228,190" : "250,240,255";
        if (tail > 0.02) {
          c.strokeStyle = `rgba(${colour},${a})`;
          c.lineWidth = s.r * 1.4;
          c.beginPath();
          c.moveTo(w / 2 + dx * (spread - tail), h * 0.45 + dy * (spread - tail));
          c.lineTo(x, y);
          c.stroke();
        } else {
          c.fillStyle = `rgba(${colour},${a})`;
          c.beginPath();
          c.arc(x, y, s.r, 0, 6.3);
          c.fill();
          if (s.r > 1.3) {
            c.fillStyle = `rgba(${colour},${a * 0.12})`;
            c.beginPath();
            c.arc(x, y, s.r * 5, 0, 6.3);
            c.fill();
          }
        }
      }

      for (const p of petals) {
        if (!still) {
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = rnd(0, w);
          }
        }
        c.save();
        c.translate(p.x + Math.sin(t * 0.5 + p.ph) * p.sway, p.y);
        c.rotate(p.rot);
        c.scale(1, 0.45 + 0.4 * Math.sin(t * 0.8 + p.ph));
        c.fillStyle = p.rose ? "rgba(245,190,207,.5)" : "rgba(217,200,236,.42)";
        c.beginPath();
        c.moveTo(0, p.s);
        c.bezierCurveTo(-p.s * 1.1, p.s * 0.3, -p.s * 0.8, -p.s, 0, -p.s * 0.75);
        c.bezierCurveTo(p.s * 0.8, -p.s, p.s * 1.1, p.s * 0.3, 0, p.s);
        c.fill();
        c.restore();
      }
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    size();
    if (!still) frame = requestAnimationFrame(loop);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [still]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 h-[100lvh]">
      <div className="sky-evening absolute inset-0" />
      <motion.div className="sky-midnight absolute inset-0" style={{ opacity: midnight }} />
      <div className="sky-dusk absolute inset-0 transition-opacity duration-[2200ms]" style={{ opacity: opened ? 0 : 1 }} />
      <div className="grain absolute inset-0 opacity-[0.07]" />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

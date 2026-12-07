"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Kind = "dot" | "ring" | "stroke";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number; // upward px per second
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  spin: number;
  kind: Kind;
  color: string;
  alpha: number;
}

function cssVar(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

/**
 * Ambient floating-particles background.
 * Fixed behind all content, ignores the mouse, respects "reduce motion",
 * and uses the site palette (light blue, white, blue). Kept quiet so the
 * neon name stays the one light source: a sparse field on the Home page,
 * and barely there on text-heavy pages so particles don't compete with paragraphs.
 */
export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  const subtle = pathname !== "/";

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const alphaScale = subtle ? 0.2 : 0.55;
    const countScale = subtle ? 0.3 : 0.5;

    // [colour, min opacity, max opacity] — mostly soft light blue and white,
    // with a few blue particles as the accent.
    const glow = cssVar("--color-glow", "#93c5fd");
    const ink = cssVar("--color-ink", "#f8fafc");
    const accent = cssVar("--color-accent", "#3b82f6");
    const palette: [string, number, number][] = [
      [glow, 0.35, 0.7],
      [glow, 0.35, 0.7],
      [ink, 0.15, 0.35],
      [accent, 0.4, 0.75],
    ];
    const kinds: Kind[] = ["dot", "dot", "ring", "stroke"];
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    function makeParticle(startAnywhere: boolean): Particle {
      const [color, minAlpha, maxAlpha] = pick(palette);
      return {
        x: rand(0, width),
        y: startAnywhere ? rand(0, height) : height + rand(10, 60),
        size: rand(2, 7),
        speed: rand(8, 28),
        swayAmp: rand(10, 40),
        swayFreq: rand(0.15, 0.5),
        phase: rand(0, Math.PI * 2),
        rotation: rand(0, Math.PI * 2),
        spin: rand(-0.6, 0.6),
        kind: pick(kinds),
        color,
        alpha: rand(minAlpha, maxAlpha) * alphaScale,
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(80, (width * height) / 16000) * countScale);
      particles = Array.from({ length: count }, () => makeParticle(true));
    }

    function draw(p: Particle, t: number) {
      const x = p.x + Math.sin(p.phase + t * p.swayFreq) * p.swayAmp;
      // fade in near the bottom, fade out near the top
      const edge = Math.min(1, p.y / (height * 0.15), (height - p.y) / (height * 0.15) + 0.2);
      ctx!.globalAlpha = Math.max(0, p.alpha * edge);
      ctx!.fillStyle = p.color;
      ctx!.strokeStyle = p.color;
      ctx!.lineCap = "round";

      ctx!.save();
      ctx!.translate(x, p.y);
      ctx!.rotate(p.rotation);
      ctx!.beginPath();
      if (p.kind === "dot") {
        ctx!.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx!.fill();
      } else if (p.kind === "ring") {
        ctx!.lineWidth = 1.5;
        ctx!.arc(0, 0, p.size + 2, 0, Math.PI * 2);
        ctx!.stroke();
      } else {
        ctx!.lineWidth = 2;
        ctx!.moveTo(-p.size * 1.6, 0);
        ctx!.lineTo(p.size * 1.6, 0);
        ctx!.stroke();
      }
      ctx!.restore();
    }

    function render(t: number) {
      ctx!.clearRect(0, 0, width, height);
      for (const p of particles) draw(p, t);
    }

    resize();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();

    if (reduceMotion) {
      render(0); // static scattered particles, no movement
    } else {
      const tick = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y -= p.speed * dt;
          p.rotation += p.spin * dt;
          if (p.y < -20) particles[i] = makeParticle(false);
        }
        render(now / 1000);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    const onResize = () => {
      resize();
      if (reduceMotion) render(0);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [subtle]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}

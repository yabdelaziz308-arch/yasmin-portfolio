"use client";

import { useEffect, useRef } from "react";

/*
  Morphing jellyfish (original artwork, site palette).
  - Bell path morphs relaxed → contracted → relaxed (SMIL <animate d>), 3s loop
  - The whole body rises on each contraction (CSS .jelly-swim, same 3s)
  - Tentacles and oral arms wave by morphing between two curves
  - A soft glow pulses and bubbles drift upwards
  Animations are frozen when the visitor prefers reduced motion.
*/

const BELL_RELAXED =
  "M38 100 C38 42, 162 42, 162 100 C150 110, 138 98, 124 106 C112 113, 88 113, 76 106 C62 98, 50 110, 38 100 Z";
const BELL_CONTRACTED =
  "M54 98 C50 30, 150 30, 146 98 C138 106, 128 96, 116 103 C106 109, 94 109, 84 103 C72 96, 62 106, 54 98 Z";

const TENTACLES: [string, string, string][] = [
  ["M78 106 C70 135, 86 155, 76 180 S 80 215, 70 240", "M78 106 C86 135, 70 155, 80 180 S 70 215, 78 240", "0s"],
  ["M93 108 C88 140, 100 160, 92 190 S 96 220, 90 244", "M93 108 C100 140, 86 160, 96 190 S 88 220, 94 244", "-0.6s"],
  ["M107 108 C112 140, 100 160, 108 190 S 104 220, 110 244", "M107 108 C100 140, 114 160, 104 190 S 112 220, 106 244", "-1.2s"],
  ["M122 106 C130 135, 114 155, 124 180 S 120 215, 130 240", "M122 106 C114 135, 130 155, 120 180 S 130 215, 122 240", "-1.8s"],
];

const ARMS: [string, string, string][] = [
  ["M96 108 Q88 125 98 140 T 96 172", "M96 108 Q104 125 94 140 T 98 172", "-0.3s"],
  ["M104 108 Q112 125 102 140 T 104 172", "M104 108 Q96 125 106 140 T 102 172", "-1.5s"],
];

const BUBBLES = [
  { cx: 28, r: 3, dur: "6s", begin: "0s" },
  { cx: 172, r: 2.5, dur: "7s", begin: "-2s" },
  { cx: 150, r: 2, dur: "5s", begin: "-3.5s" },
  { cx: 45, r: 2, dur: "6.5s", begin: "-4.5s" },
];

const WAVE = { keyTimes: "0;0.5;1", calcMode: "spline", keySplines: "0.45 0 0.55 1;0.45 0 0.55 1" } as const;

export default function Jellyfish({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (svg && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.setCurrentTime(0);
      svg.pauseAnimations();
    }
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 200 250" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="jf-bell" cx="45%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#eef2ff" />
          <stop offset="55%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#6366f1" />
        </radialGradient>
        <linearGradient id="jf-tentacle" x1="0" y1="100" x2="0" y2="245" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#6366f1" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
        <filter id="jf-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* drifting bubbles */}
      {BUBBLES.map((b, i) => (
        <circle key={i} cx={b.cx} cy="240" r={b.r} fill="#a5b4fc" stroke="#eef2ff" strokeOpacity="0.4" opacity="0">
          <animate attributeName="cy" values="240;20" dur={b.dur} begin={b.begin} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.15;0.8;1" dur={b.dur} begin={b.begin} repeatCount="indefinite" />
        </circle>
      ))}

      <g className="jelly-swim">
        {/* pulsing glow */}
        <ellipse cx="100" cy="78" rx="72" ry="50" fill="#6366f1" filter="url(#jf-blur)" opacity="0.5">
          <animate attributeName="opacity" values="0.35;0.8;0.35" keyTimes="0;0.3;1" dur="3s" repeatCount="indefinite" />
        </ellipse>

        {/* tentacles */}
        {TENTACLES.map(([a, b, begin], i) => (
          <path key={i} d={a} fill="none" stroke="url(#jf-tentacle)" strokeWidth="3" strokeLinecap="round">
            <animate attributeName="d" values={`${a};${b};${a}`} dur="3s" begin={begin} repeatCount="indefinite" {...WAVE} />
          </path>
        ))}

        {/* frilly oral arms */}
        {ARMS.map(([a, b, begin], i) => (
          <path key={i} d={a} fill="none" stroke="#a5b4fc" strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round">
            <animate attributeName="d" values={`${a};${b};${a}`} dur="2.4s" begin={begin} repeatCount="indefinite" {...WAVE} />
          </path>
        ))}

        {/* morphing bell */}
        <path d={BELL_RELAXED} fill="url(#jf-bell)" stroke="#eef2ff" strokeOpacity="0.6" strokeWidth="1.75" strokeLinejoin="round">
          <animate
            attributeName="d"
            values={`${BELL_RELAXED};${BELL_CONTRACTED};${BELL_RELAXED}`}
            keyTimes="0;0.3;1"
            calcMode="spline"
            keySplines="0.4 0 0.2 1;0.4 0 0.6 1"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>

        {/* highlights */}
        <ellipse cx="80" cy="68" rx="15" ry="7" fill="#fff" opacity="0.85" transform="rotate(-25 80 68)" />
        <circle cx="104" cy="58" r="3" fill="#fff" opacity="0.9" />
      </g>
    </svg>
  );
}

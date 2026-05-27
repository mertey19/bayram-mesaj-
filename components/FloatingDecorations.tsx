"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

const STARS: Star[] = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 0.5,
  delay: Math.random() * 5,
  duration: Math.random() * 3 + 2,
}));

const LANTERNS = [
  { x: "8%",  y: "20%", scale: 0.9, delay: 0 },
  { x: "88%", y: "15%", scale: 0.7, delay: 1.2 },
  { x: "5%",  y: "60%", scale: 0.6, delay: 0.6 },
  { x: "92%", y: "55%", scale: 0.8, delay: 1.8 },
];

function LanternSVG({ scale }: { scale: number }) {
  return (
    <svg
      width={40 * scale}
      height={60 * scale}
      viewBox="0 0 40 60"
      fill="none"
    >
      {/* String */}
      <line x1="20" y1="0" x2="20" y2="8" stroke="rgba(245,158,11,0.4)" strokeWidth="1" />
      {/* Body */}
      <ellipse cx="20" cy="35" rx="13" ry="22" fill="rgba(245,158,11,0.07)" stroke="rgba(245,158,11,0.3)" strokeWidth="0.8" />
      {/* Ribs */}
      {[-6, 0, 6].map((dx, i) => (
        <ellipse key={i} cx="20" cy="35" rx={4 + i * 2} ry="22" fill="none" stroke="rgba(245,158,11,0.12)" strokeWidth="0.5" />
      ))}
      {/* Glow */}
      <ellipse cx="20" cy="35" rx="8" ry="14" fill="rgba(245,158,11,0.06)" />
      {/* Cap / base */}
      <ellipse cx="20" cy="13" rx="6" ry="3" fill="rgba(245,158,11,0.2)" />
      <ellipse cx="20" cy="57" rx="5" ry="2.5" fill="rgba(245,158,11,0.2)" />
    </svg>
  );
}

export default function FloatingDecorations() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Radial gradient backdrop */}
      <div className="absolute inset-0 bg-radial-[at_50%_40%] from-emerald-950/30 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-radial-[at_50%_0%] from-amber-950/20 via-transparent to-transparent" />

      {/* Stars */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-amber-200"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.15, 1, 0.15], scale: [1, 1.5, 1] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Crescent Moon */}
      <motion.div
        className="absolute top-16 right-[8%] moon-glow"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <defs>
            <radialGradient id="moonGrad" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
          </defs>
          {/* Crescent shape via clipPath */}
          <circle cx="38" cy="40" r="30" fill="url(#moonGrad)" opacity="0.9" />
          <circle cx="52" cy="34" r="24" fill="#0A0F1E" />
          <circle cx="38" cy="40" r="30" fill="none" stroke="rgba(252,211,77,0.4)" strokeWidth="0.5" />
        </svg>
      </motion.div>

      {/* Lanterns */}
      {LANTERNS.map((l, i) => (
        <motion.div
          key={i}
          className="absolute float-anim"
          style={{ left: l.x, top: l.y }}
          animate={{ y: [0, -18, 0], rotate: [-3, 3, -3] }}
          transition={{
            duration: 5 + l.delay,
            delay: l.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <LanternSVG scale={l.scale} />
        </motion.div>
      ))}

      {/* Soft orbs */}
      <div className="absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full bg-emerald-900/10 blur-[120px]" />
      <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-amber-900/10 blur-[100px]" />
    </div>
  );
}

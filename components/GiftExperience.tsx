"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  angle: (i / 24) * 360,
  distance: 60 + Math.random() * 80,
  color: i % 3 === 0 ? "#F59E0B" : i % 3 === 1 ? "#10B981" : "#FCD34D",
  size: 4 + Math.random() * 6,
}));

interface Props {
  onOpen: () => void;
}

export default function GiftExperience({ onOpen }: Props) {
  const [opened, setOpened] = useState(false);
  const [bursting, setBursting] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setBursting(true);
    setTimeout(() => {
      setOpened(true);
      setTimeout(onOpen, 600);
    }, 700);
  };

  return (
    <motion.section
      className="relative flex flex-col items-center justify-center min-h-screen px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background aura */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-amber-500/5 blur-[100px]" />
      </div>

      <motion.div
        className="relative flex flex-col items-center gap-8"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-amber-400/60 font-mono">
          Kurban Bayramı · 2026
        </p>

        {/* Gift box */}
        <div className="relative">
          {/* Particle burst */}
          <AnimatePresence>
            {bursting &&
              PARTICLES.map((p) => {
                const rad = (p.angle * Math.PI) / 180;
                return (
                  <motion.div
                    key={p.id}
                    className="absolute top-1/2 left-1/2 rounded-full"
                    style={{
                      width: p.size,
                      height: p.size,
                      background: p.color,
                      boxShadow: `0 0 6px ${p.color}`,
                    }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos(rad) * p.distance,
                      y: Math.sin(rad) * p.distance,
                      opacity: 0,
                      scale: 0,
                    }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                );
              })}
          </AnimatePresence>

          <motion.div
            className="cursor-pointer select-none"
            animate={
              !opened
                ? { y: [0, -10, 0] }
                : { scale: [1, 1.15, 0], opacity: [1, 1, 0] }
            }
            transition={
              !opened
                ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.5 }
            }
            onClick={handleOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Hediyeyi aç"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleOpen()}
          >
            <GiftSVG bursting={bursting} />
          </motion.div>
        </div>

        {!opened && (
          <motion.div
            className="flex flex-col items-center gap-5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-xl text-center text-[#F5F0E8]/80 max-w-xs leading-relaxed">
              Senin için hazırladığım şeyi aç
            </p>

            <motion.button
              onClick={handleOpen}
              className="group relative px-8 py-3.5 rounded-full font-semibold text-base overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(252,211,77,0.1))",
                border: "1px solid rgba(245,158,11,0.4)",
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="relative z-10 shimmer-text">Hediyeyi Aç</span>
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: "rgba(245,158,11,0.07)" }}
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </motion.section>
  );
}

function GiftSVG({ bursting }: { bursting: boolean }) {
  return (
    <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
      <defs>
        <radialGradient id="boxGrad" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="rgba(245,158,11,0.25)" />
          <stop offset="100%" stopColor="rgba(245,158,11,0.05)" />
        </radialGradient>
        <radialGradient id="lidGrad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="rgba(245,158,11,0.35)" />
          <stop offset="100%" stopColor="rgba(245,158,11,0.1)" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glow base */}
      <ellipse cx="80" cy="130" rx="50" ry="10" fill="rgba(245,158,11,0.15)" />

      {/* Box body */}
      <rect x="30" y="80" width="100" height="65" rx="6" fill="url(#boxGrad)" stroke="rgba(245,158,11,0.4)" strokeWidth="1" filter="url(#glow)" />

      {/* Box lid */}
      <motion.rect
        x="24" y="65" width="112" height="24" rx="5"
        fill="url(#lidGrad)"
        stroke="rgba(245,158,11,0.5)"
        strokeWidth="1"
        filter="url(#glow)"
        animate={bursting ? { y: -30, opacity: 0 } : {}}
        transition={{ duration: 0.4 }}
      />

      {/* Ribbon vertical */}
      <rect x="74" y="65" width="12" height="80" rx="4" fill="rgba(245,158,11,0.2)" stroke="rgba(245,158,11,0.5)" strokeWidth="0.5" />

      {/* Ribbon horizontal */}
      <rect x="30" y="72" width="100" height="10" rx="4" fill="rgba(245,158,11,0.2)" stroke="rgba(245,158,11,0.5)" strokeWidth="0.5" />

      {/* Bow loops */}
      <ellipse cx="68" cy="62" rx="16" ry="10" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.5)" strokeWidth="1" transform="rotate(-20 68 62)" />
      <ellipse cx="92" cy="62" rx="16" ry="10" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.5)" strokeWidth="1" transform="rotate(20 92 62)" />
      <circle cx="80" cy="65" r="7" fill="rgba(245,158,11,0.3)" stroke="rgba(245,158,11,0.6)" strokeWidth="1" />

      {/* Shine lines on box */}
      <line x1="45" y1="88" x2="45" y2="120" stroke="rgba(255,255,255,0.06)" strokeWidth="4" strokeLinecap="round" />
      <line x1="55" y1="88" x2="55" y2="120" stroke="rgba(255,255,255,0.03)" strokeWidth="2" strokeLinecap="round" />

      {bursting && (
        <>
          <circle cx="80" cy="60" r="20" fill="rgba(245,158,11,0.3)" />
          <circle cx="80" cy="60" r="10" fill="rgba(252,211,77,0.5)" />
        </>
      )}
    </svg>
  );
}

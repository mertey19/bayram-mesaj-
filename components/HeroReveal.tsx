"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface Props {
  onShowMessage: () => void;
  onShare: () => void;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

export default function HeroReveal({ onShowMessage, onShare }: Props) {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-4 py-20 text-center overflow-hidden">
      {/* Layered gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-radial-[at_50%_40%] from-emerald-950/40 via-transparent to-transparent" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>

      {/* Floating particles */}
      {Array.from({ length: 12 }, (_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{
            left: `${10 + (i * 7) % 80}%`,
            top: `${15 + (i * 11) % 70}%`,
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            background: i % 2 === 0 ? "rgba(245,158,11,0.6)" : "rgba(16,185,129,0.6)",
          }}
          animate={{
            y: [0, -(20 + i * 3), 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4 + i * 0.4,
            delay: i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.div
        className="relative z-10 flex flex-col items-center gap-6 max-w-2xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Crescent + Star badge */}
        <motion.div
          variants={item}
          className="flex items-center gap-3 px-5 py-2 rounded-full glass-gold"
        >
          <CrescentIcon />
          <span className="text-xs font-mono tracking-[0.25em] text-amber-300/80 uppercase">
            Kurban Bayramı Mübarek Olsun
          </span>
          <StarIcon />
        </motion.div>

        {/* Main title */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1]"
        >
          <span className="shimmer-text">Nice Güzel</span>
          <br />
          <span className="text-[#F5F0E8]">Bayramlara</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          variants={item}
          className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
        />

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="text-lg sm:text-xl text-[#F5F0E8]/65 leading-relaxed max-w-lg"
        >
          Kalbinize huzur, evinize bereket, sevdiklerinize sağlık getiren
          bir bayram olsun.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-4 mt-2"
        >
          <motion.button
            onClick={onShowMessage}
            className="group relative flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.08))",
              border: "1px solid rgba(16,185,129,0.4)",
            }}
            whileHover={{ scale: 1.04, borderColor: "rgba(16,185,129,0.7)" }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="gradient-emerald font-semibold">Mesajı Gör</span>
          </motion.button>

          <motion.button
            onClick={onShare}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm"
            style={{
              background: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.08))",
              border: "1px solid rgba(245,158,11,0.4)",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="gradient-gold font-semibold">Paylaş</span>
          </motion.button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          variants={item}
          className="mt-8 flex flex-col items-center gap-1 text-white/20"
        >
          <span className="text-xs tracking-widest font-mono">KEŞFET</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function CrescentIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M13 8.5A5.5 5.5 0 015.5 3a5.5 5.5 0 100 11A5.5 5.5 0 0013 8.5z"
        fill="none"
        stroke="rgba(245,158,11,0.8)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="rgba(245,158,11,0.8)">
      <path d="M6 0l1.5 4.5H12l-3.75 2.7 1.5 4.5L6 9 2.25 11.7l1.5-4.5L0 4.5h4.5z" />
    </svg>
  );
}

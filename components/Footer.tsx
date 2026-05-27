"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-12 px-4 text-center border-t border-white/5">
      {/* Top glow line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <motion.div
        className="flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Animated star */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <StarGlow />
        </motion.div>

        <p className="text-sm text-white/30 tracking-wide font-mono">
          Bayram ruhuna biraz{" "}
          <span className="gradient-gold font-semibold">kod</span>{" "}
          karıştırıldı.
        </p>

        <p className="text-xs text-white/15 font-mono">
          &copy; {new Date().getFullYear()} · Kurban Bayramı 1447
        </p>
      </motion.div>
    </footer>
  );
}

function StarGlow() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <defs>
        <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCD34D" stopOpacity="1" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.6" />
        </radialGradient>
        <filter id="starBlur">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17 5.8 21.3l2.4-7.4L2 9.4h7.6z"
        fill="url(#starGlow)"
        filter="url(#starBlur)"
      />
    </svg>
  );
}

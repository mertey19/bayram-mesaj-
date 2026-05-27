"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";

const COLORS = ["#F59E0B", "#10B981", "#FCD34D", "#6EE7B7", "#F97316", "#EC4899", "#8B5CF6"];

interface Confetti {
  id: number;
  x: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  rotate: number;
  shape: "circle" | "square" | "star";
}

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
}

function generateConfetti(count: number): Confetti[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: COLORS[i % COLORS.length],
    size: 5 + Math.random() * 8,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 3,
    rotate: Math.random() * 720 - 360,
    shape: (["circle", "square", "star"] as const)[i % 3],
  }));
}

export default function SecretMode() {
  const [active, setActive] = useState(false);
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const fireworkRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const launch = () => {
    setActive(true);
    setConfetti(generateConfetti(60));

    let fw = 0;
    fireworkRef.current = setInterval(() => {
      fw++;
      setFireworks((prev) => [
        ...prev.slice(-8),
        {
          id: Date.now(),
          x: 10 + Math.random() * 80,
          y: 10 + Math.random() * 50,
          color: COLORS[fw % COLORS.length],
        },
      ]);
    }, 400);

    setTimeout(() => {
      if (fireworkRef.current) clearInterval(fireworkRef.current);
    }, 6000);
  };

  const stop = () => {
    setActive(false);
    setConfetti([]);
    setFireworks([]);
    if (fireworkRef.current) clearInterval(fireworkRef.current);
  };

  useEffect(() => () => { if (fireworkRef.current) clearInterval(fireworkRef.current); }, []);

  return (
    <section className="relative py-20 px-4 text-center" id="surpriz">
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-40 pointer-events-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Screen aura */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.05) 0%, transparent 70%)",
                  "radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.08) 0%, transparent 70%)",
                  "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.05) 0%, transparent 70%)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Confetti */}
            {confetti.map((c) => (
              <motion.div
                key={c.id}
                className="absolute top-0"
                style={{ left: `${c.x}%` }}
                initial={{ y: -20, opacity: 1, rotate: 0 }}
                animate={{
                  y: "110vh",
                  opacity: [1, 1, 0],
                  rotate: c.rotate,
                }}
                transition={{
                  duration: c.duration,
                  delay: c.delay,
                  ease: "easeIn",
                }}
              >
                {c.shape === "circle" && (
                  <div
                    style={{ width: c.size, height: c.size, borderRadius: "50%", background: c.color }}
                  />
                )}
                {c.shape === "square" && (
                  <div
                    style={{ width: c.size, height: c.size, background: c.color, borderRadius: 2 }}
                  />
                )}
                {c.shape === "star" && (
                  <svg width={c.size} height={c.size} viewBox="0 0 12 12">
                    <path
                      d="M6 0l1.5 4.5H12l-3.75 2.7 1.5 4.5L6 9 2.25 11.7l1.5-4.5L0 4.5h4.5z"
                      fill={c.color}
                    />
                  </svg>
                )}
              </motion.div>
            ))}

            {/* Fireworks */}
            {fireworks.map((fw) => (
              <motion.div
                key={fw.id}
                className="absolute"
                style={{ left: `${fw.x}%`, top: `${fw.y}%` }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: [0, 1.5, 0], opacity: [1, 0.8, 0] }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <FireworkBurst color={fw.color} />
              </motion.div>
            ))}

            {/* Moon pulse */}
            <motion.div
              className="absolute top-8 right-8"
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="28" cy="30" r="22" fill="rgba(245,158,11,0.4)" />
                <circle cx="40" cy="25" r="18" fill="#0A0F1E" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section content */}
      <motion.div
        className="relative z-10 max-w-lg mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="glass rounded-3xl p-10 border border-white/5">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-6"
          >
            <Sparkles className="w-8 h-8 text-amber-400" aria-hidden />
          </motion.div>

          <h2 className="text-2xl font-bold text-[#F5F0E8] mb-3">
            Küçük Sürpriz
          </h2>
          <p className="text-sm text-white/45 mb-8 leading-relaxed">
            Bayramı biraz daha kutlamak istersen bu butona basabilirsin.
          </p>

          {!active ? (
            <motion.button
              onClick={launch}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-semibold text-sm"
              style={{
                background: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(252,211,77,0.1))",
                border: "1px solid rgba(245,158,11,0.4)",
                boxShadow: "0 0 30px rgba(245,158,11,0.1)",
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(245,158,11,0.25)" }}
              whileTap={{ scale: 0.97 }}
            >
              <Sparkles className="w-4 h-4 text-amber-400" aria-hidden />
              <span className="shimmer-text">Küçük Sürprizi Başlat</span>
            </motion.button>
          ) : (
            <motion.button
              onClick={stop}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <X className="w-4 h-4" aria-hidden />
              <span className="text-white/60">Durdur</span>
            </motion.button>
          )}
        </div>
      </motion.div>
    </section>
  );
}

function FireworkBurst({ color }: { color: string }) {
  const RAYS = 8;
  return (
    <svg width="80" height="80" viewBox="-40 -40 80 80" fill="none">
      {Array.from({ length: RAYS }, (_, i) => {
        const angle = (i / RAYS) * 360;
        const rad = (angle * Math.PI) / 180;
        const x2 = Math.cos(rad) * 32;
        const y2 = Math.sin(rad) * 32;
        return (
          <line
            key={i}
            x1="0" y1="0"
            x2={x2} y2={y2}
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
        );
      })}
      <circle cx="0" cy="0" r="4" fill={color} />
    </svg>
  );
}

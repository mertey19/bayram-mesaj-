"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  { text: "> starting eid_protocol...", delay: 0 },
  { text: "> collecting good wishes...", delay: 800 },
  { text: "> encrypting happiness...", delay: 1600 },
  { text: "> uploading peace...", delay: 2400 },
  { text: "> syncing family mode...", delay: 3200 },
  { text: "> finalizing surprise...", delay: 4000 },
  { text: "> status: bayram_ready ✓", delay: 4800 },
];

const TOTAL_DURATION = 5600;

interface Props {
  onComplete: () => void;
}

export default function TerminalIntro({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [typingLine, setTypingLine] = useState<number>(0);
  const [typedChars, setTypedChars] = useState<number>(0);
  const [glitching, setGlitching] = useState(false);
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    LINES.forEach((line, i) => {
      timerRef.current = setTimeout(() => {
        setTypingLine(i);
        setTypedChars(0);
      }, line.delay);
    });

    const glitchTimer = setTimeout(() => setGlitching(true), TOTAL_DURATION);
    const exitTimer = setTimeout(() => {
      setExiting(true);
      setTimeout(onComplete, 800);
    }, TOTAL_DURATION + 600);

    return () => {
      clearTimeout(glitchTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    const current = LINES[typingLine];
    if (!current) return;
    if (typedChars >= current.text.length) {
      setVisibleLines((prev) => {
        if (!prev.includes(typingLine)) return [...prev, typingLine];
        return prev;
      });
      return;
    }
    const timeoutId = setTimeout(() => setTypedChars((c) => c + 1), 28);
    return () => clearTimeout(timeoutId);
  }, [typingLine, typedChars]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="scanlines fixed inset-0 z-50 flex items-center justify-center bg-[#050810]"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[40vh] w-[40vh] rounded-full bg-emerald-900/20 blur-[80px]" />
            <div className="absolute left-1/4 top-1/4 h-48 w-48 rounded-full bg-amber-900/10 blur-[60px]" />
          </div>

          <div className="relative w-full max-w-xl mx-4">
            {/* Terminal window chrome */}
            <div className="glass rounded-xl overflow-hidden border border-emerald-900/40">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-3 text-xs text-white/30 font-mono">
                  bayram_protocol.sh — bash
                </span>
              </div>

              {/* Terminal body */}
              <div className="p-6 min-h-[280px] font-mono text-sm leading-7">
                {LINES.map((line, i) => {
                  const isActive = i === typingLine;
                  const isDone = visibleLines.includes(i);
                  const isLast = i === LINES.length - 1;

                  return (
                    <div key={i} className="flex items-center">
                      {isDone ? (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className={
                            isLast
                              ? "text-emerald-400 font-semibold"
                              : "text-emerald-300/80"
                          }
                        >
                          {line.text}
                          {isLast && glitching && (
                            <span className="ml-2 inline-block w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
                          )}
                        </motion.span>
                      ) : isActive ? (
                        <span className="text-emerald-300/80">
                          {line.text.slice(0, typedChars)}
                          <span className="cursor-blink text-emerald-400">▋</span>
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Glitch overlay */}
            {glitching && (
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0, 0.8, 0] }}
                transition={{ duration: 0.5, times: [0, 0.1, 0.3, 0.5, 1] }}
                style={{
                  background:
                    "linear-gradient(transparent 40%, rgba(16,185,129,0.08) 50%, transparent 60%)",
                }}
              />
            )}
          </div>

          {/* Bottom hint */}
          <motion.p
            className="absolute bottom-8 text-xs text-white/20 font-mono tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            bayram_experience v1.0.0
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

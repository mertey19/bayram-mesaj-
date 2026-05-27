"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Copy } from "lucide-react";

interface Props {
  message: string;
  visible: boolean;
}

export default function Toast({ message, visible }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 left-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-2xl glass-gold shadow-[0_8px_32px_rgba(245,158,11,0.3)]"
          initial={{ opacity: 0, y: 20, x: "-50%", scale: 0.9 }}
          animate={{ opacity: 1, y: 0,  x: "-50%", scale: 1 }}
          exit={{   opacity: 0, y: 10, x: "-50%", scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          role="status"
          aria-live="polite"
        >
          <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" aria-hidden />
          <span className="text-sm font-medium text-amber-100">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

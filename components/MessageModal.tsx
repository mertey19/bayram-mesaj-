"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function MessageModal({ visible, onClose }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed z-50 inset-x-4 top-1/2 -translate-y-1/2 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
          >
            <div
              className="relative rounded-3xl overflow-hidden p-8 sm:p-10"
              style={{
                background: "linear-gradient(135deg, rgba(15,20,40,0.97) 0%, rgba(10,15,30,0.97) 100%)",
                border: "1px solid rgba(245,158,11,0.2)",
                boxShadow: "0 40px 100px rgba(0,0,0,0.6), 0 0 80px rgba(245,158,11,0.05)",
              }}
            >
              {/* Decorative top glow */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />

              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                aria-label="Kapat"
              >
                <X className="w-4 h-4 text-white/50" aria-hidden />
              </button>

              {/* Crescent decoration */}
              <div className="flex justify-center mb-6">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="22" cy="24" r="18" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.4)" strokeWidth="1" />
                  <circle cx="32" cy="19" r="14" fill="rgba(10,15,30,0.97)" />
                  <circle cx="35" cy="10" r="3" fill="rgba(252,211,77,0.6)" />
                  <circle cx="40" cy="16" r="2" fill="rgba(245,158,11,0.4)" />
                </svg>
              </div>

              <h2
                id="modal-title"
                className="text-2xl font-bold text-center text-[#F5F0E8] mb-5"
              >
                Bayram Mesajım
              </h2>

              <div className="space-y-4 text-[#F5F0E8]/70 leading-relaxed text-sm sm:text-base">
                <p>
                  Bu bayramda sana sadece klasik bir mesaj değil; huzur, sağlık,
                  mutluluk ve güzel anılarla dolu{" "}
                  <span className="text-amber-300">küçük bir dilek</span>{" "}
                  göndermek istedim.
                </p>
                <p>
                  Yeni bir başlangıç için cesaret, zorlu anlarda sabır, güzel anlarda
                  şükür dolu bir dönem geçirmeni diliyorum.
                </p>
                <p>
                  Sevdiklerinle geçireceğin her an, o{" "}
                  <span className="text-emerald-300">sıcacık sofralar</span>,
                  o içten gülüşler — hepsinin kalbinde güzelce yer etmesi dileğiyle.
                </p>
                <p className="text-[#F5F0E8]/90 font-medium">
                  Nice güzel bayramlara. 🌙
                </p>
              </div>

              <div className="mt-8 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

              <p className="mt-4 text-center text-xs text-white/20 font-mono tracking-widest">
                KURBAN BAYRAMI · 1447H
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

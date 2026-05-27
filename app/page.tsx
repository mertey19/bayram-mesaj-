"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import TerminalIntro from "@/components/TerminalIntro";
import GiftExperience from "@/components/GiftExperience";
import HeroReveal from "@/components/HeroReveal";
import WishSelector from "@/components/WishSelector";
import SecretMode from "@/components/SecretMode";
import FloatingDecorations from "@/components/FloatingDecorations";
import ShareButtons from "@/components/ShareButtons";
import Footer from "@/components/Footer";
import MessageModal from "@/components/MessageModal";

type Phase = "terminal" | "gift" | "hero";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("terminal");
  const [msgOpen, setMsgOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Persistent background decorations (only during hero+) */}
      <AnimatePresence>
        {phase === "hero" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <FloatingDecorations />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Step 1: Terminal ── */}
      <TerminalIntro onComplete={() => setPhase("gift")} />

      {/* ── Step 2: Gift + Step 3+: Hero content ── */}
      <AnimatePresence mode="wait">
        {phase === "gift" && (
          <motion.div
            key="gift"
            className="relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
          >
            {/* Subtle background for gift screen */}
            <div className="pointer-events-none fixed inset-0 bg-radial-[at_50%_50%] from-amber-950/20 via-transparent to-transparent" />
            <GiftExperience onOpen={() => setPhase("hero")} />
          </motion.div>
        )}

        {phase === "hero" && (
          <motion.div
            key="hero"
            className="relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Hero */}
            <HeroReveal
              onShowMessage={() => setMsgOpen(true)}
              onShare={() => {
                if (navigator.share) {
                  navigator.share({
                    title: "Kurban Bayramınız Mübarek Olsun",
                    text: "Bu bayramda sana sadece klasik bir mesaj değil; huzur, sağlık, mutluluk ve güzel anılarla dolu küçük bir dilek göndermek istedim. Nice güzel bayramlara.",
                    url: window.location.href,
                  }).catch(() => {});
                }
              }}
            />

            {/* Divider */}
            <div className="max-w-3xl mx-auto px-4">
              <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            </div>

            {/* Step 4: Wish selector */}
            <WishSelector />

            {/* Divider */}
            <div className="max-w-3xl mx-auto px-4">
              <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            </div>

            {/* Step 5: Secret mode */}
            <SecretMode />

            {/* Divider */}
            <div className="max-w-3xl mx-auto px-4">
              <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            </div>

            {/* Step 6: Share */}
            <ShareButtons />

            {/* Step 7: Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message modal */}
      <MessageModal visible={msgOpen} onClose={() => setMsgOpen(false)} />
    </main>
  );
}

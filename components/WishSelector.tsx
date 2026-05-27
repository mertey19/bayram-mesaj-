"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smile, Coins, Wind, Newspaper, Coffee } from "lucide-react";

const WISHES = [
  {
    id: "smile",
    label: "İçten Bir Gülümseme",
    icon: Smile,
    color: "#F59E0B",
    message: "Hayatına küçük ama güzel mutluluklar gelsin. Her sabah uyanırken içini ısıtan, gün içinde seni bekleyen o tatlı anlar çoğalsın.",
  },
  {
    id: "bereket",
    label: "Bol Bereket",
    icon: Coins,
    color: "#10B981",
    message: "Emeklerinin karşılığını aldığın güzel günler olsun. Verdiğin her şeyin katkat geri döndüğü, eline ve kalbine bereket dolduğu bir dönem geçiresin.",
  },
  {
    id: "huzur",
    label: "Huzurlu Anlar",
    icon: Wind,
    color: "#6EE7B7",
    message: "İçini yoran şeylerin yerini huzur doldursun. O derin nefes aldığında her şeyin yolunda olduğunu hissettiğin anlar daha sık gelsin.",
  },
  {
    id: "haberler",
    label: "Güzel Haberler",
    icon: Newspaper,
    color: "#FCD34D",
    message: "Beklemediğin güzel gelişmeler kapını çalsın. Hiç ummadığın bir anda gülümseten, hayatına yeni umutlar açan haberler gelsin.",
  },
  {
    id: "sofralar",
    label: "Sıcacık Sofralar",
    icon: Coffee,
    color: "#F97316",
    message: "Sevdiklerinle birlikte unutulmaz anılar biriktir. O sofralarda güldüğün, konuştuğun, bir olduğun her an kalbinde kalıcı bir iz bıraksın.",
  },
];

export default function WishSelector() {
  const [selected, setSelected] = useState<string | null>(null);
  const activeWish = WISHES.find((w) => w.id === selected);

  return (
    <section className="relative py-24 px-4" id="dilekler">
      <div className="max-w-3xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400/50 font-mono mb-3">
            Dilek Seç
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F0E8]">
            Sana en çok ne yakışır?
          </h2>
        </motion.div>

        {/* Wish buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.08, delayChildren: 0.1 }}
        >
          {WISHES.map((wish, i) => {
            const Icon = wish.icon;
            const isActive = selected === wish.id;
            return (
              <motion.button
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setSelected(isActive ? null : wish.id)}
                className="relative flex items-center gap-2.5 px-5 py-3 rounded-2xl font-medium text-sm transition-all duration-300"
                style={{
                  background: isActive
                    ? `rgba(${hexToRgb(wish.color)}, 0.15)`
                    : "rgba(255,255,255,0.04)",
                  border: isActive
                    ? `1px solid ${wish.color}60`
                    : "1px solid rgba(255,255,255,0.08)",
                  color: isActive ? wish.color : "rgba(245,240,232,0.7)",
                  boxShadow: isActive
                    ? `0 0 20px rgba(${hexToRgb(wish.color)}, 0.15), 0 0 40px rgba(${hexToRgb(wish.color)}, 0.05)`
                    : "none",
                }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    layoutId="wish-bg"
                    style={{ background: `rgba(${hexToRgb(wish.color)}, 0.07)` }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" aria-hidden />
                <span className="relative z-10">{wish.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Message card */}
        <AnimatePresence mode="wait">
          {activeWish && (
            <motion.div
              key={activeWish.id}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl p-8 text-center"
              style={{
                background: `radial-gradient(ellipse at top, rgba(${hexToRgb(activeWish.color)}, 0.08) 0%, rgba(10,15,30,0.9) 70%)`,
                border: `1px solid rgba(${hexToRgb(activeWish.color)}, 0.2)`,
                boxShadow: `0 20px 60px rgba(${hexToRgb(activeWish.color)}, 0.1)`,
              }}
            >
              {/* Glow top */}
              <div
                className="pointer-events-none absolute top-0 inset-x-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${activeWish.color}50, transparent)` }}
              />

              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
                style={{
                  background: `rgba(${hexToRgb(activeWish.color)}, 0.12)`,
                  border: `1px solid rgba(${hexToRgb(activeWish.color)}, 0.25)`,
                }}
              >
                <activeWish.icon
                  className="w-7 h-7"
                  style={{ color: activeWish.color }}
                  aria-hidden
                />
              </motion.div>

              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="text-lg font-bold mb-3"
                style={{ color: activeWish.color }}
              >
                {activeWish.label}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-base text-[#F5F0E8]/75 leading-relaxed max-w-md mx-auto"
              >
                {activeWish.message}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "245,158,11";
  return `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`;
}

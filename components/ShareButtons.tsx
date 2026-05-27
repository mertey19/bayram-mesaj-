"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Share2, Copy, Check } from "lucide-react";
import Toast from "./Toast";

const SHARE_TEXT =
  "Bu bayramda sana sadece klasik bir mesaj değil; huzur, sağlık, mutluluk ve güzel anılarla dolu küçük bir dilek göndermek istedim. Nice güzel bayramlara.";

interface Props {
  onShare?: () => void;
}

export default function ShareButtons({ onShare }: Props) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2800);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Kurban Bayramınız Mübarek Olsun",
          text: SHARE_TEXT,
          url: window.location.href,
        });
        setShared(true);
        showToast("Paylaşıldı!");
        onShare?.();
      } catch {
        // user cancelled
      }
    } else {
      handleCopy();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_TEXT);
      setCopied(true);
      showToast("Mesaj kopyalandı! ✨");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast("Kopyalanamadı, lütfen manuel seçin.");
    }
  };

  return (
    <>
      <section className="py-16 px-4" id="paylas">
        <motion.div
          className="max-w-lg mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-400/50 font-mono mb-4">
            Sevdiklerinle Paylaş
          </p>
          <p className="text-[#F5F0E8]/55 text-sm leading-relaxed mb-8 max-w-xs mx-auto">
            Bu deneyimi sevdiklerinle paylaş ya da mesajı kopyala.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              onClick={handleShare}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm"
              style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.18), rgba(16,185,129,0.06))",
                border: "1px solid rgba(16,185,129,0.35)",
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(16,185,129,0.2)" }}
              whileTap={{ scale: 0.97 }}
              aria-label="Paylaş"
            >
              <Share2 className="w-4 h-4 text-emerald-400" aria-hidden />
              <span className="gradient-emerald">Paylaş</span>
            </motion.button>

            <motion.button
              onClick={handleCopy}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm"
              style={{
                background: copied
                  ? "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(16,185,129,0.05))"
                  : "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))",
                border: copied
                  ? "1px solid rgba(16,185,129,0.4)"
                  : "1px solid rgba(245,158,11,0.35)",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Mesajı kopyala"
            >
              <motion.span
                key={copied ? "check" : "copy"}
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" aria-hidden />
                ) : (
                  <Copy className="w-4 h-4 text-amber-400" aria-hidden />
                )}
              </motion.span>
              <span className={copied ? "gradient-emerald" : "gradient-gold"}>
                {copied ? "Kopyalandı!" : "Mesajı Kopyala"}
              </span>
            </motion.button>
          </div>
        </motion.div>
      </section>

      <Toast message={toastMsg} visible={toastVisible} />
    </>
  );
}

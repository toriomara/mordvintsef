"use client";

import { useState } from "react";
import { Phone, MessageSquare, X } from "lucide-react";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";

export function FloatingContactButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.16 }}
            className="flex flex-col bg-card border border-border rounded-sm shadow-xl overflow-hidden min-w-[200px]"
          >
            <a
              href="tel:+79608670139"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium border-b border-border hover:bg-muted/60 transition-colors"
            >
              <Phone className="w-4 h-4 text-accent shrink-0" />
              Позвонить
            </a>
            <a
              href="https://telegram.me/advocatemrf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium border-b border-border hover:bg-muted/60 transition-colors"
            >
              <FaTelegramPlane className="w-4 h-4 text-accent shrink-0" />
              Telegram
            </a>
            <a
              href="https://wa.me/79608670139"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-muted/60 transition-colors"
            >
              <FaWhatsapp className="w-4 h-4 text-accent shrink-0" />
              WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Закрыть быструю связь" : "Связаться с адвокатом"}
        className="w-12 h-12 rounded-sm bg-[#0E1B26] dark:bg-[#C9A96E] text-[#C9A96E] dark:text-[#0E1B26] border border-[#C9A96E]/40 shadow-lg hover:scale-[1.03] transition-transform flex items-center justify-center"
      >
        {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>
    </div>
  );
}

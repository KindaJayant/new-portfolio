"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ReactNode } from "react";

export default function Modal({
  open,
  onClose,
  children,
  title,
}: { open: boolean; onClose: () => void; children: ReactNode; title?: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[1000] grid place-items-center bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label={title ?? "Dialog"}
            className="relative w-[95vw] max-w-3xl rounded-2xl bg-card ring-1 ring-white/10 p-5"
            initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 rounded-lg bg-white/10 px-2 py-1 text-sm hover:bg-white/20"
            >Close</button>
            {children}
          </motion.div>
          <button className="absolute inset-0" aria-label="Close" onClick={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GREETINGS = [
  "Hello", "नमस्ते", "Hola", "Guten Tag", "Bonjour",
  "Ciao", "こんにちは", "مرحبا", "Olá", "Привет"
];

export default function Greeting() {
  const [i, setI] = useState(0);
  const word = GREETINGS[i];

  // split for a lightweight typey feel
  const [letters, setLetters] = useState<string[]>([]);
  useEffect(() => {
    setLetters([]);
    const chars = [...word];
    let idx = 0;
    const t = setInterval(() => {
      setLetters((prev) => (idx < chars.length ? [...prev, chars[idx++]] : prev));
    }, 50);
    const rot = setTimeout(() => setI((p) => (p + 1) % GREETINGS.length), 1400);
    return () => { clearInterval(t); clearTimeout(rot); };
  }, [word]);

  const title = useMemo(() => letters.join(""), [letters]);

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center text-center gap-6">
      <AnimatePresence mode="wait">
        <motion.h1
          key={i + title} // force re-animate per word
          initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
          transition={{ duration: 0.5 }}
          className="text-5xl sm:text-6xl font-bold tracking-tight"
        >
          <span className="mr-3 align-middle text-peach">•</span>
          {title}
        </motion.h1>
      </AnimatePresence>

      <p className="max-w-2xl text-lg text-muted">
        I build full-stack & AI products with elegant UIs and practical automation.
      </p>

      <div className="mt-2 flex gap-3">
        <a
          href="#projects"
          className="rounded-xl bg-accent px-5 py-2.5 text-white shadow-glow hover:bg-plum3 transition"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-xl bg-card px-5 py-2.5 text-text/90 hover:shadow-glow transition"
        >
          Contact
        </a>
      </div>
    </section>
  );
}

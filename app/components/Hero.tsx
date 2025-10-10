"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const GREETINGS = [
  "Hello", "Hola", "Namaste", "Ciao", "Guten Tag", "Bonjour", "こんにちは", "안녕하세요"
];

// timing (you liked slightly-short cadence)
const CYCLE_MS = 850;         // each greeting on screen
const TOTAL_MS = 2400;        // total overlay duration ~ 2.4s

export default function Hero() {
  const [showIntro, setShowIntro] = useState(true);
  const [idx, setIdx] = useState(0);

  // show intro once per session
  useEffect(() => {
    const seen = typeof window !== "undefined" ? sessionStorage.getItem("introSeen") : "1";
    if (seen) {
      setShowIntro(false);
      return;
    }
    const tEnd = setTimeout(() => {
      setShowIntro(false);
      sessionStorage.setItem("introSeen", "1");
    }, TOTAL_MS);

    const tCycle = setInterval(() => {
      setIdx((i) => (i + 1) % GREETINGS.length);
    }, CYCLE_MS);

    return () => {
      clearTimeout(tEnd);
      clearInterval(tCycle);
    };
  }, []);

  // optional: subtle mouse-tilt on hero container
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltRef.current) return;
    const r = tiltRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / r.width;
    const y = (e.clientY - r.top - r.height / 2) / r.height;
    tiltRef.current.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 4}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  return (
    <section className="relative">
      {/* Intro overlay */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 grid place-items-center bg-[radial-gradient(80%_60%_at_50%_20%,rgba(255,255,255,0.04),transparent)]"
          >
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
              transition={{ duration: 0.28 }}
              className="text-center"
            >
              <div className="mx-auto mb-3 h-3 w-3 rounded-full bg-peach shadow-[0_0_18px] shadow-peach/40" />
              <h1 className="text-5xl font-bold tracking-tight">{GREETINGS[idx]}</h1>
              {/* No loading subtitle per your request */}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Real hero */}
      <section className="relative flex min-h-[88vh] -mt-6 md:-mt-10 flex-col items-center justify-center text-center">
        <motion.div
          key="hero"
          ref={tiltRef}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{
            opacity: showIntro ? 0 : 1,
            y: showIntro ? 12 : 0,
            filter: showIntro ? "blur(6px)" : "blur(0px)",
          }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center gap-6 will-change-transform"
        >
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
            Hey, I’m <span className="text-peach">Jayant</span>
          </h1>
          <p className="max-w-2xl text-lg text-muted">
            I build full-stack & AI products with elegant UIs and practical automation.
          </p>
          <div className="mt-2 flex gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-accent px-5 py-2.5 text-white shadow-glow hover:bg-plum3 active:scale-95 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-xl bg-card px-5 py-2.5 text-text/90 ring-1 ring-white/10 hover:shadow-glow active:scale-95 transition"
            >
              Contact
            </a>
          </div>
        </motion.div>
      </section>
    </section>
  );
}

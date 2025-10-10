"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState<string>("about");
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);

  // Smooth scroll
  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Elevation on scroll
  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Observe sections to set active link
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5, 0.75] }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const ActiveBar = useMemo(
    () => (
      <motion.span
        layoutId="active-pill"
        className="absolute inset-0 rounded-xl bg-white/10"
        transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
      />
    ),
    []
  );

  return (
    <nav className="sticky top-0 z-50 mx-auto mt-3 w-full max-w-6xl px-4">
      <div
        className={[
          "relative flex items-center justify-between rounded-2xl border border-white/10",
          "bg-gradient-to-b from-white/10 to-white/[0.04] backdrop-blur-md",
          elevated ? "shadow-lg shadow-black/20" : "shadow-none",
          "px-4 py-2.5",
        ].join(" ")}
      >
        {/* Brand (replaces the random 'J') */}
        <button
          onClick={() => scrollTo("about")}
          aria-label="Home"
          className="rounded-xl bg-white/5 px-3 py-1.5 text-sm font-semibold text-peach"
        >
          Jayant
        </button>

        {/* Desktop links */}
        <ul className="hidden gap-2 sm:flex">
          {LINKS.map((l) => (
            <li key={l.id} className="relative">
              <button
                onClick={() => scrollTo(l.id)}
                className={[
                  "relative rounded-xl px-3 py-1.5 text-sm",
                  active === l.id ? "text-text" : "text-muted hover:text-text",
                ].join(" ")}
              >
                {active === l.id && ActiveBar}
                <span className="relative z-10">{l.label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile */}
        <button
          className="sm:hidden rounded-xl bg-card px-3 py-1.5 text-sm text-text/90"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="sm:hidden mt-2 rounded-2xl border border-white/10 bg-card/90 backdrop-blur p-2">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className={[
                "w-full rounded-xl px-3 py-2 text-left text-sm",
                active === l.id
                  ? "bg-white/10 text-text"
                  : "text-muted hover:bg-white/5 hover:text-text",
              ].join(" ")}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

"use client";
import { tech } from "@/app/content";
import { motion } from "framer-motion";

export default function TechStack() {
  return (
    <section id="stack" className="scroll-mt-24 py-20">
      <h2 className="mb-6 inline-block rounded-lg bg-white/5 px-4 py-2 text-xl font-semibold">Tech Stack</h2>
      <div className="flex flex-wrap gap-2">
        {tech.map((t, i) => (
          <motion.span key={t}
            initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.015 }}
            className="rounded-xl bg-white/5 px-3 py-1.5 text-sm text-text/90 ring-1 ring-white/10"
          >{t}</motion.span>
        ))}
      </div>
    </section>
  );
}

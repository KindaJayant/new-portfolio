"use client";
import { experience } from "@/app/content";
import { motion } from "framer-motion";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-24 py-20">
      <h2 className="mb-10 inline-block rounded-lg bg-white/5 px-4 py-2 text-xl font-semibold">Experience</h2>
      <div className="relative">
        <div className="absolute left-5 top-0 h-full w-px bg-white/10" />
        <div className="space-y-10">
          {experience.map((e, i) => (
            <motion.div key={e.company + e.period}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="grid gap-6 md:grid-cols-[160px_1fr]"
            >
              <div className="relative">
                <div className="ml-[14px] mt-2 h-3 w-3 rounded-full bg-peach shadow-[0_0_20px] shadow-peach/30" />
              </div>
              <div className="rounded-2xl bg-card p-6 ring-1 ring-white/10">
                <div className="text-sm text-muted">{e.period}</div>
                <div className="mt-1 text-lg font-semibold">
                  {e.role} {e.company ? <span>— {e.company}</span> : null}
                </div>
                {e.location && <div className="text-sm text-muted">{e.location}</div>}
                <ul className="mt-3 list-disc pl-5 text-sm text-muted">
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

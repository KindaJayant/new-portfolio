"use client";

import { projects } from "@/app/content";
import { useState } from "react";
import { motion } from "framer-motion";
import Modal from "./ui/Modal";

function ShineCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative rounded-2xl bg-card p-5 ring-1 ring-white/10 transition
                    hover:-translate-y-1 hover:shadow-glow">
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition
                      bg-[radial-gradient(200px_80px_at_var(--mx,0px)_var(--my,0px),rgba(255,255,255,0.12),transparent)]"
           onMouseMove={(e)=> {
             (e.currentTarget as HTMLDivElement).style.setProperty("--mx", `${e.clientX - e.currentTarget.getBoundingClientRect().left}px`);
             (e.currentTarget as HTMLDivElement).style.setProperty("--my", `${e.clientY - e.currentTarget.getBoundingClientRect().top}px`);
           }}/>
      {children}
    </div>
  );
}

export default function ProjectsGrid() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const open = (i: number) => setOpenIdx(i);
  const close = () => setOpenIdx(null);

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <h2 className="mb-8 inline-block rounded-lg bg-white/5 px-4 py-2 text-xl font-semibold">Projects</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }} transition={{ duration: 0.4 }}
          >
            <ShineCard>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.blurb}</p>

              <ul className="mt-4 space-y-1 text-sm text-muted">
                {p.impact.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-peach/70" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
                {p.tech.map((t) => <span key={t} className="rounded bg-white/5 px-2 py-1">{t}</span>)}
              </div>

              <div className="mt-4 flex items-center gap-3">
                {p.links.github && (
                  <a className="rounded-xl bg-white/5 px-3 py-1.5 text-sm hover:bg-white/10"
                     href={p.links.github} target="_blank" rel="noreferrer">GitHub →</a>
                )}
                <button onClick={() => open(i)}
                        className="rounded-xl bg-accent px-3 py-1.5 text-sm text-white hover:bg-plum3 active:scale-95 transition">
                  View
                </button>
              </div>
            </ShineCard>
          </motion.article>
        ))}
      </div>

      {/* Modal */}
      <Modal open={openIdx !== null} onClose={close} title={openIdx !== null ? projects[openIdx].title : ""}>
        {openIdx !== null && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{projects[openIdx].title}</h3>
            <div className="flex flex-wrap gap-2">
              {projects[openIdx].tech.map((t) => (
                <span key={t} className="rounded bg-white/5 px-2 py-1 text-xs">{t}</span>
              ))}
            </div>
            {/* Simple carousel */}
            <div className="grid gap-3 sm:grid-cols-2">
              {(projects[openIdx].images?.length ? projects[openIdx].images : ["/next.svg","/vercel.svg"]).map((src, k) => (
                <div key={k} className="overflow-hidden rounded-xl ring-1 ring-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-48 w-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm text-muted">{projects[openIdx].blurb}</p>
            <ul className="space-y-1 text-sm text-muted">
              {projects[openIdx].impact.map((i) => <li key={i}>• {i}</li>)}
            </ul>
          </div>
        )}
      </Modal>
    </section>
  );
}

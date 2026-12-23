"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, ChevronDown, Images, MapPin, Sparkles } from "lucide-react";
import { experiences, type Experience } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaLightbox } from "@/components/ui/MediaLightbox";

function TimelineCard({ exp, side, onOpenMedia }: { exp: Experience; side: "left" | "right"; onOpenMedia: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-surface p-5 text-slate-200 shadow-[0_20px_40px_-20px_rgba(46,2,73,0.5)]"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1 rounded-md bg-violet/20 px-2 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-wider text-violet-300">
          <Sparkles className="h-3 w-3" /> {exp.category}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[0.68rem] text-slate-400">
          <Calendar className="h-3 w-3" /> {exp.year}
        </span>
      </div>
      <h3 className="mt-3 text-base font-bold leading-snug text-white">{exp.title}</h3>
      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[0.7rem] text-slate-400">
        <span className="font-semibold uppercase text-slate-300">{exp.org}</span>
        {exp.role && <span>• {exp.role}</span>}
        {exp.location && (
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            • <MapPin className="h-3 w-3 shrink-0" /> {exp.location}
          </span>
        )}
      </p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4">
              <p className="eyebrow text-[0.6rem] text-slate-400">Key Highlights</p>
              <ul className="mt-2 space-y-1.5">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-[0.78rem] leading-relaxed text-slate-300">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" /> {h}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {exp.tags.map((t) => (
                  <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[0.62rem] text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
              {exp.media.length > 0 && (
                <button
                  onClick={onOpenMedia}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 px-3.5 py-1.5 text-[0.7rem] font-semibold text-violet-200 transition hover:bg-violet hover:text-white"
                >
                  <Images className="h-3.5 w-3.5" /> View Documentation ({exp.media.length} {exp.media.length === 1 ? "File" : "Files"})
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mx-auto mt-4 flex items-center gap-1 rounded-full bg-violet-deep px-4 py-1.5 text-[0.7rem] font-semibold text-white transition hover:bg-violet"
      >
        {open ? "Hide Details" : "Show Details"}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.span>
      </button>
    </motion.article>
  );
}

export function ExperienceSection() {
  const [active, setActive] = useState<Experience | null>(null);

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-8 overflow-x-clip px-6 py-24 md:px-12 md:py-28">
      <SectionHeader
        eyebrow="Experience"
        title="Organizations & Competitions."
        subtitle="Student organization roles and competitions beyond the classroom."
      />

      <div className="relative mt-14">
        {/* garis vertikal: kiri di mobile, tengah di desktop */}
        <span className="absolute bottom-0 left-[7px] top-0 w-[2px] bg-violet-deep/70 md:left-1/2 md:-translate-x-1/2" />

        <ol className="space-y-8 md:space-y-4">
          {experiences.map((exp, i) => {
            const side = i % 2 === 0 ? "right" : "left";
            return (
              <li key={exp.title} className="relative grid md:grid-cols-2 md:gap-14">
                <span className="absolute left-0 top-6 z-10 h-4 w-4 rounded-full border-[3px] border-[#e5dceb] bg-violet shadow-[0_0_0_4px_rgba(124,58,237,0.25)] md:left-1/2 md:-translate-x-1/2" />
                <div className={`pl-8 md:pl-0 ${side === "right" ? "md:col-start-2" : "md:col-start-1"}`}>
                  <TimelineCard exp={exp} side={side} onOpenMedia={() => setActive(exp)} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <MediaLightbox
        open={!!active}
        onClose={() => setActive(null)}
        items={active?.media ?? []}
        title={active?.title ?? ""}
      />
    </section>
  );
}

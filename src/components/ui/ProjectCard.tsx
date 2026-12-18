"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { GithubIcon } from "./Icon";

type Props = { project: Project; open: boolean; onToggle: () => void; index: number };

/** Kartu case study gelap. Header + 4 KPI selalu tampil; detail lengkap muncul saat dibuka. */
export function ProjectCard({ project: p, open, onToggle, index }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface text-slate-200 shadow-[0_20px_50px_-20px_rgba(46,2,73,0.45)]"
    >
      {/* aksen kiri saat terbuka */}
      <span
        className={`absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-cyan-400 via-violet-500 to-fuchsia-500 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-40"
        }`}
      />

      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start gap-6 p-6 text-left md:p-8"
      >
        <div className="min-w-0 flex-1">
          <p className="eyebrow text-[0.65rem] text-slate-400">
            {p.category} · {p.year}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-tight text-white md:text-2xl">{p.title}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[0.7rem] text-slate-300">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="hidden h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/10 sm:block">
          <MediaPlaceholder src={p.thumbnail} alt={`Thumbnail ${p.title}`} dark variant={index} />
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-slate-300"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <div className="grid grid-cols-2 gap-3 px-6 pb-6 md:grid-cols-4 md:px-8">
        {p.kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-white/5 bg-surface-3 p-4">
            <p className="text-lg font-extrabold leading-tight text-white md:text-xl">{k.value}</p>
            <p className="eyebrow mt-1 text-[0.6rem] text-violet-300">{k.label}</p>
            <p className="mt-1 text-xs text-slate-400">{k.desc}</p>
          </div>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-8 px-6 pb-8 md:px-8">
              <div>
                <p className="eyebrow text-[0.65rem] text-slate-400">Project Overview</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.overview}</p>
              </div>

              <div className="rounded-xl border border-slate-400/20 p-5">
                <p className="eyebrow text-[0.65rem] text-cyan-300">Recruiter Perspective</p>
                <p className="mt-2 text-sm italic leading-relaxed text-slate-300">{p.recruiter}</p>
              </div>

              <div>
                <p className="eyebrow text-[0.65rem] text-slate-400">Workflow</p>
                <ol className="relative mt-5 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
                  <span className="absolute left-[8%] right-[8%] top-4 hidden h-px bg-gradient-to-r from-cyan-400/60 via-violet-500/60 to-fuchsia-500/60 lg:block" />
                  {p.workflow.map((s, i) => (
                    <li key={s.title} className="relative flex flex-col items-center text-center">
                      <span className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-sky-500 text-xs font-bold text-white shadow-[0_0_0_4px_rgba(14,165,233,0.15)]">
                        {i + 1}
                      </span>
                      <p className="mt-3 text-xs font-semibold text-white">{s.title}</p>
                      <p className="mt-1 text-[0.7rem] leading-snug text-slate-400">{s.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <p className="eyebrow text-[0.65rem] text-slate-400">Skills Demonstrated</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.skills.map((s) => (
                    <span key={s} className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 font-mono text-[0.7rem] text-cyan-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-400"
              >
                <GithubIcon className="h-4 w-4" /> View on GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

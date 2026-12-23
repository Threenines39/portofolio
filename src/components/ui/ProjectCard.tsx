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
        className={`absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-violet-400 via-violet to-magenta transition-opacity duration-300 ${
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
            {p.categories.join(" · ")} · {p.period}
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
          <MediaPlaceholder src={p.preview?.src} alt="" dark variant={index} className="object-left-top" />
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

              {p.preview && (
                <figure>
                  <p className="eyebrow text-[0.65rem] text-slate-400">Design Preview</p>
                  <a
                    href={p.preview.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-violet-400/50"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.preview.src}
                      alt={p.preview.caption}
                      width={p.preview.width}
                      height={p.preview.height}
                      loading="lazy"
                      className="h-auto w-full"
                    />
                  </a>
                  <figcaption className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                    {p.preview.caption}
                    <span className="inline-flex items-center gap-0.5 text-violet-300">
                      Click to open full size <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </figcaption>
                </figure>
              )}

              <div>
                <p className="eyebrow text-[0.65rem] text-slate-400">My Contributions</p>
                <ol className="mt-4 space-y-3">
                  {p.contributions.map((c, i) => (
                    <li key={c} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet text-[0.65rem] font-bold text-white shadow-[0_0_0_3px_rgba(124,58,237,0.2)]">
                        {i + 1}
                      </span>
                      {c}
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <p className="eyebrow text-[0.65rem] text-slate-400">Skills Demonstrated</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.skills.map((s) => (
                    <span key={s} className="rounded-md border border-violet-400/25 bg-violet-400/10 px-2.5 py-1 font-mono text-[0.7rem] text-violet-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-violet px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-violet-500"
                >
                  <GithubIcon className="h-4 w-4" /> View on GitHub <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GithubIcon } from "./Icon";

type Props = { project: Project; open: boolean; onToggle: () => void; index: number };

/** Kartu case study gelap. Header + 4 KPI selalu tampil; detail lengkap muncul saat dibuka. */
export function ProjectCard({ project: p, open, onToggle, index }: Props) {
  const reduced = useReducedMotion();
  const detailId = `detail-${p.id}`;
  return (
    <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface text-slate-200 shadow-[0_18px_40px_-26px_#2e024980]">
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-[3px] bg-linear-to-b from-violet-400 via-violet to-magenta transition-opacity duration-300 ${open ? "opacity-100" : "opacity-40"}`}
      />

      <div className={`group relative grid items-center gap-5 p-5 sm:p-7 lg:gap-8 lg:p-8 ${p.preview ? "md:grid-cols-[minmax(0,1fr)_36%]" : ""}`}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-semibold text-violet-300">
            <span className="tracking-widest" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-7 bg-violet-300/50" />
            <span className="text-slate-300">{p.period}</span>
          </div>
          <p className="eyebrow mt-4 text-[0.67rem] tracking-[0.08em] text-violet-300 sm:text-xs">
            {p.categories.join(" · ")}
          </p>
          <h3 className="mt-2 text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.2] font-bold tracking-[-0.025em] text-pretty text-white">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={open ? detailId : undefined}
              onClick={onToggle}
              className="text-left after:absolute after:inset-0 after:z-10"
            >
              {p.title}
            </button>
          </h3>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <li key={s} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[0.7rem] text-slate-200">
                {s}
              </li>
            ))}
          </ul>
          <span aria-hidden className="mt-5 inline-flex items-center gap-2.5 text-sm font-semibold text-violet-200 transition-colors group-hover:text-white">
            <span className={`grid size-7 place-items-center rounded-full transition-colors duration-200 group-hover:bg-violet group-focus-within:bg-violet ${open ? "bg-violet" : "bg-violet/25"}`}>
              <ChevronDown className={`size-4 text-white transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </span>
            {open ? "Hide details" : "View details"}
          </span>
        </div>
        {p.preview && (
          <div className="preview-in overflow-hidden rounded-xl border border-white/15 bg-surface-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.preview.src}
              alt=""
              width={p.preview.width}
              height={p.preview.height}
              loading="lazy"
              decoding="async"
              className="h-auto w-full transition-transform duration-700 ease-out-quart motion-safe:group-hover:scale-[1.035]"
            />
          </div>
        )}
      </div>

      <div className="mx-4 mb-5 grid grid-cols-2 gap-x-3 gap-y-5 border-t border-white/15 pt-5 sm:mx-7 sm:mb-7 md:grid-cols-4 lg:mx-8 lg:gap-6">
        {p.kpis.map((k) => (
          <div key={k.label} className="min-w-0 [overflow-wrap:anywhere]">
            <p className="font-extrabold leading-tight tracking-tight text-white max-[370px]:text-sm lg:text-xl">{k.value}</p>
            <p className="eyebrow mt-1.5 text-[0.65rem] tracking-[0.09em] text-violet-300 sm:text-[0.6875rem]">{k.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-[0.8125rem]">{k.desc}</p>
          </div>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            id={detailId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mx-5 space-y-7 border-t border-white/15 pt-6 pb-8 sm:mx-7 lg:mx-8">
              <div>
                <p className="eyebrow text-violet-300">Project Overview</p>
                <p className="mt-2 max-w-[76ch] text-[0.9375rem] leading-relaxed text-slate-200">{p.overview}</p>
              </div>

              {p.preview && (
                <figure>
                  <p className="eyebrow text-violet-300">Design Preview</p>
                  <a
                    href={p.preview.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="preview-in mt-3 block overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-violet-400/50"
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
                <p className="eyebrow text-violet-300">My Contributions</p>
                <ol className="mt-4 space-y-3">
                  {p.contributions.map((c, i) => (
                    <li key={c} className="flex gap-3 max-w-[76ch] text-[0.9375rem] leading-relaxed text-slate-200">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet text-[0.65rem] font-bold text-white shadow-[0_0_0_3px_rgba(124,58,237,0.2)]">
                        {i + 1}
                      </span>
                      {c}
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <p className="eyebrow text-violet-300">Skills Demonstrated</p>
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
    </article>
  );
}

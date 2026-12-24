"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, ChevronRight, Frame, ListChecks, MousePointer2, Workflow } from "lucide-react";
import Image from "next/image";
import type { CaseStudy, Project } from "@/data/portfolio";
import { GithubIcon } from "./Icon";

type Props = { project: Project; open: boolean; onToggle: () => void; index: number };

function ProjectStages({ stages }: { stages: NonNullable<Project["stages"]> }) {
  const icons = [Workflow, Frame, stages[2] === "Testing" ? ListChecks : MousePointer2];
  return (
    <div className="preview-in rounded-xl bg-light-card px-3 py-6 text-ink [background-image:radial-gradient(#6d28d926_1px,transparent_1px)] [background-size:16px_16px] sm:py-10">
      <p className="eyebrow text-center text-[0.625rem] text-violet-deep sm:text-xs">My process</p>
      <ol className="mt-5 grid grid-cols-3">
        {stages.map((stage, i) => {
          const Icon = icons[i];
          return (
            <li key={stage} className="relative flex flex-col items-center gap-3 text-center text-xs font-bold text-balance sm:text-sm">
              <span className="grid size-10 place-items-center border border-violet bg-white text-violet-deep sm:size-12">
                <Icon aria-hidden className="size-5 sm:size-6" />
              </span>
              <span className="max-w-full">{stage}</span>
              {i < stages.length - 1 && (
                <span aria-hidden className="absolute top-5 left-[calc(50%+1.25rem)] h-px w-[calc(100%-2.5rem)] bg-violet sm:top-6 sm:left-[calc(50%+1.5rem)] sm:w-[calc(100%-3rem)]">
                  <ChevronRight className="absolute -top-[7px] -right-1 size-[15px] text-violet" />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function StudyDetails({ study }: { study: CaseStudy }) {
  return (
    <div className="max-w-[76ch] space-y-6 text-[0.9375rem] leading-relaxed">
      <div>
        <h4 className="eyebrow mb-2 text-violet-300">Problem</h4>
        <p>{study.problem}</p>
      </div>
      {study.process.length > 0 && (
        <div>
          <h4 className="eyebrow mb-2 text-violet-300">Process</h4>
          <ol className="list-decimal space-y-2 pl-5 marker:text-violet-300">
            {study.process.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
      )}
      {study.decisions.length > 0 && (
        <div>
          <h4 className="eyebrow text-violet-300">Design decisions</h4>
          {study.decisions.map(({ title, before, after, note }) => (
            <div key={title} className="mt-4 space-y-2">
              <h5 className="font-bold text-white">{title}</h5>
              {before && <p><strong className="text-violet-200">Before</strong> · {before}</p>}
              {after && <p><strong className="text-violet-200">After</strong> · {after}</p>}
              <p>{note}</p>
            </div>
          ))}
        </div>
      )}
      <div>
        <h4 className="eyebrow mb-2 text-violet-300">Outcome</h4>
        <p>{study.outcome}</p>
      </div>
    </div>
  );
}

export function ProjectCard({ project: p, open, onToggle, index }: Props) {
  const reduced = useReducedMotion();
  const facts = [
    ["Role", p.role],
    ["Team", p.team],
    ["Duration", p.duration],
    ["Tools", p.tools?.join(" · ")],
  ].filter(([, value]) => value);
  const detailId = `detail-${p.id}`;
  return (
    <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface text-slate-200 shadow-[0_18px_40px_-26px_#2e024980]">
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-[3px] bg-violet transition-opacity duration-300 ${open ? "opacity-100" : "opacity-40"}`}
      />

      <div className={`group relative grid items-center gap-5 p-4 sm:p-6 lg:gap-8 lg:p-8 ${p.preview || p.stages ? "md:grid-cols-[minmax(0,1fr)_55%]" : ""}`}>
        {p.preview || p.stages ? (
          <div className="min-w-0 md:col-start-2 md:row-start-1">
            {p.preview ? (
              <div className="preview-in overflow-hidden rounded-xl border border-white/15 bg-surface-3">
                <Image
                  src={p.preview.src}
                  alt={p.preview.caption}
                  width={p.preview.width}
                  height={p.preview.height}
                  sizes="(min-width: 1152px) 545px, (min-width: 768px) 48vw, 90vw"
                  className="h-auto w-full transition-transform duration-700 ease-out-quart motion-safe:group-hover:scale-[1.035]"
                />
              </div>
            ) : p.stages && <ProjectStages stages={p.stages} />}
          </div>
        ) : null}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-semibold text-violet-300">
            <span className="tracking-widest" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-7 bg-violet-300/50" />
            <span className="text-slate-300">{p.period}</span>
          </div>
          <h3 className="mt-4 text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.2] font-bold tracking-[-0.025em] text-pretty text-white">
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
          {facts.length > 0 && (
            <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="eyebrow text-[0.625rem] text-violet-300">{label}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <span aria-hidden className="mt-5 inline-flex items-center gap-2.5 text-sm font-semibold text-violet-200 transition-colors group-hover:text-white">
            <span className={`grid size-7 place-items-center rounded-full transition-colors duration-200 group-hover:bg-violet group-focus-within:bg-violet ${open ? "bg-violet" : "bg-violet/25"}`}>
              <ChevronDown className={`size-4 text-white transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </span>
            {open ? "Hide details" : "View details"}
          </span>
        </div>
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

              {p.caseStudy && <StudyDetails study={p.caseStudy} />}

              {p.preview && (
                <figure>
                  <a href={p.preview.src} target="_blank" rel="noopener noreferrer" className="group block rounded-xl">
                    <Image
                      src={p.preview.src}
                      alt=""
                      width={p.preview.width}
                      height={p.preview.height}
                      sizes="(min-width: 1152px) 990px, 90vw"
                      className="preview-in hidden h-auto w-full rounded-xl border border-white/15 md:block"
                    />
                    <span className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-violet-200 group-hover:underline">
                      Open full size <ArrowUpRight className="size-4" />
                    </span>
                  </a>
                  <figcaption className="text-sm leading-relaxed text-slate-300">{p.preview.caption}</figcaption>
                </figure>
              )}

              <div>
                <h4 className="eyebrow text-violet-300">My contributions</h4>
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
                <h4 className="eyebrow text-violet-300">Skills</h4>
                <p className="mt-2 text-sm leading-relaxed">{p.skills.join(" · ")}</p>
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

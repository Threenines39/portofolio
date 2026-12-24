"use client";
import { useState } from "react";
import { Calendar, Images, MapPin, Sparkles } from "lucide-react";
import { experiences, type Experience } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaLightbox } from "@/components/ui/MediaLightbox";

function TimelineCard({ exp, onOpenMedia }: { exp: Experience; onOpenMedia: () => void }) {
  return (
    <article className="settle rounded-2xl border border-white/10 bg-surface p-5 text-slate-200 shadow-[0_16px_32px_-24px_#26044288] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-violet-300">
          <Sparkles className="h-3 w-3" /> {exp.category}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
          <Calendar className="h-3 w-3" /> {exp.year}
        </span>
      </div>
      <h3 className="mt-4 text-xl leading-tight font-bold tracking-tight text-balance text-white sm:text-2xl">{exp.title}</h3>
      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[0.72rem] text-slate-400">
        <span className="font-semibold uppercase text-slate-300">{exp.org}</span>
        {exp.role && <span>• {exp.role}</span>}
        {exp.location && (
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            • <MapPin className="h-3 w-3 shrink-0" /> {exp.location}
          </span>
        )}
      </p>

      <ul className="mt-4 space-y-1.5">
        {exp.highlights.map((h) => (
          <li key={h} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-pretty text-slate-300">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" /> {h}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {exp.tags.map((t) => (
          <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[0.7rem] text-slate-200">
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
    </article>
  );
}

export function ExperienceSection() {
  const [active, setActive] = useState<Experience | null>(null);

  return (
    <section id="experience" className="section-shell section-space grid items-start gap-9 border-t border-plum/15 lg:grid-cols-[0.85fr_1.4fr] lg:gap-12">
      <div className="@container lg:sticky lg:top-28 lg:[&_h2]:text-[min(12.5cqw,3.2rem)]">
        <SectionHeader
          eyebrow="Experience"
          title="Organizations & Competitions."
          subtitle="Student organization roles and competitions beyond the classroom."
        />
      </div>

      {/* Timeline satu kolom: garis di kiri, kartu di kanan */}
      <ol className="relative space-y-5 before:absolute before:inset-y-8 before:left-[7px] before:w-px before:bg-linear-to-b before:from-violet before:to-violet/10">
        {experiences.map((exp) => (
          <li key={exp.title} className="relative pl-7 sm:pl-10">
            <span
              aria-hidden
              className="absolute left-0 top-6 z-10 h-4 w-4 rounded-full border-[3px] border-[#e5dceb] bg-violet shadow-[0_0_0_4px_rgba(124,58,237,0.25)]"
            />
            <TimelineCard exp={exp} onOpenMedia={() => setActive(exp)} />
          </li>
        ))}
      </ol>

      <MediaLightbox
        open={!!active}
        onClose={() => setActive(null)}
        items={active?.media ?? []}
        title={active?.title ?? ""}
      />
    </section>
  );
}

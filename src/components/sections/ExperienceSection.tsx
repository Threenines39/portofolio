"use client";
import { useState } from "react";
import { Images } from "lucide-react";
import { experiences, type Experience } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaLightbox } from "@/components/ui/MediaLightbox";

function TimelineEntry({ exp, onOpenMedia }: { exp: Experience; onOpenMedia: () => void }) {
  return (
    <article className="border-b border-plum/15 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="eyebrow text-violet-deep">{exp.category}</span>
        <span className="font-mono text-xs">{exp.year}</span>
      </div>
      <h3 className="mt-3 text-xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-2xl">{exp.title}</h3>
      <p className="mt-1.5 text-sm font-semibold text-plum">
        {[exp.org, exp.role, exp.location].filter(Boolean).join(" · ")}
      </p>

      <ul className="mt-4 space-y-1.5">
        {exp.highlights.map((h) => (
          <li key={h} className="text-[0.9375rem] leading-relaxed text-pretty">
            {h}
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-xs leading-relaxed text-violet-deep">{exp.tags.slice(0, 3).join(" · ")}</p>
      {exp.media.length > 0 && (
        <button
          onClick={onOpenMedia}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 px-3.5 py-1.5 text-[0.7rem] font-semibold text-violet-deep transition hover:bg-violet hover:text-white"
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
          title="Campus roles & competitions"
        />
      </div>

      <div className="relative">
        <span aria-hidden className="timeline-line absolute top-2 bottom-0 left-[5px] w-px bg-violet/40" />
        <ol className="space-y-8">
          {experiences.map((exp) => (
            <li key={exp.title} className="relative pl-7 sm:pl-10">
              <span aria-hidden className="absolute top-[3px] left-0 size-3 border-2 border-violet bg-white" />
              <TimelineEntry exp={exp} onOpenMedia={() => setActive(exp)} />
            </li>
          ))}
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

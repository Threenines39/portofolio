"use client";
import { useState } from "react";
import { skillGroups, skillsRowA, skillsRowB, type Skill } from "@/data/portfolio";
import { MarqueeRow } from "@/components/ui/MarqueeRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Icon } from "@/components/ui/Icon";

function SkillLogo({ name, slug, abbr }: Skill) {
  const [failed, setFailed] = useState(false);
  if (!slug || failed) {
    return (
      <span className="grid h-5 min-w-5 place-items-center rounded bg-plum px-0.5 text-[0.55rem] font-bold tracking-tight text-white">
        {abbr ?? name[0]}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`https://cdn.simpleicons.org/${slug}`} alt="" className="h-5 w-5" onError={() => setFailed(true)} />
  );
}

function SkillCard(skill: Skill) {
  return (
    <div className="mx-2 flex items-center gap-2.5 rounded-xl border border-white bg-white px-4 py-3 text-sm font-semibold text-ink shadow-[0_8px_24px_-12px_rgba(46,2,73,0.3)]">
      <SkillLogo {...skill} />
      {skill.name}
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-8 py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionHeader
          align="center"
          gradientBar={false}
          eyebrow="Skills"
          title={
            <>
              Tech Skills<span className="text-magenta">.</span>
            </>
          }
          subtitle="Design tools I work in every day, plus the languages and frameworks that keep my designs buildable."
        />
      </div>
      <div className="mx-auto mt-12 max-w-5xl space-y-4">
        <MarqueeRow duration={32} className="py-2">
          {skillsRowA.map((s) => (
            <SkillCard key={s.name} {...s} />
          ))}
        </MarqueeRow>
        <MarqueeRow duration={32} reverse className="py-2">
          {skillsRowB.map((s) => (
            <SkillCard key={s.name} {...s} />
          ))}
        </MarqueeRow>
      </div>

      <ul className="mx-auto mt-14 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 md:px-12 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <li key={g.title} className="rounded-2xl border border-white/10 bg-surface p-5 text-slate-200">
            <p className="flex items-center gap-2.5 text-sm font-bold text-white">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/5 text-violet-300">
                <Icon name={g.icon} className="h-3.5 w-3.5" />
              </span>
              {g.title}
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li key={item} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[0.68rem] text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

"use client";
import { useState } from "react";
import { skillsRowA, skillsRowB } from "@/data/portfolio";
import { MarqueeRow } from "@/components/ui/MarqueeRow";
import { SectionHeader } from "@/components/ui/SectionHeader";

function SkillLogo({ name, slug }: { name: string; slug: string }) {
  const [failed, setFailed] = useState(false);
  if (!slug || failed) {
    return (
      <span className="grid h-5 w-5 place-items-center rounded bg-plum text-[0.6rem] font-bold text-white">
        {name.replace(/^MS /, "")[0]}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`https://cdn.simpleicons.org/${slug}`} alt="" className="h-5 w-5" onError={() => setFailed(true)} />
  );
}

function SkillCard({ name, slug }: { name: string; slug: string }) {
  return (
    <div className="mx-2 flex items-center gap-2.5 rounded-xl border border-white bg-white px-4 py-3 text-sm font-semibold text-ink shadow-[0_8px_24px_-12px_rgba(46,2,73,0.3)]">
      <SkillLogo name={name} slug={slug} />
      {name}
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
          subtitle="Tools, languages, and ecosystems that I use to gather, model, and visualize data."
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
    </section>
  );
}

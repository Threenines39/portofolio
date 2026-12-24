import Image from "next/image";
import { skillGroups, tools } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell section-space">
      <SectionHeader
        eyebrow="Skills"
        title="How I work"
        subtitle="I prototype in Figma. Knowing how interfaces connect to code and databases helps me keep my designs buildable."
      />
      <ul className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-y-9">
        {skillGroups.map((group) => (
          <li key={group.title}>
            <h3 className="eyebrow text-violet-deep">{group.title}</h3>
            <p className="mt-2 leading-relaxed text-pretty">{group.items.join(" · ")}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 border-t border-plum/20 pt-7">
        <h3 className="eyebrow text-violet-deep">Tools &amp; technologies</h3>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 lg:grid-cols-8">
          {tools.map((tool) => (
            <li key={tool.name} className="flex items-center gap-2 text-[0.8125rem] leading-tight font-semibold text-ink lg:flex-col lg:text-center">
              {"slug" in tool ? (
                <Image src={`/logos/${tool.slug}.svg`} alt="" width={24} height={24} className="size-6 shrink-0" />
              ) : (
                <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded bg-plum text-xs font-bold text-white">
                  {tool.abbr}
                </span>
              )}
              {tool.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

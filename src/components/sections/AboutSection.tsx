import { MapPin } from "lucide-react";
import { bentoStats, bio, profile } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Icon } from "@/components/ui/Icon";

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-space">
      <SectionHeader eyebrow="About" title="The person behind the screens." subtitle={profile.tagline} />

      <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3 lg:grid-cols-2">
          {bentoStats.map((s, i) => (
            <div className="settle" key={s.value + i}>
              <SpotlightCard
                spotlightColor="rgba(139,92,246,0.22)"
                className="h-full rounded-2xl border border-white/10 bg-surface p-3 transition duration-300 motion-safe:hover:-translate-y-1 sm:p-4 xl:p-5"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-violet/15 text-violet-300">
                  <Icon name={s.icon} className="size-4" />
                </span>
                <p className="mt-5 text-[clamp(1rem,2vw,1.3rem)] font-extrabold leading-tight tracking-tight text-white">
                  {s.value}
                  {s.suffix && <span className="text-sm font-semibold text-slate-400">{s.suffix}</span>}
                </p>
                {s.label && <p className="eyebrow mt-2 text-[0.625rem] tracking-[0.07em] text-violet-300 sm:text-[0.6875rem]">{s.label}</p>}
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{s.sub}</p>
              </SpotlightCard>
            </div>
          ))}
        </div>

        <div className="flex flex-col">
          <div className="space-y-7">
            {bio.map((b) => (
              <div key={b.title}>
                <h3 className="eyebrow text-violet-deep">— {b.title}</h3>
                <p className="mt-2 leading-[1.7] text-pretty text-body">{b.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-plum px-3.5 py-1.5 text-[0.7rem] font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> {profile.availabilityText}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-body/80">
              <MapPin className="h-3.5 w-3.5" /> {profile.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

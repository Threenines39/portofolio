"use client";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { bentoStats, bio, profile } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Icon } from "@/components/ui/Icon";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24 md:px-12 md:py-28">
      <SectionHeader eyebrow="About" title="The person behind the screens." subtitle={profile.tagline} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid grid-cols-2 gap-3">
          {bentoStats.map((s, i) => (
            <motion.div
              key={s.value + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                spotlightColor="rgba(139,92,246,0.22)"
                className="h-full rounded-2xl border border-white/10 bg-surface p-4 transition hover:-translate-y-1"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/5 text-violet-300">
                  <Icon name={s.icon} className="h-3.5 w-3.5" />
                </span>
                <p className="mt-6 text-lg font-extrabold leading-tight text-white">
                  {s.value}
                  {s.suffix && <span className="text-sm font-semibold text-slate-400">{s.suffix}</span>}
                </p>
                {s.label && <p className="eyebrow mt-1 text-[0.55rem] text-violet-300">{s.label}</p>}
                <p className="mt-1 text-[0.68rem] text-slate-400">{s.sub}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col">
          <div className="space-y-7">
            {bio.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <p className="eyebrow text-[0.65rem] text-violet-deep/70">— {b.title}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{b.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-plum px-3.5 py-1.5 text-[0.7rem] font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> Open to internships &amp; entry-level roles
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

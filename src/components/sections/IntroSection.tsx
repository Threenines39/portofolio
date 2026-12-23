"use client";
import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { marqueeTopics, profile } from "@/data/portfolio";
import { MarqueeRow } from "@/components/ui/MarqueeRow";
import { ParticleWaveCanvas } from "@/components/ui/ParticleWaveCanvas";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

function Ticker({ reverse }: { reverse?: boolean }) {
  return (
    <MarqueeRow reverse={reverse} duration={35} className="border-y border-plum/10 py-3">
      {marqueeTopics.map((t) => (
        <span key={t} className="eyebrow flex items-center gap-6 px-6 text-[0.65rem] text-plum/70">
          {t} <span className="h-1 w-1 rounded-full bg-violet/50" />
        </span>
      ))}
    </MarqueeRow>
  );
}

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

export function IntroSection() {
  return (
    <section className="relative overflow-hidden">
      <Ticker />
      <ParticleWaveCanvas className="absolute inset-0 h-full w-full opacity-80" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:px-12 md:py-28">
        <motion.div {...reveal} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <span className="inline-flex rounded-full bg-plum px-3 py-1 text-[0.7rem] font-semibold text-white">
            Available for Internships &amp; Projects
          </span>
          <h2 className="mt-5 font-serif text-[clamp(2.75rem,5vw,4.25rem)] font-semibold italic leading-[1.05] tracking-[-0.01em] text-ink">
            Hi, I&apos;m {profile.name}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {profile.rolePills.map((r) => (
              <span key={r} className="rounded-full bg-plum px-3 py-1 text-[0.7rem] font-medium text-white">
                {r}
              </span>
            ))}
          </div>
          <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-body">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-plum-deep"
            >
              View Work <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-plum px-5 py-2.5 text-sm font-semibold text-plum transition hover:-translate-y-0.5 hover:bg-plum hover:text-white"
            >
              Download CV <Download className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          {...reveal}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="aspect-[4/3] overflow-hidden rounded-2xl border-4 border-[#e4d8f0] shadow-[0_25px_60px_-20px_rgba(46,2,73,0.4)]"
        >
          <MediaPlaceholder src={profile.photo} alt={`Photo of ${profile.name}`} label="Your photo here" />
        </motion.div>
      </div>

      <Ticker reverse />
    </section>
  );
}

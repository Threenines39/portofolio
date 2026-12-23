"use client";
import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { contacts, profile } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { DecryptedText } from "@/components/ui/DecryptedText";
import { Icon } from "@/components/ui/Icon";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24 md:px-12 md:py-28">
      <SectionHeader
        align="center"
        gradientBar={false}
        eyebrow="Contact"
        title="Let's Connect."
        subtitle="Have a UI/UX project or internship in mind? I'd be glad to talk."
      />

      <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
        {contacts.map((c, i) => (
          <motion.div
            key={c.type}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
          >
            <a
              href={c.href}
              target={c.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="block h-full"
            >
              <SpotlightCard className="h-full rounded-2xl border border-plum/10 border-t-2 border-t-[#581c87] bg-light-card p-6 shadow-[0_15px_40px_-20px_rgba(46,2,73,0.35)] transition duration-300 hover:-translate-y-1">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#e9dff4] text-plum">
                  <Icon name={c.icon} className="h-4 w-4" />
                </span>
                <p className="eyebrow mt-5 text-[0.6rem] text-body/60">{c.type}</p>
                <DecryptedText text={c.handle} className="mt-1 block break-all text-lg font-extrabold leading-snug text-ink" />
                <p className="mt-3 text-[0.8rem] leading-relaxed text-body/80">{c.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1 font-mono text-[0.7rem] font-bold text-ink">
                  {c.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </SpotlightCard>
            </a>
          </motion.div>
        ))}
      </div>

      {/* Ringkasan ajakan: satu tombol email + status ketersediaan */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="mt-10 flex flex-col items-center gap-4"
      >
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white shadow-[0_15px_30px_-12px_rgba(59,7,100,0.6)] transition hover:-translate-y-0.5 hover:bg-plum-deep"
        >
          <Mail className="h-4 w-4" /> Email me directly <ArrowUpRight className="h-4 w-4" />
        </a>
        <span className="inline-flex items-center gap-2 rounded-full border border-plum/20 bg-white/50 px-3.5 py-1.5 font-mono text-[0.65rem] text-plum">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> {profile.availabilityText}
        </span>
      </motion.div>
    </section>
  );
}

"use client";
import { ArrowUpRight, Mail } from "lucide-react";
import { contacts, profile } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { DecryptedText } from "@/components/ui/DecryptedText";
import { Icon } from "@/components/ui/Icon";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell section-space border-t border-plum/15">
      <SectionHeader
        align="center"
        gradientBar={false}
        eyebrow="Contact"
        title="Let's Connect."
        subtitle="Have a UI/UX project or internship in mind? I'd be glad to talk."
      />

      <div className="mx-auto mt-9 grid max-w-4xl gap-4 md:mt-12 md:gap-5 sm:grid-cols-2">
        {contacts.map((c) => (
          <a
            key={c.type}
            href={c.href}
            target={c.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="settle block h-full rounded-2xl"
          >
            <SpotlightCard className="h-full rounded-2xl border border-plum/10 border-t-2 border-t-plum bg-light-card p-5 shadow-[0_12px_30px_-24px_#26044288] transition duration-300 hover:shadow-[0_18px_36px_-22px_#26044266] motion-safe:hover:-translate-y-1 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-plum/10 text-plum transition-colors duration-200 group-hover:bg-plum group-hover:text-white">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <p className="eyebrow text-[0.7rem] text-plum">{c.type}</p>
              </div>
              <DecryptedText text={c.handle} className="mt-5 block text-[clamp(1rem,2.25vw,1.35rem)] font-extrabold leading-snug tracking-tight text-ink [overflow-wrap:anywhere]" />
              <p className="mt-2 text-sm leading-relaxed text-pretty text-body sm:min-h-[3lh]">{c.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-violet-deep">
                {c.cta} <ArrowUpRight className="link-arrow size-4" />
              </span>
            </SpotlightCard>
          </a>
        ))}
      </div>

      {/* Ringkasan ajakan: satu tombol email + status ketersediaan */}
      <div className="mt-10 flex flex-col items-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="action action-primary min-h-12"
        >
          <Mail className="h-4 w-4" /> Email me directly <ArrowUpRight className="h-4 w-4" />
        </a>
        <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] text-plum">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> {profile.availabilityText}
        </span>
      </div>
    </section>
  );
}

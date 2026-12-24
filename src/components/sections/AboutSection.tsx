import { MapPin } from "lucide-react";
import { bio, gpa, milestones, profile, projects } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

const issuers = milestones.flatMap((item) => item.issuer ? [item.issuer] : []);

const facts = [
  { label: "GPA", value: gpa, detail: "out of 4.00" },
  { label: "Certifications", value: issuers.length, detail: issuers.join(" · ") },
  { label: "UI/UX projects", value: projects.filter((p) => p.categories.includes("UI/UX Design")).length, detail: "Web · Mobile" },
];

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-space grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
      <div>
        <SectionHeader eyebrow="About me" title="I design from requirements and test my own work" />
        <dl className="settle mt-9 grid grid-cols-3 gap-2 border-y border-plum/20 py-6 lg:mt-12">
          {facts.map(({ label, value, detail }) => (
            <div key={label} className="flex flex-col">
              <dt className="eyebrow mt-2 text-[clamp(0.5625rem,2.6vw,0.75rem)] tracking-normal text-violet-deep sm:text-xs">{label}</dt>
              <dd className="order-first text-[clamp(2rem,4.3vw,3.5rem)] leading-none font-extrabold tracking-tighter text-ink">{value}</dd>
              <dd className="mt-1 text-xs sm:text-sm">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 flex items-center gap-1.5 text-sm">
          <MapPin className="size-4 text-violet-deep" /> {profile.location}
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        {bio.map((b) => (
          <div key={b.title}>
            <h3 className="eyebrow text-violet-deep">{b.title}</h3>
            <p className="mt-2 leading-[1.7] text-pretty">{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

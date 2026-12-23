"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projectCategories, projects } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";

type Cat = (typeof projectCategories)[number];

export function ProjectsSection() {
  const [cat, setCat] = useState<Cat>("All");
  // Semua kartu tertutup di awal; pengunjung membuka sendiri kartu yang ingin dilihat.
  const [openId, setOpenId] = useState<string | null>(null);
  const list = cat === "All" ? projects : projects.filter((p) => p.categories.includes(cat));

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24 md:px-12 md:py-28">
      <SectionHeader
        eyebrow="Projects"
        title="My Academic Projects."
        subtitle="Web and mobile interfaces from my studies — from user flows and wireframes to tested UI."
      />

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                cat === c ? "text-white" : "bg-white/60 text-plum hover:bg-white"
              }`}
            >
              {cat === c && (
                <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-plum" transition={{ duration: 0.3 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <p className="font-mono text-xs text-body/70">
          {list.length} {list.length === 1 ? "project" : "projects"} <span className="mx-2 text-body/30">|</span> UI/UX first
        </p>
      </div>

      <motion.div layout className="mt-8 space-y-5">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard
                project={p}
                index={i}
                open={openId === p.id}
                onToggle={() => setOpenId((id) => (id === p.id ? null : p.id))}
              />
            </motion.div>
          ))}
        </AnimatePresence>
        {list.length === 0 && (
          <p className="rounded-2xl border border-dashed border-plum/20 p-10 text-center text-sm text-body/70">
            No projects in this category yet.
          </p>
        )}
      </motion.div>

      <p className="mx-auto mt-12 max-w-md text-center text-xs leading-relaxed text-body/70">
        All projects were completed as part of my studies at Institut Teknologi Del.
      </p>
    </section>
  );
}

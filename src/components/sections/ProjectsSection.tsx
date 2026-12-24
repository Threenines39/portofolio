"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projectCategories, projects } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";

type Cat = (typeof projectCategories)[number];

export function ProjectsSection() {
  const [cat, setCat] = useState<Cat>("All");
  const reduced = useReducedMotion();
  // Semua kartu tertutup di awal; pengunjung membuka sendiri kartu yang ingin dilihat.
  const [openId, setOpenId] = useState<string | null>(null);
  const previousId = useRef<string | null>(null);
  const list = cat === "All" ? projects : projects.filter((p) => p.categories.includes(cat));

  const design = list.filter((p) => p.categories.includes("UI/UX Design"));
  const other = list.filter((p) => !p.categories.includes("UI/UX Design"));

  // Saat beralih ke proyek di bawahnya, imbangi tinggi panel yang menyusut
  // agar judul pilihan tidak ikut terangkat keluar layar.
  useLayoutEffect(() => {
    const previous = previousId.current;
    previousId.current = openId;
    if (!previous || !openId || previous === openId) return;
    const closing = document.getElementById(`detail-${previous}`);
    const opening = document.getElementById(`detail-${openId}`);
    if (!closing || !opening || !(closing.compareDocumentPosition(opening) & Node.DOCUMENT_POSITION_FOLLOWING)) return;

    let height = closing.offsetHeight;
    const observer = new ResizeObserver(() => {
      const next = closing.offsetHeight;
      if (next < height) window.scrollBy({ top: next - height, behavior: "instant" });
      height = next;
      if (!height) observer.disconnect();
    });
    observer.observe(closing);
    return () => observer.disconnect();
  }, [openId, cat]);

  return (
    <section id="projects" className="section-shell section-space border-t border-plum/15">
      <SectionHeader
        eyebrow="Projects"
        title="Web & mobile design"
        subtitle="Projects from my studies at Institut Teknologi Del. Open a project to see what I worked on."
      />

      <div className="mt-7 flex flex-col gap-4 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Filter projects by category">
          {projectCategories.map((c) => (
            <button
              key={c}
              aria-pressed={cat === c}
              onClick={() => {
                setCat(c);
                if (c !== "All" && !projects.find((p) => p.id === openId)?.categories.includes(c)) {
                  setOpenId(null);
                }
              }}
              className={`relative min-h-11 rounded-full px-2 py-2 text-xs font-bold transition-colors duration-200 sm:px-4 sm:text-[0.82rem] ${
                cat === c ? "text-white" : "bg-white/55 text-plum ring-1 ring-plum/10 hover:bg-white"
              }`}
            >
              {cat === c && (
                <motion.span layoutId={reduced ? undefined : "project-filter"} className="absolute inset-0 rounded-full bg-plum" transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <p role="status" className="font-mono text-xs text-body">
          {list.length} {list.length === 1 ? "project" : "projects"}
        </p>
      </div>

      <div className="relative mt-6 space-y-5 [overflow-anchor:none] md:mt-8 md:space-y-7">
        <AnimatePresence initial={false} mode="popLayout">
          {design.map((p) => (
            <motion.div
              key={p.id}
              layout={reduced ? false : "position"}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={p}
                index={projects.indexOf(p)}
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
      </div>

      {other.length > 0 && (
        <div className="mt-10">
          <h3 className="eyebrow text-violet-deep">Other academic work</h3>
          <ul className="mt-4 divide-y divide-plum/15 border-t border-plum/15">
            {other.map((p) => (
              <li key={p.id} className="grid items-baseline gap-2 pt-5 sm:grid-cols-[1fr_auto]">
                <h4 className="text-lg font-bold tracking-tight text-ink">{p.title}</h4>
                <span className="font-mono text-xs">{p.period}</span>
                <p className="text-sm leading-relaxed sm:col-span-2">{p.overview}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

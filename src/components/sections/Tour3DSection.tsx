"use client";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { milestones } from "@/data/portfolio";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

const spring = { type: "spring" as const, stiffness: 120, damping: 20, mass: 1 };

/** Posisi 3D tiap kartu berdasarkan jaraknya dari kartu aktif. */
function placement(offset: number) {
  if (offset === 0) return { x: 0, y: 0, z: 0, rotateY: 0, scale: 1, opacity: 1 };
  if (offset < 0) {
    // kartu yang sudah lewat: meluncur keluar ke kiri-depan
    return { x: -620, y: 40, z: 420, rotateY: 28, scale: 1.15, opacity: 0 };
  }
  // kartu berikutnya: mengantre makin kecil di belakang-kanan
  return {
    x: offset * 150,
    y: -offset * 36,
    z: -offset * 420,
    rotateY: -10,
    scale: 1,
    opacity: Math.max(0, 1 - offset * 0.28),
  };
}

/**
 * Tumpukan kartu milestone 3D.
 * - Klik kartu depan  → maju ke kartu berikutnya (loop ke awal setelah kartu terakhir).
 * - Klik kartu di belakang → kartu itu langsung dibawa ke depan.
 */
export function Tour3DSection() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const n = milestones.length;

  const handleSelect = (i: number) => {
    setIndex((current) => (i === current ? (current + 1) % n : i));
  };

  // confetti statis (dibuat sekali, deterministik agar aman untuk SSR)
  const confetti = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        size: 3 + (i % 4),
        color: ["#7c3aed", "#06b6d4", "#ec4899", "#8b5cf6"][i % 4],
        delay: (i % 7) * 0.5,
      })),
    []
  );

  return (
    <section
      id="tour"
      className="relative flex min-h-screen scroll-mt-0 flex-col items-center justify-center gap-6 overflow-hidden py-16"
      style={{ background: "radial-gradient(ellipse at 50% 50%, #efe9f4 0%, #dfd0ec 75%, #d5c2e3 100%)" }}
    >
      {confetti.map((c, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{ left: c.left, top: c.top, width: c.size, height: c.size, background: c.color, opacity: 0.55 }}
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
        />
      ))}

      <div className="relative z-10 rounded-full bg-white/90 px-8 py-3 text-center shadow-[0_10px_30px_-12px_rgba(46,2,73,0.3)]">
        <p className="eyebrow text-[0.6rem] text-violet-deep/70">Featured Highlights</p>
        <h2 className="text-xl font-extrabold tracking-tight text-ink md:text-2xl">Milestones &amp; Achievements</h2>
      </div>

      {/* Panggung 3D */}
      <div className="relative h-[480px] w-full" style={{ perspective: 1200 }}>
        {/* pointer-events-none: bidang container (z=0) tidak boleh menutupi kartu di z negatif saat hit-test */}
        <div className="pointer-events-none absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {milestones.map((m, i) => {
            let offset = i - index;
            if (offset < -1) offset += n; // kartu lama kembali mengantre di belakang
            const p = placement(offset);
            const visible = offset >= 0;
            const isFront = offset === 0;
            return (
              <motion.article
                key={m.title}
                role="button"
                tabIndex={visible ? 0 : -1}
                aria-hidden={!visible}
                aria-label={isFront ? `${m.title} — klik untuk kartu berikutnya` : `Tampilkan ${m.title}`}
                onClick={() => handleSelect(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(i);
                  }
                }}
                className="group absolute left-1/2 top-1/2 -ml-[130px] -mt-[190px] w-[260px] cursor-pointer rounded-md outline-none"
                style={{ zIndex: 100 - Math.abs(offset), pointerEvents: visible ? "auto" : "none" }}
                initial={false}
                animate={p}
                transition={reduce ? { duration: 0 } : spring}
              >
                {/* lapisan dalam untuk efek hover, agar tidak bentrok dengan transform 3D */}
                <div className="rounded-md bg-white p-3 pb-5 shadow-[0_30px_60px_-20px_rgba(46,2,73,0.45)] ring-violet/0 transition duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_70px_-20px_rgba(46,2,73,0.55)] group-hover:ring-2 group-hover:ring-violet/40 group-focus-visible:ring-2 group-focus-visible:ring-violet">
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                    <MediaPlaceholder
                      src={m.image}
                      alt={m.title}
                      label="Milestone photo"
                      variant={i}
                      className="transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 top-2 rounded-full bg-violet px-2 py-0.5 font-mono text-[0.6rem] font-bold text-white">
                      {m.year}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-ink">{m.title}</h3>
                  <p className="mt-1 text-[0.7rem] leading-snug text-body/80">{m.desc}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* pengumuman untuk screen reader saat kartu berganti */}
      <p className="sr-only" aria-live="polite">
        {milestones[index].title}
      </p>
    </section>
  );
}

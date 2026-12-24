"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  clamp,
  interpolate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { milestones } from "@/data/portfolio";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Tour3DSection.module.css";

const count = milestones.length;
const last = count - 1;
// Jeda singkat di awal dan akhir lintasan scroll agar kartu pertama/terakhir sempat terlihat diam.
const scrollRange = [0.06, 0.94];
const perspective = 1000;
// Fokus pada satu kartu. Kartu berikutnya hanya terlihat selama perpindahan.
const fade = interpolate([-0.8, -0.25, 0, 0.5, 1], [0, 0.85, 1, 0.85, 0]);

type CardProps = {
  index: number;
  active: number;
  interactive: boolean;
  camera: MotionValue<number>;
  onSelect: (index: number) => void;
};

function MilestoneCard({ index, active, interactive, camera, onSelect }: CardProps) {
  const milestone = milestones[index];
  const current = index === active;
  const visible = !interactive || current;
  const side = index % 2 === 0 ? 1 : -1;
  const depth = useTransform(camera, (position) => index - position);
  const transform = useTransform(depth, (distance) => {
    const offset = side * clamp(0, 1, Math.abs(distance));
    const z = -clamp(-1, 1, distance) * perspective * 0.45;
    return `translate3d(${offset * 65}%, 0, ${z}px) rotateY(${-offset * 12}deg)`;
  });
  const opacity = useTransform(depth, fade);

  return (
    <motion.article className={styles.card} style={{ transform, opacity }} inert={!visible} aria-hidden={!visible}>
      <div className={styles.frame}>
        <div className={styles.photo}>
          {milestone.image ? (
            <MediaPlaceholder src={milestone.image} alt={milestone.title} className="object-contain!" />
          ) : (
            <span
              aria-hidden="true"
              className={styles.illustration}
              style={{ backgroundPosition: `${(milestone.icon % 3) * 50}% ${milestone.icon < 3 ? 0 : 100}%` }}
            />
          )}
        </div>
        <span className={styles.year}>{milestone.year}</span>
        <h3>{milestone.title}</h3>
        <p>{milestone.desc}</p>
        {interactive && current && index < last && (
          <button
            type="button"
            aria-label="Show next milestone"
            onClick={() => onSelect(index + 1)}
          />
        )}
      </div>
    </motion.article>
  );
}

export function Tour3DSection() {
  const track = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [interactive, setInteractive] = useState(false);

  // Daftar statis tetap dapat dibaca pembaca layar tanpa JS dan di layar pendek.
  useEffect(() => {
    const compact = window.matchMedia("(max-height: 32.5rem)");
    const sync = () => setInteractive(!compact.matches);
    sync();
    compact.addEventListener("change", sync);
    return () => compact.removeEventListener("change", sync);
  }, []);

  // Progres scroll 0..1 selama section "menempel" di layar, dipetakan ke posisi kamera 0..last.
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const scrolled = useTransform(scrollYProgress, scrollRange, [0, last]);
  // Kartu berhenti tepat di tengah walaupun scroll berhenti di antara dua langkah.
  const stepped = useTransform(scrolled, Math.round);
  const smooth = useSpring(stepped, { stiffness: 260, damping: 34, mass: 0.5 });
  const camera = reducedMotion ? stepped : smooth;

  useMotionValueEvent(stepped, "change", setActive);

  // Tombol, klik kartu, dan panah keyboard menggulir halaman ke posisi kartu tujuan.
  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const target = clamp(0, last, index);
    const [from, to] = scrollRange;
    const progress = last ? from + (target / last) * (to - from) : 0;
    const top = element.getBoundingClientRect().top + window.scrollY;
    const distance = element.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + progress * distance, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="tour"
      ref={track}
      aria-labelledby="tour-title"
      className={styles.track}
      style={{ "--count": count } as CSSProperties}
      onKeyDown={(event) => {
        if (!interactive || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
      }}
    >
      <div className={styles.stage}>
        <header className={styles.heading}>
          <SectionHeader id="tour-title" eyebrow="Highlights" title="Milestones" align="center" />
        </header>

        <div className={styles.scene} style={{ perspective }}>
          {milestones.map((milestone, index) => (
            <MilestoneCard key={milestone.title} index={index} active={active} interactive={interactive} camera={camera} onSelect={goTo} />
          ))}
        </div>

        <div className={styles.dock}>
          <button type="button" aria-label="Previous milestone" aria-disabled={active === 0} onClick={() => active > 0 && goTo(active - 1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <p aria-live="polite" aria-atomic="true">
            <span className="sr-only">{milestones[active].title}</span>
            <span className={styles.counter}>
              {active + 1} / {count}
              <span className={styles.progress} aria-hidden>
                <span style={{ transform: `scaleX(${(active + 1) / count})` }} />
              </span>
            </span>
          </p>
          <button type="button" aria-label="Next milestone" aria-disabled={active === last} onClick={() => active < last && goTo(active + 1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

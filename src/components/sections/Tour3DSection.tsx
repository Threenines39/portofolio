"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  clamp,
  interpolate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { milestones } from "@/data/portfolio";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import styles from "./Tour3DSection.module.css";

const count = milestones.length;
const last = count - 1;
// Jeda singkat di awal dan akhir lintasan scroll agar kartu pertama/terakhir sempat terlihat diam.
const scrollRange = [0.06, 0.94];
const perspective = 1000;
// Proyeksi pada satu langkah = 1000 / (1000 + 1400), sekitar 42% ukuran depan.
const spacing = 1.4 * perspective;
const fade = interpolate([-0.6, -0.35, 0, 1, 2, 3, 4], [0, 1, 1, 0.96, 0.88, 0.78, 0]);

function cardOpacity(index: number, distance: number) {
  // Kartu pertama menutup koridor sampai kamera mulai bergerak.
  const reveal = index === 0 ? 1 : clamp(0, 1, (index - distance) * 2.5);
  return reveal * fade(distance);
}

// Sebaran deterministik agar HTML server dan klien sama.
const particles = Array.from({ length: 32 }, (_, i) => ({
  left: `${(13 + i * 37.3) % 100}%`,
  top: `${(23 + i * 61.7 + i * i * 2.3) % 100}%`,
  width: 3 + ((i * 7) % 6),
  background: ["#a78bfa", "#9558db", "#e77fc0", "#7c3aed"][i % 4],
  animationDuration: `${6 + (i % 5)}s`,
  animationDelay: `-${i * 1.7}s`,
}));

type CardProps = {
  index: number;
  active: number;
  camera: MotionValue<number>;
  onSelect: (index: number) => void;
};

function MilestoneCard({ index, active, camera, onSelect }: CardProps) {
  const milestone = milestones[index];
  const current = index === active;
  const visible = cardOpacity(index, index - active) > 0;
  const side = index % 2 === 0 ? 1 : -1;
  // Kartu pertama selalu di tengah; kartu lain bergantian kiri/kanan.
  const lane = index === 0 ? 0 : side;
  const target = current ? index + 1 : index;

  // Jarak kartu dari kamera: positif = di depan kamera, negatif = sudah dilewati.
  const depth = useTransform(camera, (position) => index - position);
  const transform = useTransform(depth, (distance) => {
    const exit = Math.max(0, -distance);
    // Kartu terakhir bergeser ke tengah saat tiba di depan, karena tidak ada kartu lain di belakangnya.
    const offset = index === last ? lane * clamp(0, 1, distance) : lane;
    // Sisakan 4vw di tepi layar untuk kartu depan, buka jalur belakang di ponsel.
    const edge = 46 + clamp(0, 1, distance) * 43;
    const x = `calc(${offset} * min(85%, ${edge}vw - 50%) + ${side * exit * 64}vw)`;
    return `translate3d(${x}, 0, ${-distance * spacing}px) rotateY(${-offset * 6}deg)`;
  });
  const opacity = useTransform(depth, (distance) => cardOpacity(index, distance));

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
          <span className={styles.year}>{milestone.year}</span>
        </div>
        <h3>{milestone.title}</h3>
        <p>{milestone.desc}</p>
        {target <= last && (
          <button
            type="button"
            aria-label={current ? "Show next milestone" : `Show ${milestone.title}`}
            onClick={() => onSelect(target)}
          />
        )}
      </div>
    </motion.article>
  );
}

export function Tour3DSection() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  // Progres scroll 0..1 selama section "menempel" di layar, dipetakan ke posisi kamera 0..last.
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const scrolled = useTransform(scrollYProgress, scrollRange, [0, last]);
  const smooth = useSpring(scrolled, { stiffness: 140, damping: 28, mass: 0.6 });
  // Saat gerakan dikurangi, ganti kartu langsung tanpa perjalanan kamera.
  const stepped = useTransform(scrolled, Math.round);
  const camera = reducedMotion ? stepped : smooth;

  useMotionValueEvent(camera, "change", (position) => {
    setActive(clamp(0, last, Math.round(position)));
  });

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
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
      }}
    >
      <div ref={stage} className={styles.stage}>
        <div aria-hidden="true" className={styles.particles} data-moving={inView}>
          {particles.map((style, i) => <span key={i} style={style} />)}
        </div>

        <header className={styles.heading}>
          <p>Featured Highlights</p>
          <h2 id="tour-title">Milestones &amp; Achievements</h2>
        </header>

        <div className={styles.scene} style={{ perspective }}>
          {milestones.map((milestone, index) => (
            <MilestoneCard key={milestone.title} index={index} active={active} camera={camera} onSelect={goTo} />
          ))}
        </div>

        <div className={styles.dock}>
          <button type="button" aria-label="Previous milestone" disabled={active === 0} onClick={() => goTo(active - 1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <p aria-live="polite" aria-atomic="true">
            {milestones[active].title}
            <span className={styles.counter}>
              {active + 1} / {count}
              <span className={styles.progress} aria-hidden>
                <span style={{ transform: `scaleX(${(active + 1) / count})` }} />
              </span>
            </span>
          </p>
          <button type="button" aria-label="Next milestone" disabled={active === last} onClick={() => goTo(active + 1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

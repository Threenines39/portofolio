"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { ArrowRight, Download, MousePointer2 } from "lucide-react";
import { marqueeTopics, profile } from "@/data/portfolio";
import { MarqueeRow } from "@/components/ui/MarqueeRow";
import styles from "./HeroSection.module.css";

// WebGL dimuat hanya di client & setelah konten utama, agar tidak memblokir first paint.
const Lanyard3D = dynamic(() => import("@/components/ui/Lanyard3D"), { ssr: false });

// Tetap tampilkan identitas saat perangkat tidak mendukung WebGL.
function Badge() {
  const fallback = useRef<HTMLDivElement>(null);
  const visible = useInView(fallback, { once: true });
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    if (!visible) return;
    const context = document.createElement("canvas").getContext("webgl2");
    setSupported(!!context);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }, [visible]);

  if (supported) return <Lanyard3D className={styles.lanyard} />;
  return (
    <div ref={fallback} data-pending={supported === null} className={styles.fallback}>
      <span className="text-sm">{profile.universityShort}</span>
      <strong className="text-4xl tracking-tighter">{profile.initials}</strong>
      <span className="font-mono text-[0.6rem]">{profile.cardLabel}</span>
    </div>
  );
}

function Ticker() {
  return (
    <MarqueeRow duration={40} className="relative border-y border-plum/10 bg-white/25 py-3.5">
      {marqueeTopics.map((t) => (
        <span key={t} className="eyebrow flex items-center gap-6 px-6 text-[0.7rem] text-plum/85">
          {t} <span className="h-1 w-1 rounded-full bg-violet/50" />
        </span>
      ))}
    </MarqueeRow>
  );
}

/** Hero tunggal: ID card lanyard di kiri, nama sebagai H1 di kanan dalam bingkai seleksi ala Figma. */
export function HeroSection() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.art} aria-hidden>
          {/* Kurva dan titik kontrol mengikuti motif bingkai seleksi di samping. */}
          <svg viewBox="0 0 520 520" fill="none" className={styles.curve}>
            <path d="M-110 373 C52 446 104 213 182 279 S305 461 402 322 S492 166 556 183" />
            <path d="M104 213 260 345 M305 461 499 183" opacity=".45" />
            {[[104, 213], [260, 345], [305, 461], [499, 183]].map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="4" fill="currentColor" />
            ))}
            <rect x="176" y="273" width="12" height="12" fill="white" />
            <rect x="396" y="316" width="12" height="12" fill="white" />
          </svg>
          <Badge />
        </div>

        <div className={styles.copy}>
          <div className={styles.meta}>
            {profile.available && (
              <span className="inline-flex items-center gap-2 rounded-full bg-plum px-3 py-1.5 text-[0.72rem] font-semibold text-white">
                <span className="size-1.5 rounded-full bg-emerald" /> {profile.availabilityText}
              </span>
            )}
            <p className="eyebrow text-[0.71rem] text-violet-deep">
              {profile.role} · {profile.universityShort}
            </p>
          </div>

          {/* Bingkai seleksi bergaya kanvas desain, tanda peran UI/UX */}
          <div className={styles.frame}>
            <span aria-hidden className="pointer-events-none absolute -inset-x-2.5 -inset-y-2 border border-violet/75">
              {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((p) => (
                <span key={p} className={`absolute ${p} size-2.5 border-[1.5px] border-violet bg-white`} />
              ))}
              <span className="absolute -top-6 left-0 rounded-sm bg-violet-deep px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold text-white">
                H1 · Name
              </span>
            </span>
            <h1 aria-label={profile.name}>
              {first} <span>{rest.join(" ")}</span>
            </h1>
            <span aria-hidden className={styles.pointer}>
              <MousePointer2 className="size-6 fill-plum text-white" />
              <span className="mt-4 rounded-full bg-plum px-2.5 py-1 text-[0.68rem] font-semibold text-white">
                {profile.firstName}
              </span>
            </span>
          </div>

          <p className={styles.intro}>{profile.intro}</p>

          <ul className={styles.roles}>
            {profile.rolePills.map((r) => (
              <li key={r} className="rounded-full border border-plum/10 bg-white/60 px-2.5 py-1 text-[0.72rem] font-semibold text-plum">
                {r}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <a href="#projects" className="action action-primary">
              View Work <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="action border border-plum/70 text-plum hover:bg-plum hover:text-white hover:[&_svg]:translate-y-0.5"
            >
              Download CV <Download className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <Ticker />
    </section>
  );
}

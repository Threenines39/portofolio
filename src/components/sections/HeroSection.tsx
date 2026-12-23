"use client";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, MousePointer2 } from "lucide-react";
import { marqueeTopics, profile } from "@/data/portfolio";
import { MarqueeRow } from "@/components/ui/MarqueeRow";

// WebGL dimuat hanya di client & setelah konten utama, agar tidak memblokir first paint.
const Lanyard3D = dynamic(() => import("@/components/ui/Lanyard3D"), { ssr: false });

// Titik dekoratif, semuanya dari palet ungu–magenta.
const dots = [
  { c: "#7c3aed", x: "8%", y: "22%", s: 8 },
  { c: "#a78bfa", x: "46%", y: "16%", s: 10 },
  { c: "#ec4899", x: "40%", y: "78%", s: 7 },
  { c: "#8b5cf6", x: "92%", y: "24%", s: 6 },
  { c: "#d91c84", x: "88%", y: "70%", s: 5 },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Ticker() {
  return (
    <MarqueeRow duration={40} className="border-y border-plum/10 py-3">
      {marqueeTopics.map((t) => (
        <span key={t} className="eyebrow flex items-center gap-6 px-6 text-[0.65rem] text-plum/70">
          {t} <span className="h-1 w-1 rounded-full bg-violet/50" />
        </span>
      ))}
    </MarqueeRow>
  );
}

/** Hero tunggal: ID card lanyard di kiri, nama sebagai H1 di kanan dalam bingkai seleksi ala Figma. */
export function HeroSection() {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.7, ease },
  });

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 30% 40%, #efe9f4 0%, #dfd0ec 70%, #d5c2e3 100%)" }}
    >
      {dots.map((d, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute rounded-full"
          style={{ left: d.x, top: d.y, width: d.s, height: d.s, background: d.c, opacity: 0.55 }}
          {...(reduce
            ? {}
            : {
                animate: { y: [0, -8, 0] },
                transition: { duration: 4 + (i % 3) * 0.6, repeat: Infinity, ease: "easeInOut" as const, delay: i * 0.4 },
              })}
        />
      ))}

      <div className="relative mx-auto grid min-h-[max(100svh,40rem)] max-w-6xl grid-rows-[auto_1fr] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:grid-rows-1 md:px-12">
        {/* ID card: di HP berada di atas teks, di desktop mengisi kolom kiri setinggi layar */}
        <div className="relative h-[54svh] min-h-[22rem] md:h-auto md:min-h-0">
          <Lanyard3D className="absolute inset-0 h-full w-full" />
        </div>

        {/* Di HP, teks naik menutupi bagian bawah kanvas yang kosong (kartu menggantung di separuh atas). */}
        <div className="relative z-10 -mt-[15svh] flex flex-col justify-center px-6 pb-16 md:mt-0 md:px-0 md:py-28">
          <motion.p {...enter(0.1)} className="flex flex-wrap items-center gap-2">
            {profile.available && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3 py-1 text-[0.7rem] font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> {profile.availabilityText}
              </span>
            )}
          </motion.p>

          <motion.p {...enter(0.18)} className="eyebrow mt-6 text-[0.7rem] text-violet-deep">
            {profile.role} · {profile.universityShort}
          </motion.p>

          {/* Bingkai seleksi bergaya kanvas desain, tanda peran UI/UX */}
          <motion.div {...enter(0.26)} className="relative mt-11 self-start">
            <span aria-hidden className="pointer-events-none absolute -inset-x-3 -inset-y-2 border-[1.5px] border-violet/60">
              {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((p) => (
                <span key={p} className={`absolute ${p} h-2 w-2 border border-violet bg-white`} />
              ))}
              <span className="absolute -top-6 left-0 rounded-sm bg-violet px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold text-white">
                H1 · Name
              </span>
            </span>
            <h1 className="text-[clamp(2.5rem,6.2vw,4.75rem)] font-black leading-[0.98] tracking-[-0.035em] text-ink">
              {profile.name}
            </h1>
            <span aria-hidden className="pointer-events-none absolute -bottom-9 right-6 flex items-start gap-0.5">
              <MousePointer2 className="h-5 w-5 fill-plum text-plum" />
              <span className="mt-4 rounded-full bg-plum px-2 py-0.5 text-[0.62rem] font-semibold text-white">
                {profile.firstName}
              </span>
            </span>
          </motion.div>

          <motion.p {...enter(0.34)} className="mt-12 max-w-xl text-[1.02rem] leading-relaxed text-body">
            {profile.intro}
          </motion.p>

          <motion.ul {...enter(0.42)} className="mt-6 flex flex-wrap gap-2">
            {profile.rolePills.map((r) => (
              <li key={r} className="rounded-full border border-plum/15 bg-white/70 px-3 py-1 text-[0.72rem] font-semibold text-plum">
                {r}
              </li>
            ))}
          </motion.ul>

          <motion.div {...enter(0.5)} className="mt-8 flex flex-wrap gap-3">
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
          </motion.div>
        </div>
      </div>

      <Ticker />
    </section>
  );
}

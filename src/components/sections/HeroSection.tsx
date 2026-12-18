"use client";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { MousePointer2 } from "lucide-react";
import { heroWidgets, profile } from "@/data/portfolio";
import { Icon } from "@/components/ui/Icon";

// WebGL dimuat hanya di client & setelah konten utama, agar tidak memblokir first paint.
const Lanyard3D = dynamic(() => import("@/components/ui/Lanyard3D"), { ssr: false });

const dots = [
  { c: "#7c3aed", x: "18%", y: "22%", s: 8 },
  { c: "#06b6d4", x: "74%", y: "30%", s: 10 },
  { c: "#ec4899", x: "34%", y: "68%", s: 7 },
  { c: "#8b5cf6", x: "62%", y: "80%", s: 6 },
  { c: "#10b981", x: "88%", y: "60%", s: 6 },
  { c: "#d91c84", x: "50%", y: "14%", s: 5 },
];

export function HeroSection() {
  const reduce = useReducedMotion();
  const float = (delay: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -8, 0] },
          transition: { duration: 4 + (delay % 1.5), repeat: Infinity, ease: "easeInOut" as const, delay },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 45%, #efe9f4 0%, #dfd0ec 70%, #d5c2e3 100%)" }}
    >
      {/* partikel titik */}
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{ left: d.x, top: d.y, width: d.s, height: d.s, background: d.c, opacity: 0.6 }}
          {...float(i * 0.4)}
        />
      ))}

      {/* Lanyard 3D — mobile: di tengah atas judul; desktop: kiri, menimpa teks "MY" */}
      <div className="absolute left-1/2 top-0 z-30 h-[58%] w-[320px] -translate-x-1/2 md:inset-y-0 md:left-[2%] md:h-full md:w-[460px] md:translate-x-0 lg:left-[9%]">
        <Lanyard3D className="h-full w-full" />
      </div>

      {/* Bingkai seleksi bergaya kanvas desain */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, rotate: -2.5 }}
        animate={{ opacity: 1, scale: 1, rotate: -2.5 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-4 rounded-sm border-[1.5px] border-white/85 bg-white/20 px-6 py-8 backdrop-blur-sm md:px-12 md:py-10"
      >
        {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((p) => (
          <span key={p} className={`absolute ${p} h-2 w-2 border border-violet/40 bg-white`} />
        ))}
        <h1 className="text-[clamp(3rem,9vw,7.5rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-ink">
          My Portfolio
        </h1>
        <MousePointer2 className="absolute -bottom-5 left-2 h-6 w-6 fill-plum text-plum" aria-hidden />

        {/* kartu daftar peran */}
        <motion.div
          initial={{ opacity: 0, x: 20, rotate: 4 }}
          animate={{ opacity: 1, x: 0, rotate: 4 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-16 right-2 hidden rounded-xl bg-white/95 px-5 py-3 shadow-[0_15px_40px_-10px_rgba(46,2,73,0.35)] sm:block md:-bottom-10 md:-right-8"
        >
          <ul className="space-y-1.5 text-center text-[0.72rem] font-semibold text-plum">
            {profile.heroRoles.map((r, i) => (
              <li key={r} className={i ? "border-t border-plum/10 pt-1.5" : ""}>
                {r}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* widget melayang */}
      {heroWidgets.map((w, i) => (
        <motion.div
          key={w.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
          className={`absolute ${w.pos} z-20 hidden lg:block`}
        >
          <motion.div {...float(w.delay)}>
            {w.pill ? (
              <span className="flex items-center gap-1.5 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 font-mono text-[0.65rem] font-semibold text-plum shadow-sm backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                {w.label}
              </span>
            ) : (
              <div className="flex items-center gap-2.5 rounded-xl border border-white/70 bg-white/85 px-3 py-2 shadow-[0_10px_30px_-12px_rgba(46,2,73,0.35)] backdrop-blur">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-violet text-white">
                  <Icon name={w.icon} className="h-3.5 w-3.5" />
                </span>
                <span>
                  {w.eyebrow && <span className="eyebrow block text-[0.52rem] text-violet-deep/70">{w.eyebrow}</span>}
                  <span className="block text-[0.72rem] font-bold text-ink">{w.label}</span>
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>
      ))}

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-5 py-2 text-xs text-body shadow-md"
      >
        Presented by <span className="font-bold text-ink">{profile.name}</span>
      </motion.p>
    </section>
  );
}

"use client";
import { motion } from "motion/react";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  gradientBar?: boolean;
};

/** Pola header berulang: eyebrow mono → judul tebal plum → garis gradasi → subjudul. */
export function SectionHeader({ eyebrow, title, subtitle, align = "left", gradientBar = true }: Props) {
  const center = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={center ? "text-center" : ""}
    >
      <div className={`eyebrow flex items-center gap-3 text-violet-deep/80 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-violet-deep/50" />
        {eyebrow}
        {center && <span className="h-px w-8 bg-violet-deep/50" />}
      </div>
      <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {gradientBar && (
        <div className={`gradient-signature mt-3 h-[3px] w-full max-w-md rounded-full ${center ? "mx-auto" : ""}`} />
      )}
      {subtitle && <p className="mt-4 text-[0.95rem] text-body/80">{subtitle}</p>}
    </motion.div>
  );
}

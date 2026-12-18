"use client";
import { useRef } from "react";

type Props = React.HTMLAttributes<HTMLDivElement> & { spotlightColor?: string };

/** Pendaran radial yang mengikuti posisi kursor (pola SpotlightCard React Bits). */
export function SpotlightCard({ children, className = "", spotlightColor = "rgba(124,58,237,0.18)", ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`group relative overflow-hidden ${className}`} {...rest}>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(320px circle at var(--mx) var(--my), ${spotlightColor}, transparent 70%)` }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

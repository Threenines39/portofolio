"use client";
import { useEffect, useRef } from "react";

/**
 * Latar gelombang titik 3D (dot-matrix wave) yang ringan.
 * Grid titik digerakkan dengan sin/cos lalu diproyeksikan perspektif ke canvas 2D.
 * Render loop berhenti otomatis saat canvas di luar viewport atau reduced-motion aktif.
 */
export function ParticleWaveCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COLS = 70;
    const ROWS = 22;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const angle = -0.45; // pita diagonal
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const focal = 600;

      for (let i = 0; i < COLS; i++) {
        const u = i / (COLS - 1); // 0..1 sepanjang pita
        for (let j = 0; j < ROWS; j++) {
          const v = j / (ROWS - 1) - 0.5; // lebar pita
          // Bentuk helix: titik melingkar di sekitar sumbu pita
          const phase = u * Math.PI * 4 + t;
          const radius = 60 + 40 * Math.sin(u * Math.PI * 2 + t * 0.5);
          const x3 = (u - 0.5) * w * 1.3;
          const y3 = Math.sin(phase + v * 2.2) * radius + v * 120;
          const z3 = Math.cos(phase + v * 2.2) * radius * 1.6;

          const scale = focal / (focal + z3 + 200);
          let px = x3 * scale;
          let py = y3 * scale;
          // rotasi diagonal di bidang layar
          const rx = px * cosA - py * sinA;
          const ry = px * sinA + py * cosA;
          px = rx + w / 2;
          py = ry + h / 2;

          const depth = Math.max(0, Math.min(1, (scale - 0.5) / 0.9));
          const size = 0.6 + depth * 2.2;
          // gradasi cyan → violet sepanjang pita
          const r = Math.round(6 + (139 - 6) * u);
          const g = Math.round(182 + (92 - 182) * u);
          const b = Math.round(212 + (246 - 212) * u);
          ctx.fillStyle = `rgba(${r},${g},${b},${0.15 + depth * 0.6})`;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = () => {
      t += 0.006;
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };

    resize();
    draw();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden />;
}

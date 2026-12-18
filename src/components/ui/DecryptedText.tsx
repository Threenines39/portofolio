"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+_-=#@";

type Props = { text: string; speed?: number; className?: string; replayOnHover?: boolean };

/** Teks acak yang "terdekripsi" huruf demi huruf dari kiri ke kanan (pola DecryptedText React Bits). */
export function DecryptedText({ text, speed = 45, className, replayOnHover = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    let revealed = 0;
    let tick = 0;
    const id = setInterval(() => {
      tick++;
      if (tick % 2 === 0) revealed++;
      setDisplay(
        text
          .split("")
          .map((c, i) => (i < revealed || c === " " ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join("")
      );
      if (revealed >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [inView, reduce, text, speed, run]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={text}
      onMouseEnter={replayOnHover ? () => setRun((r) => r + 1) : undefined}
    >
      <span aria-hidden>{display}</span>
    </span>
  );
}

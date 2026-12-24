"use client";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Media } from "@/data/portfolio";
import { MediaPlaceholder } from "./MediaPlaceholder";

type Props = {
  open: boolean;
  onClose: () => void;
  items: Media[];
  title: string;
};

/**
 * Modal dokumentasi: backdrop blur, slide foto/video, navigasi panah + keyboard,
 * dot pagination dengan pill aktif yang memanjang.
 * Video di-unmount saat ganti slide/tutup modal sehingga audio otomatis berhenti.
 */
export function MediaLightbox({ open, onClose, items, title }: Props) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go, onClose]);

  if (!mounted) return null;
  const item = items[index];

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(10,8,18,0.85)] p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Documentation: ${title}`}
        >
          <motion.div
            className="relative flex h-[min(600px,85vh)] w-full max-w-[900px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface-2 shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute right-4 top-4 z-20 flex items-center gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-white/80">
                {index + 1} / {items.length}
              </span>
              <button
                onClick={onClose}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-16 py-12">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: reduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full w-full flex-col items-center justify-center gap-3"
                >
                  <div className="aspect-[9/16] h-full max-h-full overflow-hidden rounded-xl bg-black">
                    {item.type === "video" && item.src ? (
                      <video src={item.src} controls autoPlay playsInline className="h-full w-full object-contain" />
                    ) : (
                      <MediaPlaceholder
                        src={item.src}
                        alt={item.caption}
                        label={item.type === "video" ? "Video placeholder" : "Photo placeholder"}
                        video={item.type === "video"}
                        dark
                        variant={index}
                      />
                    )}
                  </div>
                  <p className="text-xs text-white/60">{item.caption}</p>
                </motion.div>
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    onClick={() => go(-1)}
                    className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => go(1)}
                    className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                    aria-label="Next"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex justify-center gap-1.5 pb-5">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDir(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className="relative h-1.5 w-1.5 rounded-full bg-white/25"
                  style={{ width: i === index ? 20 : 6, transition: "width .3s cubic-bezier(.16,1,.3,1)" }}
                  aria-label={`Slide ${i + 1}`}
                >
                  {i === index && (
                    <motion.span layoutId={reduced ? undefined : "lightbox-dot"} className="absolute inset-0 rounded-full bg-violet" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

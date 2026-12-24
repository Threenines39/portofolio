"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { Icon } from "@/components/ui/Icon";

/** Navbar kapsul mengambang: sembunyi saat scroll turun, muncul lagi saat scroll naik. */
export function FloatingNavbar() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const menu = useRef<HTMLButtonElement>(null);
  const lastY = useRef(0);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Scroll-spy: tandai section yang sedang melewati garis tengah layar.
  useEffect(() => {
    const sections = ["#top", ...navLinks.map((l) => l.href)]
      .map((id) => document.querySelector<HTMLElement>(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? null : `#${entry.target.id}`);
        }
      },
      { rootMargin: "-44% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    if (y > 120 && Math.abs(delta) < 10) return;
    lastY.current = y;
    if (delta > 0 && y > 120) {
      setHidden(true);
      setOpen(false);
    } else {
      setHidden(false);
    }
  });

  return (
    <header
      data-navbar-visible={!hidden}
      onFocus={() => setHidden(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      className="fixed inset-x-0 top-3 z-50 px-3 transition-[translate,opacity] duration-300 ease-out-quart data-[navbar-visible=false]:-translate-y-[140%] data-[navbar-visible=false]:opacity-0 md:top-5 md:px-6"
    >
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-surface/95 px-2 py-1.5 shadow-[0_12px_30px_-13px_#26044266] backdrop-blur-sm md:py-2">
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "location" : undefined}
                className="group flex min-h-10 items-center gap-2 rounded-full px-2 text-[0.8rem] font-medium text-slate-200 transition-colors duration-200 hover:bg-white/10 hover:text-white aria-[current]:bg-violet/35 aria-[current]:text-white lg:px-3.5 lg:text-sm"
              >
                <Icon name={l.icon} className="hidden size-4 text-violet-300 transition-transform group-hover:-translate-y-0.5 motion-reduce:transform-none lg:block" />
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={menu}
          className="grid size-11 place-items-center rounded-full text-white aria-expanded:bg-white/10 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls={open ? "mobile-links" : undefined}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="flex items-center gap-2">
          {profile.available && (
            <span className="flex items-center gap-2 px-2 font-mono text-[0.66rem] font-semibold tracking-widest text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75 [animation-iteration-count:3]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
              </span>
              AVAILABLE
            </span>
          )}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 text-[0.82rem] font-extrabold text-plum transition-colors duration-200 hover:bg-violet-deep hover:text-white"
          >
            {profile.navCta} <ArrowUpRight className="link-arrow size-4" />
          </a>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-links"
            transition={{ duration: reduce ? 0 : 0.22 }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-surface/95 p-2 shadow-xl backdrop-blur-sm md:hidden"
          >
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? "location" : undefined}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-slate-200 hover:bg-white/10 aria-[current]:bg-white/10 aria-[current]:text-white"
                >
                  <Icon name={l.icon} className="h-4 w-4" /> {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

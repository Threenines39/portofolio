"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { Icon } from "@/components/ui/Icon";

/** Navbar kapsul mengambang: sembunyi saat scroll turun, muncul lagi saat scroll naik. */
export function FloatingNavbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Scroll-spy: tandai section yang sedang melewati garis tengah layar.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    // Kembali ke "tanpa penanda" saat berada di hero.
    const hero = document.getElementById("top");
    const heroObserver = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(null), {
      rootMargin: "-50% 0px -50% 0px",
    });
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y > prev && y > 120) {
      setHidden(true);
      setOpen(false);
    } else if (y < prev - 4 || y < 120) {
      setHidden(false);
    }
  });

  return (
    <motion.header
      data-navbar-visible={!hidden}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -110 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-surface/90 px-3 py-2 shadow-[0_10px_40px_-10px_rgba(46,2,73,0.5)] backdrop-blur-md">
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "location" : undefined}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.8rem] text-slate-300 transition hover:bg-white/10 hover:text-white aria-[current]:bg-white/15 aria-[current]:text-white lg:px-3"
              >
                <Icon name={l.icon} className="hidden h-3.5 w-3.5 lg:block" />
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="grid h-9 w-9 place-items-center rounded-full text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="flex items-center gap-2">
          {profile.available && (
            <span className="flex items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 font-mono text-[0.62rem] font-semibold tracking-widest text-emerald">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
              </span>
              AVAILABLE
            </span>
          )}
          <a
            href="#contact"
            className="flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-wider text-plum transition hover:bg-violet hover:text-white"
          >
            {profile.navCta} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-surface/95 p-2 backdrop-blur-md md:hidden"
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
    </motion.header>
  );
}

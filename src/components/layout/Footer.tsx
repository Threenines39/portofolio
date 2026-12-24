import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="section-shell flex flex-wrap items-center justify-between gap-5 py-8">
        <div>
          <p className="font-bold tracking-tight">© {new Date().getFullYear()} {profile.name}</p>
          <p className="mt-1 font-mono text-xs leading-relaxed text-slate-300">
            {profile.role} · {profile.location}
          </p>
        </div>
        <a
          href="#top"
          className="group flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 font-mono text-xs transition-colors hover:bg-white/10"
        >
          Back to top <ArrowUp className="size-4 transition-transform motion-safe:group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}

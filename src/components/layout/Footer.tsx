import { ArrowUp, Heart } from "lucide-react";
import { builtWith, profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-footer text-slate-400">
      <div className="section-shell py-10 md:py-12">
        <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_1.75fr_auto]">
          <div>
            <p className="text-lg font-bold tracking-tight text-white">{profile.name}</p>
            <p className="mt-1 font-mono text-xs leading-relaxed">
              {profile.role} · {profile.universityShort} · {profile.location.split(",")[0]}
            </p>
          </div>
          <div className="sm:col-span-2 lg:col-span-1 lg:text-center">
            <p className="eyebrow text-[0.675rem] text-violet-300">Built With</p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2 lg:justify-center">
              {builtWith.map((b) => (
                <li key={b} className="font-mono text-[0.7rem] text-slate-300">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <a
            href="#top"
            className="group flex min-h-11 items-center gap-2 justify-self-start rounded-full border border-white/20 px-4 font-mono text-xs text-white transition-colors hover:bg-white/10 sm:col-start-2 sm:row-start-1 sm:justify-self-end lg:col-start-3"
          >
            Back to top <ArrowUp className="size-4 transition-transform motion-safe:group-hover:-translate-y-0.5" />
          </a>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-xs leading-relaxed md:flex-row md:justify-between">
          <p>
            Designed &amp; Developed by <span className="text-slate-200">{profile.name}</span> · {new Date().getFullYear()}
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3" /> in {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

import { ArrowUp, Heart } from "lucide-react";
import { builtWith, profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-footer text-slate-400">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-12">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          <div>
            <p className="font-bold text-white">{profile.name}</p>
            <p className="mt-1 font-mono text-[0.7rem]">
              {profile.role} · {profile.universityShort} · {profile.location.split(",")[0]}
            </p>
          </div>
          <div className="text-center">
            <p className="eyebrow text-[0.6rem] text-slate-500">Built With</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {builtWith.map((b) => (
                <li key={b} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[0.65rem] text-slate-300">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <a
            href="#top"
            className="flex items-center gap-1 justify-self-start font-mono text-xs transition hover:text-white md:justify-self-end"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[0.68rem] md:flex-row md:justify-between">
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

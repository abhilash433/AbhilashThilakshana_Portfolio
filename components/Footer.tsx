import { ArrowUp, Github } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080B13]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="font-mono text-xs text-slate-400">
          &copy; {currentYear} {PERSONAL_INFO.fullName}. Built with Next.js &amp;
          Tailwind CSS.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-colors hover:text-cyan-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#about"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

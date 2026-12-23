import Image from "next/image";
import {
  ArrowDownRight,
  Download,
  Github,
  Mail,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-16 sm:py-24 lg:py-28"
    >
      <div className="flex flex-col-reverse items-start justify-between gap-10 lg:flex-row lg:items-center lg:gap-14">
        <div className="max-w-2xl flex-1">
        {/* Status badge */}
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3.5 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          <span className="font-mono text-xs font-medium tracking-wide text-cyan-200">
            {PERSONAL_INFO.availability}
          </span>
        </div>

        {/* Name & Role */}
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {PERSONAL_INFO.fullName}
        </h1>
        <p className="mt-3 font-mono text-lg font-medium text-cyan-400 sm:text-xl">
          {PERSONAL_INFO.role}
        </p>

        {/* Short 2-sentence bio */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed">
          {PERSONAL_INFO.bio}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_32px_rgba(34,211,238,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <span>View Projects</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Social icon links */}
        <div className="mt-10 flex items-center gap-3">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-slate-300 backdrop-blur-md transition-all hover:border-cyan-400/40 hover:bg-white/[0.07] hover:text-white"
          >
            <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span className="font-mono text-xs">GitHub</span>
          </a>

          <a
            href="#contact"
            aria-label="Go to contact section"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-slate-300 backdrop-blur-md transition-all hover:border-cyan-400/40 hover:bg-white/[0.07] hover:text-white"
          >
            <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span className="font-mono text-xs">Email</span>
          </a>
        </div>
        </div>

        {/* Profile Portrait */}
        <div className="relative shrink-0 self-start lg:self-center">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-400/25 via-sky-400/10 to-emerald-400/20 blur-2xl"
          />
          <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-cyan-400/40 bg-slate-900 p-1.5 shadow-[0_0_45px_-12px_rgba(34,211,238,0.45)] backdrop-blur-md sm:h-44 sm:w-44 lg:h-64 lg:w-64">
            <div className="relative h-full w-full overflow-hidden rounded-full border border-white/15">
              <Image
                src={PERSONAL_INFO.avatar}
                alt={PERSONAL_INFO.avatarAlt}
                fill
                priority
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 256px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

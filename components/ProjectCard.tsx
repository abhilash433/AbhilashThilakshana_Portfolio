"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Code2,
  Cpu,
  Gamepad2,
  Globe,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  const isGameDev = project.badge === "Game Dev";
  const isAiStack = project.badge === "AI & Full-Stack";
  const showFallback = !project.thumbnail || imageError;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.05] hover:shadow-[0_16px_40px_-20px_rgba(34,211,238,0.25)]">
      {/* 16:9 Thumbnail / GIF Preview Container */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-slate-950">
        {showFallback ? (
          <div className="bg-grid-subtle flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-[#0B0F19] to-cyan-950/40 p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              {isGameDev ? (
                <Gamepad2 className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Globe className="h-6 w-6" aria-hidden="true" />
              )}
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
              {project.title} Preview
            </p>
          </div>
        ) : (
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImageError(true)}
          />
        )}

        {/* Category badge & optional status pill */}
        <div className="absolute inset-x-3.5 top-3.5 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${
              isGameDev
                ? "border-cyan-400/35 bg-[#0B0F19]/80 text-cyan-300"
                : isAiStack
                  ? "border-sky-400/35 bg-[#0B0F19]/80 text-sky-300"
                  : "border-emerald-400/35 bg-[#0B0F19]/80 text-emerald-300"
            }`}
          >
            {isGameDev ? (
              <Gamepad2 className="h-3 w-3" aria-hidden="true" />
            ) : isAiStack ? (
              <Cpu className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Globe className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{project.badge}</span>
          </span>

          {project.status && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-[#0B0F19]/85 px-3 py-1 font-mono text-[11px] font-medium text-amber-300 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
              </span>
              <span>{project.status}</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
          {project.period}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-cyan-300">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {project.summary}
        </p>

        {/* Tech stack pills */}
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/10 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-cyan-200/90"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Action link */}
        <div className="mt-auto pt-6">
          <div className="flex items-center border-t border-white/10 pt-5">
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-200 ring-1 ring-inset ring-cyan-400/30 transition-all hover:bg-cyan-400/25 hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

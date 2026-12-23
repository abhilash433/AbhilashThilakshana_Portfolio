"use client";

import { useState } from "react";
import { Code2, Cpu, Gamepad2, Globe } from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterCategory,
} from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const filteredAdditional =
    activeFilter === "All"
      ? ADDITIONAL_PROJECTS
      : ADDITIONAL_PROJECTS.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-400">
            01 // Featured Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Selected game systems, engine prototypes, and full-stack web
            applications built with a focus on performance and clean
            architecture.
          </p>
        </div>

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-1.5 self-start rounded-xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md md:self-auto"
        >
          {PROJECT_FILTERS.map((category) => {
            const isActive = activeFilter === category;
            const count =
              category === "All"
                ? PROJECTS.length + ADDITIONAL_PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length +
                  ADDITIONAL_PROJECTS.filter((p) => p.category === category)
                    .length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                  isActive
                    ? "bg-cyan-400 text-slate-950 font-semibold shadow-sm"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive
                      ? "bg-slate-950/15 text-slate-950"
                      : "bg-white/[0.06] text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive 2-column project grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Additional & In-Development Projects */}
      {filteredAdditional.length > 0 && (
        <div
          className={`mt-6 grid grid-cols-1 gap-6 ${
            filteredAdditional.length >= 3
              ? "md:grid-cols-2 lg:grid-cols-3"
              : filteredAdditional.length === 2
                ? "md:grid-cols-2"
                : ""
          }`}
        >
          {filteredAdditional.map((item) => {
            const isGameDev = item.badge === "Game Dev";
            const isAiStack = item.badge === "AI & Full-Stack";

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-md transition-colors hover:border-cyan-400/35"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isGameDev
                          ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                          : isAiStack
                            ? "border-sky-400/30 bg-sky-400/10 text-sky-300"
                            : "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                      }`}
                    >
                      {isGameDev ? (
                        <Gamepad2 className="h-3 w-3" aria-hidden="true" />
                      ) : isAiStack ? (
                        <Cpu className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Globe className="h-3 w-3" aria-hidden="true" />
                      )}
                      {item.badge}
                    </span>

                    {item.status && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
                        </span>
                        {item.status}
                      </span>
                    )}

                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/10 bg-slate-900/80 px-2.5 py-0.5 font-mono text-xs text-cyan-200/90"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {item.sourceUrl && (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-200 ring-1 ring-inset ring-cyan-400/30 transition-all hover:bg-cyan-400/25 hover:text-white"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

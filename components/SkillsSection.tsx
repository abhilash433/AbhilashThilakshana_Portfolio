import { Cpu, Gamepad2, Globe, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillIconKey } from "@/data/portfolio";

const ICON_MAP: Record<SkillIconKey, React.ComponentType<{ className?: string }>> = {
  gamepad: Gamepad2,
  cpu: Cpu,
  globe: Globe,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24"
    >
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-400">
          02 // Technical Stack
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Technical Skills
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Core engines, languages, frameworks, and delivery tools I use to ship
          interactive games and production web software.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = ICON_MAP[category.icon];
          return (
            <div
              key={category.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-cyan-400/35 hover:bg-white/[0.045]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <ul
                aria-label={`${category.title} skills`}
                className="mt-5 flex flex-wrap gap-2"
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-white/10 bg-slate-900/75 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

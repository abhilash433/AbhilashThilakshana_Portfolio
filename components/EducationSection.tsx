import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24"
    >
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-400">
          03 // Education &amp; Background
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Education &amp; Coursework
        </h2>
      </div>

      {/* Timeline container */}
      <div className="relative mt-10 space-y-6 pl-7 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-white/15 before:to-transparent sm:pl-9">
        {EDUCATION.map((item) => (
          <article
            key={item.id}
            className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-cyan-400/35 sm:p-7"
          >
            {/* Timeline marker */}
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/60 bg-[#0B0F19] shadow-[0_0_12px_rgba(34,211,238,0.5)] sm:-left-[37px]"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
            </span>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-cyan-400">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium uppercase tracking-wider">
                    {item.level}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                  {item.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-slate-200">
                  {item.institution}
                </p>
              </div>

              <div className="flex flex-col items-start gap-1.5 sm:items-end">
                {item.honours && (
                  <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                    {item.honours}
                  </span>
                )}
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {item.summary}
            </p>

            {/* Key coursework */}
            {item.highlights.length > 0 && (
              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Relevant Coursework
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.highlights.map((course) => (
                    <li
                      key={course}
                      className="rounded-md border border-white/10 bg-slate-900/75 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}

        {/* Certifications & Continuous Learning card */}
        {CERTIFICATIONS.length > 0 && (
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-md sm:p-7">
            <span
              aria-hidden="true"
              className="absolute -left-[27px] top-7 h-4 w-4 rounded-full border border-white/25 bg-[#0B0F19] sm:-left-[35px]"
            />

            <div className="flex items-center gap-2 text-cyan-400">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs font-medium uppercase tracking-wider">
                Certifications &amp; Additional Coursework
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-white/10 bg-slate-900/50 p-4 transition-colors hover:border-cyan-400/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm font-semibold text-white">
                      {cert.title}
                    </h4>
                    <span className="shrink-0 font-mono text-xs text-cyan-300">
                      {cert.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

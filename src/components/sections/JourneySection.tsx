import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function JourneySection() {
  return (
    <section id="journey" className="section-shell">
      <div className="mb-8 max-w-2xl">
        <span className="badge-pill mb-3">Timeline</span>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Experience, Certifications &amp; <span className="text-gradient">Education</span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Experience & Certifications */}
        <div className="glass-card p-6 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/15 text-cyan-300">
              <Briefcase className="h-5 w-5" />
            </span>
            <h3 className="font-display text-xl font-semibold text-white">
              Internship &amp; Certifications
            </h3>
          </div>

          <div className="space-y-5 border-l border-cyan-400/30 pl-5">
            {portfolioData.experience.map((exp) => (
              <article key={`${exp.organization}-${exp.period}`} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-neon" />
                <p className="font-mono text-xs text-cyan-300">{exp.period}</p>
                <h4 className="mt-1 font-display text-lg font-semibold text-white">
                  {exp.role} — {exp.organization}, {exp.location}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{exp.description}</p>
              </article>
            ))}

            {portfolioData.certifications.map((cert) => (
              <article key={cert} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-purple-400" />
                <div className="flex items-center gap-2 font-mono text-xs text-purple-300">
                  <Award className="h-3.5 w-3.5" />
                  <span>Certification</span>
                </div>
                <h4 className="mt-1 font-display text-base font-semibold text-white">{cert}</h4>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="glass-card-violet p-6 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
              <GraduationCap className="h-5 w-5" />
            </span>
            <h3 className="font-display text-xl font-semibold text-white">Education</h3>
          </div>

          <div className="space-y-5 border-l border-purple-400/30 pl-5">
            {portfolioData.education.map((edu) => (
              <article key={`${edu.degree}-${edu.period}`} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-purple-400" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs text-purple-300">{edu.period}</p>
                  {edu.score && (
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-200">
                      {edu.score}
                    </span>
                  )}
                </div>
                <h4 className="mt-1 font-display text-lg font-semibold text-white">
                  {edu.degree}
                </h4>
                <p className="mt-1 text-sm text-slate-300">{edu.institution}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

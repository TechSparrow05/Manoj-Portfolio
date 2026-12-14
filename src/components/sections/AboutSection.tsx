import { MapPin, Mail, User, Target, Linkedin, Github } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function AboutSection() {
  const { name, location, email, githubUrl, githubUsername, linkedinUrl, linkedinLabel, about, careerObjective, photoUrl } =
    portfolioData.profile;

  return (
    <section id="about" className="section-shell">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:col-start-1">
          <div className="glass-card overflow-hidden p-3 sm:p-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-purple-400/30 bg-[#070414]">
              <img
                src={photoUrl}
                alt={`${name} developer badge poster`}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 sm:p-8 lg:col-span-7">
          <span className="badge-pill mb-4">
            <User className="h-3.5 w-3.5" />
            About Me
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Build a Secure &amp; <span className="text-gradient">Smarter Digital World</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">{about}</p>

          <div className="mt-5 rounded-xl border border-purple-400/25 bg-purple-500/10 p-4">
            <div className="mb-1.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-purple-300">
              <Target className="h-3.5 w-3.5" />
              <span>Career Objective</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">{careerObjective}</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="text-sm text-slate-200">{location}</span>
            </div>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-cyan-400/40"
            >
              <Mail className="h-4 w-4 shrink-0 text-purple-400" />
              <span className="truncate text-sm text-slate-200">{email}</span>
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-cyan-400/40"
            >
              <Linkedin className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="truncate text-sm text-slate-200">{linkedinLabel}</span>
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-purple-400/40"
            >
              <Github className="h-4 w-4 shrink-0 text-purple-400" />
              <span className="truncate text-sm text-slate-200">github.com/{githubUsername}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

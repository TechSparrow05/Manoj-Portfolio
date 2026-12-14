import { ArrowDown, Mail, Download, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

interface HeroSectionProps {
  onExplore: () => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  const { name, tagline, headline, about, location, githubUrl, linkedinUrl, resumeUrl, resumeFileName } =
    portfolioData.profile;

  return (
    <section id="hero" className="section-shell min-h-screen pt-24">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="glass-card p-6 sm:p-8 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="badge-pill">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              {location}
            </span>
            <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-[11px] tracking-widest text-purple-200">
              {tagline}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{name}</span>
          </h1>

          <p className="mt-4 font-display text-lg font-medium text-cyan-200/90 sm:text-xl">
            {headline}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {about}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-neon transition hover:brightness-110"
            >
              <span>Explore Portfolio</span>
              <ArrowDown className="h-4 w-4" />
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>

            <a
              href={resumeUrl}
              download={resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-purple-400/40 hover:bg-purple-500/15"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              <Linkedin className="h-4 w-4 text-cyan-300" />
              <span>LinkedIn</span>
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-purple-400/45 hover:bg-purple-500/15 hover:text-purple-200"
            >
              <Github className="h-4 w-4 text-purple-300" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

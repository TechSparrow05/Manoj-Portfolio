import { Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function Footer() {
  const { name, location, githubUrl, linkedinUrl } = portfolioData.profile;

  return (
    <footer className="relative z-10 border-t border-cyan-400/15 bg-[#050816]/80 py-8 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-10">
        <p>
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-cyan-300"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-purple-300"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        <p className="font-mono text-slate-500">{location}</p>
      </div>
    </footer>
  );
}

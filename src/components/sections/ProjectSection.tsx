import { ShieldAlert, MapPin, BellRing, Cpu, Github, ExternalLink, Lock, Globe } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function ProjectSection() {
  const { githubUrl, githubUsername } = portfolioData.profile;

  return (
    <section id="project" className="section-shell">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="badge-pill mb-3">Featured Work</span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Projects &amp; <span className="text-gradient">GitHub Logs</span>
          </h2>
        </div>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 font-mono text-xs font-medium text-cyan-200 transition hover:bg-cyan-400/20"
        >
          <Github className="h-4 w-4" />
          <span>github.com/{githubUsername}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Featured Project Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {portfolioData.projects.map((proj, pIdx) => (
          <article
            key={proj.title}
            className={`flex flex-col justify-between p-6 sm:p-7 ${
              pIdx % 2 === 0 ? 'glass-card-violet' : 'glass-card'
            }`}
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="badge-pill">
                  {pIdx === 2 ? (
                    <ShieldAlert className="h-3.5 w-3.5" />
                  ) : (
                    <Cpu className="h-3.5 w-3.5" />
                  )}
                  {proj.badge}
                </span>
                {proj.updated && (
                  <span className="font-mono text-[11px] text-slate-400">{proj.updated}</span>
                )}
              </div>

              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {proj.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {proj.description}
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {proj.highlights.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-3 py-2.5"
                  >
                    {idx % 2 === 0 ? (
                      <BellRing className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-purple-300" />
                    )}
                    <span className="text-xs font-medium text-slate-100">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {proj.repoUrl && (
              <div className="mt-5 border-t border-white/10 pt-4">
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300 transition hover:text-cyan-200"
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Additional GitHub Repository Logs */}
      <div className="mt-8 glass-card p-6 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Github className="h-5 w-5 text-cyan-300" />
            <h3 className="font-display text-lg font-semibold text-white">
              More Repositories on GitHub ({githubUsername})
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-400">
            {portfolioData.repoLogs.length} repositories logged
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.repoLogs.map((repo) => (
            <div
              key={repo.name}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-400/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {repo.visibility === 'Public' ? (
                      <Globe className="h-3 w-3 text-cyan-300" />
                    ) : (
                      <Lock className="h-3 w-3 text-purple-300" />
                    )}
                    {repo.visibility}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{repo.updated}</span>
                </div>

                <h4 className="mt-2 truncate font-display text-sm font-semibold text-white" title={repo.name}>
                  {repo.name}
                </h4>

                {repo.description && (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {repo.description}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                <span className="font-mono text-[11px] text-cyan-300">{repo.language}</span>
                {repo.url && (
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${repo.name} on GitHub`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300 hover:text-cyan-200"
                  >
                    <span>Repo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

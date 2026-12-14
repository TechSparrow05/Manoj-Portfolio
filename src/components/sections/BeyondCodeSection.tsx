import { Trophy, Sparkles, Languages } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function BeyondCodeSection() {
  const iconMap = {
    Sports: Trophy,
    Hobbies: Sparkles,
    Languages: Languages,
  };

  return (
    <section id="beyond" className="section-shell">
      <div className="mb-8 max-w-2xl">
        <span className="badge-pill mb-3">More About Me</span>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Beyond <span className="text-gradient">Code</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {portfolioData.beyondCode.map((group) => {
          const Icon = iconMap[group.category];
          return (
            <div key={group.category} className="glass-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/15 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {group.category}
                </h3>
              </div>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-200"
                  >
                    {item}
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

import { useState } from 'react';
import { Code2, Users, Compass, Cpu, Sparkles } from 'lucide-react';
import { InteractiveSkillItem, portfolioData } from '../../data/portfolio';

type FilterTab = 'All' | 'Technical' | 'Areas of Interest' | 'Professional';

const FILTER_TABS: FilterTab[] = ['All', 'Technical', 'Areas of Interest', 'Professional'];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [activeSkill, setActiveSkill] = useState<InteractiveSkillItem>(
    portfolioData.interactiveSkills[0]
  );

  const visibleKeys =
    activeTab === 'All'
      ? portfolioData.interactiveSkills
      : portfolioData.interactiveSkills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="section-shell">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="badge-pill mb-3">
            <Cpu className="h-3.5 w-3.5" />
            Interactive Tech Matrix
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Skills &amp; <span className="text-gradient">Areas of Interest</span>
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Hover or tap any 3D keycap below to inspect my technical stack, focus areas, and core strengths.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveTab(tab);
                  const first =
                    tab === 'All'
                      ? portfolioData.interactiveSkills[0]
                      : portfolioData.interactiveSkills.find((s) => s.category === tab);
                  if (first) setActiveSkill(first);
                }}
                className={`rounded-xl border px-3.5 py-2 font-mono text-xs transition ${
                  selected
                    ? 'border-cyan-400/50 bg-cyan-400/20 text-cyan-200 shadow-neon'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-purple-400/40 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 3D Mechanical Keyboard + Live Skill HUD */}
      <div className="glass-card mb-8 p-5 sm:p-8">
        {/* Live Skill Inspector HUD */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-purple-400/30 bg-[#070b1f]/90 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-purple-500/25 font-mono text-base font-bold text-cyan-200 shadow-neon">
              {activeSkill.shortCode}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-purple-200">
                  {activeSkill.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300">
                  <Sparkles className="h-3 w-3" />
                  Active Keycap
                </span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {activeSkill.name}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{activeSkill.description}</p>
            </div>
          </div>
        </div>

        {/* 3D Keycap Grid (Inverted-Pyramid / Mechanical Deck feel) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          {visibleKeys.map((skill) => {
            const isSelected = activeSkill.name === skill.name;
            const isTech = skill.category === 'Technical';
            const isInterest = skill.category === 'Areas of Interest';

            return (
              <button
                key={skill.name}
                type="button"
                onMouseEnter={() => setActiveSkill(skill)}
                onFocus={() => setActiveSkill(skill)}
                onClick={() => setActiveSkill(skill)}
                className={`group relative flex min-w-[92px] flex-col items-center justify-center rounded-2xl border px-3.5 py-3 transition-all duration-200 focus:outline-none sm:min-w-[108px] ${
                  isSelected
                    ? 'translate-y-1 border-cyan-300 bg-gradient-to-b from-cyan-400/25 to-purple-500/25 shadow-neon'
                    : isTech
                      ? 'border-cyan-400/30 bg-[#0d1533] shadow-[0_6px_0_rgba(14,116,144,0.45)] hover:-translate-y-1 hover:border-cyan-300/70'
                      : isInterest
                        ? 'border-purple-400/35 bg-[#161033] shadow-[0_6px_0_rgba(126,34,206,0.45)] hover:-translate-y-1 hover:border-purple-300/70'
                        : 'border-sky-400/30 bg-[#0e172f] shadow-[0_6px_0_rgba(56,189,248,0.3)] hover:-translate-y-1 hover:border-sky-300/70'
                }`}
              >
                <span className="font-mono text-sm font-bold tracking-wider text-cyan-200 group-hover:text-white">
                  {skill.shortCode}
                </span>
                <span className="mt-1 max-w-[96px] truncate text-[11px] font-medium text-slate-300 group-hover:text-white">
                  {skill.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Structured Category Cards (Accessible Overview) */}
      <div className="grid gap-6 lg:grid-cols-3">
        {portfolioData.skills.map((group) => {
          const isTech = group.category === 'Technical';
          const isInterest = group.category === 'Areas of Interest';
          return (
            <div
              key={group.category}
              className={isTech ? 'glass-card p-6 sm:p-7' : 'glass-card-violet p-6 sm:p-7'}
            >
              <div className="mb-5 flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                    isTech
                      ? 'border-cyan-400/30 bg-cyan-400/15 text-cyan-300'
                      : 'border-purple-400/30 bg-purple-500/15 text-purple-300'
                  }`}
                >
                  {isTech ? (
                    <Code2 className="h-5 w-5" />
                  ) : isInterest ? (
                    <Compass className="h-5 w-5" />
                  ) : (
                    <Users className="h-5 w-5" />
                  )}
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  {group.category === 'Areas of Interest'
                    ? 'Areas of Interest'
                    : `${group.category} Skills`}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium sm:text-sm ${
                      isTech
                        ? 'border-cyan-400/25 bg-cyan-400/10 text-cyan-100'
                        : 'border-purple-400/25 bg-purple-500/10 text-purple-100'
                    }`}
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

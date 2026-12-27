import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/businessPlanData';

interface RoadmapSectionProps {
  lang: Language;
  content: LocalizedContent;
}

const STORAGE_KEY = 'amxprop_roadmap_checked_v1';

export default function RoadmapSection({
  content,
}: RoadmapSectionProps) {
  const ch5 = content.chapter5;
  const [activePhase, setActivePhase] = useState<'all' | 'phase-1' | 'phase-2' | 'phase-3'>('all');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [checkedIds]);

  const totalCount = useMemo(
    () => ch5.phases.reduce((sum, p) => sum + p.deliverables.length, 0),
    [ch5.phases]
  );

  const completedCount = checkedIds.length;
  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visiblePhases =
    activePhase === 'all'
      ? ch5.phases
      : ch5.phases.filter((p) => p.id === activePhase);

  return (
    <section
      id="roadmap"
      className="border-b border-[#e4e2da] bg-[#f3f2ed]/45 py-12 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#141412]">
          <div className="max-w-[64ch]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#14532d]">
              {ch5.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#141412]">
              {ch5.title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#52504a]">
              {ch5.subtitle}
            </p>
          </div>

          <div className="w-full lg:w-72 shrink-0 bg-[#fbfbf9] border border-[#e4e2da] p-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-medium text-[#141412]">{ch5.progressLabel}</span>
              <span dir="ltr" className="font-mono text-[#14532d] tabular-nums font-medium">
                {completedCount}/{totalCount} ({completionPct}%)
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full bg-[#e4e2da] overflow-hidden">
              <div
                className="h-full bg-[#14532d] transition-[width] duration-200"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-[12px] font-medium text-[#6b6860] hover:text-[#141412] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{ch5.resetBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Phase Filter Tabs (mobile-scrollable / wrapping, >=44px tap height) */}
        <div
          role="tablist"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activePhase === 'all'}
            onClick={() => setActivePhase('all')}
            className={`min-h-[44px] px-4 text-[13px] font-medium border transition-colors cursor-pointer ${
              activePhase === 'all'
                ? 'border-[#14532d] bg-[#14532d] text-[#fbfbf9]'
                : 'border-[#d4d1c7] bg-[#fbfbf9] text-[#52504a] hover:text-[#141412]'
            }`}
          >
            {ch5.allPhasesLabel}
          </button>
          {ch5.phases.map((phase) => (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={activePhase === phase.id}
              onClick={() => setActivePhase(phase.id)}
              className={`min-h-[44px] px-4 text-[13px] font-medium border transition-colors cursor-pointer ${
                activePhase === phase.id
                  ? 'border-[#14532d] bg-[#14532d] text-[#fbfbf9]'
                  : 'border-[#d4d1c7] bg-[#fbfbf9] text-[#52504a] hover:text-[#141412]'
              }`}
            >
              {phase.phaseNumber} · {phase.shortLabel}
            </button>
          ))}
        </div>

        {/* Phase Cards */}
        <div className="mt-6 md:mt-8 space-y-6">
          {visiblePhases.map((phase) => {
            const phaseDone = phase.deliverables.filter((d) =>
              checkedIds.includes(d.id)
            ).length;
            return (
              <div
                key={phase.id}
                className="border border-[#e4e2da] bg-[#fbfbf9] p-5 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#e4e2da]">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#14532d]">
                      {phase.phaseNumber} · {phase.timeframe}
                    </p>
                    <h3 className="mt-1 font-serif text-[22px] md:text-[26px] font-medium text-[#141412]">
                      {phase.title}
                    </h3>
                    <p className="mt-2 max-w-[68ch] text-[14px] leading-[1.6] text-[#52504a]">
                      {phase.summary}
                    </p>
                  </div>
                  <div className="md:text-end shrink-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                      {ch5.kpiLabel}
                    </p>
                    <p className="mt-1 max-w-[30ch] text-[13px] font-medium text-[#141412]">
                      {phase.primaryKpi}
                    </p>
                    <p dir="ltr" className="mt-2 font-mono text-[12px] text-[#14532d] tabular-nums">
                      {phaseDone}/{phase.deliverables.length}
                    </p>
                  </div>
                </div>

                {/* Large touch-friendly checklist rows */}
                <ul className="divide-y divide-[#e4e2da]">
                  {phase.deliverables.map((item) => {
                    const checked = checkedIds.includes(item.id);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-pressed={checked}
                          className="w-full min-h-[52px] py-3.5 flex items-start gap-3.5 text-start transition-colors hover:bg-[#f3f2ed]/60 active:bg-[#f3f2ed] cursor-pointer"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                              checked
                                ? 'border-[#14532d] bg-[#14532d] text-[#fbfbf9]'
                                : 'border-[#b9b6ac] bg-[#fbfbf9]'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span
                              className={`block text-[14px] md:text-[14.5px] leading-[1.55] ${
                                checked
                                  ? 'line-through text-[#6b6860]'
                                  : 'text-[#141412]'
                              }`}
                            >
                              {item.text}
                            </span>
                            <span className="mt-1 inline-flex items-center gap-2 text-[12px] text-[#6b6860]">
                              <span className="font-mono" dir="ltr">
                                {item.week}
                              </span>
                              <span>·</span>
                              <span className="font-medium text-[#172554]">
                                {item.owner}
                              </span>
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

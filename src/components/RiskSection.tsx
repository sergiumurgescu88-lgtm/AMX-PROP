import { ShieldCheck } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/businessPlanData';

interface RiskSectionProps {
  lang: Language;
  content: LocalizedContent;
}

export default function RiskSection({ content }: RiskSectionProps) {
  const ch6 = content.chapter6;

  const severityStyles = (severity: 'Low' | 'Medium' | 'High') => {
    switch (severity) {
      case 'Low':
        return 'text-[#14532d] border-[#14532d]/35 bg-[#14532d]/[0.06]';
      case 'Medium':
        return 'text-[#854d0e] border-[#854d0e]/35 bg-[#854d0e]/[0.06]';
      case 'High':
        return 'text-[#8b2635] border-[#8b2635]/35 bg-[#8b2635]/[0.06]';
    }
  };

  return (
    <section
      id="risks"
      className="bg-[#fbfbf9] py-12 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[74ch]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#14532d]">
            {ch6.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#141412]">
            {ch6.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.68] text-[#52504a]">
            {ch6.subtitle}
          </p>
        </div>

        {/* Classic vs White-Label Comparison */}
        <div className="mt-10 md:mt-12">
          <div className="flex items-center gap-2 pb-4 border-b border-[#141412]">
            <ShieldCheck className="h-5 w-5 text-[#14532d] shrink-0" strokeWidth={1.75} />
            <h3 className="font-serif text-[21px] md:text-[25px] font-medium text-[#141412]">
              {ch6.compareTitle}
            </h3>
          </div>

          {/* Mobile Stacked Cards (< md) */}
          <div className="md:hidden divide-y divide-[#e4e2da] border-b border-[#e4e2da]">
            {ch6.whiteLabelComparison.map((row) => (
              <div key={row.criterion} className="py-4 space-y-2">
                <p className="font-medium text-[14.5px] text-[#141412]">
                  {row.criterion}
                </p>
                <div className="grid grid-cols-2 gap-3 text-[13px]">
                  <div className="bg-[#f3f2ed] border border-[#e4e2da] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6b6860]">
                      {ch6.compareHeaders.classic}
                    </p>
                    <p className="mt-1 text-[#52504a]">{row.classic}</p>
                  </div>
                  <div className="bg-[#14532d]/[0.05] border border-[#14532d]/20 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#14532d]">
                      {ch6.compareHeaders.amx}
                    </p>
                    <p className="mt-1 font-medium text-[#141412]">{row.amx}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#e4e2da] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  <th className="py-3.5 pe-4 text-start w-[34%]">{ch6.compareHeaders.criterion}</th>
                  <th className="py-3.5 pe-4 text-start w-[33%]">{ch6.compareHeaders.classic}</th>
                  <th className="py-3.5 text-start w-[33%]">{ch6.compareHeaders.amx}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2da] text-[14px]">
                {ch6.whiteLabelComparison.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-4 pe-4 font-medium text-[#141412]">{row.criterion}</td>
                    <td className="py-4 pe-4 text-[#6b6860]">{row.classic}</td>
                    <td className="py-4 font-medium text-[#14532d]">{row.amx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6-Vector Risk Register */}
        <div className="mt-12 md:mt-16">
          <h3 className="font-serif text-[21px] md:text-[25px] font-medium text-[#141412] pb-4 border-b border-[#141412]">
            {ch6.registerTitle}
          </h3>

          {/* Mobile Stacked Risk Cards (< md) */}
          <div className="md:hidden divide-y divide-[#e4e2da] border-b border-[#e4e2da]">
            {ch6.risks.map((risk) => (
              <div key={risk.id} className="py-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-serif text-[18px] font-medium leading-snug text-[#141412]">
                    {risk.vector}
                  </p>
                  <span
                    className={`shrink-0 border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${severityStyles(
                      risk.severity
                    )}`}
                  >
                    {risk.severityLabel}
                  </span>
                </div>
                <p className="text-[13px] text-[#6b6860] leading-[1.55]">
                  <span className="font-semibold text-[#52504a]">
                    {ch6.registerHeaders.classic}:{' '}
                  </span>
                  {risk.classicExposure}
                </p>
                <p className="text-[13.5px] text-[#141412] leading-[1.55]">
                  <span className="font-semibold text-[#14532d]">
                    {ch6.registerHeaders.mitigation}:{' '}
                  </span>
                  {risk.mitigation}
                </p>
                <p className="text-[12px] text-[#172554] font-medium">
                  {ch6.registerHeaders.owner}: {risk.owner}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Risk Register Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#e4e2da] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  <th className="py-3.5 pe-4 text-start w-[21%]">{ch6.registerHeaders.vector}</th>
                  <th className="py-3.5 pe-4 text-start w-[10%]">{ch6.registerHeaders.severity}</th>
                  <th className="py-3.5 pe-4 text-start w-[26%]">{ch6.registerHeaders.classic}</th>
                  <th className="py-3.5 pe-4 text-start w-[31%]">{ch6.registerHeaders.mitigation}</th>
                  <th className="py-3.5 text-start w-[12%]">{ch6.registerHeaders.owner}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2da] text-[13.5px] leading-[1.58]">
                {ch6.risks.map((risk) => (
                  <tr key={risk.id} className="align-top">
                    <td className="py-4 pe-4 font-medium text-[#141412]">
                      {risk.vector}
                    </td>
                    <td className="py-4 pe-4">
                      <span
                        className={`inline-block border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${severityStyles(
                          risk.severity
                        )}`}
                      >
                        {risk.severityLabel}
                      </span>
                    </td>
                    <td className="py-4 pe-4 text-[#6b6860]">
                      {risk.classicExposure}
                    </td>
                    <td className="py-4 pe-4 text-[#141412]">
                      {risk.mitigation}
                    </td>
                    <td className="py-4 font-medium text-[#172554]">
                      {risk.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

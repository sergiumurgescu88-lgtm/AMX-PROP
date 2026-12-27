import { Check, Minus } from 'lucide-react';
import {
  EDITORIAL_TRADING_IMAGE,
  type Language,
  type LocalizedContent,
} from '../data/businessPlanData';

interface MarketingSectionProps {
  lang: Language;
  content: LocalizedContent;
}

export default function MarketingSection({
  content,
}: MarketingSectionProps) {
  const ch4 = content.chapter4;

  return (
    <section
      id="marketing"
      className="border-b border-[#e4e2da] bg-[#fbfbf9] py-12 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#14532d]">
              {ch4.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#141412]">
              {ch4.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#52504a]">
              {ch4.p1}
            </p>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#141412]">
              {ch4.p2}
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div className="relative overflow-hidden border border-[#e4e2da] bg-[#f3f2ed] aspect-[4/3]">
                <img
                  src={EDITORIAL_TRADING_IMAGE}
                  alt={ch4.fig2Caption}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <figcaption className="mt-2 text-[12px] leading-[1.45] text-[#6b6860]">
                {ch4.fig2Caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Four Editorial Pillars */}
        <div className="mt-12 md:mt-16">
          <h3 className="font-serif text-[22px] md:text-[26px] font-medium text-[#141412] pb-4 border-b border-[#141412]">
            {ch4.pillarsTitle}
          </h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {ch4.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between border border-[#e4e2da] bg-[#f3f2ed]/45 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] text-[#14532d] tabular-nums" dir="ltr">
                      {pillar.index}
                    </span>
                    <span className="text-[11px] font-medium text-[#6b6860]">
                      {pillar.channel}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-serif text-[19px] font-medium leading-snug text-[#141412]">
                    {pillar.title}
                  </h4>
                  <p className="mt-1 text-[12.5px] font-medium text-[#172554]">
                    {pillar.format}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[#52504a]">
                    {pillar.objective}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#e4e2da] text-[12px] text-[#141412]">
                  <span className="text-[#6b6860]">{ch4.cadenceLabel}: </span>
                  <span className="font-medium">{pillar.cadence}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transparency Comparison: Mobile Stacked Cards + Desktop Table */}
        <div className="mt-12 md:mt-16">
          <div className="pb-4 border-b border-[#141412]">
            <h3 className="font-serif text-[22px] md:text-[26px] font-medium text-[#141412]">
              {ch4.transparencyTitle}
            </h3>
            <p className="mt-1 text-[14px] text-[#52504a]">
              {ch4.transparencySubtitle}
            </p>
          </div>

          {/* Mobile Stacked Comparison Cards (< md) */}
          <div className="md:hidden divide-y divide-[#e4e2da] border-b border-[#e4e2da]">
            {ch4.transparencyRows.map((row) => (
              <div key={row.dimension} className="py-5 space-y-2.5">
                <p className="font-serif text-[18px] font-medium text-[#141412]">
                  {row.dimension}
                </p>
                <div className="flex items-start gap-2 text-[13.5px] text-[#6b6860] leading-[1.55]">
                  <Minus className="h-4 w-4 shrink-0 mt-0.5 text-[#8b2635]" />
                  <span>{row.industryProblem}</span>
                </div>
                <div className="flex items-start gap-2 text-[13.5px] text-[#141412] leading-[1.55] bg-[#14532d]/[0.05] p-3 border border-[#14532d]/15">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#14532d]" strokeWidth={2.2} />
                  <span>{row.amxStandard}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Broadsheet Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#e4e2da] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  <th className="py-3.5 pe-4 text-start w-[22%]">{ch4.transHeaders.dim}</th>
                  <th className="py-3.5 pe-4 text-start w-[37%]">{ch4.transHeaders.industry}</th>
                  <th className="py-3.5 text-start w-[41%]">{ch4.transHeaders.amx}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2da] text-[14px] leading-[1.6]">
                {ch4.transparencyRows.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 pe-4 font-medium text-[#141412]">
                      {row.dimension}
                    </td>
                    <td className="py-4 pe-4 text-[#6b6860]">
                      {row.industryProblem}
                    </td>
                    <td className="py-4 text-[#141412]">
                      <div className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 mt-1 text-[#14532d]" strokeWidth={2.2} />
                        <span>{row.amxStandard}</span>
                      </div>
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

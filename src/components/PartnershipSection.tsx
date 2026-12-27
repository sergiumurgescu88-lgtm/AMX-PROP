import { useState } from 'react';
import { Check, Layers, Clock, ArrowRight } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/businessPlanData';

interface PartnershipSectionProps {
  lang: Language;
  content: LocalizedContent;
}

export default function PartnershipSection({
  lang,
  content,
}: PartnershipSectionProps) {
  const ch2 = content.chapter2;
  const [selectedId, setSelectedId] = useState<'andrew' | 'sergiu' | 'adi'>('andrew');

  const activePartner =
    ch2.profiles.find((p) => p.id === selectedId) ?? ch2.profiles[0];

  return (
    <section
      id="partnership"
      className="border-b border-[#e4e2da] bg-[#fbfbf9] py-12 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="max-w-[74ch]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#14532d]">
            {ch2.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#141412]">
            {ch2.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.68] text-[#52504a]">
            {ch2.introPrefix}
            <strong className="font-medium text-[#141412]">{ch2.andrewBold}</strong>
            {ch2.introMid1}
            <strong className="font-medium text-[#141412]">{ch2.sergiuBold}</strong>
            {ch2.introMid2}
            <strong className="font-medium text-[#141412]">{ch2.adiBold}</strong>
            {ch2.introMid3}
            {ch2.introSuffix}
          </p>
        </div>

        {/* Interactive Partner Selector Cards (touch-friendly) */}
        <div
          role="tablist"
          aria-label={ch2.tablistAria}
          className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-3 border border-[#e4e2da] divide-y md:divide-y-0 md:divide-x divide-[#e4e2da]"
        >
          {ch2.profiles.map((partner) => {
            const isSelected = partner.id === activePartner.id;
            return (
              <button
                key={partner.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedId(partner.id)}
                className={`min-h-[44px] text-start p-5 md:p-6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532d] ${
                  isSelected
                    ? 'bg-[#f3f2ed] text-[#141412]'
                    : 'bg-[#fbfbf9] text-[#52504a] hover:bg-[#f3f2ed]/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={`font-serif text-[20px] md:text-[22px] font-medium leading-tight ${
                        isSelected ? 'text-[#141412]' : 'text-[#2e2d29]'
                      }`}
                    >
                      {partner.name}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-[#14532d]">
                      {partner.roleTitle}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className={`font-mono text-[11px] font-medium shrink-0 tabular-nums border px-2 py-0.5 ${
                      isSelected
                        ? 'border-[#14532d]/40 text-[#14532d] bg-[#fbfbf9]'
                        : 'border-[#e4e2da] text-[#6b6860]'
                    }`}
                  >
                    {partner.equityLabel}
                  </span>
                </div>

                <p className="mt-3 text-[13.5px] md:text-[14px] leading-[1.58] text-[#52504a]">
                  {partner.contributionSummary}
                </p>

                <div className="mt-4 pt-3 border-t border-[#e4e2da] flex items-center justify-between text-[12px] font-medium">
                  <span className={isSelected ? 'text-[#14532d]' : 'text-[#6b6860]'}>
                    {ch2.detailKicker}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform ${
                      lang === 'ar' ? 'rotate-180' : ''
                    } ${isSelected ? 'text-[#14532d]' : 'text-[#6b6860]'}`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Role Profile Detail Panel */}
        <div
          role="tabpanel"
          className="border border-t-0 border-[#e4e2da] bg-[#f3f2ed]/60 p-5 md:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            <div className="lg:col-span-4 space-y-4">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  {ch2.detailKicker}
                </p>
                <h3 className="mt-1 font-serif text-[24px] md:text-[26px] font-medium text-[#141412]">
                  {activePartner.name}
                </h3>
                <p className="mt-1 text-[14px] font-medium text-[#14532d]">
                  {activePartner.roleTitle}
                </p>
              </div>

              <div className="border-t border-[#e4e2da] pt-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  {ch2.kpiLabel}
                </p>
                <p className="mt-1.5 font-mono text-[13px] text-[#141412] leading-relaxed">
                  {activePartner.kpiFocus}
                </p>
              </div>

              <div className="border-t border-[#e4e2da] pt-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#14532d]">
                  {ch2.winWinLabel}
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#141412]">
                  {activePartner.winWinRationale}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div>
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860] pb-2.5 border-b border-[#e4e2da]">
                  {ch2.coreAssetsTitle}
                </h4>
                <ul className="mt-4 space-y-3">
                  {activePartner.coreAssets.map((asset) => (
                    <li
                      key={asset}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.58] text-[#141412]"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 mt-1 text-[#14532d]"
                        strokeWidth={2}
                      />
                      <span>{asset}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860] pb-2.5 border-b border-[#e4e2da]">
                  {ch2.accountabilitiesTitle}
                </h4>
                <ul className="mt-4 space-y-3">
                  {activePartner.accountabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.58] text-[#141412]"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#172554]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Final Compensation Structure: Mobile Stacked Cards + Desktop Table */}
        <div className="mt-12 md:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#141412]">
            <div>
              <h3 className="font-serif text-[22px] md:text-[26px] font-medium text-[#141412]">
                {ch2.compTitle}
              </h3>
              <p className="mt-1 text-[14px] text-[#52504a]">{ch2.compSubtitle}</p>
            </div>
            <p className="font-mono text-[12px] text-[#14532d] font-medium" dir="ltr">
              {ch2.compTag}
            </p>
          </div>

          {/* Mobile Stacked Cards (< md) */}
          <div className="md:hidden divide-y divide-[#e4e2da] border-b border-[#e4e2da]">
            {ch2.compensationRows.map((row) => (
              <div key={row.person} className="py-5 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-[19px] font-medium text-[#141412]">
                    {row.person}
                  </p>
                  <span className="text-[12px] font-medium text-[#14532d]">
                    {row.status}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 bg-[#f3f2ed] border border-[#e4e2da] p-3.5 text-[13px]">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6b6860]">{ch2.compHeaders.fee}</span>
                    <span className="font-mono font-medium text-[#141412] text-end">
                      {row.monthlyFee}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 border-t border-[#e4e2da] pt-2">
                    <span className="text-[#6b6860]">{ch2.compHeaders.variable}</span>
                    <span className="font-medium text-[#14532d] text-end">
                      {row.variableOrProfit}
                    </span>
                  </div>
                </div>
                <p className="text-[13px] text-[#52504a]">{row.scope}</p>
              </div>
            ))}
          </div>

          {/* Desktop Broadsheet Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#e4e2da] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  <th className="py-3.5 pe-4 text-start w-[20%]">{ch2.compHeaders.member}</th>
                  <th className="py-3.5 pe-4 text-start w-[24%]">{ch2.compHeaders.status}</th>
                  <th className="py-3.5 pe-4 text-start w-[24%]">{ch2.compHeaders.fee}</th>
                  <th className="py-3.5 text-start w-[32%]">{ch2.compHeaders.variable}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2da] text-[14px]">
                {ch2.compensationRows.map((row) => (
                  <tr key={row.person} className="align-top">
                    <td className="py-4 pe-4 font-serif text-[17px] font-medium text-[#141412]">
                      {row.person}
                    </td>
                    <td className="py-4 pe-4 text-[#52504a]">{row.status}</td>
                    <td className="py-4 pe-4 font-mono text-[13px] text-[#141412]">
                      {row.monthlyFee}
                    </td>
                    <td className="py-4">
                      <p className="font-medium text-[#14532d]">{row.variableOrProfit}</p>
                      <p className="mt-1 text-[13px] text-[#6b6860]">{row.scope}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ADI30 Concrete Highlight Note */}
          <div className="mt-5 bg-[#f3f2ed] border border-[#e4e2da] p-4 md:p-5 text-[14px] leading-[1.6] text-[#141412]">
            <strong className="font-semibold text-[#14532d]">
              {ch2.adi30ExampleTitle}{' '}
            </strong>
            {ch2.adi30ExampleBody}
          </div>
        </div>

        {/* Time Leverage Thesis + Win-Win Grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-5 bg-[#f3f2ed] border border-[#e4e2da] p-6 md:p-8">
            <div className="flex items-center gap-2 text-[#14532d]">
              <Clock className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em]">
                {ch2.leverageTitle}
              </p>
            </div>
            <h3 className="mt-3 font-serif text-[22px] md:text-[26px] font-medium leading-[1.25] text-[#141412]">
              “{ch2.leverageHeadline}”
            </h3>
            <div className="mt-4 space-y-3 text-[14.5px] leading-[1.68] text-[#52504a]">
              {ch2.leverageParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {ch2.winWinPoints.map((pt, i) => (
              <div
                key={pt.title}
                className="border border-[#e4e2da] bg-[#fbfbf9] p-5"
              >
                <p className="font-mono text-[12px] text-[#14532d] tabular-nums" dir="ltr">
                  0{i + 1}
                </p>
                <h4 className="mt-1.5 font-serif text-[18px] font-medium text-[#141412]">
                  {pt.title}
                </h4>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#52504a]">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology vs Growth Split: Mobile Cards + Desktop Table */}
        <div className="mt-12 md:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#141412]">
            <div>
              <div className="flex items-center gap-2 text-[#14532d]">
                <Layers className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <h3 className="font-serif text-[22px] md:text-[26px] font-medium text-[#141412]">
                  {ch2.infraTitle}
                </h3>
              </div>
              <p className="mt-1 text-[14px] text-[#52504a]">{ch2.infraSubtitle}</p>
            </div>
            <p className="font-mono text-[12px] text-[#6b6860]" dir="ltr">
              {ch2.infraDomain}
            </p>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="md:hidden divide-y divide-[#e4e2da] border-b border-[#e4e2da]">
            {ch2.infrastructureSplit.map((item) => (
              <div key={item.layer} className="py-5 space-y-2.5">
                <p className="font-serif text-[18px] font-medium text-[#141412]">
                  {item.layer}
                </p>
                <div className="space-y-2 text-[13.5px] leading-[1.55]">
                  <p className="text-[#52504a]">
                    <span className="font-semibold text-[#172554]">
                      {ch2.infraHeaders.propAccount}:{' '}
                    </span>
                    {item.propAccountScope}
                  </p>
                  <p className="text-[#141412]">
                    <span className="font-semibold text-[#14532d]">
                      {ch2.infraHeaders.amx}:{' '}
                    </span>
                    {item.amxScope}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#e4e2da] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  <th className="py-3.5 pe-4 text-start w-[22%]">{ch2.infraHeaders.layer}</th>
                  <th className="py-3.5 pe-4 text-start w-[39%]">{ch2.infraHeaders.propAccount}</th>
                  <th className="py-3.5 text-start w-[39%]">{ch2.infraHeaders.amx}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2da] text-[14px] leading-[1.6]">
                {ch2.infrastructureSplit.map((item) => (
                  <tr key={item.layer} className="align-top">
                    <td className="py-4 pe-4 font-medium text-[#141412]">{item.layer}</td>
                    <td className="py-4 pe-4 text-[#52504a]">{item.propAccountScope}</td>
                    <td className="py-4 text-[#141412]">{item.amxScope}</td>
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

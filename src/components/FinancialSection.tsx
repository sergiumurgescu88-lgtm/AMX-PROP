import { useMemo, useState } from 'react';
import { RotateCcw, Lock } from 'lucide-react';
import {
  COMPENSATION_CONSTANTS,
  calculateMonthlyCashflow,
  formatCurrency,
  formatNumber,
  type Language,
  type LocalizedContent,
} from '../data/businessPlanData';

interface FinancialSectionProps {
  lang: Language;
  content: LocalizedContent;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(val) ? val : min));
}

export default function FinancialSection({
  lang,
  content,
}: FinancialSectionProps) {
  const ch3 = content.chapter3;

  // Interactive simulator state (defaults to Base Case 110 x €200)
  const [challenges, setChallenges] = useState(110);
  const [avgTicketEur, setAvgTicketEur] = useState(200);
  const [revSharePct, setRevSharePct] = useState(40);
  const [adi30SharePct, setAdi30SharePct] = useState(40);
  const [opexEur, setOpexEur] = useState(1000);
  const [sergiuFeeEur, setSergiuFeeEur] = useState(1500);
  const [adiFixedFeeEur, setAdiFixedFeeEur] = useState(1500);

  // Mobile scenario switcher state
  const [mobileScenarioId, setMobileScenarioId] = useState<
    'conservative' | 'base' | 'accelerated'
  >('base');

  const isPresetActive = (preset: (typeof ch3.presets)[number]) =>
    challenges === preset.monthlyChallenges &&
    avgTicketEur === preset.avgTicketEur &&
    revSharePct === preset.revSharePct &&
    opexEur === preset.monthlyOpexEur &&
    adi30SharePct === COMPENSATION_CONSTANTS.defaultAdi30SharePct &&
    sergiuFeeEur === COMPENSATION_CONSTANTS.sergiuFeeEur &&
    adiFixedFeeEur === COMPENSATION_CONSTANTS.adiFixedFeeEur;

  const applyPreset = (preset: (typeof ch3.presets)[number]) => {
    setChallenges(preset.monthlyChallenges);
    setAvgTicketEur(preset.avgTicketEur);
    setRevSharePct(preset.revSharePct);
    setOpexEur(preset.monthlyOpexEur);
    setAdi30SharePct(COMPENSATION_CONSTANTS.defaultAdi30SharePct);
    setSergiuFeeEur(COMPENSATION_CONSTANTS.sergiuFeeEur);
    setAdiFixedFeeEur(COMPENSATION_CONSTANTS.adiFixedFeeEur);
  };

  const resetDefaults = () => {
    setChallenges(110);
    setAvgTicketEur(200);
    setRevSharePct(40);
    setAdi30SharePct(40);
    setOpexEur(1000);
    setSergiuFeeEur(1500);
    setAdiFixedFeeEur(1500);
  };

  // Fixed concrete waterfall example (110 × €200, 40% rev share, 40% ADI30)
  const concreteExample = useMemo(
    () =>
      calculateMonthlyCashflow({
        challenges: 110,
        avgTicketEur: 200,
        revSharePct: 40,
        opexEur: 1000,
        adi30SharePct: 40,
        sergiuFeeEur: 1500,
        adiFixedFeeEur: 1500,
      }),
    []
  );

  const waterfallRows = useMemo(() => {
    return ch3.waterfallSteps.map((s) => {
      switch (s.type) {
        case 'gross':
          return {
            ...s,
            amount: formatCurrency(concreteExample.grossRevenue),
            remaining: formatCurrency(concreteExample.grossRevenue),
            tone: 'neutral' as const,
          };
        case 'revshare':
          return {
            ...s,
            amount: `+${formatCurrency(concreteExample.revShareIncome)}`,
            remaining: formatCurrency(concreteExample.revShareIncome),
            tone: 'positive' as const,
          };
        case 'opex':
          return {
            ...s,
            amount: `-${formatCurrency(concreteExample.opexEur)}`,
            remaining: formatCurrency(concreteExample.afterOpex),
            tone: 'deduct' as const,
          };
        case 'sergiu':
          return {
            ...s,
            amount: `-${formatCurrency(concreteExample.sergiuFeeEur)}`,
            remaining: formatCurrency(concreteExample.afterSergiuFee),
            tone: 'deduct' as const,
          };
        case 'adiFix':
          return {
            ...s,
            amount: `-${formatCurrency(concreteExample.adiFixedFeeEur)}`,
            remaining: formatCurrency(concreteExample.afterAdiFixedFee),
            tone: 'deduct' as const,
          };
        case 'adiVar':
          return {
            ...s,
            amount: `-${formatCurrency(concreteExample.adi30CommissionEur)}`,
            remaining: formatCurrency(concreteExample.andrewFinalProfit),
            tone: 'deduct' as const,
          };
        case 'final':
          return {
            ...s,
            amount: formatCurrency(concreteExample.andrewFinalProfit),
            remaining: formatCurrency(concreteExample.andrewFinalProfit),
            tone: 'final' as const,
          };
      }
    });
  }, [ch3.waterfallSteps, concreteExample]);

  // 3-Scenario comparison (50 / 110 / 300)
  const scenarioColumns = useMemo(
    () =>
      ch3.presets.map((preset) => ({
        preset,
        data: calculateMonthlyCashflow({
          challenges: preset.monthlyChallenges,
          avgTicketEur: preset.avgTicketEur,
          revSharePct: preset.revSharePct,
          opexEur: preset.monthlyOpexEur,
          adi30SharePct: COMPENSATION_CONSTANTS.defaultAdi30SharePct,
          sergiuFeeEur: COMPENSATION_CONSTANTS.sergiuFeeEur,
          adiFixedFeeEur: COMPENSATION_CONSTANTS.adiFixedFeeEur,
        }),
      })),
    [ch3.presets]
  );

  const activeMobileScenario =
    scenarioColumns.find((c) => c.preset.id === mobileScenarioId) ??
    scenarioColumns[1];

  // Live Simulator Calculation
  const live = useMemo(
    () =>
      calculateMonthlyCashflow({
        challenges,
        avgTicketEur,
        revSharePct,
        opexEur,
        adi30SharePct,
        sergiuFeeEur,
        adiFixedFeeEur,
      }),
    [challenges, avgTicketEur, revSharePct, adi30SharePct, opexEur, sergiuFeeEur, adiFixedFeeEur]
  );

  const allocationItems = useMemo(() => {
    const denom = Math.max(live.revShareIncome, 1);
    return [
      {
        label: ch3.outputs.allocOpex,
        amount: live.opexEur,
        pct: Math.min(100, Math.round((live.opexEur / denom) * 100)),
        barColor: 'bg-[#6b6860]',
      },
      {
        label: ch3.outputs.allocSergiu,
        amount: live.sergiuFeeEur,
        pct: Math.min(100, Math.round((live.sergiuFeeEur / denom) * 100)),
        barColor: 'bg-[#172554]',
      },
      {
        label: ch3.outputs.allocAdiFix,
        amount: live.adiFixedFeeEur,
        pct: Math.min(100, Math.round((live.adiFixedFeeEur / denom) * 100)),
        barColor: 'bg-[#3b5249]',
      },
      {
        label: ch3.outputs.allocAdiVar,
        amount: live.adi30CommissionEur,
        pct: Math.min(100, Math.round((live.adi30CommissionEur / denom) * 100)),
        barColor: 'bg-[#9a6b1b]',
      },
      {
        label: ch3.outputs.allocAndrew,
        amount: live.andrewFinalProfit,
        pct:
          live.andrewFinalProfit > 0
            ? Math.min(100, Math.round((live.andrewFinalProfit / denom) * 100))
            : 0,
        barColor: live.andrewFinalProfit >= 0 ? 'bg-[#14532d]' : 'bg-[#8b2635]',
      },
    ];
  }, [ch3.outputs, live]);

  const inputControls = [
    {
      id: 'sim-challenges',
      label: ch3.inputs.challenges,
      value: challenges,
      min: 10,
      max: 500,
      step: 5,
      suffix: '',
      prefix: '',
      onChange: (v: number) => setChallenges(clamp(v, 10, 500)),
      hint: '',
    },
    {
      id: 'sim-ticket',
      label: ch3.inputs.ticket,
      value: avgTicketEur,
      min: 80,
      max: 500,
      step: 10,
      prefix: '€',
      suffix: '',
      onChange: (v: number) => setAvgTicketEur(clamp(v, 80, 500)),
      hint: '',
    },
    {
      id: 'sim-revshare',
      label: ch3.inputs.revShare,
      value: revSharePct,
      min: 30,
      max: 50,
      step: 1,
      prefix: '',
      suffix: '%',
      onChange: (v: number) => setRevSharePct(clamp(v, 30, 50)),
      hint: '',
    },
    {
      id: 'sim-adi30',
      label: ch3.inputs.adi30Pct,
      value: adi30SharePct,
      min: 20,
      max: 60,
      step: 5,
      prefix: '',
      suffix: '%',
      onChange: (v: number) => setAdi30SharePct(clamp(v, 20, 60)),
      hint: `${live.adi30Challenges} ${ch3.inputs.adi30EstSuffix}`,
    },
    {
      id: 'sim-opex',
      label: ch3.inputs.opex,
      value: opexEur,
      min: 500,
      max: 5000,
      step: 100,
      prefix: '€',
      suffix: '',
      onChange: (v: number) => setOpexEur(clamp(v, 500, 5000)),
      hint: '',
    },
    {
      id: 'sim-sergiu',
      label: ch3.inputs.sergiuFee,
      value: sergiuFeeEur,
      min: 1000,
      max: 3000,
      step: 100,
      prefix: '€',
      suffix: '',
      onChange: (v: number) => setSergiuFeeEur(clamp(v, 1000, 3000)),
      hint: '',
    },
    {
      id: 'sim-adi-fee',
      label: ch3.inputs.adiFee,
      value: adiFixedFeeEur,
      min: 1000,
      max: 3000,
      step: 100,
      prefix: '€',
      suffix: '',
      onChange: (v: number) => setAdiFixedFeeEur(clamp(v, 1000, 3000)),
      hint: '',
    },
  ];

  const opexTotal = ch3.monthlyOpexItems.reduce((acc, i) => acc + i.amountEur, 0);

  return (
    <section
      id="financials"
      className="border-b border-[#e4e2da] bg-[#f3f2ed]/45 py-12 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="max-w-[74ch]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#14532d]">
            {ch3.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#141412]">
            {ch3.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.68] text-[#52504a]">
            {ch3.intro}
          </p>
        </div>

        {/* 1. Concrete Monthly Cashflow Waterfall (110 × €200) */}
        <div className="mt-10 md:mt-12 bg-[#fbfbf9] border border-[#e4e2da] p-5 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#141412]">
            <div>
              <h3 className="font-serif text-[21px] md:text-[25px] font-medium text-[#141412]">
                {ch3.waterfallTitle}
              </h3>
              <p className="mt-1 text-[13.5px] md:text-[14px] text-[#52504a]">
                {ch3.waterfallSubtitle}
              </p>
            </div>
            <div className="sm:text-end shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#14532d]">
                {ch3.waterfallProfitLabel}
              </p>
              <p
                dir="ltr"
                className="font-mono text-[26px] md:text-[28px] font-medium text-[#14532d] tabular-nums leading-tight"
              >
                {formatCurrency(concreteExample.andrewFinalProfit)}
              </p>
            </div>
          </div>

          {/* Mobile Stacked Waterfall Cards (< md) */}
          <div className="md:hidden divide-y divide-[#e4e2da]">
            {waterfallRows.map((row) => (
              <div
                key={row.step}
                className={`py-3.5 px-2 -mx-2 ${
                  row.tone === 'final' ? 'bg-[#14532d]/[0.06] border-t border-[#14532d]/30' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p
                      className={`text-[14px] leading-snug ${
                        row.tone === 'final'
                          ? 'font-semibold text-[#14532d]'
                          : 'font-medium text-[#141412]'
                      }`}
                    >
                      <span className="font-mono text-[12px] text-[#6b6860] me-2" dir="ltr">
                        {row.step}.
                      </span>
                      {row.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[12px] text-[#6b6860]" dir="ltr">
                      {row.formula}
                    </p>
                  </div>
                  <div className="text-end shrink-0">
                    <p
                      dir="ltr"
                      className={`font-mono text-[14px] font-medium tabular-nums ${
                        row.tone === 'deduct'
                          ? 'text-[#8b2635]'
                          : row.tone === 'positive' || row.tone === 'final'
                          ? 'text-[#14532d]'
                          : 'text-[#141412]'
                      }`}
                    >
                      {row.amount}
                    </p>
                    {row.tone !== 'final' && row.tone !== 'neutral' && (
                      <p dir="ltr" className="font-mono text-[11px] text-[#6b6860] tabular-nums">
                        → {row.remaining}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 5-Column Broadsheet Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#e4e2da] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  <th className="py-3 pe-3 text-start w-[8%]">{ch3.waterfallHeaders.step}</th>
                  <th className="py-3 pe-3 text-start w-[34%]">{ch3.waterfallHeaders.stage}</th>
                  <th className="py-3 pe-3 text-start w-[28%]">{ch3.waterfallHeaders.formula}</th>
                  <th className="py-3 pe-3 text-end w-[15%]">{ch3.waterfallHeaders.amount}</th>
                  <th className="py-3 text-end w-[15%]">{ch3.waterfallHeaders.remaining}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2da] text-[14px]">
                {waterfallRows.map((row) => (
                  <tr
                    key={row.step}
                    className={
                      row.tone === 'final'
                        ? 'bg-[#14532d]/[0.06] font-medium'
                        : 'hover:bg-[#f3f2ed]/60'
                    }
                  >
                    <td className="py-3.5 pe-3 font-mono text-[13px] text-[#6b6860]" dir="ltr">
                      {row.step}
                    </td>
                    <td
                      className={`py-3.5 pe-3 ${
                        row.tone === 'final' ? 'font-semibold text-[#14532d]' : 'text-[#141412]'
                      }`}
                    >
                      {row.label}
                    </td>
                    <td className="py-3.5 pe-3 font-mono text-[12.5px] text-[#52504a]" dir="ltr">
                      {row.formula}
                    </td>
                    <td
                      dir="ltr"
                      className={`py-3.5 pe-3 text-end font-mono tabular-nums ${
                        row.tone === 'deduct'
                          ? 'text-[#8b2635]'
                          : row.tone === 'positive' || row.tone === 'final'
                          ? 'text-[#14532d] font-medium'
                          : 'text-[#141412]'
                      }`}
                    >
                      {row.amount}
                    </td>
                    <td
                      dir="ltr"
                      className={`py-3.5 text-end font-mono tabular-nums ${
                        row.tone === 'final'
                          ? 'font-semibold text-[#14532d]'
                          : 'text-[#141412]'
                      }`}
                    >
                      {row.remaining}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Three-Scenario Comparison (50 / 110 / 300) */}
        <div className="mt-10 md:mt-14 bg-[#fbfbf9] border border-[#e4e2da] p-5 md:p-8">
          <div className="pb-4 border-b border-[#141412]">
            <h3 className="font-serif text-[21px] md:text-[25px] font-medium text-[#141412]">
              {ch3.compareTitle}
            </h3>
            <p className="mt-1 text-[13.5px] text-[#52504a]">{ch3.compareSubtitle}</p>
          </div>

          {/* Mobile Segmented Switcher (< md) */}
          <div className="md:hidden mt-4">
            <div
              role="tablist"
              className="grid grid-cols-3 border border-[#d4d1c7] bg-[#f3f2ed] p-0.5"
            >
              {scenarioColumns.map(({ preset }) => {
                const active = preset.id === activeMobileScenario.preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMobileScenarioId(preset.id)}
                    className={`min-h-[44px] text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532d] text-[#fbfbf9]'
                        : 'text-[#52504a] hover:text-[#141412]'
                    }`}
                  >
                    <span dir="ltr" className="font-mono">
                      {preset.shortLabel}
                    </span>{' '}
                    {ch3.compareLineLabels.salesSuffix}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 divide-y divide-[#e4e2da] border border-[#e4e2da] bg-[#fbfbf9] px-4 text-[14px]">
              {[
                { label: ch3.compareLineLabels.gross, val: formatCurrency(activeMobileScenario.data.grossRevenue), cls: 'text-[#141412]' },
                { label: ch3.compareLineLabels.revShare, val: formatCurrency(activeMobileScenario.data.revShareIncome), cls: 'text-[#14532d] font-medium' },
                { label: ch3.compareLineLabels.opex, val: `-${formatCurrency(activeMobileScenario.data.opexEur)}`, cls: 'text-[#8b2635]' },
                { label: ch3.compareLineLabels.sergiu, val: `-${formatCurrency(activeMobileScenario.data.sergiuFeeEur)}`, cls: 'text-[#8b2635]' },
                { label: ch3.compareLineLabels.adiFix, val: `-${formatCurrency(activeMobileScenario.data.adiFixedFeeEur)}`, cls: 'text-[#8b2635]' },
                { label: ch3.compareLineLabels.adiVar, val: `-${formatCurrency(activeMobileScenario.data.adi30CommissionEur)}`, cls: 'text-[#8b2635]' },
              ].map((line) => (
                <div key={line.label} className="flex items-center justify-between py-3 gap-3">
                  <span className="text-[#52504a]">{line.label}</span>
                  <span dir="ltr" className={`font-mono tabular-nums ${line.cls}`}>
                    {line.val}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between py-4 gap-3 bg-[#14532d]/[0.05] -mx-4 px-4">
                <span className="font-semibold text-[#141412]">{ch3.compareLineLabels.final}</span>
                <span
                  dir="ltr"
                  className={`font-mono text-[18px] font-semibold tabular-nums ${
                    activeMobileScenario.data.andrewFinalProfit >= 0
                      ? 'text-[#14532d]'
                      : 'text-[#8b2635]'
                  }`}
                >
                  {formatCurrency(activeMobileScenario.data.andrewFinalProfit)}
                </span>
              </div>
            </div>
          </div>

          {/* Desktop 3-Column Comparison Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#e4e2da] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860]">
                  <th className="py-3.5 pe-4 text-start w-[34%]">{ch3.compareLineLabels.header}</th>
                  {scenarioColumns.map(({ preset }) => (
                    <th key={preset.id} className="py-3.5 px-3 text-end w-[22%]">
                      <span className={preset.id === 'base' ? 'text-[#14532d]' : 'text-[#141412]'}>
                        {preset.label}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2da] text-[14px]">
                <tr>
                  <td className="py-3 pe-4 text-[#52504a]">{ch3.compareLineLabels.gross}</td>
                  {scenarioColumns.map(({ preset, data }) => (
                    <td key={preset.id} dir="ltr" className="py-3 px-3 text-end font-mono tabular-nums text-[#141412]">
                      {formatCurrency(data.grossRevenue)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pe-4 font-medium text-[#141412]">{ch3.compareLineLabels.revShare}</td>
                  {scenarioColumns.map(({ preset, data }) => (
                    <td key={preset.id} dir="ltr" className="py-3 px-3 text-end font-mono tabular-nums font-medium text-[#14532d]">
                      {formatCurrency(data.revShareIncome)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pe-4 text-[#52504a]">{ch3.compareLineLabels.opex}</td>
                  {scenarioColumns.map(({ preset, data }) => (
                    <td key={preset.id} dir="ltr" className="py-3 px-3 text-end font-mono tabular-nums text-[#8b2635]">
                      -{formatCurrency(data.opexEur)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pe-4 text-[#52504a]">{ch3.compareLineLabels.sergiu}</td>
                  {scenarioColumns.map(({ preset, data }) => (
                    <td key={preset.id} dir="ltr" className="py-3 px-3 text-end font-mono tabular-nums text-[#8b2635]">
                      -{formatCurrency(data.sergiuFeeEur)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pe-4 text-[#52504a]">{ch3.compareLineLabels.adiFix}</td>
                  {scenarioColumns.map(({ preset, data }) => (
                    <td key={preset.id} dir="ltr" className="py-3 px-3 text-end font-mono tabular-nums text-[#8b2635]">
                      -{formatCurrency(data.adiFixedFeeEur)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pe-4 text-[#52504a]">{ch3.compareLineLabels.adiVar}</td>
                  {scenarioColumns.map(({ preset, data }) => (
                    <td key={preset.id} dir="ltr" className="py-3 px-3 text-end font-mono tabular-nums text-[#8b2635]">
                      -{formatCurrency(data.adi30CommissionEur)}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#f3f2ed] font-semibold">
                  <td className="py-4 pe-4 text-[#141412]">{ch3.compareLineLabels.final}</td>
                  {scenarioColumns.map(({ preset, data }) => (
                    <td
                      key={preset.id}
                      dir="ltr"
                      className={`py-4 px-3 text-end font-mono text-[16px] tabular-nums ${
                        data.andrewFinalProfit >= 0 ? 'text-[#14532d]' : 'text-[#8b2635]'
                      }`}
                    >
                      {formatCurrency(data.andrewFinalProfit)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-[13px] leading-[1.6] text-[#6b6860]">
            {ch3.compareLineLabels.note}
          </p>
        </div>

        {/* 3. Live Interactive Simulator (Mobile-first 7 Inputs / 7 Outputs) */}
        <div className="mt-10 md:mt-14 bg-[#fbfbf9] border border-[#141412]/15 p-5 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#e4e2da]">
            <div>
              <h3 className="font-serif text-[22px] md:text-[28px] font-medium text-[#141412]">
                {ch3.simTitle}
              </h3>
              <p className="mt-1 text-[13.5px] md:text-[14px] text-[#52504a]">
                {ch3.simSubtitle}
              </p>
              <p className="mt-2 font-mono text-[12px] text-[#14532d]" dir="ltr">
                {ch3.simFormulaLabel}
              </p>
            </div>

            {/* Scenario Preset Chips + Reset */}
            <div className="flex flex-wrap items-center gap-2">
              {ch3.presets.map((preset) => {
                const active = isPresetActive(preset);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`min-h-[40px] px-3 text-[12.5px] font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#14532d] bg-[#14532d] text-[#fbfbf9]'
                        : 'border-[#d4d1c7] bg-[#fbfbf9] text-[#52504a] hover:text-[#141412]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={resetDefaults}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#e4e2da] px-3 text-[12.5px] font-medium text-[#52504a] hover:text-[#141412] hover:bg-[#f3f2ed] cursor-pointer"
                aria-label={ch3.resetBtn}
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{ch3.resetBtn}</span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Inputs Column (7 Sliders + 2 Locked Constants) */}
            <div className="lg:col-span-6 space-y-5">
              {inputControls.map((ctrl) => (
                <div key={ctrl.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor={ctrl.id}
                      className="text-[13.5px] md:text-[14px] font-medium text-[#141412]"
                    >
                      {ctrl.label}
                      {ctrl.hint && (
                        <span className="block sm:inline sm:ms-2 font-mono text-[11.5px] font-normal text-[#6b6860]">
                          ({ctrl.hint})
                        </span>
                      )}
                    </label>
                    <div
                      dir="ltr"
                      className="flex items-center border border-[#d4d1c7] bg-[#fbfbf9] px-2.5 min-h-[40px] shrink-0"
                    >
                      {ctrl.prefix && (
                        <span className="font-mono text-[13px] text-[#6b6860] me-0.5">
                          {ctrl.prefix}
                        </span>
                      )}
                      <input
                        id={ctrl.id}
                        type="number"
                        min={ctrl.min}
                        max={ctrl.max}
                        step={ctrl.step}
                        value={ctrl.value}
                        onChange={(e) => ctrl.onChange(Number(e.target.value))}
                        className="w-16 bg-transparent text-end font-mono text-[14px] font-medium text-[#141412] tabular-nums focus:outline-none"
                      />
                      {ctrl.suffix && (
                        <span className="font-mono text-[13px] text-[#6b6860] ms-0.5">
                          {ctrl.suffix}
                        </span>
                      )}
                    </div>
                  </div>
                  <div dir="ltr" className="py-1">
                    <input
                      type="range"
                      aria-label={ctrl.label}
                      min={ctrl.min}
                      max={ctrl.max}
                      step={ctrl.step}
                      value={ctrl.value}
                      onChange={(e) => ctrl.onChange(Number(e.target.value))}
                      className="amx-slider"
                    />
                  </div>
                  <div
                    dir="ltr"
                    className="flex justify-between font-mono text-[11px] text-[#6b6860] tabular-nums"
                  >
                    <span>
                      {ctrl.prefix}
                      {formatNumber(ctrl.min)}
                      {ctrl.suffix}
                    </span>
                    <span>
                      {ctrl.prefix}
                      {formatNumber(ctrl.max)}
                      {ctrl.suffix}
                    </span>
                  </div>
                </div>
              ))}

              {/* 2 Locked Business Constants */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <div className="border border-[#e4e2da] bg-[#f3f2ed] p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11.5px] text-[#6b6860] truncate">
                      {ch3.inputs.lockedComm}
                    </p>
                    <p className="font-mono text-[14px] font-semibold text-[#141412]" dir="ltr">
                      {COMPENSATION_CONSTANTS.adi30CommissionPct}% ({ch3.inputs.fixedTag})
                    </p>
                  </div>
                  <Lock className="h-3.5 w-3.5 text-[#6b6860] shrink-0" />
                </div>
                <div className="border border-[#e4e2da] bg-[#f3f2ed] p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11.5px] text-[#6b6860] truncate">
                      {ch3.inputs.lockedDiscount}
                    </p>
                    <p className="font-mono text-[14px] font-semibold text-[#141412]" dir="ltr">
                      -{COMPENSATION_CONSTANTS.adi30DiscountPct}% ({ch3.inputs.fixedTag})
                    </p>
                  </div>
                  <Lock className="h-3.5 w-3.5 text-[#6b6860] shrink-0" />
                </div>
              </div>
            </div>

            {/* Live Outputs Column */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              {/* Dominant Output: Andrew Final Profit */}
              <div
                className={`p-5 md:p-6 border ${
                  live.andrewFinalProfit >= 0
                    ? 'bg-[#14532d] border-[#14532d] text-[#fbfbf9]'
                    : 'bg-[#8b2635] border-[#8b2635] text-[#fbfbf9]'
                }`}
              >
                <p className="text-[12px] font-medium opacity-85">
                  {ch3.outputs.finalTitle}
                </p>
                <p
                  dir="ltr"
                  className={`mt-1.5 font-mono text-[clamp(2rem,8vw,2.75rem)] font-medium leading-none tabular-nums ${
                    lang === 'ar' ? 'text-right' : 'text-left'
                  }`}
                >
                  {formatCurrency(live.andrewFinalProfit)}
                </p>
                <p className="mt-2.5 text-[12.5px] opacity-85" dir="ltr">
                  {formatNumber(live.challenges)} × {formatCurrency(live.avgTicketEur)} · {live.revSharePct}% Rev Share · {live.adi30SharePct}% ADI30
                </p>
              </div>

              {/* 6 Supporting Output KPIs (2×3 mobile-friendly grid) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="border border-[#e4e2da] bg-[#f3f2ed]/60 p-3.5">
                  <p className="text-[11.5px] text-[#6b6860] leading-snug">{ch3.outputs.gross}</p>
                  <p dir="ltr" className={`mt-1 font-mono text-[16px] md:text-[17px] font-medium text-[#141412] tabular-nums ${lang === 'ar' ? 'text-right' : ''}`}>
                    {formatCurrency(live.grossRevenue)}
                  </p>
                </div>

                <div className="border border-[#e4e2da] bg-[#f3f2ed]/60 p-3.5">
                  <p className="text-[11.5px] text-[#6b6860] leading-snug">{ch3.outputs.revShare}</p>
                  <p dir="ltr" className={`mt-1 font-mono text-[16px] md:text-[17px] font-medium text-[#14532d] tabular-nums ${lang === 'ar' ? 'text-right' : ''}`}>
                    {formatCurrency(live.revShareIncome)}
                  </p>
                </div>

                <div className="border border-[#e4e2da] bg-[#f3f2ed]/60 p-3.5">
                  <p className="text-[11.5px] text-[#6b6860] leading-snug">{ch3.outputs.fixedTotal}</p>
                  <p dir="ltr" className={`mt-1 font-mono text-[16px] md:text-[17px] font-medium text-[#8b2635] tabular-nums ${lang === 'ar' ? 'text-right' : ''}`}>
                    -{formatCurrency(live.totalFixedCosts)}
                  </p>
                </div>

                <div className="border border-[#e4e2da] bg-[#f3f2ed]/60 p-3.5">
                  <p className="text-[11.5px] text-[#6b6860] leading-snug">{ch3.outputs.adiVar}</p>
                  <p dir="ltr" className={`mt-1 font-mono text-[16px] md:text-[17px] font-medium text-[#9a6b1b] tabular-nums ${lang === 'ar' ? 'text-right' : ''}`}>
                    -{formatCurrency(live.adi30CommissionEur)}
                  </p>
                </div>

                <div className="border border-[#e4e2da] bg-[#f3f2ed]/60 p-3.5">
                  <p className="text-[11.5px] text-[#6b6860] leading-snug">{ch3.outputs.breakEven}</p>
                  <p dir="ltr" className={`mt-1 font-mono text-[16px] md:text-[17px] font-medium text-[#141412] tabular-nums ${lang === 'ar' ? 'text-right' : ''}`}>
                    {live.breakEvenChallenges ? `${formatNumber(live.breakEvenChallenges)}` : '—'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6b6860]">
                    {ch3.outputs.breakEvenUnit} · {ch3.outputs.marginPerSale}{' '}
                    <span dir="ltr" className="font-mono">{formatCurrency(live.contributionMarginPerSale)}</span>
                  </p>
                </div>

                <div className="border border-[#e4e2da] bg-[#f3f2ed]/60 p-3.5">
                  <p className="text-[11.5px] text-[#6b6860] leading-snug">{ch3.outputs.payback}</p>
                  <p className="mt-1 font-mono text-[16px] md:text-[17px] font-medium text-[#141412] tabular-nums">
                    {live.setupPaybackMonths
                      ? `${ch3.outputs.paybackMonth} ${live.setupPaybackMonths}`
                      : ch3.outputs.paybackNone}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6b6860]">{ch3.outputs.paybackSub}</p>
                </div>
              </div>

              {/* Revenue Share Allocation Bars */}
              <div className="border border-[#e4e2da] bg-[#fbfbf9] p-4 md:p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b6860] mb-3.5">
                  {ch3.outputs.allocTitle}
                </p>
                <div className="space-y-3">
                  {allocationItems.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[12.5px]">
                        <span className="text-[#141412] truncate">{item.label}</span>
                        <span dir="ltr" className="font-mono tabular-nums text-[#52504a] shrink-0">
                          {formatCurrency(item.amount)} ({item.pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#e4e2da]/70 overflow-hidden">
                        <div
                          className={`h-full transition-[width] duration-200 ${item.barColor}`}
                          style={{ width: `${Math.max(0, Math.min(100, item.pct))}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Startup Costs & Monthly OpEx Ledgers */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="border border-[#e4e2da] bg-[#fbfbf9] p-5 md:p-6">
            <h3 className="font-serif text-[20px] font-medium text-[#141412] pb-3 border-b border-[#141412]">
              {ch3.startupTitle}
            </h3>
            <ul className="divide-y divide-[#e4e2da] text-[13.5px] md:text-[14px]">
              {ch3.startupCosts.map((c) => (
                <li key={c.item} className="py-3.5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[#141412] leading-snug">{c.item}</p>
                    <p className="mt-0.5 text-[12px] text-[#6b6860]">{c.payer}</p>
                  </div>
                  <span dir="ltr" className="font-mono text-[13px] font-medium text-[#141412] shrink-0">
                    {c.amountLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#e4e2da] bg-[#fbfbf9] p-5 md:p-6">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#141412]">
              <h3 className="font-serif text-[20px] font-medium text-[#141412]">
                {ch3.opexTitle}
              </h3>
              <span dir="ltr" className="font-mono text-[13px] font-medium text-[#14532d]">
                {formatCurrency(opexTotal)} / mo
              </span>
            </div>
            <ul className="divide-y divide-[#e4e2da] text-[13.5px] md:text-[14px]">
              {ch3.monthlyOpexItems.map((item) => (
                <li key={item.item} className="py-3.5 flex items-center justify-between gap-4">
                  <span className="text-[#141412] leading-snug">{item.item}</span>
                  <span dir="ltr" className="font-mono text-[13px] font-medium text-[#141412] shrink-0">
                    {formatCurrency(item.amountEur)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Chapter 03 Conclusion */}
        <div className="mt-10 md:mt-12 border border-[#e4e2da] bg-[#fbfbf9] p-5 md:p-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#14532d]">
            {ch3.conclusionKicker}
          </p>
          <p className="mt-2 font-serif text-[18px] md:text-[21px] leading-[1.5] text-[#141412]">
            “{ch3.conclusionText}”
          </p>
        </div>
      </div>
    </section>
  );
}

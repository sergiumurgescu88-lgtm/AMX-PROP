export type Language = 'en' | 'ar';

export interface PartnerProfile {
  id: 'andrew' | 'sergiu' | 'adi';
  name: string;
  roleTitle: string;
  equityLabel: string;
  contributionSummary: string;
  coreAssets: string[];
  accountabilities: string[];
  winWinRationale: string;
  kpiFocus: string;
}

export interface CompensationRow {
  person: string;
  status: string;
  monthlyFee: string;
  variableOrProfit: string;
  scope: string;
}

export interface InfrastructureSplitItem {
  layer: string;
  propAccountScope: string;
  amxScope: string;
}

export interface ScenarioPreset {
  id: 'conservative' | 'base' | 'accelerated';
  label: string;
  shortLabel: string;
  description: string;
  monthlyChallenges: number;
  avgTicketEur: number;
  revSharePct: number;
  monthlyOpexEur: number;
}

export interface MarketingPillar {
  index: string;
  title: string;
  format: string;
  objective: string;
  cadence: string;
  channel: string;
}

export interface TransparencyComparisonRow {
  dimension: string;
  industryProblem: string;
  amxStandard: string;
}

export interface RoadmapMilestone {
  id: string;
  text: string;
  owner: string;
  week: string;
}

export interface RoadmapPhase {
  id: 'phase-1' | 'phase-2' | 'phase-3';
  phaseNumber: string;
  shortLabel: string;
  title: string;
  timeframe: string;
  summary: string;
  primaryKpi: string;
  deliverables: RoadmapMilestone[];
}

export interface RiskItem {
  id: string;
  vector: string;
  severity: 'Low' | 'Medium' | 'High';
  severityLabel: string;
  classicExposure: string;
  mitigation: string;
  owner: string;
}

export interface MonthlyCashflowBreakdown {
  challenges: number;
  avgTicketEur: number;
  revSharePct: number;
  opexEur: number;
  sergiuFeeEur: number;
  adiFixedFeeEur: number;
  adi30SharePct: number;
  grossRevenue: number;
  revShareIncome: number;
  totalFixedCosts: number;
  afterOpex: number;
  afterSergiuFee: number;
  afterAdiFixedFee: number;
  adi30Challenges: number;
  adi30NetTicketEur: number;
  adi30CollectedEur: number;
  adi30CommissionEur: number;
  andrewFinalProfit: number;
  adiCommissionPerSale: number;
  contributionMarginPerSale: number;
  breakEvenChallenges: number | null;
  setupPaybackMonths: number | null;
}

export interface LocalizedContent {
  meta: {
    brand: string;
    domain: string;
    partnerInfra: string;
    documentDate: string;
    edition: string;
    locationTag: string;
  };
  nav: {
    summary: string;
    structure: string;
    financials: string;
    marketing: string;
    roadmap: string;
    risks: string;
    exportMd: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    pdfCta: string;
    fig1Caption: string;
    keyFigures: { value: string; label: string; note: string }[];
  };
  chapter1: {
    kicker: string;
    title: string;
    lead: string;
    visionLabel: string;
    vision: string;
    missionLabel: string;
    mission: string;
    contextLabel: string;
    whyNow: string;
    quote: string;
    quoteCaption: string;
  };
  chapter2: {
    kicker: string;
    title: string;
    introPrefix: string;
    andrewBold: string;
    introMid1: string;
    sergiuBold: string;
    introMid2: string;
    adiBold: string;
    introMid3: string;
    introSuffix: string;
    tablistAria: string;
    detailKicker: string;
    kpiLabel: string;
    coreAssetsTitle: string;
    accountabilitiesTitle: string;
    winWinLabel: string;
    compTitle: string;
    compSubtitle: string;
    compTag: string;
    compHeaders: { member: string; status: string; fee: string; variable: string };
    adi30ExampleTitle: string;
    adi30ExampleBody: string;
    leverageTitle: string;
    leverageHeadline: string;
    leverageParagraphs: string[];
    winWinPoints: { title: string; detail: string }[];
    infraTitle: string;
    infraSubtitle: string;
    infraDomain: string;
    infraHeaders: { layer: string; propAccount: string; amx: string };
    profiles: PartnerProfile[];
    compensationRows: CompensationRow[];
    infrastructureSplit: InfrastructureSplitItem[];
  };
  chapter3: {
    kicker: string;
    title: string;
    intro: string;
    waterfallTitle: string;
    waterfallSubtitle: string;
    waterfallProfitLabel: string;
    waterfallHeaders: { step: string; stage: string; formula: string; amount: string; remaining: string };
    waterfallSteps: { step: string; label: string; formula: string; type: 'gross' | 'revshare' | 'opex' | 'sergiu' | 'adiFix' | 'adiVar' | 'final' }[];
    compareTitle: string;
    compareSubtitle: string;
    compareLineLabels: {
      header: string;
      gross: string;
      revShare: string;
      opex: string;
      sergiu: string;
      adiFix: string;
      adiVar: string;
      final: string;
      salesSuffix: string;
      note: string;
    };
    simTitle: string;
    simSubtitle: string;
    simFormulaLabel: string;
    resetBtn: string;
    inputs: {
      challenges: string;
      ticket: string;
      revShare: string;
      adi30Pct: string;
      adi30EstSuffix: string;
      opex: string;
      sergiuFee: string;
      adiFee: string;
      lockedComm: string;
      lockedDiscount: string;
      fixedTag: string;
    };
    outputs: {
      gross: string;
      revShare: string;
      fixedTotal: string;
      adiVar: string;
      breakEven: string;
      breakEvenUnit: string;
      marginPerSale: string;
      payback: string;
      paybackMonth: string;
      paybackNone: string;
      paybackSub: string;
      finalTitle: string;
      allocTitle: string;
      allocOpex: string;
      allocSergiu: string;
      allocAdiFix: string;
      allocAdiVar: string;
      allocAndrew: string;
    };
    startupTitle: string;
    opexTitle: string;
    opexTotalLabel: string;
    startupCosts: { item: string; amountLabel: string; payer: string }[];
    monthlyOpexItems: { item: string; amountEur: number }[];
    conclusionKicker: string;
    conclusionText: string;
    presets: ScenarioPreset[];
  };
  chapter4: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    fig2Caption: string;
    pillarsTitle: string;
    cadenceLabel: string;
    pillars: MarketingPillar[];
    transparencyTitle: string;
    transparencySubtitle: string;
    transHeaders: { dim: string; industry: string; amx: string };
    transparencyRows: TransparencyComparisonRow[];
  };
  chapter5: {
    kicker: string;
    title: string;
    subtitle: string;
    progressLabel: string;
    resetBtn: string;
    allPhasesLabel: string;
    kpiLabel: string;
    phases: RoadmapPhase[];
  };
  chapter6: {
    kicker: string;
    title: string;
    subtitle: string;
    compareTitle: string;
    compareHeaders: { criterion: string; classic: string; amx: string };
    whiteLabelComparison: { criterion: string; classic: string; amx: string }[];
    registerTitle: string;
    registerHeaders: { vector: string; severity: string; classic: string; mitigation: string; owner: string };
    risks: RiskItem[];
  };
  modal: {
    fileName: string;
    subtitle: string;
    copy: string;
    copied: string;
    download: string;
    pdf: string;
    closeAria: string;
  };
  footer: {
    note: string;
  };
}

export const HERO_IMAGE = '/src/assets/images/amx_hero_architecture_1798365139598.jpg';
export const EDITORIAL_TRADING_IMAGE = '/src/assets/images/amx_trading_editorial_1798365140102.jpg';

export const COMPENSATION_CONSTANTS = {
  setupCostUsd: 3000,
  setupCostEurApprox: 2780,
  sergiuFeeEur: 1500,
  adiFixedFeeEur: 1500,
  adi30DiscountPct: 30,
  adi30CommissionPct: 10,
  defaultAdi30SharePct: 40,
};

export function calculateMonthlyCashflow(params: {
  challenges: number;
  avgTicketEur: number;
  revSharePct: number;
  opexEur: number;
  adi30SharePct?: number;
  sergiuFeeEur?: number;
  adiFixedFeeEur?: number;
}): MonthlyCashflowBreakdown {
  const {
    challenges,
    avgTicketEur,
    revSharePct,
    opexEur,
    adi30SharePct = COMPENSATION_CONSTANTS.defaultAdi30SharePct,
    sergiuFeeEur = COMPENSATION_CONSTANTS.sergiuFeeEur,
    adiFixedFeeEur = COMPENSATION_CONSTANTS.adiFixedFeeEur,
  } = params;

  const grossRevenue = challenges * avgTicketEur;
  const revShareIncome = grossRevenue * (revSharePct / 100);
  const totalFixedCosts = opexEur + sergiuFeeEur + adiFixedFeeEur;
  const afterOpex = revShareIncome - opexEur;
  const afterSergiuFee = afterOpex - sergiuFeeEur;
  const afterAdiFixedFee = afterSergiuFee - adiFixedFeeEur;

  // Exact formula: Commission = (Sales × ADI30 % × Avg Ticket × 0.70) × 10%
  const discountMultiplier = 1 - COMPENSATION_CONSTANTS.adi30DiscountPct / 100; // 0.70
  const commissionRate = COMPENSATION_CONSTANTS.adi30CommissionPct / 100; // 0.10
  const adi30Challenges = Math.round(challenges * (adi30SharePct / 100));
  const adi30NetTicketEur = avgTicketEur * discountMultiplier;
  const adi30CollectedEur = challenges * (adi30SharePct / 100) * adi30NetTicketEur;
  const adi30CommissionEur = adi30CollectedEur * commissionRate;

  const andrewFinalProfit = afterAdiFixedFee - adi30CommissionEur;

  const revSharePerSale = avgTicketEur * (revSharePct / 100);
  const adiCommissionPerSale = (adi30SharePct / 100) * adi30NetTicketEur * commissionRate;
  const contributionMarginPerSale = revSharePerSale - adiCommissionPerSale;
  const breakEvenChallenges =
    contributionMarginPerSale > 0 ? Math.ceil(totalFixedCosts / contributionMarginPerSale) : null;

  const setupPaybackMonths =
    andrewFinalProfit > 0 ? Math.ceil(COMPENSATION_CONSTANTS.setupCostEurApprox / andrewFinalProfit) : null;

  return {
    challenges,
    avgTicketEur,
    revSharePct,
    opexEur,
    sergiuFeeEur,
    adiFixedFeeEur,
    adi30SharePct,
    grossRevenue,
    revShareIncome,
    totalFixedCosts,
    afterOpex,
    afterSergiuFee,
    afterAdiFixedFee,
    adi30Challenges,
    adi30NetTicketEur,
    adi30CollectedEur,
    adi30CommissionEur,
    andrewFinalProfit,
    adiCommissionPerSale,
    contributionMarginPerSale,
    breakEvenChallenges,
    setupPaybackMonths,
  };
}

export function formatCurrency(amount: number, currency: 'EUR' | 'USD' = 'EUR'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export const CONTENT: Record<Language, LocalizedContent> = {
  en: {
    meta: {
      brand: 'AMXprop',
      domain: 'amteam.live',
      partnerInfra: 'PropAccount (FPFX Tech)',
      documentDate: 'December 2026',
      edition: 'Executive Business Plan',
      locationTag: 'Dubai, UAE · Global Operations',
    },
    nav: {
      summary: 'Summary',
      structure: 'Structure',
      financials: 'Financials',
      marketing: 'Marketing',
      roadmap: 'Roadmap',
      risks: 'Risks',
      exportMd: 'Export .md',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Language',
    },
    hero: {
      title: 'AMXprop: Radical transparency in funded trading.',
      subtitle:
        'Executive business plan for a White-Label Prop Trading firm powered by PropAccount (FPFX Tech). Zero custom engine build, capped initial capital risk, and distribution anchored in a real audience and verified on-chain payouts.',
      primaryCta: 'Explore Financials',
      secondaryCta: 'Read Markdown',
      pdfCta: 'PDF / Print',
      fig1Caption:
        'Fig. 1 — Institutional positioning: enterprise PropAccount infrastructure backed by transparent leadership.',
      keyFigures: [
        {
          value: '~$3,000',
          label: 'White-Label initial setup',
          note: '100% funded by Andrew NFX (~€2,780)',
        },
        {
          value: '$2.5M+',
          label: 'Verified on-chain payouts',
          note: 'Real track record brought by Andrew NFX',
        },
        {
          value: '30%–50%',
          label: 'AMXprop Revenue Share',
          note: 'Recurring share per evaluation via PropAccount',
        },
        {
          value: '€1,000',
          label: 'Monthly OpEx budget',
          note: 'Ads, content production, and SaaS tooling',
        },
      ],
    },
    chapter1: {
      kicker: 'Chapter 01',
      title: 'Executive Summary',
      lead: 'An asymmetric opportunity: minimal fixed entry cost, globally tested technology, one sole owner (100% equity), and two elite collaborators eliminating the top failure modes of modern prop firms.',
      visionLabel: 'Vision',
      vision:
        'AMXprop (amteam.live) is engineered to become the most transparent and trusted funded trading firm for disciplined traders across Europe, the Middle East, and global markets — stripping away hidden rules, opacity, and conflicts of interest that have eroded trust across the prop trading industry.',
      missionLabel: 'Mission',
      mission:
        'Provide structured access to simulated capital and publicly verifiable payouts on proven enterprise infrastructure (PropAccount / FPFX Tech), paired with radical transparency and a methodology backed by over $2.5M+ in verified on-chain payouts.',
      contextLabel: 'Market Timing',
      whyNow:
        'Between 2024 and 2026, dozens of DIY prop firms collapsed under improvised tech, liquidity pressure, or broken payouts. Serious traders no longer chase anonymous 70% discount banners — they demand visible leadership, plain-English rules, and reliable execution.',
      quote:
        'We are not rebuilding a trading engine from scratch to compete with FPFX Tech engineers. We deploy mature White-Label infrastructure so we can win the only battle that matters: trader trust.',
      quoteCaption: 'AMXprop Guiding Principle · PropAccount (FPFX Tech)',
    },
    chapter2: {
      kicker: 'Chapter 02',
      title: 'Ownership & Final Compensation Structure',
      introPrefix: '',
      andrewBold: 'Andrew NFX owns 100% of the company and remaining net profit',
      introMid1: ' (no monthly fee), ',
      sergiuBold: 'Sergiu',
      introMid2: ' receives a fixed guaranteed monthly fee only, and ',
      adiBold: 'Adi',
      introMid3: ' receives a fixed monthly fee plus a ',
      introSuffix: '10% direct commission on actual collected revenue via promo code ADI30 (30% buyer discount).',
      tablistAria: 'Owner and Premium Collaborator profiles',
      detailKicker: 'Detailed role profile',
      kpiLabel: 'Core KPIs',
      coreAssetsTitle: 'Core assets contributed',
      accountabilitiesTitle: 'Executive accountabilities',
      winWinLabel: 'Why this role is win-win',
      compTitle: 'Final compensation architecture',
      compSubtitle:
        'Institutional, predictable, and free of ambiguous "net profit" accounting debates.',
      compTag: 'Promo code: ADI30 (-30% buyer · +10% collected)',
      compHeaders: {
        member: 'Member',
        status: 'Status',
        fee: 'Fixed Monthly Fee',
        variable: 'Variable / Residual Profit',
      },
      adi30ExampleTitle: 'ADI30 Calculation Example:',
      adi30ExampleBody:
        'On a €200 list-price challenge, the 30% buyer discount sets actual collected revenue at €140. Adi earns a direct 10% commission of €14 per transaction.',
      leverageTitle: 'The Time Leverage Principle & Financial Discipline',
      leverageHeadline:
        'The worst thing the AMX team can do to any business is stop giving it their time.',
      leverageParagraphs: [
        'Without Adi’s audience and public trust, and without Sergiu’s technical and operational execution, the PropAccount platform remains a high-performance engine with no fuel. Guaranteed fixed monthly fees lock in executive priority, stability, and speed.',
        'Andrew NFX shoulders the initial capital risk (~$3,000), takes €0 monthly fee (as owner, not contractor), and retains 100% of remaining profit after all costs. Adi adds a clean, auditable volume incentive through code ADI30 (30% discount to clients, 10% commission on actual collected funds).',
      ],
      winWinPoints: [
        {
          title: 'Zero net-profit disputes',
          detail:
            'Collaborator payouts are either fixed monthly fees or calculated directly from actual collected ADI30 transactions — verifiable down to the receipt.',
        },
        {
          title: 'Direct volume alignment',
          detail:
            'Adi is directly incentivized to drive high-intent volume by offering his community a real 30% discount via ADI30.',
        },
        {
          title: '100% owner upside',
          detail:
            'Andrew retains 100% of residual profit after predictable OpEx, fixed fees, and capped ADI30 commission — with zero equity dilution.',
        },
        {
          title: 'Guaranteed infra stability',
          detail:
            'Sergiu has the security of a fixed monthly retainer to run infrastructure, KYC, compliance, and uptime at institutional standards.',
        },
      ],
      infraTitle: 'Technology vs. Growth separation',
      infraSubtitle:
        'PropAccount (FPFX Tech) absorbs technical complexity and compliance; AMXprop retains 100% control over brand, audience, and trust.',
      infraDomain: 'Owned domain: amteam.live',
      infraHeaders: {
        layer: 'Operational Layer',
        propAccount: 'PropAccount (FPFX Tech)',
        amx: 'AMXprop (amteam.live)',
      },
      profiles: [
        {
          id: 'andrew',
          name: 'Andrew NFX',
          roleTitle: 'Owner & Sponsor (100% Equity · Dubai, UAE)',
          equityLabel: '100% Profit · €0 Fee',
          contributionSummary:
            'Owns 100% of AMXprop and 100% of net profit remaining after all costs. Funds the initial setup (~$3,000), takes no monthly fee, and anchors legitimacy with $2.5M+ in verified on-chain payouts.',
          coreAssets: [
            'Sole ownership (100% equity) of AMXprop and the amteam.live digital asset',
            'Full funding for White-Label PropAccount onboarding (~$3,000)',
            'Rare, verifiable on-chain track record ($2.5M+ in prop trading payouts)',
          ],
          accountabilities: [
            'Final strategic authority on pricing, scaling, and capital allocation',
            'Validation of evaluation risk parameters (drawdown, profit targets, consistency)',
            'Public legitimacy anchor across launch broadcasts and transparency audits',
            'Zero monthly fee: compensated strictly from 100% remaining net profit',
          ],
          winWinRationale:
            'Capped initial downside (~$3,000), zero equity dilution, and complete cost visibility. Retains 100% of residual upside after predictable fixed fees and ADI30 commission.',
          kpiFocus: '100% equity · €0 monthly fee · Net profit after all costs',
        },
        {
          id: 'sergiu',
          name: 'Sergiu',
          roleTitle: 'Premium Collaborator · COO / CTO & Operations',
          equityLabel: '€1,500–€2,000 Fixed',
          contributionSummary:
            'Compensated strictly with a fixed guaranteed monthly fee (e.g. €1,500–€2,000/month), with 0% commission or profit share. Responsible for technical and operational stability.',
          coreAssets: [
            'Supreme leverage: dedicated time and end-to-end technical execution',
            'Complete integration of PropAccount, SumSub KYC, tracking, and executive dashboard',
            'Operational discipline across compliance, support SLA, and reputation',
          ],
          accountabilities: [
            'Full setup and uptime on amteam.live (PropAccount, DNS, SSL, transactional email)',
            'Building and operating the internal executive dashboard (Overview, Risk, Marketing, Black Box)',
            'Supervising SumSub KYC flows, payments, disputes, and FPFX Tech escalations',
            'Active reputation management on Trustpilot, WikiFX, and daily support SLA (< 4h)',
          ],
          winWinRationale:
            'A predictable fixed fee independent of short-term sales volatility protects core infrastructure focus and keeps platform reliability at institutional levels daily.',
          kpiFocus: 'Fixed guaranteed fee · 0% variable · 99.9% uptime · Trustpilot ≥ 4.5',
        },
        {
          id: 'adi',
          name: 'Adi',
          roleTitle: 'Premium Collaborator · Face of Brand & Distribution',
          equityLabel: 'Fixed + 10% ADI30',
          contributionSummary:
            'Fixed guaranteed monthly fee (e.g. €1,500–€2,000/month) PLUS 10% direct commission on all actual collected revenue generated via promo code ADI30 (30% discount for buyers).',
          coreAssets: [
            'Supreme leverage: dedicated time and an active, high-trust trading audience',
            'Organic public trust — the strongest possible driver of lower CAC',
            'Exclusive trackable promo code ADI30 (-30% buyer discount, receipt-level attribution)',
          ],
          accountabilities: [
            'Content strategy and delivery (YouTube, TikTok, Instagram, Telegram/Discord)',
            'Responsible promotion of ADI30 to drive organic evaluation volume',
            'Direct stewardship of ambassadors and community relations',
            'Positioning AMXprop as the transparent antidote to prop firm scams',
          ],
          winWinRationale:
            'Pairs the stability of a guaranteed retainer with uncapped performance upside: 10% strictly on collected ADI30 receipts — zero net-profit ambiguity, real 30% value for the audience.',
          kpiFocus: 'Fixed fee + 10% ADI30 collected · Monthly volume · Conversion rate',
        },
      ],
      compensationRows: [
        {
          person: 'Andrew NFX',
          status: 'Owner (100% Equity)',
          monthlyFee: 'No monthly fee (€0)',
          variableOrProfit: '100% of remaining net profit after all costs',
          scope: 'Covers initial setup (~$3,000) and owns the company outright',
        },
        {
          person: 'Sergiu',
          status: 'Premium Collaborator · COO / CTO',
          monthlyFee: '€1,500 – €2,000 / mo (fixed, guaranteed)',
          variableOrProfit: 'No percentage of sales or profit (0%)',
          scope: 'Technical stability, PropAccount, SumSub KYC, and daily ops',
        },
        {
          person: 'Adi',
          status: 'Premium Collaborator · Brand & Growth',
          monthlyFee: '€1,500 – €2,000 / mo (fixed, guaranteed)',
          variableOrProfit: '10% direct commission on actual collected ADI30 sales',
          scope: 'Code ADI30 grants buyers a 30% discount at checkout',
        },
      ],
      infrastructureSplit: [
        {
          layer: 'Trading & Risk Engine',
          propAccountScope:
            'Servers, price feeds, daily/max drawdown rules, position sizing, and automated abuse detection (FPFX Tech).',
          amxScope: 'Defining commercial challenge tiers and risk profiles validated by Andrew NFX.',
        },
        {
          layer: 'Compliance & KYC',
          propAccountScope:
            'Automated SumSub identity verification, AML/sanctions screening, and e-contract signing.',
          amxScope: 'Clear trader communication and fast onboarding guidance.',
        },
        {
          layer: 'Payments & Payouts',
          propAccountScope:
            'Card/crypto gateways, chargeback protection, automated profit-split math, and payout execution.',
          amxScope: 'Public payout policies, on-chain proof logs, and Tier-1 support.',
        },
        {
          layer: 'Brand, Growth & Trust',
          propAccountScope: 'Customizable White-Label dashboard hosted on amteam.live.',
          amxScope: '100% control over brand, audience, marketing, affiliates, and public trust.',
        },
      ],
    },
    chapter3: {
      kicker: 'Chapter 03',
      title: 'Financial Model & Cashflow Waterfall',
      intro:
        'Every euro generated through PropAccount follows a clean, auditable monthly waterfall: OpEx, fixed guaranteed fees for Sergiu and Adi, variable ADI30 commission, and 100% residual profit retained by Andrew NFX.',
      waterfallTitle: 'Cashflow Waterfall — Concrete Monthly Example',
      waterfallSubtitle:
        'Step-by-step math for 110 challenges sold at €200 each (40% Revenue Share, 40% using promo code ADI30).',
      waterfallProfitLabel: 'Andrew Final Profit',
      waterfallHeaders: {
        step: 'Step',
        stage: 'Financial Line',
        formula: 'Formula / Detail',
        amount: 'Amount',
        remaining: 'Remaining',
      },
      waterfallSteps: [
        { step: '1', label: 'Gross Revenue', formula: '110 × €200', type: 'gross' },
        { step: '2', label: 'AMXprop Revenue Share (40%)', formula: '40% × €22,000', type: 'revshare' },
        { step: '3', label: 'Less Monthly OpEx', formula: 'Ads, content, SaaS', type: 'opex' },
        { step: '4', label: 'Less Sergiu Fee (fixed)', formula: 'COO / CTO · tech stability', type: 'sergiu' },
        { step: '5', label: 'Less Adi Fee (fixed)', formula: 'Brand & growth retainer', type: 'adiFix' },
        { step: '6', label: 'Less Adi Commission (10% ADI30)', formula: '44 × €140 = €6,160 × 10%', type: 'adiVar' },
        { step: '7', label: 'Andrew Final Profit (100% Owner)', formula: 'Net profit after all costs', type: 'final' },
      ],
      compareTitle: 'Monthly scenario comparison',
      compareSubtitle:
        'Apples-to-apples assumptions: €200 list ticket · 40% Revenue Share · 40% sales via ADI30 (€140 collected → €14 commission/sale).',
      compareLineLabels: {
        header: 'Financial Line',
        gross: 'Gross Revenue',
        revShare: 'Revenue Share (40%)',
        opex: 'Monthly OpEx',
        sergiu: 'Sergiu Fee (fixed)',
        adiFix: 'Adi Fee (fixed)',
        adiVar: 'Adi Commission (ADI30)',
        final: 'Andrew Final Profit (100%)',
        salesSuffix: 'sales',
        note: 'In the Conservative scenario (50 sales), the -€280 gap shows full monthly break-even (covering OpEx + both €1,500 fixed fees + variable ADI30 commission) is reached at approximately 54 challenges/month.',
      },
      simTitle: 'Interactive financial simulator',
      simSubtitle: 'Drag sliders or type exact numbers. Every output updates live.',
      simFormulaLabel: 'Commission = (Sales × ADI30 % × Avg Ticket × 0.70) × 10%',
      resetBtn: 'Reset',
      inputs: {
        challenges: 'Evaluations sold / mo',
        ticket: 'Average ticket (€)',
        revShare: 'AMXprop Revenue Share (%)',
        adi30Pct: '% sales via ADI30 code',
        adi30EstSuffix: 'est. orders',
        opex: 'Monthly OpEx (€)',
        sergiuFee: 'Sergiu monthly fee (€)',
        adiFee: 'Adi fixed monthly fee (€)',
        lockedComm: 'Adi commission',
        lockedDiscount: 'ADI30 discount',
        fixedTag: 'fixed',
      },
      outputs: {
        gross: 'Gross Revenue',
        revShare: 'AMXprop Revenue Share',
        fixedTotal: 'Total OpEx + Fees',
        adiVar: 'Adi Variable Commission',
        breakEven: 'Break-even volume',
        breakEvenUnit: 'sales/mo',
        marginPerSale: 'Net margin',
        payback: 'Setup payback',
        paybackMonth: 'Month',
        paybackNone: 'Profit ≤ 0',
        paybackSub: 'Setup ~$3,000 (~€2,780)',
        finalTitle: 'Andrew Final Profit (100% Owner · €0 Fee)',
        allocTitle: 'Instant Revenue Share allocation',
        allocOpex: 'Operational OpEx',
        allocSergiu: 'Sergiu fixed fee (COO / CTO)',
        allocAdiFix: 'Adi fixed fee (Brand & Growth)',
        allocAdiVar: 'Adi commission (10% × ADI30 collected)',
        allocAndrew: 'Andrew final profit (100% Owner)',
      },
      startupTitle: 'One-time launch costs',
      opexTitle: 'Monthly OpEx breakdown',
      opexTotalLabel: '€1,000 / mo',
      startupCosts: [
        { item: 'White-Label PropAccount setup (FPFX Tech)', amountLabel: '~$3,000 (~€2,780)', payer: 'Andrew NFX' },
        { item: 'Domain amteam.live, DNS, SSL & business email', amountLabel: '< €60', payer: 'Operational' },
        { item: 'Brand identity, landing page & tracking setup', amountLabel: 'Built in-house (Sergiu & Adi)', payer: 'Premium Collaborators' },
      ],
      monthlyOpexItems: [
        { item: 'Paid ads & retargeting (Meta / YouTube / TikTok)', amountEur: 500 },
        { item: 'Video editing, content production & design', amountEur: 300 },
        { item: 'SaaS tooling (Analytics, CRM, Email, Trustpilot)', amountEur: 200 },
      ],
      conclusionKicker: 'Chapter 03 Conclusion',
      conclusionText:
        'The model is transparent and predictable. Andrew knows exactly what he pays each month (OpEx + Fixed Fees + Adi Commission), and Adi is directly motivated to drive volume through code ADI30 — with zero complicated net-profit math.',
      presets: [
        {
          id: 'conservative',
          label: 'Conservative (50)',
          shortLabel: '50',
          description: 'Prudent launch pace (50 challenges × €200, 40% ADI30).',
          monthlyChallenges: 50,
          avgTicketEur: 200,
          revSharePct: 40,
          monthlyOpexEur: 1000,
        },
        {
          id: 'base',
          label: 'Base Case (110)',
          shortLabel: '110',
          description: 'Target operating pace (110 challenges × €200 → €4,184 Andrew profit).',
          monthlyChallenges: 110,
          avgTicketEur: 200,
          revSharePct: 40,
          monthlyOpexEur: 1000,
        },
        {
          id: 'accelerated',
          label: 'Accelerated (300)',
          shortLabel: '300',
          description: 'Scaling pace (300 challenges × €200 fueled by payout proof and ADI30).',
          monthlyChallenges: 300,
          avgTicketEur: 200,
          revSharePct: 40,
          monthlyOpexEur: 1000,
        },
      ],
    },
    chapter4: {
      kicker: 'Chapter 04',
      title: 'Marketing Strategy & Radical Transparency',
      p1: 'While competitors burn cash on generic hype ads, AMXprop leverages a moat that cannot be copied: Adi’s high-trust organic audience paired with Andrew NFX’s verifiable on-chain proof ($2.5M+ payouts).',
      p2: 'Trust is never bought with fake 70%-off countdown timers. It is earned with visible leadership, one-page plain-English rules, and every payout verified promptly.',
      fig2Caption:
        'Fig. 2 — Editorial “Anti-Gimmick” posture: speaking to disciplined traders, not hype hunters.',
      pillarsTitle: 'Four editorial acquisition pillars',
      cadenceLabel: 'Cadence',
      pillars: [
        {
          index: '01',
          title: 'Real Proof & Methodology',
          format: 'Long-form YouTube · Live Q&A',
          objective: 'Anchor instant credibility with Andrew’s $2.5M+ on-chain payouts and open breakdowns of risk parameters.',
          cadence: '1 deep-dive + 1 live Q&A / week',
          channel: 'YouTube & Discord',
        },
        {
          index: '02',
          title: 'Radical Payout Transparency',
          format: 'Short-form (Reels / TikTok / Shorts)',
          objective: 'Publish approved payouts with verifiable proof (GDPR-safe summary & TXID when settled on-chain) and true processing speed.',
          cadence: '3–5 shorts / week',
          channel: 'TikTok, IG, YouTube',
        },
        {
          index: '03',
          title: 'Exposing “Prop Firm Scams”',
          format: 'Educational video · Carousels',
          objective: 'Contrast toxic industry fine print (hidden intraday trailing drawdown, surprise consistency caps) directly with AMXprop rules.',
          cadence: '2 comparisons / week',
          channel: 'IG, X, Telegram',
        },
        {
          index: '04',
          title: 'Disciplined Trader Culture',
          format: 'Case studies · Funded interviews',
          objective: 'Turn consistently paid traders into credible advocates who attract peers through process rather than lifestyle hype.',
          cadence: '2 case studies / month',
          channel: 'YouTube, Site, Email',
        },
      ],
      transparencyTitle: 'Defeating the “prop firm scam” stigma',
      transparencySubtitle:
        'The AMXprop standard converts the industry’s deepest trader fears into direct conversion and retention advantages.',
      transHeaders: { dim: 'Dimension', industry: 'Opaque industry norm', amx: 'AMXprop standard' },
      transparencyRows: [
        {
          dimension: 'Leadership Identity',
          industryProblem: 'Anonymous offshore shells hiding behind generic ticket queues.',
          amxStandard: 'Public owner and accountable team (Andrew NFX, Adi, Sergiu) present on video and community channels.',
        },
        {
          dimension: 'Infrastructure & KYC',
          industryProblem: 'Improvised servers, execution outages, and arbitrary withdrawal holds.',
          amxStandard: 'PropAccount (FPFX Tech) + automated SumSub KYC — algorithmic rule enforcement, zero human bias.',
        },
        {
          dimension: 'Hidden Fine Print',
          industryProblem: '20-page legal PDFs weaponized only after a trader requests a payout.',
          amxStandard: 'Single-page plain-English rule summary shown clearly before checkout.',
        },
        {
          dimension: 'Payout Proof',
          industryProblem: 'Editable screenshots and unverified certificate graphics.',
          amxStandard: 'Monthly public payout ledger with on-chain TXID verification for crypto payouts.',
        },
        {
          dimension: 'Trustpilot & WikiFX',
          industryProblem: 'Astroturfed reviews, deleted criticism, and stonewalled customers.',
          amxStandard: 'Documented public response to every review (positive or negative) within 24 hours.',
        },
      ],
    },
    chapter5: {
      kicker: 'Chapter 05',
      title: '90-Day Launch Roadmap',
      subtitle:
        'Three decisive phases with accountable owners and measurable KPIs. Progress saves locally on your device so leadership can track launch readiness.',
      progressLabel: 'Progress',
      resetBtn: 'Reset',
      allPhasesLabel: 'All phases (90d)',
      kpiLabel: 'Target KPIs',
      phases: [
        {
          id: 'phase-1',
          phaseNumber: 'Phase 1',
          shortLabel: 'Days 1–30',
          title: 'Setup, Infrastructure & Validation',
          timeframe: 'Days 1–30',
          summary:
            'Build the technical and commercial foundation on PropAccount, lock risk parameters with Andrew NFX, and ready the launch assets before turning on paid spend.',
          primaryKpi: '100% live platform · 10 E2E tests passed · Waitlist ≥ 250 traders',
          deliverables: [
            { id: 'm1', text: 'Finalize agreements: 100% Andrew ownership + fixed monthly retainers & ADI30 terms', owner: 'Team', week: 'W1' },
            { id: 'm2', text: 'Activate White-Label PropAccount (FPFX Tech) contract & fund setup (~$3,000)', owner: 'Andrew', week: 'W1' },
            { id: 'm3', text: 'Configure amteam.live domain, DNS, SSL, transactional email & tracking pixels', owner: 'Sergiu', week: 'W2' },
            { id: 'm4', text: 'Lock challenge tiers, drawdown rules, and payout structure', owner: 'Andrew', week: 'W2' },
            { id: 'm5', text: 'Run end-to-end tests: checkout, SumSub KYC, and risk breach trigger', owner: 'Sergiu', week: 'W3' },
            { id: 'm6', text: 'Publish 1-page rules, launch management dashboard & claim Trustpilot/WikiFX', owner: 'Sergiu', week: 'W4' },
            { id: 'm7', text: 'Pre-launch waitlist campaign across Adi’s core trading audience', owner: 'Adi', week: 'W4' },
          ],
        },
        {
          id: 'phase-2',
          phaseNumber: 'Phase 2',
          shortLabel: 'Days 31–60',
          title: 'Public Launch & Aggressive Growth',
          timeframe: 'Days 31–60',
          summary:
            'Activate Adi’s audience with ADI30, host the live launch with Andrew NFX, pass full monthly break-even (~54 sales), and publish the first wave of verified payouts.',
          primaryKpi: '50–110 sales · Full fixed break-even reached · First 10+ verified reviews',
          deliverables: [
            { id: 'm8', text: 'Official launch livestream with Adi & Andrew NFX (model walkthrough + live Q&A)', owner: 'Adi', week: 'W5' },
            { id: 'm9', text: 'Open initial batch with ADI30 (-30% buyer discount) without eroding list pricing', owner: 'Adi', week: 'W5' },
            { id: 'm10', text: 'Launch retargeting ads (€500/mo) aimed at site visitors and warm followers', owner: 'Adi', week: 'W6' },
            { id: 'm11', text: 'Publish first transparency report (sales, pass rates, support SLA)', owner: 'Sergiu', week: 'W6' },
            { id: 'm12', text: 'Daily SumSub KYC monitoring, < 4h support SLA, and active Trustpilot requests', owner: 'Sergiu', week: 'W7' },
            { id: 'm13', text: 'Onboard first 5–10 vetted affiliates with clean educator communities', owner: 'Adi', week: 'W8' },
          ],
        },
        {
          id: 'phase-3',
          phaseNumber: 'Phase 3',
          shortLabel: 'Days 61–90',
          title: 'Optimization, Proof & Scaling',
          timeframe: 'Days 61–90',
          summary:
            'Turn verified early payouts into high-ROI marketing assets, optimize account tier mix, recover Andrew’s initial setup capital, and prepare MENA/EU expansion.',
          primaryKpi: '120–300 sales/mo · Setup fully recovered · Trustpilot ≥ 4.5',
          deliverables: [
            { id: 'm14', text: 'Launch verified payout proof campaign & video interviews with paid traders', owner: 'Adi', week: 'W9' },
            { id: 'm15', text: 'Quarterly financial reconciliation: Rev Share, ADI30 payouts & setup recovery', owner: 'Sergiu', week: 'W10' },
            { id: 'm16', text: 'Optimize account sizes (10k / 25k / 50k / 100k) from live purchase data', owner: 'Andrew', week: 'W10' },
            { id: 'm17', text: 'Scale paid ads strictly from realized profit into lookalike global audiences', owner: 'Adi', week: 'W11' },
            { id: 'm18', text: 'Expand English/Arabic outreach for Dubai/MENA & EU affiliate scaling', owner: 'Team', week: 'W12' },
          ],
        },
        {
          id: 'phase-4',
          phaseNumber: 'Phase 4',
          shortLabel: 'Days 91–120',
          title: 'Scaling & GCC Market Entry',
          timeframe: 'Days 91–120',
          summary:
            'Leverage momentum to enter the GCC market, activate Arabic localization, and establish presence in UAE/Saudi/Qatar with high purchasing power.',
          primaryKpi: '150+ challenges/mo · 20% revenue from GCC · First 50 Arabic-speaking traders',
          deliverables: [
            { id: 'm19', text: 'Launch Arabic version of amteam.live (RTL support, IBM Plex Sans Arabic)', owner: 'Sergiu', week: 'W13' },
            { id: 'm20', text: 'Create GCC-specific content featuring Andrew’s Dubai presence and credibility', owner: 'Adi', week: 'W13-14' },
            { id: 'm21', text: 'Partner with 3-5 Arabic-speaking trading influencers for the affiliate program', owner: 'Adi', week: 'W14' },
            { id: 'm22', text: 'Implement GCC-specific payment methods (local bank transfers, regional crypto)', owner: 'Sergiu', week: 'W15' },
            { id: 'm23', text: 'Launch first GCC-focused ad campaign (€500 budget) targeting UAE/Saudi/Qatar', owner: 'Adi', week: 'W16' },
          ],
        },
        {
          id: 'phase-5',
          phaseNumber: 'Phase 5',
          shortLabel: 'Days 121–150',
          title: 'Automation & Operational Excellence',
          timeframe: 'Days 121–150',
          summary:
            'Decouple revenue growth from manual workload. Automate repetitive tasks to handle 2x-3x the volume with the same operational effort.',
          primaryKpi: 'Support response < 2h · KYC approval < 3min · 0 manual interventions for standard cases',
          deliverables: [
            { id: 'm24', text: 'Deploy AI-powered chatbot on website & Telegram for 80% of repetitive FAQ', owner: 'Sergiu', week: 'W18' },
            { id: 'm25', text: 'Automate post-payout workflow: success email → optional challenge repurchase discount', owner: 'Sergiu', week: 'W19' },
            { id: 'm26', text: 'Build advanced Partner Dashboard for affiliates to track ADI30 performance in real-time', owner: 'Sergiu', week: 'W19-20' },
            { id: 'm27', text: 'Establish weekly operational review meeting (Andrew, Adi, Sergiu) for KPI alignment', owner: 'Team', week: 'W20' },
            { id: 'm28', text: 'Document all operational procedures in internal wiki for future team scaling', owner: 'Sergiu', week: 'W21' },
          ],
        },
        {
          id: 'phase-6',
          phaseNumber: 'Phase 6',
          shortLabel: 'Days 151–180',
          title: 'Maturity & Strategic Expansion',
          timeframe: 'Days 151–180',
          summary:
            'Solidify market position, explore strategic partnerships, and prepare for Year 2 scaling with new asset classes or geographic expansion.',
          primaryKpi: '250+ challenges/mo · €12,000+ monthly net profit (Andrew) · 5+ strategic partnerships',
          deliverables: [
            { id: 'm29', text: 'Conduct comprehensive 6-month business review (financials, KPIs, lessons learned)', owner: 'Team', week: 'W22' },
            { id: 'm30', text: 'Evaluate and negotiate strategic partnerships (trading educators, signal providers)', owner: 'Andrew & Adi', week: 'W23' },
            { id: 'm31', text: 'Launch "AMXprop Academy" free educational content series to attract organic traffic', owner: 'Adi', week: 'W24' },
            { id: 'm32', text: 'Implement advanced affiliate tier system (Bronze/Silver/Gold) with increasing rates', owner: 'Sergiu', week: 'W24-25' },
            { id: 'm33', text: 'Prepare Year 2 strategic plan: new asset classes, geographic expansion, team hiring', owner: 'Team', week: 'W26' },
          ],
        },
        {
          id: 'phase-4',
          phaseNumber: 'المرحلة 4',
          shortLabel: 'الأيام 91–120',
          title: 'التوسع ودخول سوق الخليج',
          timeframe: 'الأيام 91–120',
          summary:
            'استغلال الزخم لدخول سوق دول مجلس التعاون الخليجي، وتفعيل التوطين العربي، وترسيخ الوجود في الإمارات والسعودية وقطر.',
          primaryKpi: '150+ تحدي/شهرياً · 20% من الإيرادات من الخليج · أول 50 متداولاً ناطقاً بالعربية',
          deliverables: [
            { id: 'm19', text: 'إطلاق النسخة العربية من amteam.live (دعم RTL وخط IBM Plex Sans Arabic)', owner: 'Sergiu', week: 'أسبوع 13' },
            { id: 'm20', text: 'إنشاء محتوى مخصص للخليج يبرز وجود ومصداقية Andrew في دبي', owner: 'Adi', week: 'أسبوع 13-14' },
            { id: 'm21', text: 'الشراكة مع 3-5 مؤثرين في التداول ناطقين بالعربية لبرنامج التسويق بالعمولة', owner: 'Adi', week: 'أسبوع 14' },
            { id: 'm22', text: 'تطبيق طرق دفع مخصصة للخليج (تحويلات بنكية محلية، بوابات تشفير إقليمية)', owner: 'Sergiu', week: 'أسبوع 15' },
            { id: 'm23', text: 'إطلاق أول حملة إعلانية موجهة للخليج (ميزانية €500) تستهدف الإمارات/السعودية/قطر', owner: 'Adi', week: 'أسبوع 16' },
          ],
        },
        {
          id: 'phase-5',
          phaseNumber: 'المرحلة 5',
          shortLabel: 'الأيام 121–150',
          title: 'الأتمتة والتميز التشغيلي',
          timeframe: 'الأيام 121–150',
          summary:
            'فصل نمو الإيرادات عن العبء اليدوي. أتمتة المهام المتكررة للتعامل مع ضعف أو ثلاثة أضعاف الحجم بنفس الجهد التشغيلي.',
          primaryKpi: 'زمن رد الدعم < ساعتين · اعتماد KYC < 3 دقائق · 0 تدخلات يدوية للحالات القياسية',
          deliverables: [
            { id: 'm24', text: 'نشر روبوت محادثة مدعوم بالذكاء الاصطناعي على الموقع وتيليجرام لـ 80% من الأسئلة المتكررة', owner: 'Sergiu', week: 'أسبوع 18' },
            { id: 'm25', text: 'أتمتة سير عمل ما بعد الدفع: بريد نجاح → خصم اختياري لإعادة شراء التحدي', owner: 'Sergiu', week: 'أسبوع 19' },
            { id: 'm26', text: 'بناء لوحة تحكم متقدمة للشركاء لتتبع أداء رمز ADI30 في الوقت الفعلي', owner: 'Sergiu', week: 'أسبوع 19-20' },
            { id: 'm27', text: 'إرساء اجتماع مراجعة تشغيلي أسبوعي (Andrew, Adi, Sergiu) لمواءمة مؤشرات الأداء', owner: 'الفريق', week: 'أسبوع 20' },
            { id: 'm28', text: 'توثيق جميع الإجراءات التشغيلية في ويكي داخلي للتوسع المستقبلي للفريق', owner: 'Sergiu', week: 'أسبوع 21' },
          ],
        },
        {
          id: 'phase-6',
          phaseNumber: 'المرحلة 6',
          shortLabel: 'الأيام 151–180',
          title: 'النضج والتوسع الاستراتيجي',
          timeframe: 'الأيام 151–180',
          summary:
            'ترسيخ مكانة السوق، واستكشاف الشراكات الاستراتيجية، والاستعداد لتوسع السنة الثانية بفئات أصول جديدة أو توسع جغرافي.',
          primaryKpi: '250+ تحدي/شهرياً · €12,000+ صافي ربح شهري (Andrew) · 5+ شراكات استراتيجية',
          deliverables: [
            { id: 'm29', text: 'إجراء مراجعة شاملة لأعمال الـ 6 أشهر (المالية، مؤشرات الأداء، الدروس المستفادة)', owner: 'الفريق', week: 'أسبوع 22' },
            { id: 'm30', text: 'تقييم والتفاوض على شراكات استراتيجية (معلمي تداول، مقدمي إشارات)', owner: 'Andrew & Adi', week: 'أسبوع 23' },
            { id: 'm31', text: 'إطلاق سلسلة محتوى تعليمي مجاني "أكاديمية AMXprop" لجذب حركة مرور عضوية', owner: 'Adi', week: 'أسبوع 24' },
            { id: 'm32', text: 'تطبيق نظام مستويات متقدم للتسويق بالعمولة (برونزي/فضي/ذهبي) بمعدلات متزايدة', owner: 'Sergiu', week: 'أسبوع 24-25' },
            { id: 'm33', text: 'إعداد الخطة الاستراتيجية للسنة الثانية: فئات أصول جديدة، توسع جغرافي، توظيف فريق', owner: 'الفريق', week: 'أسبوع 26' },
          ],
        },
      ],
    },
    chapter6: {
      kicker: 'Chapter 06',
      title: 'Risk Analysis & Mitigation',
      subtitle:
        'The White-Label architecture neutralizes the fatal failure modes of young prop firms: heavy software capex, server instability, and uncapped fixed overhead.',
      compareTitle: 'Classic prop firm (own engine) vs. AMXprop (White-Label)',
      compareHeaders: {
        criterion: 'Structural Criterion',
        classic: 'Classic Model (Own Engine)',
        amx: 'AMXprop (White-Label)',
      },
      whiteLabelComparison: [
        { criterion: 'Launch capital required', classic: '$150,000 – $500,000+', amx: '~$3,000 (Andrew NFX)' },
        { criterion: 'Time-to-market', classic: '9 – 18 months', amx: '30 – 45 days' },
        { criterion: 'Permanent tech headcount', classic: '4 – 8 engineers & risk analysts', amx: '1 orchestrator (Sergiu)' },
        { criterion: 'KYC, payments & risk engine', classic: 'Built from scratch', amx: 'SumSub + FPFX Tech Day 1' },
        { criterion: 'Team strategic focus', classic: '80% tech firefighting / 20% growth', amx: '100% brand & acquisition' },
      ],
      registerTitle: 'Risk register & mitigation protocols',
      registerHeaders: {
        vector: 'Risk Vector',
        severity: 'Residual',
        classic: 'Classic exposure',
        mitigation: 'AMXprop mitigation',
        owner: 'Owner',
      },
      risks: [
        {
          id: 'r1',
          vector: 'Technical & Software Build Risk',
          severity: 'Low',
          severityLabel: 'Low',
          classicExposure: '$150k+ capex, critical execution bugs, 12+ months delay.',
          mitigation: 'Eliminated via production-proven PropAccount (FPFX Tech) White-Label stack.',
          owner: 'Sergiu',
        },
        {
          id: 'r2',
          vector: 'Financial & Liquidity Risk',
          severity: 'Low',
          severityLabel: 'Low',
          classicExposure: 'Uncapped payout exposure and bloated fixed staff payroll.',
          mitigation: 'Initial setup capped at ~$3,000; 30%–50% Rev Share preserves liquidity.',
          owner: 'Andrew & Sergiu',
        },
        {
          id: 'r3',
          vector: 'Reputational & “Scam” Perception',
          severity: 'Medium',
          severityLabel: 'Medium',
          classicExposure: 'Community backlash and unverified negative Trustpilot reviews.',
          mitigation: 'Public leadership, 1-page rules, on-chain proof & < 24h review responses.',
          owner: 'Adi & Sergiu',
        },
        {
          id: 'r4',
          vector: 'Acquisition & Rising CAC Risk',
          severity: 'Medium',
          severityLabel: 'Medium',
          classicExposure: '100% reliance on expensive, restricted finance paid ads.',
          mitigation: 'Adi’s organic audience + Andrew’s proof + ADI30 performance incentive.',
          owner: 'Adi',
        },
        {
          id: 'r5',
          vector: 'Compliance & Trader Fraud Risk',
          severity: 'Medium',
          severityLabel: 'Medium',
          classicExposure: 'Latency arbitrage, abusive copy-trading, fake IDs, chargebacks.',
          mitigation: 'Automated SumSub KYC/AML and FPFX Tech anti-abuse screening pre-payout.',
          owner: 'Sergiu',
        },
        {
          id: 'r6',
          vector: 'Vendor Dependency Risk',
          severity: 'Low',
          severityLabel: 'Low',
          classicExposure: 'Policy changes or downtime from a single tech vendor.',
          mitigation: 'Brand, amteam.live domain, email list & community remain 100% owned by AMXprop.',
          owner: 'Team',
        },
      ],
    },
    modal: {
      fileName: 'AMXprop-Executive-Business-Plan-EN.md',
      subtitle: 'Complete Markdown document ready for Notion, GitHub, or investor sharing.',
      copy: 'Copy Markdown',
      copied: 'Copied',
      download: 'Download .md',
      pdf: 'PDF',
      closeAria: 'Close modal',
    },
    footer: {
      note: 'Executive notice: Financial projections represent planning scenarios based on a 30%–50% White-Label Revenue Share, €1,000/mo OpEx, fixed monthly fees, and the ADI30 commission structure. Confidential memorandum prepared for Andrew NFX (100% Owner, Dubai) and Premium Collaborators (Adi & Sergiu).',
    },
  },

  ar: {
    meta: {
      brand: 'AMXprop',
      domain: 'amteam.live',
      partnerInfra: 'PropAccount (FPFX Tech)',
      documentDate: 'ديسمبر 2026',
      edition: 'خطة العمل التنفيذية',
      locationTag: 'دبي، الإمارات · عمليات عالمية',
    },
    nav: {
      summary: 'الملخص',
      structure: 'الهيكل',
      financials: 'المالية',
      marketing: 'التسويق',
      roadmap: 'الخارطة',
      risks: 'المخاطر',
      exportMd: 'تصدير .md',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      languageLabel: 'اللغة',
    },
    hero: {
      title: 'AMXprop: شفافية جذرية في التداول المموّل.',
      subtitle:
        'خطة عمل تنفيذية لإطلاق شركة تداول مموّل بنظام العلامة البيضاء (White-Label) عبر منصة PropAccount (FPFX Tech). دون بناء محرك تداول من الصفر، مع سقف محدد للمخاطر المالية وتوزيع يعتمد على جمهور حقيقي وعوائد موثقة على السلسلة (On-Chain).',
      primaryCta: 'استعراض التوقعات المالية',
      secondaryCta: 'قراءة نسخة Markdown',
      pdfCta: 'PDF / طباعة',
      fig1Caption:
        'شكل 1 — تموضع مؤسسي: بنية PropAccount المتقدمة مدعومة بقيادة واضحة وشفافة.',
      keyFigures: [
        {
          value: '~$3,000',
          label: 'تكلفة التأسيس الأولي',
          note: 'يموّلها بالكامل Andrew NFX (~€2,780)',
        },
        {
          value: '$2.5M+',
          label: 'دفعات موثقة On-Chain',
          note: 'سجل حقيقي ومثبت لدى Andrew NFX',
        },
        {
          value: '30%–50%',
          label: 'حصة الإيرادات AMXprop',
          note: 'عمولة متكررة لكل تقييم عبر PropAccount',
        },
        {
          value: '€1,000',
          label: 'الميزانية التشغيلية الشهرية',
          note: 'إعلانات، إنتاج محتوى، وأدوات تقنية',
        },
      ],
    },
    chapter1: {
      kicker: 'الفصل 01',
      title: 'الملخص التنفيذي',
      lead: 'فرصة غير متماثلة: تكلفة دخول ثابتة منخفضة، تقنية مختبرة عالمياً، مالك وحيد بنسبة 100%، ومتعاونان مميزان يقضيان على أبرز أسباب فشل شركات التداول المموّل.',
      visionLabel: 'الرؤية',
      vision:
        'تهدف AMXprop (amteam.live) إلى أن تصبح شركة التداول المموّل الأكثر شفافية وموثوقية للمتداولين المنضبطين في الشرق الأوسط وأوروبا والعالم — عبر إزالة القواعد المخفية وتضارب المصالح الذي أضر بثقة السوق.',
      missionLabel: 'الرسالة',
      mission:
        'توفير وصول منظم إلى رأس مال افتراضي ومدفوعات موثقة علناً على بنية مؤسسية مجربة (PropAccount / FPFX Tech)، مقترناً بمعيار شفافية جذرية ومنهجية مدعومة بأكثر من $2.5M+ دفعات موثقة On-Chain.',
      contextLabel: 'توقيت السوق',
      whyNow:
        'بين عامي 2024 و2026 انهارت عشرات الشركات المبنية بشكل ارتجالي بسبب ضعف التقنية أو أزمات السيولة. المتداول الجاد اليوم لا يبحث عن خصومات وهمية من مواقع مجهولة، بل عن قيادة معروفة وقواعد واضحة وتنفيذ مستقر.',
      quote:
        'نحن لا نعيد اختراع محرك تداول من الصفر لمنافسة مهندسي FPFX Tech. نستخدم بنية جاهزة وناضجة لنربح المعركة الحاسمة: ثقة المتداولين.',
      quoteCaption: 'المبدأ التوجيهي لـ AMXprop · PropAccount (FPFX Tech)',
    },
    chapter2: {
      kicker: 'الفصل 02',
      title: 'هيكل الملكية ونظام التعويضات النهائي',
      introPrefix: '',
      andrewBold: 'يمتلك Andrew NFX نسبة 100% من الشركة وصافي الأرباح المتبقية',
      introMid1: ' (دون أجر شهري)، ويحصل ',
      sergiuBold: 'Sergiu',
      introMid2: ' على أتعاب شهرية ثابتة مضمونة فقط، بينما يحصل ',
      adiBold: 'Adi',
      introMid3: ' على أتعاب شهرية ثابتة بالإضافة إلى ',
      introSuffix: 'عمولة مباشرة 10% من صافي التحصيل الفعلي عبر الرمز الترويجي ADI30 (خصم 30% للمتداول).',
      tablistAria: 'ملفات المالك والمتعاونين المميزين',
      detailKicker: 'تفاصيل الدور والمسؤوليات',
      kpiLabel: 'مؤشرات الأداء الرئيسية',
      coreAssetsTitle: 'الأصول الأساسية المقدمة',
      accountabilitiesTitle: 'المسؤوليات التنفيذية',
      winWinLabel: 'لماذا يحقق هذا الدور منفعة متبادلة؟',
      compTitle: 'هيكل التعويضات النهائي',
      compSubtitle:
        'نموذج مؤسسي واضح وقابل للتنبؤ، خالٍ تماماً من تعقيدات حساب "صافي الربح" القابل للتأويل.',
      compTag: 'الرمز الترويجي: ADI30 (خصم 30% للعميل · عمولة 10% من التحصيل)',
      compHeaders: {
        member: 'العضو',
        status: 'الصفة',
        fee: 'الأتعاب الشهرية الثابتة',
        variable: 'المتغير / الأرباح المتبقية',
      },
      adi30ExampleTitle: 'مثال احتساب رمز ADI30:',
      adi30ExampleBody:
        'عند تقييم بسعر قائمة €200، يخفض الخصم البالغ 30% المبلغ المحصل فعلياً إلى €140، وتكون عمولة Adi المباشرة (10%) هي €14 لكل عملية.',
      leverageTitle: 'مبدأ رافعة الوقت والانضباط المالي',
      leverageHeadline:
        'أسوأ ما يمكن أن يفعله فريق AMX لأي مشروع هو التوقف عن منحه وقتهم.',
      leverageParagraphs: [
        'دون جمهور Adi وثقة السوق به، ودون التنفيذ التقني والتشغيلي المتقن من Sergiu، تبقى منصة PropAccount محركاً قوياً بلا وقود. لذلك تضمن الأتعاب الشهرية الثابتة الالتزام والأولوية والاستمرارية.',
        'يتحمل Andrew NFX المخاطرة الأولية (~$3,000)، ولا يتقاضى أجراً شهرياً بصفته المالك، ويحتفظ بـ 100% من الأرباح المتبقية بعد جميع التكاليف. بينما يضيف Adi حافز نمو شفافاً وقابلاً للتدقيق عبر رمز ADI30.',
      ],
      winWinPoints: [
        {
          title: 'انعدام الخلافات المحاسبية',
          detail:
            'الالتزامات الشهرية إما ثابتة ومضمونة أو محسوبة مباشرة من التحصيل الفعلي لرمز ADI30 — قابلة للتحقق الفوري.',
        },
        {
          title: 'تحفيز مباشر لزيادة الحجم',
          detail:
            'يمتلك Adi دافعاً مباشراً لجلب حجم مبيعات أكبر عبر منح مجتمعه خصماً حقيقياً بنسبة 30%.',
        },
        {
          title: 'احتفاظ المالك بـ 100% من الأرباح',
          detail:
            'يحتفظ Andrew بكامل الربح المتبقي بعد المصروفات التشغيلية والأتعاب الثابتة والعمولة الواضحة دون التنازل عن أي حصة ملكية.',
        },
        {
          title: 'استقرار تقني مضمون',
          detail:
            'يضمن الأجر الشهري الثابت لـ Sergiu التفرغ الكامل لحماية البنية التحتية والامتثال وجودة الدعم.',
        },
      ],
      infraTitle: 'فصل الطبقة التقنية عن طبقة النمو',
      infraSubtitle:
        'تتولى PropAccount (FPFX Tech) التعقيد التقني والامتثال؛ وتحتفظ AMXprop بالسيطرة الكاملة (100%) على العلامة التجارية والجمهور والثقة.',
      infraDomain: 'النطاق الرسمي: amteam.live',
      infraHeaders: {
        layer: 'المستوى التشغيلي',
        propAccount: 'PropAccount (FPFX Tech)',
        amx: 'AMXprop (amteam.live)',
      },
      profiles: [
        {
          id: 'andrew',
          name: 'Andrew NFX',
          roleTitle: 'المالك والمموّل (ملكية 100% · دبي، الإمارات)',
          equityLabel: '100% أرباح · €0 أتعاب',
          contributionSummary:
            'يمتلك 100% من AMXprop وكامل الأرباح الصافية المتبقية بعد جميع التكاليف. يغطي التأسيس الأولي (~$3,000)، دون أجر شهري، ويمنح المشروع مصداقية فورية عبر دفعات موثقة تتجاوز $2.5M+.',
          coreAssets: [
            'ملكية كاملة (100%) لشركة AMXprop وأصل amteam.live',
            'تمويل كامل لتأسيس منصة PropAccount (~$3,000)',
            'سجل موثق On-Chain يفوق $2.5M+ في دفعات التداول المموّل',
          ],
          accountabilities: [
            'القرار الاستراتيجي النهائي في التسعير والتوسع وتوزيع الميزانية',
            'اعتماد قواعد المخاطر (السحب اليومي والأقصى، أهداف الربح)',
            'تقديم الشرعية العامة خلال الإطلاق والمراجعات الدورية',
            'عدم تقاضي أتعاب شهرية: العائد حصراً من 100% من الأرباح المتبقية',
          ],
          winWinRationale:
            'مخاطرة مالية محددة السقف (~$3,000)، دون تخفيف للملكية، مع رؤية واضحة للتكاليف والاحتفاظ بـ 100% من صافي الربح.',
          kpiFocus: 'ملكية 100% · €0 أتعاب شهرية · صافي الربح بعد التكاليف',
        },
        {
          id: 'sergiu',
          name: 'Sergiu',
          roleTitle: 'متعاون مميز · مدير العمليات والتقنية (COO / CTO)',
          equityLabel: '€1,500–€2,000 ثابت',
          contributionSummary:
            'يتقاضى أتعاباً شهرية ثابتة ومضمونة فقط (مثال: €1,500–€2,000 شهرياً)، دون أي نسبة من المبيعات أو الأرباح. دوره ضمان الاستقرار التقني والتشغيلي.',
          coreAssets: [
            'الرافعة القصوى: الوقت والخبرة التقنية والتشغيلية الشاملة',
            'ربط متكامل لـ PropAccount وSumSub KYC ولوحة التحكم التنفيذية',
            'انضباط تشغيلي في الامتثال والدعم وإدارة السمعة',
          ],
          accountabilities: [
            'إعداد وصيانة amteam.live بالكامل (PropAccount, DNS, SSL, البريد)',
            'بناء وتشغيل لوحة التحكم التنفيذية (Overview, Risk, Marketing, Black Box)',
            'الإشراف على إجراءات التحقق SumSub KYC والمدفوعات والتصعيد التقني',
            'إدارة السمعة على Trustpilot وWikiFX وزمن استجابة الدعم (< 4 ساعات)',
          ],
          winWinRationale:
            'الأتعاب الثابتة بغض النظر عن تقلبات المبيعات القصيرة تحمي البنية التحتية وتحافظ على جودة التشغيل بمستوى مؤسسي كل يوم.',
          kpiFocus: 'أتعاب ثابتة مضمونة · 0% متغير · جاهزية 99.9% · Trustpilot ≥ 4.5',
        },
        {
          id: 'adi',
          name: 'Adi',
          roleTitle: 'متعاون مميز · واجهة العلامة والتوزيع',
          equityLabel: 'ثابت + 10% ADI30',
          contributionSummary:
            'أتعاب شهرية ثابتة ومضمونة (مثال: €1,500–€2,000 شهرياً) بالإضافة إلى عمولة مباشرة 10% من جميع المبيعات المحصلة فعلياً عبر رمز ADI30 (خصم 30% للمجتمع).',
          coreAssets: [
            'الرافعة القصوى: الوقت المخصص وجمهور تداول نشط يثق به',
            'ثقة عضوية قوية تخفض تكلفة الاستحواذ (CAC) بشكل كبير',
            'رمز تتبع حصري ADI30 يمنح خصم 30% مع قياس دقيق لكل فاتورة',
          ],
          accountabilities: [
            'إدارة استراتيجية وصناعة المحتوى (YouTube, TikTok, Instagram, Telegram)',
            'الترويج المسؤول لرمز ADI30 لتحويل الجمهور إلى عملاء فعليين',
            'إدارة العلاقات مع السفراء ومجتمع المتداولين',
            'ترسيخ صورة AMXprop كبديل شفاف للممارسات المضللة في السوق',
          ],
          winWinRationale:
            'يجمع بين أمان الدخل الشهري الثابت وحافز أداء مفتوح: 10% من التحصيل الفعلي لرمز ADI30، دون أي تعقيدات محاسبية.',
          kpiFocus: 'أتعاب ثابتة + 10% من تحصيل ADI30 · حجم المبيعات · معدل التحويل',
        },
      ],
      compensationRows: [
        {
          person: 'Andrew NFX',
          status: 'المالك (ملكية 100%)',
          monthlyFee: 'دون أتعاب شهرية (€0)',
          variableOrProfit: '100% من صافي الربح المتبقي بعد كافة التكاليف',
          scope: 'يغطي التأسيس الأولي (~$3,000) ويمتلك الشركة بالكامل',
        },
        {
          person: 'Sergiu',
          status: 'متعاون مميز · COO / CTO',
          monthlyFee: '€1,500 – €2,000 / شهرياً (ثابت ومضمون)',
          variableOrProfit: 'دون أي نسبة من المبيعات أو الأرباح (0%)',
          scope: 'الاستقرار التقني، PropAccount، SumSub KYC، والعمليات اليومية',
        },
        {
          person: 'Adi',
          status: 'متعاون مميز · العلامة والنمو',
          monthlyFee: '€1,500 – €2,000 / شهرياً (ثابت ومضمون)',
          variableOrProfit: 'عمولة 10% مباشرة من المبيعات المحصلة فعلياً عبر ADI30',
          scope: 'يمنح رمز ADI30 خصماً بنسبة 30% للعميل عند الدفع',
        },
      ],
      infrastructureSplit: [
        {
          layer: 'محرك التداول والمخاطر',
          propAccountScope: 'الخوادم، تسعير السوق، قواعد السحب اليومي والأقصى، وكشف التلاعب آلياً (FPFX Tech).',
          amxScope: 'تحديد باقات التحدي وقواعد المخاطر المعتمدة من Andrew NFX.',
        },
        {
          layer: 'الامتثال والتحقق (KYC)',
          propAccountScope: 'تحقق هوية آلي عبر SumSub، فحص AML، وتوقيع العقود إلكترونياً.',
          amxScope: 'تواصل واضح وتوجيه سريع للمتداولين المقبولين.',
        },
        {
          layer: 'المدفوعات والسحوبات',
          propAccountScope: 'بوابات بطاقة وكريبتو، حماية من النزاعات، وتنفيذ الأرباح آلياً.',
          amxScope: 'سياسات دفع معلنة وتوثيق On-Chain ودعم مباشر.',
        },
        {
          layer: 'العلامة التجارية والنمو',
          propAccountScope: 'لوحة تحكم قابلة للتخصيص تحت نطاق amteam.live.',
          amxScope: 'سيطرة 100% على العلامة، الجمهور، التسويق، المسوقين بالعمولة والسمعة.',
        },
      ],
    },
    chapter3: {
      kicker: 'الفصل 03',
      title: 'النموذج المالي وتدفق الأموال',
      intro:
        'يتبع كل يورو يرد عبر PropAccount مساراً شهرياً واضحاً وقابلاً للتدقيق: المصروفات التشغيلية، الأتعاب الثابتة لـ Sergiu وAdi، عمولة ADI30 المتغيرة، وصافي الربح المتبقي بالكامل لـ Andrew NFX.',
      waterfallTitle: 'تدفق الأموال — مثال شهري عملي',
      waterfallSubtitle:
        'حساب تفصيلي لشهر بـ 110 تحديات مباعة بسعر €200 لكل تحدٍ (حصة إيرادات 40%، و40% من المبيعات عبر رمز ADI30).',
      waterfallProfitLabel: 'الربح النهائي لـ Andrew',
      waterfallHeaders: {
        step: 'الخطوة',
        stage: 'البند المالي',
        formula: 'الحساب / التفاصيل',
        amount: 'المبلغ',
        remaining: 'المتبقي',
      },
      waterfallSteps: [
        { step: '1', label: 'إجمالي التحصيل الإجمالي', formula: '110 × €200', type: 'gross' },
        { step: '2', label: 'حصة إيرادات AMXprop (40%)', formula: '40% × €22,000', type: 'revshare' },
        { step: '3', label: 'خصم المصروفات التشغيلية (OpEx)', formula: 'إعلانات، محتوى، أدوات', type: 'opex' },
        { step: '4', label: 'خصم أتعاب Sergiu (ثابتة)', formula: 'الاستقرار التقني والعمليات', type: 'sergiu' },
        { step: '5', label: 'خصم أتعاب Adi (ثابتة)', formula: 'إدارة العلامة والتوزيع', type: 'adiFix' },
        { step: '6', label: 'خصم عمولة Adi (10% ADI30)', formula: '44 × €140 = €6,160 × 10%', type: 'adiVar' },
        { step: '7', label: 'الربح النهائي لـ Andrew (مالك 100%)', formula: 'صافي الربح بعد جميع التكاليف', type: 'final' },
      ],
      compareTitle: 'مقارنة السيناريوهات الشهرية',
      compareSubtitle:
        'فرضيات موحدة: سعر قائمة €200 · حصة إيرادات 40% · نسبة استخدام رمز ADI30: 40% (€140 محصل ← €14 عمولة).',
      compareLineLabels: {
        header: 'البند المالي',
        gross: 'الإيراد الإجمالي',
        revShare: 'حصة الإيرادات (40%)',
        opex: 'المصروفات التشغيلية',
        sergiu: 'أتعاب Sergiu (ثابتة)',
        adiFix: 'أتعاب Adi (ثابتة)',
        adiVar: 'عمولة Adi (ADI30)',
        final: 'صافي ربح Andrew (100%)',
        salesSuffix: 'مبيعة',
        note: 'في السيناريو المتحفظ (50 مبيعة)، يعني الفارق (-€280) أن نقطة التعادل الكاملة (شاملة المصروفات + الأتعاب الثابتة €3,000 + عمولة ADI30) تتحقق عند قرابة 54 تحدياً شهرياً.',
      },
      simTitle: 'المحاكي المالي التفاعلي',
      simSubtitle: 'حرّك الأشرطة أو أدخل الأرقام مباشرة لتحديث جميع النتائج فوراً.',
      simFormulaLabel: 'العمولة = (المبيعات × نسبة ADI30 × السعر × 0.70) × 10%',
      resetBtn: 'إعادة ضبط',
      inputs: {
        challenges: 'التقييمات المباعة / شهرياً',
        ticket: 'متوسط سعر التقييم (€)',
        revShare: 'حصة إيرادات AMXprop (%)',
        adi30Pct: 'نسبة المبيعات برمز ADI30',
        adi30EstSuffix: 'طلب تقديري',
        opex: 'المصروفات التشغيلية (€)',
        sergiuFee: 'أتعاب Sergiu الشهرية (€)',
        adiFee: 'أتعاب Adi الثابتة (€)',
        lockedComm: 'عمولة Adi',
        lockedDiscount: 'خصم ADI30',
        fixedTag: 'ثابت',
      },
      outputs: {
        gross: 'التحصيل الإجمالي',
        revShare: 'حصة إيرادات AMXprop',
        fixedTotal: 'مجموع OpEx والأتعاب',
        adiVar: 'عمولة Adi المتغيرة',
        breakEven: 'نقطة التعادل',
        breakEvenUnit: 'مبيعة/شهر',
        marginPerSale: 'الهامش الصافي',
        payback: 'استرداد التأسيس',
        paybackMonth: 'الشهر',
        paybackNone: 'الربح ≤ 0',
        paybackSub: 'تأسيس ~$3,000 (~€2,780)',
        finalTitle: 'الربح النهائي لـ Andrew (مالك 100% · €0 أتعاب)',
        allocTitle: 'توزيع حصة الإيرادات الفوري',
        allocOpex: 'المصروفات التشغيلية',
        allocSergiu: 'أتعاب Sergiu الثابتة (COO / CTO)',
        allocAdiFix: 'أتعاب Adi الثابتة (العلامة والنمو)',
        allocAdiVar: 'عمولة Adi (10% من تحصيل ADI30)',
        allocAndrew: 'الربح النهائي لـ Andrew (مالك 100%)',
      },
      startupTitle: 'تكاليف التأسيس لمرة واحدة',
      opexTitle: 'تفصيل المصروفات الشهرية (OpEx)',
      opexTotalLabel: '€1,000 / شهرياً',
      startupCosts: [
        { item: 'تأسيس منصة PropAccount (FPFX Tech)', amountLabel: '~$3,000 (~€2,780)', payer: 'Andrew NFX' },
        { item: 'النطاق amteam.live وDNS وSSL والبريد', amountLabel: '< €60', payer: 'تشغيلي' },
        { item: 'الهوية البصرية وصفحة الهبوط والتتبع', amountLabel: 'تنفيذ داخلي (Sergiu & Adi)', payer: 'المتعاونون المميزون' },
      ],
      monthlyOpexItems: [
        { item: 'إعلانات مدفوعة وإعادة استهداف (Meta / YouTube / TikTok)', amountEur: 500 },
        { item: 'مونتاج فيديو وإنتاج محتوى وتصميم', amountEur: 300 },
        { item: 'أدوات SaaS (تحليلات، CRM، بريد، Trustpilot)', amountEur: 200 },
      ],
      conclusionKicker: 'خلاصة الفصل 03',
      conclusionText:
        'النموذج شفاف وقابل للتنبؤ. يعرف Andrew بالضبط ما يدفعه شهرياً (المصروفات + الأتعاب الثابتة + عمولة Adi)، ويملك Adi دافعاً مباشراً لجلب المبيعات عبر رمز ADI30 — دون حسابات معقدة لصافي الربح.',
      presets: [
        {
          id: 'conservative',
          label: 'متحفظ (50)',
          shortLabel: '50',
          description: 'وتيرة إطلاق متحفظة (50 تحدياً × €200).',
          monthlyChallenges: 50,
          avgTicketEur: 200,
          revSharePct: 40,
          monthlyOpexEur: 1000,
        },
        {
          id: 'base',
          label: 'الأساسي (110)',
          shortLabel: '110',
          description: 'الوتيرة التشغيلية المستهدفة (110 تحديات × €200 ← €4,184 صافي لـ Andrew).',
          monthlyChallenges: 110,
          avgTicketEur: 200,
          revSharePct: 40,
          monthlyOpexEur: 1000,
        },
        {
          id: 'accelerated',
          label: 'متسارع (300)',
          shortLabel: '300',
          description: 'وتيرة التوسع (300 تحدٍ × €200 بدعم من إثباتات الدفع ورمز ADI30).',
          monthlyChallenges: 300,
          avgTicketEur: 200,
          revSharePct: 40,
          monthlyOpexEur: 1000,
        },
      ],
    },
    chapter4: {
      kicker: 'الفصل 04',
      title: 'استراتيجية التسويق والشفافية الجذرية',
      p1: 'بينما ينفق المنافسون ميزانيات ضخمة على إعلانات مبالغ فيها، تستند AMXprop إلى ميزة يصعب تقليدها: جمهور Adi الحقيقي مقترناً بسجل Andrew NFX الموثق On-Chain (أكثر من $2.5M+ دفعات).',
      p2: 'لا تُشترى الثقة بعدّادات الخصم الوهمية، بل تُكتسب بظهور القيادة بوضوح، وعرض القواعد في صفحة واحدة، وتوثيق كل دفعة بسرعة.',
      fig2Caption:
        'شكل 2 — توجه تحريري رصين: نخاطب المتداول المنضبط لا الباحث عن الأوهام.',
      pillarsTitle: 'المحاور التحريرية الأربعة للاستحواذ',
      cadenceLabel: 'الوتيرة',
      pillars: [
        {
          index: '01',
          title: 'الإثبات الحقيقي والمنهجية',
          format: 'يوتيوب طويل · بث مباشر Q&A',
          objective: 'بناء المصداقية الفورية عبر سجل Andrew الموثق وشرح شفاف لمعايير إدارة المخاطر.',
          cadence: 'فيديو معمّق + بث مباشر أسبوعياً',
          channel: 'YouTube & Discord',
        },
        {
          index: '02',
          title: 'شفافية جذرية في المدفوعات',
          format: 'محتوى قصير (Reels / TikTok / Shorts)',
          objective: 'نشر كل دفعة مقبولة بإثبات قابل للتحقق (مع حماية البيانات ورابط المعاملة عند الدفع بالكريبتو).',
          cadence: '3–5 مقاطع قصيرة / أسبوعياً',
          channel: 'TikTok, IG, YouTube',
        },
        {
          index: '03',
          title: 'كشف الشروط الخفية في السوق',
          format: 'فيديو تثقيفي · مقارنات واضحة',
          objective: 'مقارنة البنود القاسية الشائعة لدى المنافسين بقواعد AMXprop المعلنة بوضوح.',
          cadence: 'مقارنتان / أسبوعياً',
          channel: 'IG, X, Telegram',
        },
        {
          index: '04',
          title: 'ثقافة المتداول المنضبط',
          format: 'دراسات حالة · مقابلات مع مموّلين',
          objective: 'تحويل المتداولين الناجحين إلى سفراء حقيقيين للعلامة عبر النتائج الواقعية.',
          cadence: 'دراستا حالة / شهرياً',
          channel: 'YouTube, الموقع, البريد',
        },
      ],
      transparencyTitle: 'كيف نواجه سمعة الاحتيال في القطاع',
      transparencySubtitle:
        'معيار AMXprop يحوّل أكبر مخاوف المتداولين إلى ميزة تحويل واحتفاظ مباشرة.',
      transHeaders: { dim: 'المعيار', industry: 'الممارسات المبهمة في السوق', amx: 'معيار AMXprop' },
      transparencyRows: [
        {
          dimension: 'هوية القيادة',
          industryProblem: 'شركات مجهولة في ملاذات خارجية خلف تذاكر دعم عامة.',
          amxStandard: 'مالك معروف وفريق معلن (Andrew NFX, Adi, Sergiu) حاضر أمام الجمهور باستمرار.',
        },
        {
          dimension: 'البنية والتحقق KYC',
          industryProblem: 'خوادم ضعيفة وتأخيرات أو رفض تعسفي عند السحب.',
          amxStandard: 'PropAccount (FPFX Tech) مع تحقق SumSub الآلي — تطبيق برمجي محايد دون تحيز بشري.',
        },
        {
          dimension: 'الشروط المخفية',
          industryProblem: 'عقود من 20 صفحة لا تُستعمل إلا لرفض طلب الدفع.',
          amxStandard: 'ملخص قواعد في صفحة واحدة بلغة بسيطة قبل الدفع.',
        },
        {
          dimension: 'إثبات المدفوعات',
          industryProblem: 'لقطات شاشة قابلة للتعديل وشهادات غير موثقة.',
          amxStandard: 'سجل شهري معلن وروابط معاملات On-Chain للدفعات الرقمية.',
        },
        {
          dimension: 'Trustpilot وWikiFX',
          industryProblem: 'تقييمات مصطنعة وتجاهل الشكاوى.',
          amxStandard: 'رد علني موثق على كل تقييم خلال 24 ساعة كحد أقصى.',
        },
      ],
    },
    chapter5: {
      kicker: 'الفصل 05',
      title: 'خارطة الإطلاق خلال 90 يوماً',
      subtitle:
        'ثلاث مراحل واضحة بمسؤوليات محددة ومؤشرات قياس قابلة للتحقق. يُحفظ تقدم قائمة المهام محلياً على جهازك.',
      progressLabel: 'التقدم',
      resetBtn: 'إعادة ضبط',
      allPhasesLabel: 'كل المراحل (90 يوماً)',
      kpiLabel: 'المؤشرات المستهدفة',
      phases: [
        {
          id: 'phase-1',
          phaseNumber: 'المرحلة 1',
          shortLabel: 'الأيام 1–30',
          title: 'التأسيس والبنية والاعتماد',
          timeframe: 'الأيام 1–30',
          summary:
            'إكمال البنية التقنية على PropAccount واعتماد معايير المخاطر مع Andrew NFX وتجهيز أصول الإطلاق قبل الإنفاق الإعلاني.',
          primaryKpi: 'منصة جاهزة 100% · 10 اختبارات ناجحة · قائمة انتظار ≥ 250 متداولاً',
          deliverables: [
            { id: 'm1', text: 'توقيع الاتفاقات: ملكية Andrew 100% + الأتعاب الثابتة وشروط رمز ADI30', owner: 'الفريق', week: 'أسبوع 1' },
            { id: 'm2', text: 'تفعيل عقد PropAccount (FPFX Tech) وتمويل التأسيس (~$3,000)', owner: 'Andrew', week: 'أسبوع 1' },
            { id: 'm3', text: 'إعداد النطاق amteam.live وDNS وSSL والبريد وأدوات التتبع', owner: 'Sergiu', week: 'أسبوع 2' },
            { id: 'm4', text: 'تثبيت باقات التحديات وقواعد السحب وهيكل الدفعات', owner: 'Andrew', week: 'أسبوع 2' },
            { id: 'm5', text: 'اختبار كامل للدفع والتحقق عبر SumSub KYC وتفعيل قواعد المخاطر', owner: 'Sergiu', week: 'أسبوع 3' },
            { id: 'm6', text: 'نشر صفحة القواعد الموحدة وإطلاق لوحة الإدارة وحسابات Trustpilot', owner: 'Sergiu', week: 'أسبوع 4' },
            { id: 'm7', text: 'حملة ما قبل الإطلاق وقائمة الانتظار لدى جمهور Adi', owner: 'Adi', week: 'أسبوع 4' },
          ],
        },
        {
          id: 'phase-2',
          phaseNumber: 'المرحلة 2',
          shortLabel: 'الأيام 31–60',
          title: 'الإطلاق العام والنمو السريع',
          timeframe: 'الأيام 31–60',
          summary:
            'تفعيل جمهور Adi باستخدام ADI30، وعقد بث الإطلاق مع Andrew NFX، وتجاوز نقطة التعادل (~54 مبيعة).',
          primaryKpi: '50–110 مبيعات · تجاوز نقطة التعادل · أول 10+ تقييمات موثقة',
          deliverables: [
            { id: 'm8', text: 'بث الإطلاق الرسمي بمشاركة Adi وAndrew NFX مع جلسة أسئلة مباشرة', owner: 'Adi', week: 'أسبوع 5' },
            { id: 'm9', text: 'إطلاق الدفعة الأولى باستخدام رمز ADI30 (خصم 30% للجمهور)', owner: 'Adi', week: 'أسبوع 5' },
            { id: 'm10', text: 'تشغيل إعلانات إعادة الاستهداف (€500/شهرياً) للزوار والجمهور الدافئ', owner: 'Adi', week: 'أسبوع 6' },
            { id: 'm11', text: 'نشر أول تقرير شفافية (المبيعات، نسب النجاح، زمن الدعم)', owner: 'Sergiu', week: 'أسبوع 6' },
            { id: 'm12', text: 'متابعة يومية لـ SumSub KYC وضمان رد الدعم خلال أقل من 4 ساعات', owner: 'Sergiu', week: 'أسبوع 7' },
            { id: 'm13', text: 'استقطاب أول 5–10 شركاء تسويق موثوقين في مجال التداول', owner: 'Adi', week: 'أسبوع 8' },
          ],
        },
        {
          id: 'phase-3',
          phaseNumber: 'المرحلة 3',
          shortLabel: 'الأيام 61–90',
          title: 'التحسين والإثبات والتوسع',
          timeframe: 'الأيام 61–90',
          summary:
            'تحويل أولى الدفعات الموثقة إلى محتوى تسويقي عالي العائد، واسترداد رأس مال التأسيس، والتوسع نحو الخليج وأوروبا.',
          primaryKpi: '120–300 مبيعة/شهرياً · استرداد التأسيس · تقييم Trustpilot ≥ 4.5',
          deliverables: [
            { id: 'm14', text: 'حملة إثباتات الدفع الأولى ومقابلات مرئية مع المتداولين المموّلين', owner: 'Adi', week: 'أسبوع 9' },
            { id: 'm15', text: 'تسوية مالية ربع سنوية: حصة الإيرادات وعمولة ADI30 واسترداد التأسيس', owner: 'Sergiu', week: 'أسبوع 10' },
            { id: 'm16', text: 'تحسين أحجام الحسابات (10k / 25k / 50k / 100k) وفق البيانات الفعلية', owner: 'Andrew', week: 'أسبوع 10' },
            { id: 'm17', text: 'توسيع ميزانية الإعلانات من الأرباح المحققة فقط لجماهير عالمية جديدة', owner: 'Adi', week: 'أسبوع 11' },
            { id: 'm18', text: 'توسيع الحملات العربية والإنجليزية لسوق دبي/الخليج وأوروبا', owner: 'الفريق', week: 'أسبوع 12' },
          ],
        },
        {
          id: 'phase-4',
          phaseNumber: 'Phase 4',
          shortLabel: 'Days 91–120',
          title: 'Scaling & GCC Market Entry',
          timeframe: 'Days 91–120',
          summary:
            'Leverage momentum to enter the GCC market, activate Arabic localization, and establish presence in UAE/Saudi/Qatar with high purchasing power.',
          primaryKpi: '150+ challenges/mo · 20% revenue from GCC · First 50 Arabic-speaking traders',
          deliverables: [
            { id: 'm19', text: 'Launch Arabic version of amteam.live (RTL support, IBM Plex Sans Arabic)', owner: 'Sergiu', week: 'W13' },
            { id: 'm20', text: 'Create GCC-specific content featuring Andrew’s Dubai presence and credibility', owner: 'Adi', week: 'W13-14' },
            { id: 'm21', text: 'Partner with 3-5 Arabic-speaking trading influencers for the affiliate program', owner: 'Adi', week: 'W14' },
            { id: 'm22', text: 'Implement GCC-specific payment methods (local bank transfers, regional crypto)', owner: 'Sergiu', week: 'W15' },
            { id: 'm23', text: 'Launch first GCC-focused ad campaign (€500 budget) targeting UAE/Saudi/Qatar', owner: 'Adi', week: 'W16' },
          ],
        },
        {
          id: 'phase-5',
          phaseNumber: 'Phase 5',
          shortLabel: 'Days 121–150',
          title: 'Automation & Operational Excellence',
          timeframe: 'Days 121–150',
          summary:
            'Decouple revenue growth from manual workload. Automate repetitive tasks to handle 2x-3x the volume with the same operational effort.',
          primaryKpi: 'Support response < 2h · KYC approval < 3min · 0 manual interventions for standard cases',
          deliverables: [
            { id: 'm24', text: 'Deploy AI-powered chatbot on website & Telegram for 80% of repetitive FAQ', owner: 'Sergiu', week: 'W18' },
            { id: 'm25', text: 'Automate post-payout workflow: success email → optional challenge repurchase discount', owner: 'Sergiu', week: 'W19' },
            { id: 'm26', text: 'Build advanced Partner Dashboard for affiliates to track ADI30 performance in real-time', owner: 'Sergiu', week: 'W19-20' },
            { id: 'm27', text: 'Establish weekly operational review meeting (Andrew, Adi, Sergiu) for KPI alignment', owner: 'Team', week: 'W20' },
            { id: 'm28', text: 'Document all operational procedures in internal wiki for future team scaling', owner: 'Sergiu', week: 'W21' },
          ],
        },
        {
          id: 'phase-6',
          phaseNumber: 'Phase 6',
          shortLabel: 'Days 151–180',
          title: 'Maturity & Strategic Expansion',
          timeframe: 'Days 151–180',
          summary:
            'Solidify market position, explore strategic partnerships, and prepare for Year 2 scaling with new asset classes or geographic expansion.',
          primaryKpi: '250+ challenges/mo · €12,000+ monthly net profit (Andrew) · 5+ strategic partnerships',
          deliverables: [
            { id: 'm29', text: 'Conduct comprehensive 6-month business review (financials, KPIs, lessons learned)', owner: 'Team', week: 'W22' },
            { id: 'm30', text: 'Evaluate and negotiate strategic partnerships (trading educators, signal providers)', owner: 'Andrew & Adi', week: 'W23' },
            { id: 'm31', text: 'Launch "AMXprop Academy" free educational content series to attract organic traffic', owner: 'Adi', week: 'W24' },
            { id: 'm32', text: 'Implement advanced affiliate tier system (Bronze/Silver/Gold) with increasing rates', owner: 'Sergiu', week: 'W24-25' },
            { id: 'm33', text: 'Prepare Year 2 strategic plan: new asset classes, geographic expansion, team hiring', owner: 'Team', week: 'W26' },
          ],
        },
      ],
    },
    chapter6: {
      kicker: 'الفصل 06',
      title: 'تحليل المخاطر وإدارتها',
      subtitle:
        'يُزيل نموذج العلامة البيضاء أخطر مخاطر شركات التداول الناشئة: النفقات الرأسمالية الضخمة، وعدم استقرار الخوادم، والتكاليف الثابتة غير المحدودة.',
      compareTitle: 'الشركة التقليدية (محرك خاص) مقابل AMXprop (علامة بيضاء)',
      compareHeaders: {
        criterion: 'المعيار الهيكلي',
        classic: 'النموذج التقليدي',
        amx: 'AMXprop (White-Label)',
      },
      whiteLabelComparison: [
        { criterion: 'رأس المال المطلوب للإطلاق', classic: '$150,000 – $500,000+', amx: '~$3,000 (Andrew NFX)' },
        { criterion: 'المدة حتى أول عملية بيع', classic: '9 – 18 شهراً', amx: '30 – 45 يوماً' },
        { criterion: 'الفريق التقني الدائم', classic: '4 – 8 مهندسين ومحللي مخاطر', amx: 'منسق واحد (Sergiu)' },
        { criterion: 'التحقق والدفع ومحرك المخاطر', classic: 'تطوير من الصفر', amx: 'SumSub + FPFX Tech من اليوم الأول' },
        { criterion: 'تركيز القيادة الاستراتيجي', classic: '80% مشاكل تقنية / 20% نمو', amx: '100% للعلامة والاستحواذ' },
      ],
      registerTitle: 'سجل المخاطر وبروتوكولات التخفيف',
      registerHeaders: {
        vector: 'نوع الخطر',
        severity: 'المتبقي',
        classic: 'التعرض التقليدي',
        mitigation: 'التخفيف في AMXprop',
        owner: 'المسؤول',
      },
      risks: [
        {
          id: 'r1',
          vector: 'مخاطر التقنية والتطوير',
          severity: 'Low',
          severityLabel: 'منخفض',
          classicExposure: 'أكثر من $150k تكلفة وأخطاء برمجية وتأخير يتجاوز 12 شهراً.',
          mitigation: 'شبه معدومة بفضل بنية PropAccount (FPFX Tech) المختبرة عالمياً.',
          owner: 'Sergiu',
        },
        {
          id: 'r2',
          vector: 'المخاطر المالية والسيولة',
          severity: 'Low',
          severityLabel: 'منخفض',
          classicExposure: 'التزامات دفع غير محدودة ورواتب ثابتة مرتفعة.',
          mitigation: 'سقف التأسيس ~$3,000 وحصة إيرادات 30%–50% تحمي السيولة.',
          owner: 'Andrew & Sergiu',
        },
        {
          id: 'r3',
          vector: 'مخاطر السمعة وانطباع الاحتيال',
          severity: 'Medium',
          severityLabel: 'متوسط',
          classicExposure: 'هجمات في المجتمعات وتقييمات سلبية غير موثقة.',
          mitigation: 'قيادة معلنة، قواعد من صفحة واحدة، إثبات On-Chain ورد خلال 24 ساعة.',
          owner: 'Adi & Sergiu',
        },
        {
          id: 'r4',
          vector: 'مخاطر الاستحواذ وتكلفة الإعلان',
          severity: 'Medium',
          severityLabel: 'متوسط',
          classicExposure: 'اعتماد كامل على إعلانات مكلفة ومقيدة.',
          mitigation: 'جمهور Adi العضوي + مصداقية Andrew + حافز رمز ADI30.',
          owner: 'Adi',
        },
        {
          id: 'r5',
          vector: 'مخاطر الامتثال والاحتيال',
          severity: 'Medium',
          severityLabel: 'متوسط',
          classicExposure: 'مراجحة الكمون ونسخ الصفقات المخالف ووثائق مزورة.',
          mitigation: 'تصفية آلية عبر SumSub KYC ومحرك FPFX Tech قبل أي دفع.',
          owner: 'Sergiu',
        },
        {
          id: 'r6',
          vector: 'مخاطر الاعتماد على المورد',
          severity: 'Low',
          severityLabel: 'منخفض',
          classicExposure: 'تغير الشروط أو انقطاع الخدمة من مزود واحد.',
          mitigation: 'ملكية كاملة للعلامة والنطاق amteam.live وقاعدة العملاء لدى AMXprop.',
          owner: 'الفريق',
        },
      ],
    },
    modal: {
      fileName: 'AMXprop-Executive-Business-Plan-AR.md',
      subtitle: 'وثيقة Markdown كاملة جاهزة للنشر في Notion أو GitHub أو مشاركتها مع الشركاء.',
      copy: 'نسخ Markdown',
      copied: 'تم النسخ',
      download: 'تحميل .md',
      pdf: 'PDF',
      closeAria: 'إغلاق النافذة',
    },
    footer: {
      note: 'إشعار تنفيذي: تمثل التوقعات المالية سيناريوهات تخطيط مبنية على حصة إيرادات 30%–50% وميزانية تشغيلية €1,000 شهرياً والأتعاب الثابتة وهيكل عمولة ADI30. وثيقة سرية معدة لـ Andrew NFX (مالك 100%، دبي) والمتعاونين المميزين (Adi وSergiu).',
    },
  },
};

export function generateFullMarkdownPlan(lang: Language): string {
  const c = CONTENT[lang];
  const cf50 = calculateMonthlyCashflow({ challenges: 50, avgTicketEur: 200, revSharePct: 40, opexEur: 1000, adi30SharePct: 40 });
  const cf110 = calculateMonthlyCashflow({ challenges: 110, avgTicketEur: 200, revSharePct: 40, opexEur: 1000, adi30SharePct: 40 });
  const cf300 = calculateMonthlyCashflow({ challenges: 300, avgTicketEur: 200, revSharePct: 40, opexEur: 1000, adi30SharePct: 40 });

  if (lang === 'ar') {
    return `# ${c.meta.brand} — ${c.meta.edition}

**النطاق الرسمي:** \`${c.meta.domain}\`  
**البنية التحتية:** **${c.meta.partnerInfra}** (White-Label)  
**المالك:** **Andrew NFX (100% ملكية · دبي، الإمارات · €0 أتعاب شهرية)**  
**المتعاونون المميزون:** Sergiu (COO/CTO · أتعاب شهرية ثابتة) · Adi (العلامة والتوزيع · أتعاب ثابتة + 10% رمز \`ADI30\`)  
**التاريخ:** ${c.meta.documentDate}

---

## 1. ${c.chapter1.title}
- **${c.chapter1.visionLabel}:** ${c.chapter1.vision}
- **${c.chapter1.missionLabel}:** ${c.chapter1.mission}
- **${c.chapter1.contextLabel}:** ${c.chapter1.whyNow}

> "${c.chapter1.quote}"

---

## 2. ${c.chapter2.title}

| ${c.chapter2.compHeaders.member} | ${c.chapter2.compHeaders.status} | ${c.chapter2.compHeaders.fee} | ${c.chapter2.compHeaders.variable} |
| :--- | :--- | :--- | :--- |
${c.chapter2.compensationRows
  .map((r) => `| **${r.person}** | ${r.status} | ${r.monthlyFee} | ${r.variableOrProfit} |`)
  .join('\n')}

**${c.chapter2.adi30ExampleTitle}** ${c.chapter2.adi30ExampleBody}

---

## 3. ${c.chapter3.title}

### ${c.chapter3.waterfallTitle}
1. إجمالي التحصيل الإجمالي: \`110 × €200 = ${formatCurrency(cf110.grossRevenue)}\`
2. حصة إيرادات AMXprop (40%): \`${formatCurrency(cf110.revShareIncome)}\`
3. خصم OpEx الشهري: \`-${formatCurrency(cf110.opexEur)}\` ← المتبقي \`${formatCurrency(cf110.afterOpex)}\`
4. خصم أتعاب Sergiu: \`-${formatCurrency(cf110.sergiuFeeEur)}\` ← المتبقي \`${formatCurrency(cf110.afterSergiuFee)}\`
5. خصم أتعاب Adi الثابتة: \`-${formatCurrency(cf110.adiFixedFeeEur)}\` ← المتبقي \`${formatCurrency(cf110.afterAdiFixedFee)}\`
6. خصم عمولة Adi (10% من مبيعات \`ADI30\`): \`44 × €140 = €6,160 × 10% = -${formatCurrency(cf110.adi30CommissionEur)}\` ← المتبقي \`${formatCurrency(cf110.andrewFinalProfit)}\`
7. **الربح النهائي لـ Andrew (مالك 100%):** **\`${formatCurrency(cf110.andrewFinalProfit)}\`**

### ${c.chapter3.compareTitle}
| ${c.chapter3.compareLineLabels.header} | ${c.chapter3.presets[0].label} | ${c.chapter3.presets[1].label} | ${c.chapter3.presets[2].label} |
| :--- | :---: | :---: | :---: |
| ${c.chapter3.compareLineLabels.gross} | ${formatCurrency(cf50.grossRevenue)} | ${formatCurrency(cf110.grossRevenue)} | ${formatCurrency(cf300.grossRevenue)} |
| ${c.chapter3.compareLineLabels.revShare} | ${formatCurrency(cf50.revShareIncome)} | ${formatCurrency(cf110.revShareIncome)} | ${formatCurrency(cf300.revShareIncome)} |
| ${c.chapter3.compareLineLabels.opex} | -${formatCurrency(cf50.opexEur)} | -${formatCurrency(cf110.opexEur)} | -${formatCurrency(cf300.opexEur)} |
| ${c.chapter3.compareLineLabels.sergiu} | -${formatCurrency(cf50.sergiuFeeEur)} | -${formatCurrency(cf110.sergiuFeeEur)} | -${formatCurrency(cf300.sergiuFeeEur)} |
| ${c.chapter3.compareLineLabels.adiFix} | -${formatCurrency(cf50.adiFixedFeeEur)} | -${formatCurrency(cf110.adiFixedFeeEur)} | -${formatCurrency(cf300.adiFixedFeeEur)} |
| ${c.chapter3.compareLineLabels.adiVar} | -${formatCurrency(cf50.adi30CommissionEur)} | -${formatCurrency(cf110.adi30CommissionEur)} | -${formatCurrency(cf300.adi30CommissionEur)} |
| **${c.chapter3.compareLineLabels.final}** | **${formatCurrency(cf50.andrewFinalProfit)}** | **${formatCurrency(cf110.andrewFinalProfit)}** | **${formatCurrency(cf300.andrewFinalProfit)}** |

> "${c.chapter3.conclusionText}"

---

## 4. ${c.chapter4.title}
${c.chapter4.pillars.map((p) => `- **${p.index}. ${p.title}** (${p.channel}) — ${p.objective}`).join('\n')}

---

## 5. ${c.chapter5.title}
${c.chapter5.phases
  .map(
    (ph) =>
      `### ${ph.phaseNumber} — ${ph.title} (${ph.timeframe})\n${ph.deliverables
        .map((d) => `- ${d.text} (*${d.owner}, ${d.week}*)`)
        .join('\n')}`
  )
  .join('\n\n')}

---

## 6. ${c.chapter6.title}
${c.chapter6.risks.map((r) => `- **${r.vector} (${r.severityLabel}):** ${r.mitigation}`).join('\n')}
`;
  }

  return `# ${c.meta.brand} — ${c.meta.edition}

**Official Domain:** \`${c.meta.domain}\`  
**Infrastructure:** **${c.meta.partnerInfra}** (White-Label)  
**Ownership:** **Andrew NFX (100% Equity · Dubai, UAE · €0 Monthly Fee)**  
**Premium Collaborators:** Sergiu (COO/CTO · fixed monthly fee) · Adi (Brand & Growth · fixed monthly fee + 10% on \`ADI30\`)  
**Date:** ${c.meta.documentDate}

---

## 1. ${c.chapter1.title}

- **${c.chapter1.visionLabel}:** ${c.chapter1.vision}
- **${c.chapter1.missionLabel}:** ${c.chapter1.mission}
- **${c.chapter1.contextLabel}:** ${c.chapter1.whyNow}

> "${c.chapter1.quote}"

---

## 2. ${c.chapter2.title}

| ${c.chapter2.compHeaders.member} | ${c.chapter2.compHeaders.status} | ${c.chapter2.compHeaders.fee} | ${c.chapter2.compHeaders.variable} |
| :--- | :--- | :--- | :--- |
${c.chapter2.compensationRows
  .map((r) => `| **${r.person}** | ${r.status} | ${r.monthlyFee} | ${r.variableOrProfit} |`)
  .join('\n')}

**${c.chapter2.adi30ExampleTitle}** ${c.chapter2.adi30ExampleBody}

> "${c.chapter2.leverageHeadline}"

${c.chapter2.winWinPoints.map((w) => `- **${w.title}:** ${w.detail}`).join('\n')}

---

## 3. ${c.chapter3.title}

### ${c.chapter3.waterfallTitle}
1. Gross Revenue: \`110 × €200 = ${formatCurrency(cf110.grossRevenue)}\`
2. AMXprop Revenue Share (40%): \`${formatCurrency(cf110.revShareIncome)}\`
3. Less Monthly OpEx: \`-${formatCurrency(cf110.opexEur)}\` → \`${formatCurrency(cf110.afterOpex)}\`
4. Less Sergiu Fee (fixed): \`-${formatCurrency(cf110.sergiuFeeEur)}\` → \`${formatCurrency(cf110.afterSergiuFee)}\`
5. Less Adi Fee (fixed): \`-${formatCurrency(cf110.adiFixedFeeEur)}\` → \`${formatCurrency(cf110.afterAdiFixedFee)}\`
6. Less Adi Commission (10% \`ADI30\`): \`44 × €140 = €6,160 × 10% = -${formatCurrency(cf110.adi30CommissionEur)}\` → \`${formatCurrency(cf110.andrewFinalProfit)}\`
7. **Andrew Final Profit (100% Owner):** **\`${formatCurrency(cf110.andrewFinalProfit)}\`**

### ${c.chapter3.compareTitle}
| ${c.chapter3.compareLineLabels.header} | ${c.chapter3.presets[0].label} | ${c.chapter3.presets[1].label} | ${c.chapter3.presets[2].label} |
| :--- | :---: | :---: | :---: |
| ${c.chapter3.compareLineLabels.gross} | ${formatCurrency(cf50.grossRevenue)} | ${formatCurrency(cf110.grossRevenue)} | ${formatCurrency(cf300.grossRevenue)} |
| ${c.chapter3.compareLineLabels.revShare} | ${formatCurrency(cf50.revShareIncome)} | ${formatCurrency(cf110.revShareIncome)} | ${formatCurrency(cf300.revShareIncome)} |
| ${c.chapter3.compareLineLabels.opex} | -${formatCurrency(cf50.opexEur)} | -${formatCurrency(cf110.opexEur)} | -${formatCurrency(cf300.opexEur)} |
| ${c.chapter3.compareLineLabels.sergiu} | -${formatCurrency(cf50.sergiuFeeEur)} | -${formatCurrency(cf110.sergiuFeeEur)} | -${formatCurrency(cf300.sergiuFeeEur)} |
| ${c.chapter3.compareLineLabels.adiFix} | -${formatCurrency(cf50.adiFixedFeeEur)} | -${formatCurrency(cf110.adiFixedFeeEur)} | -${formatCurrency(cf300.adiFixedFeeEur)} |
| ${c.chapter3.compareLineLabels.adiVar} | -${formatCurrency(cf50.adi30CommissionEur)} | -${formatCurrency(cf110.adi30CommissionEur)} | -${formatCurrency(cf300.adi30CommissionEur)} |
| **${c.chapter3.compareLineLabels.final}** | **${formatCurrency(cf50.andrewFinalProfit)}** | **${formatCurrency(cf110.andrewFinalProfit)}** | **${formatCurrency(cf300.andrewFinalProfit)}** |

> "${c.chapter3.conclusionText}"

---

## 4. ${c.chapter4.title}
${c.chapter4.pillars.map((p) => `- **${p.index}. ${p.title}** (${p.channel}) — ${p.objective}`).join('\n')}

---

## 5. ${c.chapter5.title}
${c.chapter5.phases
  .map(
    (ph) =>
      `### ${ph.phaseNumber} — ${ph.title} (${ph.timeframe})\n${ph.deliverables
        .map((d) => `- ${d.text} (*${d.owner}, ${d.week}*)`)
        .join('\n')}`
  )
  .join('\n\n')}

---

## 6. ${c.chapter6.title}
${c.chapter6.risks.map((r) => `- **${r.vector} (${r.severityLabel}):** ${r.mitigation}`).join('\n')}
`;
}

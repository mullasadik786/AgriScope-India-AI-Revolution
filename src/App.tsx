import React, { useEffect, useState } from 'react';
import { Printer, Download, ExternalLink, ArrowUp, Maximize2 } from 'lucide-react';
import {
  IMAGES,
  HEADLINE_METRICS,
  CUSTOMER_SEGMENTS,
  REFERENCES,
} from './data/reportData';
import {
  COMPETITORS,
  SWOT_SECTOR,
  SWOT_RECOMMENDED,
  REGULATIONS,
  CUSTOMER_JOURNEY,
  ROADMAP_QUARTERS,
  RISKS_LIMITATIONS,
  FINAL_RECOMMENDATIONS,
} from './data/strategyData';
import { SectionHeader, EvidenceMarker, EditorialFigure } from './components/EditorialPrimitives';
import { EcosystemMap } from './components/EcosystemMap';
import { MarketSizingCharts, PostHarvestLossChart } from './components/MarketAndLossCharts';
import { InefficienciesSection } from './components/InefficienciesSection';
import { AiComparisonSection } from './components/AiComparisonSection';
import { OpportunityMatrix } from './components/OpportunityMatrix';
import { FinancialModel } from './components/FinancialModel';
import { ImageLightbox, type LightboxPlate } from './components/ImageLightbox';
import { sanitizeExternalUrl } from './utils/validation';

const HD_PLATES: LightboxPlate[] = [
  {
    src: IMAGES.hero,
    alt: 'Terraced green farmland in Maharashtra, India during soft early morning light',
    figureNumber: 'Cover Plate',
    caption: 'Smallholder irrigated terraces, Western Ghats corridor, Maharashtra.',
    resolution: '1376 × 768 HD',
  },
  {
    src: IMAGES.mandi,
    alt: 'Indian wholesale agricultural mandi market with open sacks of wheat, red onions, and turmeric beside a brass weighing scale',
    figureNumber: 'Fig. 2.2',
    caption: 'Traditional wholesale mandi trade relies on physical auctions, manual grading, and local information advantages—precisely where digital assaying and net-back pricing unlock measurable gains.',
    resolution: '1200 × 896 HD',
  },
  {
    src: IMAGES.cropScan,
    alt: 'Indian farmer inspecting green soybean leaves while capturing a diagnostic photo on a budget smartphone',
    figureNumber: 'Fig. 4.1',
    caption: 'Low-cost Android devices and mobile broadband now reach rural youth and farmers widely, enabling zero-hardware visual diagnostics and voice advisory directly in the field.',
    resolution: '1200 × 896 HD',
  },
  {
    src: IMAGES.aerialFields,
    alt: 'Aerial drone view of patchwork smallholder farm parcels divided by winding irrigation canals at golden sunrise in rural India',
    figureNumber: 'Fig. 5.4',
    caption: 'Patchwork smallholder holdings averaging 0.96 ha create severe last-mile CAC and logistics fragmentation—explaining why satellite + voice B2B2C platforms outperform sensor-heavy models.',
    resolution: '1376 × 768 HD',
  },
  {
    src: IMAGES.coldChain,
    alt: 'Modern rural Indian agricultural aggregation and cold-storage packhouse with crates of tomatoes, chilies, and mangoes',
    figureNumber: 'Fig. 6.2',
    caption: 'Closing India’s 35 million MT cold-storage deficit requires pairing AIF-subsidized multi-commodity packhouses with software that matches idle rooms to nearby peak harvests.',
    resolution: '1200 × 896 HD',
  },
  {
    src: IMAGES.fpoCollective,
    alt: 'Indian women farmers in an FPO cooperative courtyard inspecting and grading golden soybeans and lentils beside woven sacks and a digital weighing scale',
    figureNumber: 'Fig. 11.2',
    caption: 'India’s 10,000+ registered FPOs—with roughly 40% women membership—serve as the trusted collective anchor for MandiMitra AI lot pooling, transparent weighing, and direct buyer bids.',
    resolution: '1200 × 896 HD',
  },
];

const TOC_ITEMS = [
  { num: '01', label: 'Executive Summary', id: 'section-01' },
  { num: '02', label: 'Industry Overview', id: 'section-02' },
  { num: '03', label: 'Research Methodology', id: 'section-03' },
  { num: '04', label: 'Problem Discovery', id: 'section-04' },
  { num: '05', label: 'Market Analysis', id: 'section-05' },
  { num: '06', label: 'Systemic Inefficiencies', id: 'section-06' },
  { num: '07', label: 'Competitor Analysis', id: 'section-07' },
  { num: '08', label: 'AI Platform Comparison', id: 'section-08' },
  { num: '09', label: 'Regulatory Analysis', id: 'section-09' },
  { num: '10', label: 'Product Opportunities', id: 'section-10' },
  { num: '11', label: 'Recommended Product', id: 'section-11' },
  { num: '12', label: 'Business Model', id: 'section-12' },
  { num: '13', label: 'Financial Projections', id: 'section-13' },
  { num: '14', label: 'Implementation Roadmap', id: 'section-14' },
  { num: '15', label: 'Risks & Limitations', id: 'section-15' },
  { num: '16', label: 'Final Recommendations', id: 'section-16' },
  { num: '17', label: 'References & Sources', id: 'section-17' },
];

export default function App() {
  const [scrollPct, setScrollPct] = useState(0);
  const [swotView, setSwotView] = useState<'sector' | 'recommended'>('sector');
  const [refFilter, setRefFilter] = useState<string>('All');
  const [briefDownloaded, setBriefDownloaded] = useState(false);
  const [activePlateIndex, setActivePlateIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleExportMarkdownBrief = () => {
    const content = [
      '# AI Revolution in Indian Agriculture: Research Monograph Summary',
      'Published by AgriScope India · Edition: December 2026',
      '',
      '## Key Verified Benchmarks',
      '- Agriculture Workforce Share: 46.1% | GVA Share: 17.8% (Economic Survey / PLFS)',
      '- Average Agricultural Household Income: ₹10,218/month (NSSO 77th Round, 2018-19)',
      '- Annual Post-Harvest Losses: ₹1,52,790 Crore across 54 commodities (NABCONS / MoFPI)',
      '- Horticulture Output: 386.92M MT vs 40.2M MT cold storage capacity (~35M MT deficit)',
      '- AgriStack Farmer IDs: 11.64 Crore issued (₹2,817 Cr Digital Agriculture Mission)',
      '- e-NAM: 1,656 mandis, 1.80 Cr farmers, ₹4.82–4.84L Cr cumulative trade (early 2026)',
      '- Rural Internet Users: 548 Million (57% share, IAMAI-Kantar 2025)',
      '- DPDP Rules 2025: Consent Manager portal Nov 13, 2026; Full compliance May 13, 2027',
      '',
      '## Recommended Product Concept: MandiMitra AI',
      'Voice-first, vernacular WhatsApp/IVR + FPO cockpit integrating Bhashini, ICAR RAG, NPSS triage, and net-back mandi arbitrage.',
      'Pricing: B2B2C FPO SaaS (₹2,500/month) + 1.0% buyer-side trade facilitation + NBFC/buyer data APIs.',
      '',
      '## Integrity Disclosure',
      'Irys AI interface was not accessible during automated report generation. Zero scores were fabricated. Run Prompts P1-P6 in Section 8 to record live Irys AI evaluation metrics.',
      '',
      '## Primary Sources',
      ...REFERENCES.map((r) => `- [${r.id}] ${r.title} (${r.publisher}, ${r.year}) — ${r.url}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AgriScope-India-Executive-Brief.md';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBriefDownloaded(true);
    setTimeout(() => setBriefDownloaded(false), 2500);
  };

  const activeSwot = swotView === 'sector' ? SWOT_SECTOR : SWOT_RECOMMENDED;
  const filteredRefs =
    refFilter === 'All' ? REFERENCES : REFERENCES.filter((r) => r.category === refFilter);

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-rule no-print">
        <div className="mx-auto max-w-[1280px] px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
          >
            AgriScope India
          </a>

          {/* Zone 2: 5 single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-ink-muted">
            <a href="#section-02" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Overview
            </a>
            <a href="#section-06" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Inefficiencies
            </a>
            <a href="#section-05" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Markets
            </a>
            <a href="#section-11" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Solutions
            </a>
            <a href="#section-13" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Financials
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-forest text-paper rounded-sm hover:bg-forest/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print Report
            </button>
          </div>
        </div>
        {/* Subtle reading depth progress rail */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-forest transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
            aria-hidden="true"
          />
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-6 pb-24">
        {/* Hero Split — Balanced Editorial Broadsheet */}
        <section className="pt-10 sm:pt-14 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-mono text-xs text-ink-muted tracking-wide mb-4">
                Research Monograph · December 2026 · 17 Sections
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-tight text-ink leading-[1.08]">
                AI Revolution in Indian Agriculture
              </h1>
              <p className="mt-5 text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                Market inefficiencies, business opportunities, competitive realities, and the future of smart farming across India’s 146.5 million agricultural holdings.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4 no-print">
                <a
                  href="#section-01"
                  className="px-5 py-2.5 text-sm font-medium bg-forest text-paper rounded-sm hover:bg-forest/90 transition-colors whitespace-nowrap"
                >
                  Begin Reading
                </a>
                <button
                  type="button"
                  onClick={handleExportMarkdownBrief}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-rule bg-white text-ink rounded-sm hover:border-ink/40 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  {briefDownloaded ? 'Brief Downloaded' : 'Download Brief (.md)'}
                </button>
              </div>
              <p className="mt-6 text-xs text-ink-muted leading-relaxed">
                Prepared for Research, Analysis &amp; Product Insights Challenge submission. Separates verified official statistics, third-party estimates, modeling assumptions, and pending empirical tests.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="group relative flex-1 min-h-[280px] sm:min-h-[360px] lg:h-full overflow-hidden rounded-sm border border-rule bg-paper-muted">
                <img
                  src={IMAGES.hero}
                  alt="Terraced green farmland in Maharashtra, India during soft early morning light"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  onClick={() => setActivePlateIndex(0)}
                  className="h-full w-full object-cover cursor-zoom-in transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
                <button
                  type="button"
                  onClick={() => setActivePlateIndex(0)}
                  aria-label="Inspect Cover Plate in full high-definition"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium bg-ink/80 text-paper rounded-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer no-print"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  View HD
                </button>
              </div>
              <p className="mt-2 font-serif italic text-xs text-ink-muted">
                <span className="not-italic font-mono text-[11px] text-ink mr-1.5">Cover Plate</span>
                Smallholder irrigated terraces, Western Ghats corridor, Maharashtra.
              </p>
            </div>
          </div>

          {/* Full-width 4-column headline KPI strip below hero split */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-rule divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {HEADLINE_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-xs font-medium text-ink-muted">{metric.label}</p>
                  <EvidenceMarker type={metric.evidence} sourceRef={metric.sourceRef} />
                </div>
                <p className="mt-2 font-serif text-3xl sm:text-4xl text-ink tabular-nums tracking-tight">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs text-ink-muted leading-relaxed">{metric.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Inline Contents Index (17 Chapters) */}
        <nav aria-label="Report Contents" className="py-6 border-b border-rule no-print">
          <p className="font-mono text-xs text-ink-muted mb-3">Contents Index</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-2 text-xs">
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-baseline gap-1.5 text-ink-muted hover:text-forest transition-colors truncate"
              >
                <span className="font-mono text-[11px] text-ink/60 tabular-nums">{item.num}</span>
                <span className="truncate">{item.label}</span>
              </a>
            ))}
          </div>
        </nav>

        {/* ============================================================
            SECTION 01: EXECUTIVE SUMMARY
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-01"
            number="01"
            title="Executive Summary"
            evidenceNote="Synthesis of Verified Macro Data & Product Thesis"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-5 text-[15.5px] leading-[1.75] text-ink max-w-[70ch]">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                India’s agricultural paradox defines one of the largest applied AI opportunities in the emerging world. The sector employs <strong>46.1% of the national workforce</strong> while generating <strong>17.8% of Gross Value Added (GVA)</strong>, anchored by over 86% small and marginal holdings averaging roughly 0.96–1.08 hectares. Productivity constraints are real, yet the sharpest margin destruction happens <em>around</em> the field: opaque mandi price discovery, distress selling, delayed pest diagnosis, and <strong>₹1,52,790 crore in annual post-harvest losses</strong>.
              </p>
              <p>
                Between 2024 and 2026, two structural tailwinds changed the economics of building agritech for smallholders. First, India’s Digital Public Infrastructure (DPI) matured rapidly: the <strong>₹2,817 crore Digital Agriculture Mission</strong> pushed <strong>AgriStack past 11.64 crore Farmer IDs</strong> ahead of schedule, alongside <strong>1,656 e-NAM mandis</strong>, <strong>10,000 registered FPOs</strong>, <strong>Bhashini</strong> regional-language speech models, and <strong>Bharat-VISTAAR</strong>. Second, active rural internet usage reached <strong>548 million users (57% share)</strong>, making voice-first WhatsApp and IVR distribution viable without expensive IoT hardware or English app literacy.
              </p>
              <p>
                Meanwhile, incumbent Indian agritech startups—including DeHaat, Ninjacart, AgroStar, and Gramophone (merged with Unnati)—have pivoted aggressively from burn-led Gross Merchandise Value (GMV) expansion toward unit economics, private labels, and core profitability. That creates a clear white space for an <strong>asset-light, conflict-free, FPO-anchored intelligence layer</strong>. This monograph recommends <strong>MandiMitra AI</strong>: a vernacular voice-and-photo platform delivering net-back mandi arbitrage, ICAR-grounded crop triage, and collective FPO lot pooling.
              </p>
            </div>
            <aside className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-white border border-rule rounded-sm print-shadow-none">
                <p className="font-mono text-xs text-ink-muted mb-3">Four Core Conclusions</p>
                <ol className="space-y-3 text-sm leading-relaxed">
                  <li><strong className="text-ink">1. Price beats yield first.</strong> Better harvest timing and transparent net-back pricing lift smallholder income faster than hardware-heavy yield tools.</li>
                  <li><strong className="text-ink">2. Sell to FPOs, serve farmers.</strong> Direct D2C SaaS fails on marginal-farm CAC; B2B2C anchoring across 10,000+ FPOs unlocks scalable distribution.</li>
                  <li><strong className="text-ink">3. Decouple advice from chemicals.</strong> Independent ICAR-grounded triage earns trust where sponsored chemical-ad apps create conflict.</li>
                  <li><strong className="text-ink">4. Privacy is now a launch gate.</strong> Full DPDP Rules 2025 enforcement lands May 13, 2027—consent architecture must be built on Day 1.</li>
                </ol>
              </div>
              <div className="p-5 bg-paper-muted border border-rule rounded-sm text-xs text-ink-muted leading-relaxed">
                <p className="font-mono text-[11px] text-ink font-medium mb-1.5">Evidence Labelling Standard</p>
                <p><span className="text-forest font-mono font-medium">Verified</span> — Official govt/filing figures cited in Section 17.</p>
                <p className="mt-1"><span className="text-slate-ink font-mono font-medium">Estimate</span> — Credible third-party research ranges (EY, Bain, ICAR).</p>
                <p className="mt-1"><span className="text-ochre font-mono font-medium">Assumption</span> — Bottom-up modeling inputs &amp; rankings.</p>
                <p className="mt-1"><span className="text-clay font-mono font-medium">Pending Test</span> — Unverified external interface (Irys AI).</p>
              </div>
            </aside>
          </div>
        </section>

        {/* ============================================================
            SECTION 02: INDUSTRY OVERVIEW + ECOSYSTEM MAP
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-02"
            number="02"
            title="Industry Overview & Ecosystem Structure"
            subtitle="India’s agricultural value chain connects 146.5 million operational holdings through fragmented input retail, state-regulated mandis, infrastructure-constrained cold chains, and rapidly unifying digital public rails."
            evidenceNote="Verified Macro Context"
          />
          <div className="space-y-10">
            <EcosystemMap />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4 text-[15px] leading-[1.75] text-ink">
                <h3 className="font-serif text-2xl text-ink">Structural Trends Reshaping the Value Chain</h3>
                <p>
                  <strong>Horticulture Outpacing Grains:</strong> India’s horticulture output reached roughly <strong>386.92 million tonnes</strong>, making perishable fruits and vegetables the fastest-growing economic segment—yet also the epicenter of spoilage, because ~60–70% of India’s 40.2M MT cold-storage capacity concentrates on potatoes across select northern states <EvidenceMarker type="Verified" sourceRef="REF-09" />.
                </p>
                <p>
                  <strong>Consolidation &amp; Margin Discipline in Agritech:</strong> After 2020–2022 venture euphoria, Indian agritech matured decisively. DeHaat trimmed top-line volume from ₹3,010 Cr (FY25) to ₹2,715 Cr (FY26) to shift toward higher-margin private labels; Ninjacart exited sub-zero bulk lines (FY24 ₹2,002 Cr → FY25 ₹1,634 Cr) ahead of IPO prep; and Unnati acquired Gramophone in a late 2025 / early 2026 share-swap backed by ₹35 Cr from Info Edge <EvidenceMarker type="Verified" sourceRef="REF-13" />.
                </p>
                <p>
                  <strong>Public AI as Free Base Infrastructure:</strong> Government deployment of <strong>Kisan e-Mitra</strong> (PM-KISAN voice bot), the <strong>National Pest Surveillance System (NPSS)</strong>, and <strong>Bharat-VISTAAR</strong> signals that generic crop Q&amp;A is becoming a public good. Durable startups must monetize workflow execution, collective bargaining, grading trust, and transaction rails—not commodity chat <EvidenceMarker type="Verified" sourceRef="REF-15" />.
                </p>
              </div>
              <div className="lg:col-span-5">
                <EditorialFigure
                  src={IMAGES.mandi}
                  alt="Indian wholesale agricultural mandi market with open sacks of wheat, red onions, and turmeric beside a brass weighing scale"
                  figureNumber="Fig. 2.2"
                  caption="Traditional wholesale mandi trade relies on physical auctions, manual grading, and local information advantages—precisely where digital assaying and net-back pricing unlock measurable gains."
                  onInspect={() => setActivePlateIndex(1)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 03: RESEARCH METHODOLOGY
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-03"
            number="03"
            title="Research Methodology & Epistemic Rigor"
            subtitle="Designed to prevent fabricated statistics, distinguish enacted statutes from proposals, and expose missing primary observations transparently."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01 · Primary Public Filings',
                desc: 'Cross-checked Economic Survey, PLFS, PIB releases, NSSO 77th Round, Agriculture Census, MeitY DPDP Rules 2025, RBI PSL circulars, e-NAM dashboards, and MoFPI/NABCONS post-harvest studies.',
              },
              {
                step: '02 · Secondary Market & Filing Checks',
                desc: 'Synthesized Bain, EY, BCG, and IAMAI–Kantar benchmarks alongside disclosed startup financials (Entrackr, Economic Times, Business Standard, Tracxn) for FY24–FY26 comparisons.',
              },
              {
                step: '03 · Structured Opportunity Scoring',
                desc: 'Applied transparent, adjustable 1–10 scoring across Feasibility, Market Potential, Affordability, and Social Impact to rank 5 AI concepts and stress-test financial projections.',
              },
              {
                step: '04 · Anti-Fabrication Protocol',
                desc: 'No simulated interviews or invented AI scores. Because Irys AI was inaccessible in this environment, its evaluation column remains blank with a copyable 6-prompt test harness.',
              },
            ].map((m) => (
              <div key={m.step} className="p-5 bg-white border border-rule rounded-sm print-shadow-none">
                <p className="font-mono text-xs text-forest font-medium">{m.step}</p>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            SECTION 04: PROBLEM DISCOVERY
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-04"
            number="04"
            title="Problem Discovery & Farmer Economics"
            subtitle="Quantitative signals reveal that Indian smallholders operate with almost zero liquidity buffer—making timing errors, spoilage, and advisory mistakes disproportionately punitive."
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <EditorialFigure
                src={IMAGES.cropScan}
                alt="Indian farmer inspecting green soybean leaves while capturing a diagnostic photo on a budget smartphone"
                figureNumber="Fig. 4.1"
                caption="Low-cost Android devices and mobile broadband now reach rural youth and farmers widely, enabling zero-hardware visual diagnostics and voice advisory directly in the field."
                onInspect={() => setActivePlateIndex(2)}
              />
            </div>
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-white border border-rule rounded-sm">
                  <p className="font-mono text-[11px] text-ink-muted">Average Monthly Household Income</p>
                  <p className="font-serif text-3xl text-ink mt-1 tabular-nums">₹10,218</p>
                  <p className="text-xs text-ink-muted mt-1">NSSO 77th Round SAS (2018–19 baseline), up from ₹6,426 in 2012–13 · <a href="#section-17" className="underline">REF-02</a></p>
                </div>
                <div className="p-5 bg-white border border-rule rounded-sm">
                  <p className="font-mono text-[11px] text-ink-muted">Average Operational Holding</p>
                  <p className="font-serif text-3xl text-ink mt-1 tabular-nums">0.96 ha</p>
                  <p className="text-xs text-ink-muted mt-1">11th Agri Census (down from 1.08 ha in 10th Census, 2015–16) · <a href="#section-17" className="underline">REF-02</a></p>
                </div>
              </div>
              <div className="border-t border-b border-rule py-6">
                <blockquote className="font-serif italic text-xl sm:text-2xl text-ink leading-snug text-center max-w-2xl mx-auto">
                  “Where structured cold-chain logistics exist—as in Indian dairy—post-harvest loss drops to <span className="text-forest not-italic font-mono">0.87%</span>. Where they are absent—as in guava and tomato—losses surge to <span className="text-clay not-italic font-mono">11.6%–15.1%</span>.”
                </blockquote>
                <p className="text-center font-mono text-[11px] text-ink-muted mt-3">Synthesized from NABCONS / MoFPI National Post-Harvest Loss Study · REF-03</p>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                Three discovery insights govern our product design: (1) <strong>fragmentation forces aggregation</strong>, meaning solo apps struggle to offset ₹100–₹300/acre margins; (2) <strong>voice beats text</strong> across multilingual rural users where ~80% of shared-device access occurs; and (3) <strong>information asymmetry compounds capital shortages</strong>, because farmers without verified cash-flow records cannot escape informal lending before harvest.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 05: MARKET ANALYSIS
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-05"
            number="05"
            title="Market Analysis & Customer Segments"
            subtitle="Separating long-term structural value pools ($24B–$35B) from active monetized revenues (~$1B), rural digital adoption, segment economics, and entry barriers."
          />
          <div className="space-y-8">
            <MarketSizingCharts />

            {/* Customer Segments Table */}
            <div className="rounded-sm border border-rule bg-white overflow-hidden print-shadow-none">
              <div className="p-6 border-b border-rule">
                <p className="font-mono text-xs text-ink-muted">Table 5.4 · Commercial Segmentation</p>
                <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">Target Customer Segments &amp; Willingness to Pay</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[780px] text-sm">
                  <thead>
                    <tr className="bg-paper-muted border-b border-rule text-xs text-ink-muted">
                      <th className="py-3 px-5 font-medium">Segment</th>
                      <th className="py-3 px-4 font-medium">Share / Base</th>
                      <th className="py-3 px-4 font-medium">Core Pain</th>
                      <th className="py-3 px-4 font-medium">Willingness to Pay</th>
                      <th className="py-3 px-5 font-medium">Optimal GTM Channel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule text-xs sm:text-sm">
                    {CUSTOMER_SEGMENTS.map((seg) => (
                      <tr key={seg.segment} className="hover:bg-paper/60 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-ink">{seg.segment}</td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-ink">{seg.shareOfHoldings}</td>
                        <td className="py-3.5 px-4 text-ink-muted leading-relaxed">{seg.primaryPain}</td>
                        <td className="py-3.5 px-4 text-ink">{seg.willingnessToPay}</td>
                        <td className="py-3.5 px-5 text-ink-muted">{seg.bestChannel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Opportunities vs Barriers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white border border-rule rounded-sm">
                <p className="font-mono text-xs text-forest font-medium mb-3">Key Market Opportunities</p>
                <ul className="space-y-2.5 text-sm text-ink leading-relaxed list-disc list-inside">
                  <li>Zero-hardware voice AI bridging 548M rural users to ICAR agronomy via Bhashini.</li>
                  <li>B2B2C software rails serving the newly scaled cohort of 10,000+ registered FPOs.</li>
                  <li>Smartphone computer-vision grading unlocking frictionless e-NAM and ONDC trade.</li>
                  <li>AgriStack-linked cash-flow scoring addressing RBI’s 10% SMF Priority Sector mandate.</li>
                </ul>
              </div>
              <div className="p-6 bg-white border border-rule rounded-sm">
                <p className="font-mono text-xs text-clay font-medium mb-3">Structural Barriers to Entry</p>
                <ul className="space-y-2.5 text-sm text-ink leading-relaxed list-disc list-inside">
                  <li>High direct-to-farmer CAC and seasonal cash-flow lumpiness across Kharif/Rabi cycles.</li>
                  <li>Deeply embedded arhtiya credit-and-trust relationships in physical mandis.</li>
                  <li>Patchy state-by-state APMC licensing rules and uneven digital crop-survey quality.</li>
                  <li>DPDP Rules 2025 compliance overhead requiring multilingual consent vaults by May 2027.</li>
                </ul>
              </div>
            </div>

            <EditorialFigure
              src={IMAGES.aerialFields}
              alt="Aerial drone view of patchwork smallholder farm parcels divided by winding irrigation canals at golden sunrise in rural India"
              figureNumber="Fig. 5.4"
              aspectClass="aspect-[16/9]"
              caption="Patchwork smallholder holdings averaging 0.96 ha create severe last-mile CAC and logistics fragmentation—explaining why satellite + voice B2B2C platforms outperform sensor-heavy models."
              onInspect={() => setActivePlateIndex(3)}
            />
          </div>
        </section>

        {/* ============================================================
            SECTION 06: SYSTEMIC INEFFICIENCIES (ALL 10 PROBLEMS)
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-06"
            number="06"
            title="Systemic Inefficiencies Analysis (10 Core Problems)"
            subtitle="Comprehensive root-cause analysis, affected stakeholders, economic impacts, existing solution gaps, and AI-powered interventions across every major friction point."
          />
          <div className="space-y-8">
            <PostHarvestLossChart />
            <InefficienciesSection />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
              <div className="lg:col-span-6">
                <EditorialFigure
                  src={IMAGES.coldChain}
                  alt="Modern rural Indian agricultural aggregation and cold-storage packhouse with crates of tomatoes, chilies, and mangoes"
                  figureNumber="Fig. 6.2"
                  caption="Closing India’s 35 million MT cold-storage deficit requires pairing AIF-subsidized multi-commodity packhouses with software that matches idle rooms to nearby peak harvests."
                  onInspect={() => setActivePlateIndex(4)}
                />
              </div>
              <div className="lg:col-span-6 space-y-3 text-sm text-ink-muted leading-relaxed">
                <p className="font-mono text-xs text-ink font-medium">Cross-Problem Synthesis</p>
                <h3 className="font-serif text-2xl text-ink">Inefficiencies Compound Sequentially</h3>
                <p>
                  No single friction acts in isolation. A smallholder who lacks formal working capital (#9) borrows informally, receives biased pesticide advice from a dealer (#3, #7), faces unseasonal rain (#4), harvests simultaneously with neighboring farms (#1), lacks nearby pre-cooling (#8), and accepts an opaque local auction (#2, #6).
                </p>
                <p>
                  The highest-leverage AI platforms therefore <strong>bundle information across decision moments</strong>—pairing disease triage, harvest timing, net-back mandi pricing, and collective pooling inside a single trusted interface.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 07: COMPETITOR ANALYSIS + SWOT
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-07"
            number="07"
            title="Competitor Analysis & Strategic SWOT"
            subtitle="Benchmarking seven leading agritech platforms operating in India using verified FY24–FY26 disclosures, funding events, and unresolved smallholder gaps."
            evidenceNote="Verified Company Disclosures · REF-13, REF-14"
          />
          <div className="space-y-8">
            <div className="rounded-sm border border-rule bg-white overflow-hidden print-shadow-none">
              <div className="p-6 border-b border-rule">
                <p className="font-mono text-xs text-ink-muted">Table 7.1 · Verified Indian Agritech Competitive Matrix</p>
                <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">Products, Revenue Benchmarks &amp; Unsolved Problems</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[1040px] text-xs">
                  <thead>
                    <tr className="bg-paper-muted border-b border-rule text-ink-muted">
                      <th className="py-3.5 px-4 font-medium">Company</th>
                      <th className="py-3.5 px-3 font-medium">Model &amp; Target</th>
                      <th className="py-3.5 px-3 font-medium">Verified Revenue / Funding</th>
                      <th className="py-3.5 px-3 font-medium">Strengths</th>
                      <th className="py-3.5 px-3 font-medium">Weaknesses</th>
                      <th className="py-3.5 px-4 font-medium">Unsolved Problems</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule align-top">
                    {COMPETITORS.map((c) => (
                      <tr key={c.name} className="hover:bg-paper/60 transition-colors">
                        <td className="py-4 px-4">
                          <p className="font-serif text-base text-ink font-medium">{c.name}</p>
                          <p className="text-[11px] text-ink-muted mt-0.5">{c.segment}</p>
                          <a href="#section-17" className="font-mono text-[10px] text-forest underline mt-1 inline-block">{c.sourceRef}</a>
                        </td>
                        <td className="py-4 px-3 text-ink leading-relaxed max-w-[200px]">
                          <p className="font-medium">{c.businessModel}</p>
                          <p className="text-ink-muted mt-1">{c.targetCustomers}</p>
                        </td>
                        <td className="py-4 px-3 font-mono text-[11px] text-ink leading-relaxed max-w-[200px] tabular-nums">
                          {c.verifiedMetrics}
                        </td>
                        <td className="py-4 px-3 text-ink-muted leading-relaxed max-w-[180px]">{c.strengths}</td>
                        <td className="py-4 px-3 text-ink-muted leading-relaxed max-w-[180px]">{c.weaknesses}</td>
                        <td className="py-4 px-4 text-ink leading-relaxed max-w-[190px]">{c.unsolvedProblems}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive SWOT Analysis */}
            <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-rule">
                <div>
                  <p className="font-mono text-xs text-ink-muted">Figure 7.2 · Strategic Positioning Assessment</p>
                  <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">Interactive SWOT Analysis</h3>
                </div>
                <div className="flex items-center gap-1 p-1 bg-paper-muted rounded-sm border border-rule no-print">
                  <button
                    type="button"
                    onClick={() => setSwotView('sector')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      swotView === 'sector' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    Indian Agritech Sector
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwotView('recommended')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      swotView === 'recommended' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    MandiMitra AI Concept
                  </button>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeSwot.map((quad) => {
                  const tone =
                    quad.label === 'Strengths'
                      ? 'text-forest'
                      : quad.label === 'Opportunities'
                      ? 'text-slate-ink'
                      : quad.label === 'Weaknesses'
                      ? 'text-ochre'
                      : 'text-clay';
                  return (
                    <div key={quad.label} className="p-5 bg-paper rounded-sm border border-rule">
                      <p className={`font-mono text-xs font-semibold ${tone} mb-3`}>{quad.label}</p>
                      <ul className="space-y-2 text-sm text-ink leading-relaxed list-disc list-inside">
                        {quad.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 08: AI TOOL COMPARISON (HONEST IRYS PROTOCOL)
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-08"
            number="08"
            title="AI Research Platform Comparison"
            subtitle="Transparent benchmark framework comparing Irys AI (provided interface), ChatGPT, Google Gemini, and Perplexity AI across nine evaluation dimensions."
            evidenceNote="Zero Fabricated Test Data"
          />
          <AiComparisonSection />
        </section>

        {/* ============================================================
            SECTION 09: REGULATORY ANALYSIS
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-09"
            number="09"
            title="Regulatory & Policy Landscape"
            subtitle="Distinguishing enacted statutes, notified rules, repealed laws, non-binding model acts, and active government missions shaping Indian agritech."
            evidenceNote="Verified Legal Status · Through Late 2026"
          />
          <div className="rounded-sm border border-rule bg-white overflow-hidden print-shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px] text-xs sm:text-sm">
                <thead>
                  <tr className="bg-paper-muted border-b border-rule text-xs text-ink-muted">
                    <th className="py-3.5 px-5 font-medium">Statute / Policy / Mission</th>
                    <th className="py-3.5 px-4 font-medium">Legal Status</th>
                    <th className="py-3.5 px-4 font-medium">Timeline &amp; Scale</th>
                    <th className="py-3.5 px-4 font-medium">Impact on Agritech Products</th>
                    <th className="py-3.5 px-5 font-medium">Compliance Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule align-top">
                  {REGULATIONS.map((reg) => {
                    const statusColor =
                      reg.legalStatus === 'Enacted Law' || reg.legalStatus === 'Notified Rules'
                        ? 'text-forest'
                        : reg.legalStatus === 'Repealed Law'
                        ? 'text-clay'
                        : reg.legalStatus === 'Active Mission / Scheme'
                        ? 'text-slate-ink'
                        : 'text-ochre';
                    return (
                      <tr key={reg.name} className="hover:bg-paper/60 transition-colors">
                        <td className="py-4 px-5 max-w-[210px]">
                          <p className="font-semibold text-ink">{reg.name}</p>
                          <p className="text-[11px] font-mono text-ink-muted mt-1">{reg.category} · <a href="#section-17" className="underline">{reg.sourceRef}</a></p>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span className={`font-mono text-xs font-medium ${statusColor}`}>{reg.legalStatus}</span>
                        </td>
                        <td className="py-4 px-4 text-ink-muted leading-relaxed max-w-[210px]">{reg.effectiveTimeline}</td>
                        <td className="py-4 px-4 text-ink leading-relaxed max-w-[230px]">{reg.productImpact}</td>
                        <td className="py-4 px-5 text-ink-muted leading-relaxed max-w-[220px]">{reg.complianceRequirement}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 10: PRODUCT OPPORTUNITY ASSESSMENT
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-10"
            number="10"
            title="Product Opportunity Assessment"
            subtitle="Five innovative AI product concepts ranked by feasibility, market potential, smallholder affordability, and social impact."
          />
          <OpportunityMatrix />
        </section>

        {/* ============================================================
            SECTION 11: RECOMMENDED PRODUCT (MANDIMITRA AI)
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-11"
            number="11"
            title="Recommended Solution: MandiMitra AI"
            subtitle="The strongest asset-light product concept combining vernacular voice intelligence, net-back mandi arbitrage, conflict-free crop triage, and collective FPO lot pooling."
          />
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 p-6 bg-forest text-paper rounded-sm flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-paper/75">Product Vision &amp; Mission</p>
                  <h3 className="font-serif text-3xl mt-2 leading-tight">
                    Every smallholder deserves the market foresight of a mandi trader and the agronomy of an ICAR scientist.
                  </h3>
                  <p className="mt-4 text-sm text-paper/85 leading-relaxed">
                    <strong>Mission:</strong> Lift net farm-gate income by 8%–15% (target hypothesis to validate in Q2 pilot) for small and medium Indian farmers through zero-hardware vernacular AI delivered via India’s FPO network.
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-paper/20 font-mono text-[11px] text-paper/80">
                  Initial Focus Clusters: Nashik (MH) · Indore (MP) · Agra/Kanpur (UP)
                </p>
              </div>
              <div className="lg:col-span-7 p-6 bg-white border border-rule rounded-sm grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-xs text-forest font-medium mb-2">Core Differentiators</p>
                  <ul className="space-y-2 text-sm text-ink leading-relaxed list-disc list-inside">
                    <li>Zero hardware &amp; zero app-install friction via WhatsApp/IVR + Bhashini.</li>
                    <li>Net-back mandi engine subtracting freight, cess, and spoilage—not raw modal rates.</li>
                    <li>Strictly conflict-free advice grounded in ICAR/NPSS (never chemical ad-driven).</li>
                    <li>Privacy-by-design DPDP consent vault ready for AgriStack APIs.</li>
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-xs text-ink-muted font-medium mb-2">Primary Target Market</p>
                  <p className="text-sm text-ink leading-relaxed">
                    <strong>Anchor Buyer:</strong> 10,000+ registered FPOs (especially 3–5 yr horticulture, onion, tomato, soybean &amp; pulse collectives).
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed mt-3">
                    <strong>End Beneficiaries:</strong> Small (1–2 ha) &amp; medium (2–10 ha) farmers receiving daily 6 AM voice briefings and pooled direct-buyer bids.
                  </p>
                </div>
              </div>
            </div>

            {/* Visual 6-Stage Customer Journey */}
            <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 print-shadow-none">
              <div className="pb-5 border-b border-rule">
                <p className="font-mono text-xs text-ink-muted">Figure 11.1 · End-to-End Crop Cycle Experience</p>
                <h3 className="font-serif text-xl sm:text-2xl text-ink mt-1">Smallholder Customer Journey Map</h3>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CUSTOMER_JOURNEY.map((stage) => (
                  <div key={stage.phase} className="p-5 bg-paper rounded-sm border border-rule flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                        <span className="text-forest font-semibold">{stage.phase}</span>
                        <span>{stage.touchpoint}</span>
                      </div>
                      <h4 className="font-serif text-lg text-ink mt-2">{stage.title}</h4>
                      <p className="mt-2 text-xs text-ink leading-relaxed"><strong className="font-medium">Farmer:</strong> {stage.farmerAction}</p>
                      <p className="mt-1.5 text-xs text-ink-muted leading-relaxed"><strong className="font-medium text-ink">AI Engine:</strong> {stage.aiAction}</p>
                    </div>
                    <p className="mt-3 pt-3 border-t border-rule text-xs font-medium text-forest">
                      Outcome: {stage.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Features & FPO Collective Visual + Competitive Differentiation Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <EditorialFigure
                  src={IMAGES.fpoCollective}
                  alt="Indian women farmers in an FPO cooperative courtyard inspecting and grading golden soybeans and lentils beside woven sacks and a digital weighing scale"
                  figureNumber="Fig. 11.2"
                  caption="India’s 10,000+ registered FPOs—with roughly 40% women membership—serve as the trusted collective anchor for MandiMitra AI lot pooling, transparent weighing, and direct buyer bids."
                  onInspect={() => setActivePlateIndex(5)}
                />
              </div>
              <div className="lg:col-span-7 space-y-6">
                <div className="p-6 bg-white border border-rule rounded-sm print-shadow-none">
                  <p className="font-mono text-xs text-forest font-medium mb-2">Core MVP Feature Architecture</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-ink leading-relaxed list-disc list-inside">
                    <li>Daily 6 AM regional-dialect voice briefing (Bhashini ASR/TTS).</li>
                    <li>Net-back mandi price engine subtracting freight, cess &amp; shrinkage.</li>
                    <li>7-day arrival-surge forecast &amp; hold-vs-sell profit signal.</li>
                    <li>Conflict-free leaf photo triage linked to NPSS / ICAR IPM rules.</li>
                    <li>FPO collective lot-pooling ledger &amp; smartphone defect log.</li>
                    <li>DPDP Rules 2025 multilingual voice consent receipt vault.</li>
                  </ul>
                </div>
                <div className="rounded-sm border border-rule bg-white overflow-hidden print-shadow-none">
                  <div className="p-4 border-b border-rule bg-paper-muted">
                    <p className="font-mono text-xs text-ink font-medium">Table 11.3 · Head-to-Head Competitive Differentiation</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-rule text-ink-muted">
                          <th className="py-2.5 px-4 font-medium">Capability</th>
                          <th className="py-2.5 px-3 font-medium text-forest">MandiMitra AI</th>
                          <th className="py-2.5 px-3 font-medium">Full-Stack (DeHaat/AgroStar)</th>
                          <th className="py-2.5 px-3 font-medium">Diagnosis (Plantix)</th>
                          <th className="py-2.5 px-4 font-medium">Public Bots</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-rule">
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-ink">Zero-Hardware Voice UX</td>
                          <td className="py-2.5 px-3 text-forest font-medium">Native</td>
                          <td className="py-2.5 px-3 text-ink-muted">App / Store-first</td>
                          <td className="py-2.5 px-3 text-ink-muted">App / Photo-first</td>
                          <td className="py-2.5 px-4 text-ink">Yes (Q&amp;A)</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-ink">Unbiased Non-Chemical Advice</td>
                          <td className="py-2.5 px-3 text-forest font-medium">Strictly Unbiased</td>
                          <td className="py-2.5 px-3 text-clay">Input-linked</td>
                          <td className="py-2.5 px-3 text-clay">Sponsored SKUs</td>
                          <td className="py-2.5 px-4 text-ink">Yes</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-ink">Net-Back Multi-Mandi Arbitrage</td>
                          <td className="py-2.5 px-3 text-forest font-medium">Core Wedge</td>
                          <td className="py-2.5 px-3 text-ink-muted">Own Hubs Only</td>
                          <td className="py-2.5 px-3 text-ink-muted">No</td>
                          <td className="py-2.5 px-4 text-ink-muted">Raw Rates Only</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-ink">FPO Collective Lot Pooling</td>
                          <td className="py-2.5 px-3 text-forest font-medium">Built-In SaaS</td>
                          <td className="py-2.5 px-3 text-ink-muted">Own Supply Chain</td>
                          <td className="py-2.5 px-3 text-ink-muted">No</td>
                          <td className="py-2.5 px-4 text-ink-muted">No</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 12: BUSINESS MODEL & GTM
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-12"
            number="12"
            title="Business Model & Go-To-Market Strategy"
            subtitle="Hybrid B2B2C monetization ensures farmers pay ₹0–₹99/season while sustainable SaaS and buyer-side facilitation fees fund independent, bias-free intelligence."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-rule rounded-sm">
              <p className="font-mono text-xs text-forest font-medium">Stream 01 · Anchor SaaS</p>
              <h3 className="font-serif text-xl text-ink mt-1.5">FPO Operating Cockpit</h3>
              <p className="font-mono text-2xl text-ink mt-2 tabular-nums">₹2,500 / mo</p>
              <p className="text-xs text-ink-muted mt-1">Billed quarterly / aligned with harvest cycles (assumption)</p>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                Covers unlimited farmer members (~300–600/FPO), daily voice briefings, collective lot ledger, and 100 defect scans/month.
              </p>
            </div>
            <div className="p-6 bg-white border border-rule rounded-sm">
              <p className="font-mono text-xs text-ochre font-medium">Stream 02 · Marketplace Fee</p>
              <h3 className="font-serif text-xl text-ink mt-1.5">Buyer Trade Facilitation</h3>
              <p className="font-mono text-2xl text-ink mt-2 tabular-nums">1.0% take-rate</p>
              <p className="text-xs text-ink-muted mt-1">Paid by processors, exporters &amp; quick-commerce buyers</p>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                Replaces broker discovery fees with pre-graded, pooled FPO truckloads backed by tamper-evident quality logs.
              </p>
            </div>
            <div className="p-6 bg-white border border-rule rounded-sm">
              <p className="font-mono text-xs text-slate-ink font-medium">Stream 03 · Data &amp; Fintech APIs</p>
              <h3 className="font-serif text-xl text-ink mt-1.5">Enterprise &amp; Credit Intelligence</h3>
              <p className="font-mono text-2xl text-ink mt-2 tabular-nums">₹35–₹65 / pull</p>
              <p className="text-xs text-ink-muted mt-1">Consented NBFC/SFB underwriting &amp; regional arrivals API</p>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                Helps regulated lenders meet RBI’s 10% SMF Priority Sector Lending mandate with DPDP-compliant cash-flow dossiers.
              </p>
            </div>
          </div>
          {/* Pricing Strategy Table */}
          <div className="mt-6 rounded-sm border border-rule bg-white overflow-hidden print-shadow-none">
            <div className="p-5 border-b border-rule">
              <p className="font-mono text-xs text-ink-muted">Table 12.1 · Tiered Pricing Strategy (Illustrative Assumptions)</p>
              <h3 className="font-serif text-lg text-ink mt-0.5">Designed for Smallholder Affordability &amp; Sustainable Unit Economics</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px] text-xs sm:text-sm">
                <thead>
                  <tr className="bg-paper-muted border-b border-rule text-xs text-ink-muted">
                    <th className="py-3 px-5 font-medium">Tier</th>
                    <th className="py-3 px-4 font-medium">Target User</th>
                    <th className="py-3 px-4 font-medium">Price Point</th>
                    <th className="py-3 px-5 font-medium">Key Included Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  <tr>
                    <td className="py-3 px-5 font-medium text-ink">Community Free</td>
                    <td className="py-3 px-4 text-ink-muted">Marginal farmers (&lt;2 ha) inside member FPOs</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-forest font-medium">₹0 / season</td>
                    <td className="py-3 px-5 text-ink-muted">Daily 6 AM voice mandi price note, weather alert, 3 photo leaf scans/mo</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-5 font-medium text-ink">Grower Plus</td>
                    <td className="py-3 px-4 text-ink-muted">Independent medium farmers (2–10 ha)</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-ink">₹99 / season</td>
                    <td className="py-3 px-5 text-ink-muted">Unlimited net-back spread alerts, spray windows, direct buyer bids</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-5 font-medium text-ink">FPO Cockpit</td>
                    <td className="py-3 px-4 text-ink-muted">Registered FPOs (300–1,000 members)</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-ink">₹2,500 / mo</td>
                    <td className="py-3 px-5 text-ink-muted">Lot pooling ledger, 100 defect scans/mo, SMS/IVR broadcast, buyer RFQ desk</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-5 font-medium text-ink">Enterprise API</td>
                    <td className="py-3 px-4 text-ink-muted">NBFCs, SFBs, insurers &amp; processors</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-ink">₹35–₹65 / pull</td>
                    <td className="py-3 px-5 text-ink-muted">Consented crop cash-flow dossiers, arrival surge &amp; traceability feeds</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 p-6 bg-paper-muted border border-rule rounded-sm grid grid-cols-1 md:grid-cols-3 gap-6 text-sm leading-relaxed">
            <div>
              <p className="font-mono text-[11px] text-ink font-medium mb-1">GTM Phase A · CBBO Partnerships</p>
              <p className="text-ink-muted">Partner with Cluster-Based Business Organizations (CBBOs) and state agri-missions to onboard 5–10 FPOs per workshop, cutting field CAC by ~65%.</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-ink font-medium mb-1">GTM Phase B · Harvest-Anchor Hook</p>
              <p className="text-ink-muted">Lead with a free 30-day 6 AM mandi-price voice service during peak onion/soybean sales before converting FPO management onto the paid cockpit.</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-ink font-medium mb-1">GTM Phase C · Buyer Pull</p>
              <p className="text-ink-muted">Once 25+ FPOs pool reliably in one district, invite regional processors and dark-store buyers for transparent sealed-bid procurement.</p>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 13: FINANCIAL PROJECTIONS
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-13"
            number="13"
            title="Financial Model & Unit Economics"
            subtitle="Interactive 3-year projection with scenario toggles, sensitivity sliders, break-even calculations, and strict separation from verified national statistics."
          />
          <FinancialModel />
        </section>

        {/* ============================================================
            SECTION 14: 12-MONTH IMPLEMENTATION ROADMAP
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-14"
            number="14"
            title="12-Month Implementation Roadmap"
            subtitle="Phased execution plan moving from DPDP-compliant voice architecture and 5 co-design FPOs to 140 paying FPOs and Series A readiness."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROADMAP_QUARTERS.map((q) => (
              <div key={q.quarter} className="p-5 bg-white border border-rule rounded-sm flex flex-col justify-between print-shadow-none">
                <div>
                  <p className="font-mono text-xs text-forest font-semibold">{q.quarter}</p>
                  <p className="font-mono text-[11px] text-ink-muted mt-0.5">{q.window}</p>
                  <h3 className="font-serif text-xl text-ink mt-2 leading-snug">{q.title}</h3>
                  <ul className="mt-4 space-y-2 text-xs text-ink-muted leading-relaxed list-disc list-inside">
                    {q.milestones.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-4 border-t border-rule text-[11px] font-mono">
                  <p className="text-ink font-medium">Gate: {q.targetKpi}</p>
                  <p className="text-ink-muted mt-1">Owner: {q.owner}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            SECTION 15: RISKS AND LIMITATIONS
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-15"
            number="15"
            title="Risks, Mitigations & Research Limitations"
            subtitle="Operational, regulatory, AI-safety, and market risks alongside an explicit audit of data lags and untested platform assumptions."
          />
          <div className="rounded-sm border border-rule bg-white overflow-hidden print-shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px] text-xs sm:text-sm">
                <thead>
                  <tr className="bg-paper-muted border-b border-rule text-xs text-ink-muted">
                    <th className="py-3 px-5 font-medium">Risk / Limitation</th>
                    <th className="py-3 px-4 font-medium">Category</th>
                    <th className="py-3 px-4 font-medium">Likelihood / Impact</th>
                    <th className="py-3 px-5 font-medium">Concrete Mitigation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule align-top">
                  {RISKS_LIMITATIONS.map((r) => (
                    <tr key={r.risk} className="hover:bg-paper/60 transition-colors">
                      <td className="py-3.5 px-5 font-medium text-ink max-w-[260px]">{r.risk}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-ink-muted whitespace-nowrap">{r.category}</td>
                      <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                        <span className={r.likelihood === 'High' ? 'text-clay font-medium' : 'text-ochre'}>{r.likelihood}</span>
                        <span className="mx-1.5 text-rule">/</span>
                        <span className={r.impact === 'High' ? 'text-clay font-medium' : 'text-ink-muted'}>{r.impact}</span>
                      </td>
                      <td className="py-3.5 px-5 text-ink-muted leading-relaxed">{r.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 16: FINAL RECOMMENDATIONS
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-16"
            number="16"
            title="Final Recommendations"
            subtitle="Actionable strategic priorities segmented for founders, policymakers, investors, and research challenge evaluators."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FINAL_RECOMMENDATIONS.map((rec) => (
              <div key={rec.audience} className="p-6 bg-white border border-rule rounded-sm print-shadow-none">
                <p className="font-mono text-xs text-forest font-medium mb-2">{rec.audience}</p>
                <ul className="space-y-2.5 text-sm text-ink leading-relaxed list-disc list-inside">
                  {rec.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            SECTION 17: REFERENCES & SOURCES (CLICKABLE)
        ============================================================ */}
        <section>
          <SectionHeader
            id="section-17"
            number="17"
            title="References & Verified Sources"
            subtitle="All factual statistics, corporate disclosures, legal statuses, and DPI milestones link to primary government portals, consulting studies, and financial reporting."
          />
          <div className="mb-5 flex flex-wrap items-center gap-1 p-1 bg-paper-muted rounded-sm border border-rule w-fit no-print">
            {['All', 'Government & Policy', 'Market Research', 'Digital Infrastructure', 'Industry & Companies'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setRefFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  refFilter === cat ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="rounded-sm border border-rule bg-white divide-y divide-rule print-shadow-none">
            {filteredRefs.map((ref) => (
              <div key={ref.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-mono text-ink-muted">
                    <span className="text-forest font-semibold">{ref.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ref.publisher}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ref.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ref.category}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink">{ref.title}</p>
                  <p className="mt-0.5 text-xs text-ink-muted leading-relaxed">{ref.note}</p>
                </div>
                <a
                  href={sanitizeExternalUrl(ref.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:underline whitespace-nowrap shrink-0"
                >
                  Open Source
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-rule bg-paper-muted/50 py-10 px-6 no-print">
        <div className="mx-auto max-w-[1280px] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-sm font-semibold text-ink">AgriScope India</span>
            <span aria-hidden="true">·</span>
            <span>Research Monograph Edition, December 2026</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handleExportMarkdownBrief}
              className="hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              Download Brief (.md)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              Print / Save PDF
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1 hover:text-ink transition-colors whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              Top
            </a>
          </div>
        </div>
      </footer>

      <ImageLightbox
        plates={HD_PLATES}
        activeIndex={activePlateIndex}
        onClose={() => setActivePlateIndex(null)}
        onSelectIndex={setActivePlateIndex}
      />
    </div>
  );
}

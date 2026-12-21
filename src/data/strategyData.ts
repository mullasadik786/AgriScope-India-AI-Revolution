export interface CompetitorProfile {
  name: string;
  segment: string;
  products: string;
  targetCustomers: string;
  businessModel: string;
  verifiedMetrics: string;
  strengths: string;
  weaknesses: string;
  positioning: string;
  unsolvedProblems: string;
  sourceRef: string;
}

export interface SwotItem {
  label: string;
  points: string[];
}

export interface AiPlatformScore {
  id: 'irys' | 'chatgpt' | 'gemini' | 'perplexity';
  name: string;
  status: 'Pending Test' | 'Baseline Benchmark';
  testedNote: string;
  criteria: {
    researchQuality: number | null;
    accuracy: number | null;
    depth: number | null;
    sourceTransparency: number | null;
    marketInsight: number | null;
    creativity: number | null;
    easeOfUse: number | null;
    speed: number | null;
    practicalRecs: number | null;
  };
}

export interface RegulationItem {
  name: string;
  category: 'Privacy & AI' | 'Market Regulation' | 'Digital Public Infrastructure' | 'Finance & Support';
  legalStatus: 'Enacted Law' | 'Notified Rules' | 'Repealed Law' | 'Model / Non-Binding' | 'Active Mission / Scheme' | 'Proposed / Evolving';
  effectiveTimeline: string;
  productImpact: string;
  complianceRequirement: string;
  sourceRef: string;
}

export interface ProductOpportunity {
  id: string;
  name: string;
  tagline: string;
  problemSolved: string;
  targetCustomers: string;
  features: string[];
  aiTech: string;
  revenueModel: string;
  competitiveAdvantage: string;
  challenges: string;
  marketDemand: string;
  scores: {
    feasibility: number; // 1-10
    marketPotential: number; // 1-10
    affordability: number; // 1-10
    socialImpact: number; // 1-10
  };
  isRecommended?: boolean;
}

export interface JourneyStage {
  phase: string;
  title: string;
  touchpoint: string;
  farmerAction: string;
  aiAction: string;
  outcome: string;
}

export interface RoadmapQuarter {
  quarter: string;
  title: string;
  window: string;
  milestones: string[];
  targetKpi: string;
  owner: string;
}

export interface RiskItem {
  risk: string;
  category: 'Regulatory' | 'Adoption' | 'Data & AI' | 'Market' | 'Research Limitation';
  likelihood: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium';
  mitigation: string;
}

export const COMPETITORS: CompetitorProfile[] = [
  {
    name: 'DeHaat',
    segment: 'Full-Stack Input + Output',
    products: 'Seeds/inputs, advisory, financing, output linkage, private labels (Farm Plus, HonestFarms)',
    targetCustomers: 'Small & medium farmers via village micro-entrepreneurs (East, North & Central India)',
    businessModel: 'Commerce margin + private labels + input/output take-rate',
    verifiedMetrics: 'FY24 ₹2,700 Cr · FY25 ₹3,010 Cr · FY26 ₹2,715 Cr (-9.8% intentional mix shift to margins); $209M+ raised',
    strengths: 'Deep physical village hub footprint, investor backing (Sofina, Temasek, Omnivore), private-label expansion.',
    weaknesses: 'Capital-intensive logistics & inventory risk; lower gross margins on third-party staples.',
    positioning: 'End-to-end “farm-to-fork” rural operating platform.',
    unsolvedProblems: 'Independent cross-mandi arbitrage outside own buying hubs; low-cost light software for non-hub FPOs.',
    sourceRef: 'REF-13',
  },
  {
    name: 'Ninjacart',
    segment: 'B2B Supply Chain & Mandi Tech',
    products: 'Fresh produce sourcing, demand forecasting, dark-store/retailer delivery, trader fintech',
    targetCustomers: 'Farmers, mandi traders, kirana retailers, quick-commerce dark stores, HoReCa',
    businessModel: 'B2B trading margin + logistics & supply-chain fintech enablement',
    verifiedMetrics: 'FY24 ₹2,002 Cr · FY25 ₹1,634 Cr (deliberate exit from sub-zero margin bulk); >$700M valuation; $6M mid-2026 tranche',
    strengths: 'Strong institutional backing (Walmart, Flipkart, Tiger Global, Accel); disciplined pivot toward unit economics ahead of IPO.',
    weaknesses: 'High perishability write-offs and thin margins in mass produce trading.',
    positioning: 'Digital backbone for India’s fresh produce trade.',
    unsolvedProblems: 'Pre-harvest disease/spray advisory and collective wait-vs-sell intelligence for smallholders.',
    sourceRef: 'REF-13',
  },
  {
    name: 'AgroStar',
    segment: 'Omnichannel Phygital Inputs',
    products: 'App + call-center agronomy, 1000s of Saathi partner retail stores, proprietary inputs & market links',
    targetCustomers: 'Farmers across MH, GJ, RJ, MP, UP seeking trusted input brands',
    businessModel: 'Direct & Saathi retail margin + proprietary nutrition/seed lines',
    verifiedMetrics: '$30M Series E led by Just Climate (with Accel, Bertelsmann, Aavishkaar); ~$150M+ raised; ~$250M post-money valuation',
    strengths: 'Strong omnichannel trust via Saathi stores and climate-aligned capital backing.',
    weaknesses: 'Advisory inherently tied to input-selling SKU incentives; heavy retail coordination.',
    positioning: 'Trusted “Helping Farmers Win” phygital agronomy brand.',
    unsolvedProblems: 'Unbiased zero-conflict pest triage and real-time multi-mandi price optimization.',
    sourceRef: 'REF-13',
  },
  {
    name: 'Cropin',
    segment: 'Enterprise Agri-SaaS / AI',
    products: 'SmartFarm, SmartRisk, satellite remote sensing, predictive crop & climate intelligence (GenAI)',
    targetCustomers: 'Global agribusinesses, banks, crop insurers, food brands, governments',
    businessModel: 'Multi-year enterprise SaaS & Data-as-a-Service (DaaS) subscriptions',
    verifiedMetrics: 'SME-scale annual revenue (~₹30–50 Cr range); backed by Gates Foundation SIF & Chiratae Ventures',
    strengths: 'Mature remote-sensing IP, global enterprise credibility, asset-light software margins.',
    weaknesses: 'Long enterprise sales cycles; limited direct interface or affordability for Indian smallholders.',
    positioning: 'Enterprise-grade AI intelligence cloud for global food systems.',
    unsolvedProblems: 'Last-mile voice usability and actionable daily mandi/spray guidance for <2 ha cultivators.',
    sourceRef: 'REF-14',
  },
  {
    name: 'Fasal',
    segment: 'IoT Precision Horticulture',
    products: 'Solar farm-level micro-climate & soil IoT stations + AI irrigation/disease spray alerts',
    targetCustomers: 'Commercial horticulture & orchard growers (grapes, pomegranate, banana, apple)',
    businessModel: 'Hardware-as-a-Service (HaaS) + recurring SaaS subscription',
    verifiedMetrics: 'Backed by 3one4 Capital, Omnivore & Infosys co-founder-linked funds; expanding output market links',
    strengths: 'Strong plot-level accuracy cutting pesticide/water waste significantly in high-value crops.',
    weaknesses: 'Capex/hardware barrier prevents scaling across 86% marginal cereal/pulse smallholders.',
    positioning: 'Data-driven precision intelligence for commercial horticulture.',
    unsolvedProblems: 'Zero-hardware precision intelligence affordable to sub-2-acre staple and vegetable growers.',
    sourceRef: 'REF-14',
  },
  {
    name: 'Gramophone (Unnati)',
    segment: 'Consolidated Advisory + B2B2C',
    products: 'Agronomy app, crop protection & seeds, rural micro-entrepreneurs, consolidated with Unnati fintech',
    targetCustomers: 'Farmers in Central India (historically MP focus, >1M registered)',
    businessModel: 'Input commerce + private labels (~20% of prior revenue) + fintech distribution',
    verifiedMetrics: 'FY24 ~₹98 Cr (restructured from ₹315 Cr+ peak); acquired by Unnati via Info Edge share-swap + ₹35 Cr infusion (late 2025/early 2026)',
    strengths: 'Demonstrates sector consolidation pairing B2B fintech/distribution with farmer-facing advisory.',
    weaknesses: 'Historical high burn forced restructuring; integration execution risk post-merger.',
    positioning: 'Regional full-stack input & credit ecosystem.',
    unsolvedProblems: 'National FPO-centric output arbitrage and open DPI interoperability.',
    sourceRef: 'REF-14',
  },
  {
    name: 'Plantix (PEAT / HELM AG)',
    segment: 'AI Crop Diagnostics & Input Ads',
    products: 'Smartphone image diagnosis for plant pests/diseases + “Plantix Picks” agro-chem recommendations',
    targetCustomers: 'Millions of smallholder farmers + agro-chemical manufacturers (Syngenta, Coromandel, Dhanuka, Adama)',
    businessModel: 'B2B precision demand creation & sponsored product placement',
    verifiedMetrics: 'Majority acquired by German chemical giant HELM AG (2023); Indian entity scaling in ₹50–100 Cr revenue bracket',
    strengths: 'Massive organic user base, rapid AI leaf diagnosis, strong cash-flow backing via HELM AG.',
    weaknesses: 'Monetization ties advice to partner chemical SKUs; lacks post-harvest, mandi pricing, or credit linkage.',
    positioning: '“Doctor for plants” powered by precision agro-chem marketing.',
    unsolvedProblems: 'Conflict-free low-chemical advisory + end-to-end linkage to mandi profit maximization.',
    sourceRef: 'REF-14',
  },
];

export const SWOT_SECTOR: SwotItem[] = [
  {
    label: 'Strengths',
    points: [
      'World-leading DPI stack: 11.64 Cr AgriStack Farmer IDs, Bhashini, Krishi-DSS, UPI rails.',
      'Massive rural digital readiness: 548M rural active internet users (57% of India total).',
      'Institutionalized aggregation via 10,000+ registered FPOs with equity & credit guarantees.',
    ],
  },
  {
    label: 'Weaknesses',
    points: [
      'Ultra-fragmented landholdings (0.96–1.08 ha avg) drive high unit CAC and logistics cost.',
      'Severe cold-chain skew: 35M MT deficit and 60–70% potato concentration.',
      'Advisory trust gap where free digital advice subsidizes chemical input selling.',
    ],
  },
  {
    label: 'Opportunities',
    points: [
      'Asset-light voice AI (Bhashini + ICAR RAG) slashing language & literacy barriers.',
      '₹1.53L Cr annual post-harvest loss pool creates high-ROI grading & arbitrage demand.',
      'Alternative crop-cycle underwriting leveraging AgriStack + satellite NDVI history.',
    ],
  },
  {
    label: 'Threats',
    points: [
      'DPDP Rules 2025 full compliance deadline (May 13, 2027) raises penalty/audit bar.',
      'State-fragmented APMC rules limit frictionless cross-state spot trading.',
      'Climate extremes accelerating pest drift and model-calibration errors.',
    ],
  },
];

export const SWOT_RECOMMENDED: SwotItem[] = [
  {
    label: 'Strengths',
    points: [
      'Zero-hardware, WhatsApp/IVR voice-first UX matching marginal-farmer device reality.',
      'FPO-anchored B2B2C distribution keeps CAC low versus direct D2C farmer acquisition.',
      'Independent, conflict-free net-back pricing and ICAR-grounded IPM recommendations.',
    ],
  },
  {
    label: 'Weaknesses',
    points: [
      'Thin direct subscription affordability among marginal farmers requires FPO/buyer subsidy.',
      'Reliance on public data freshness (Agmarknet/e-NAM latency and state API variance).',
      'Initial geographic focus needed (MH/MP/UP clusters) delays pan-India network density.',
    ],
  },
  {
    label: 'Opportunities',
    points: [
      'Direct plug-in to Bharat-VISTAAR open APIs, NPSS diagnostics, and ONDC Agri demand.',
      'SaaS expansion into FPO accounting, e-NWR pledge alerts, and buyer traceability.',
      'Co-lending data layer for NBFCs fulfilling RBI’s 10% SMF Priority Sector Lending mandate.',
    ],
  },
  {
    label: 'Threats',
    points: [
      'Incumbents (DeHaat, AgroStar, Plantix) bundling free voice bots onto existing networks.',
      'Delayed FPO payment cycles or governance churn in newly formed collectives.',
      'Government public bots (Kisan e-Mitra / Bharat-VISTAAR) commoditizing generic Q&A.',
    ],
  },
];

export const AI_PLATFORM_INITIAL: AiPlatformScore[] = [
  {
    id: 'irys',
    name: 'Irys AI (Provided Interface)',
    status: 'Pending Test',
    testedNote: 'NOT YET TESTED — Access to the Irys AI interface was unavailable during automated report assembly. Zero scores are fabricated. Use the standardized 6-prompt test protocol below and enter observed scores to update this table live.',
    criteria: {
      researchQuality: null,
      accuracy: null,
      depth: null,
      sourceTransparency: null,
      marketInsight: null,
      creativity: null,
      easeOfUse: null,
      speed: null,
      practicalRecs: null,
    },
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT (Qualitative Benchmark)',
    status: 'Baseline Benchmark',
    testedNote: 'Illustrative rubric baseline from general analyst assessment (not a timed lab run): strong structured synthesis, ideation, and business modeling; requires explicit prompting for Indian state-level citations and recent FY25–FY26 filing checks.',
    criteria: {
      researchQuality: 8,
      accuracy: 7,
      depth: 8,
      sourceTransparency: 7,
      marketInsight: 8,
      creativity: 9,
      easeOfUse: 9,
      speed: 8,
      practicalRecs: 8,
    },
  },
  {
    id: 'gemini',
    name: 'Google Gemini (Qualitative Benchmark)',
    status: 'Baseline Benchmark',
    testedNote: 'Illustrative rubric baseline: excels at multimodal input, grounded web synthesis, structured tables, and Indian policy/DPI terminology cross-referencing when paired with search grounding.',
    criteria: {
      researchQuality: 8,
      accuracy: 8,
      depth: 8,
      sourceTransparency: 8,
      marketInsight: 8,
      creativity: 8,
      easeOfUse: 9,
      speed: 9,
      practicalRecs: 8,
    },
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI (Qualitative Benchmark)',
    status: 'Baseline Benchmark',
    testedNote: 'Illustrative rubric baseline: strongest inline citation granularity and rapid source verification for news/filings; slightly lighter on bespoke product strategy, GTM framing, and financial modeling depth.',
    criteria: {
      researchQuality: 9,
      accuracy: 8,
      depth: 7,
      sourceTransparency: 10,
      marketInsight: 7,
      creativity: 6,
      easeOfUse: 9,
      speed: 9,
      practicalRecs: 7,
    },
  },
];

export const IRYS_TEST_PROMPTS = [
  {
    id: 'P1',
    dimension: 'Macro & Data Accuracy',
    prompt: 'Provide India’s latest agriculture GVA share, workforce share (PLFS), average agricultural household monthly income (NSSO 77th), and NABCONS annual post-harvest losses in ₹ crore, with primary source URLs and exact years.',
  },
  {
    id: 'P2',
    dimension: 'Market Sizing & Epistemic Rigor',
    prompt: 'Estimate TAM, SAM, and SOM for a voice-first AI mandi-intelligence platform serving Indian FPOs. Explicitly separate cited industry benchmarks (Bain, EY, BCG) from your own bottom-up assumptions.',
  },
  {
    id: 'P3',
    dimension: 'Competitive Intelligence',
    prompt: 'Compare DeHaat, Ninjacart, AgroStar, Cropin, Fasal, Gramophone (Unnati), and Plantix using FY24–FY26 verified revenues, funding, business model trade-offs, and unsolved smallholder problems.',
  },
  {
    id: 'P4',
    dimension: 'Regulatory Verification',
    prompt: 'Verify the current legal status of India’s DPDP Act 2023 and Rules 2025, the 2020 Farm Laws (repeal status), Model APLM Act 2017 adoption, Digital Agriculture Mission, and e-NAM. Distinguish enacted laws from missions and proposals.',
  },
  {
    id: 'P5',
    dimension: 'Product Innovation & Constraints',
    prompt: 'Design 3 low-cost AI products for <2 ha rainfed Indian farmers that work without IoT hardware, handle regional dialects via Bhashini, and avoid chemical-dealer conflicts of interest.',
  },
  {
    id: 'P6',
    dimension: 'Actionable Unit Economics',
    prompt: 'Build a realistic 3-year financial model for a B2B2C FPO SaaS startup targeting Maharashtra and Madhya Pradesh, listing explicit CAC, churn, ARPU, cloud/AI inference cost, and break-even assumptions.',
  },
];

export const REGULATIONS: RegulationItem[] = [
  {
    name: 'DPDP Act, 2023 & DPDP Rules, 2025',
    category: 'Privacy & AI',
    legalStatus: 'Notified Rules',
    effectiveTimeline: 'Consent Manager portal Nov 13, 2026 · Full compliance May 13, 2027',
    productImpact: 'Governs farmer KYC, phone numbers, voice logs, plot GPS coordinates, and credit consent flows. Consent cannot use pre-ticked boxes.',
    complianceRequirement: 'Multilingual unambiguous consent notices, 72-hour DPBI breach reporting, data minimization, encryption; up to ₹250 Cr penalty for safeguard breaches.',
    sourceRef: 'REF-12',
  },
  {
    name: 'AI Governance & IT Rules, 2021 Amendments',
    category: 'Privacy & AI',
    legalStatus: 'Proposed / Evolving',
    effectiveTimeline: 'Active IT Rules track + parallel MeitY non-personal data / synthetic content guidance',
    productImpact: 'Requires transparency on AI-generated advisories, safeguards against synthetic/misleading claims, and lawful basis for model training.',
    complianceRequirement: 'Clear AI-assisted disclaimer, human escalation for chemical/credit decisions, provenance labeling on automated media.',
    sourceRef: 'REF-12',
  },
  {
    name: 'State APMC Acts (Entry 28, State List)',
    category: 'Market Regulation',
    legalStatus: 'Enacted Law',
    effectiveTimeline: 'Active state-by-state legal regime across India',
    productImpact: 'Wholesale spot-trading licenses, mandi fees, and direct farm-gate purchasing rules differ by state; no single national private-trade statute exists.',
    complianceRequirement: 'Geo-specific onboarding and trading partnerships aligned with each state’s APMC / unified-license framework.',
    sourceRef: 'REF-10',
  },
  {
    name: '2020 Central Farm Laws (3 Acts)',
    category: 'Market Regulation',
    legalStatus: 'Repealed Law',
    effectiveTimeline: 'Enacted Sept 2020 · Repealed by Farm Laws Repeal Act, 2021',
    productImpact: 'Confirms startups cannot rely on bypassed-mandi central exemptions; cooperative digital integration via e-NAM/FPOs is the durable route.',
    complianceRequirement: 'Design direct trade workflows strictly within active state statutes and registered FPO procurement rules.',
    sourceRef: 'REF-10',
  },
  {
    name: 'Model APLM Act, 2017',
    category: 'Market Regulation',
    legalStatus: 'Model / Non-Binding',
    effectiveTimeline: 'Circulated 2017 · Patchy, selective state adoption through 2025–2026',
    productImpact: 'Encourages single-point licensing, private yards, and e-trading, yet cannot be assumed universally enacted nationwide.',
    complianceRequirement: 'Verify direct-procurement permissions in target states (e.g., MH, MP, KA vs. northern grain states).',
    sourceRef: 'REF-10',
  },
  {
    name: 'Digital Agriculture Mission (AgriStack & Krishi-DSS)',
    category: 'Digital Public Infrastructure',
    legalStatus: 'Active Mission / Scheme',
    effectiveTimeline: 'Approved Sept 2, 2024 (₹2,817 Cr) · 11.64 Cr Farmer IDs issued ahead of Mar 2027 target',
    productImpact: 'Dramatically reduces farmer onboarding/verification costs via consented Farmer ID, Crop Sown Registry, and geospatial Krishi-DSS layers.',
    complianceRequirement: 'Adopt open DPI APIs, purpose-limited consent tokens, and Digital Crop Survey schema compatibility.',
    sourceRef: 'REF-05',
  },
  {
    name: 'e-NAM (National Agriculture Market)',
    category: 'Digital Public Infrastructure',
    legalStatus: 'Active Mission / Scheme',
    effectiveTimeline: 'Launched Apr 2016 · 1,656 mandis, 1.80 Cr farmers, ₹4.82–4.84L Cr trade (early 2026)',
    productImpact: 'Provides baseline digital auction rails and mandi price transparency across 23 States and 4 UTs.',
    complianceRequirement: 'Integrate FPO lot catalogs and standardized grading descriptors to complement e-NAM bidding.',
    sourceRef: 'REF-06',
  },
  {
    name: 'PM-KISAN & KCC / MISS Credit Framework',
    category: 'Finance & Support',
    legalStatus: 'Active Mission / Scheme',
    effectiveTimeline: 'PM-KISAN 24th tranche Oct 2026 (9.34 Cr families) · ₹2L collateral-free KCC',
    productImpact: 'DBT rails validate bank/Aadhaar integrity; 10% RBI SMF sub-target and 4% effective KCC rate create fintech co-lending pull.',
    complianceRequirement: 'Aadhaar/e-KYC consent compliance; transparent disclosure differentiating private credit from subsidized KCC.',
    sourceRef: 'REF-08',
  },
];

export const PRODUCT_OPPORTUNITIES: ProductOpportunity[] = [
  {
    id: 'mandimitra',
    name: 'MandiMitra AI',
    tagline: 'Voice-first mandi arbitrage, FPO lot pooling & conflict-free crop triage',
    problemSolved: 'Distress selling, opaque mandi prices, delayed disease alerts, and fragmented FPO operations (#1, #2, #3, #7).',
    targetCustomers: '10,000+ FPOs (B2B2C anchor) serving small/medium farmers in MH, MP, and UP horticulture/pulse belts.',
    features: [
      'Bhashini-powered WhatsApp & IVR voice advisor in regional dialects.',
      'Net-back price engine (mandi modal price − transport − cess − weight loss) + 7-day arrival surge alert.',
      'Zero-conflict ICAR-grounded leaf photo triage linked to NPSS.',
      'FPO collective lot-pooling ledger & buyer instant-offer dispatch.',
    ],
    aiTech: 'Multilingual ASR/TTS (Bhashini), RAG on ICAR Package of Practices, time-series price/arrival forecasting, computer-vision grading.',
    revenueModel: 'B2B2C FPO SaaS (₹2,500/mo) + 1.0% buyer-side trade facilitation fee + enterprise market-intel APIs.',
    competitiveAdvantage: 'Zero hardware, zero input-dealer conflict of interest, native AgriStack & e-NAM interoperability.',
    challenges: 'Agmarknet/mandi feed latency, FPO manager digital turnover, seasonal cash-flow swings.',
    marketDemand: 'High — directly addresses top two farmer income leaks (price realization + loss prevention) across 10k+ funded FPOs.',
    scores: { feasibility: 9, marketPotential: 9, affordability: 9, socialImpact: 9 },
    isRecommended: true,
  },
  {
    id: 'kisanlens-grade',
    name: 'GradeSense AI',
    tagline: 'Smartphone computer-vision assaying & instant e-NWR quality certificates',
    problemSolved: 'Subjective mandi deductions, assaying bottlenecks on e-NAM, and buyer trust gaps (#2, #6, #8).',
    targetCustomers: 'FPOs, WDRA warehouses, private processors, and quick-commerce procurement teams.',
    features: [
      'Standardized mat + smartphone scan estimating grain size, moisture proxy, broken %, and defects in 15 seconds.',
      'Tamper-evident digital lot passport linked to AgriStack batch ID.',
      'Instant side-by-side price adjustment calculator during auctions.',
    ],
    aiTech: 'On-device lightweight vision models (edge inference for low-signal mandis), calibrated lighting normalization.',
    revenueModel: 'Per-lot assaying micro-fee (₹25–₹75/lot) or warehouse SaaS license.',
    competitiveAdvantage: 'Replaces ₹5–15 lakh laboratory machines with modest Android devices at village collection centers.',
    challenges: 'Moisture calibration without physical probes, trader resistance to transparent grading, lighting variability.',
    marketDemand: 'Strong in pulses, wheat, onion, and tomato procurement corridors.',
    scores: { feasibility: 7, marketPotential: 8, affordability: 8, socialImpact: 8 },
  },
  {
    id: 'sheetgrid',
    name: 'SheetGrid Exchange',
    tagline: 'Dynamic cold-storage sharing & shelf-life routing marketplace',
    problemSolved: '35M MT cold-storage deficit, potato-skewed underutilization, and ₹57k+ Cr F&V spoilage (#5, #8).',
    targetCustomers: 'Multi-commodity cold stores, AIF-funded FPO packhouses, horticulture farmers, reefer fleets.',
    features: [
      'Real-time pallet-level cold-room availability matching within 50 km radius.',
      'AI shelf-life predictor triggering First-Expired-First-Out (FEFO) dispatch alerts.',
      'Pooled milk-run truck aggregation connecting small FPO crates into shared loads.',
    ],
    aiTech: 'Vehicle routing optimization (VRP), ambient-to-spoilage thermal modeling, spatial demand forecasting.',
    revenueModel: 'Commission on booked cold-room pallet-days (6–8%) and pooled freight bookings.',
    competitiveAdvantage: 'Asset-light orchestration unlocking idle seasonal storage without owning warehouses.',
    challenges: 'Physical quality disputes on ingress/egress, sparse multi-commodity rooms outside major belts.',
    marketDemand: 'High in perishable corridors (Nashik, Pune, Indore, Kolar) during harvest peaks.',
    scores: { feasibility: 6, marketPotential: 8, affordability: 7, socialImpact: 9 },
  },
  {
    id: 'krishicredit-score',
    name: 'FasalScore Engine',
    tagline: 'Alternative crop-cycle underwriting API for banks & NBFCs',
    problemSolved: 'Thin-file exclusion of tenant/marginal farmers and high servicing costs (#9).',
    targetCustomers: 'Regional rural banks, small finance banks, NBFCs, MFIs, and parametric insurers.',
    features: [
      'Consent-based AgriStack + multi-season NDVI satellite yield stability index.',
      'Automated crop-calendar repayment alignment replacing rigid monthly EMIs.',
      'Real-time stress warning for lenders when unseasonal drought/flood hits borrower plots.',
    ],
    aiTech: 'Satellite imagery fusion (Sentinel/Krishi-DSS), gradient-boosted credit-risk models, DPDP consent ledger.',
    revenueModel: 'B2B API fee per credit pull (₹35–₹65) + portfolio risk-monitoring SaaS.',
    competitiveAdvantage: 'Directly helps commercial banks fulfill RBI’s 10% SMF Priority Sector Lending sub-target.',
    challenges: 'Strict DPDP Rules 2025 consent audits, slow bank integration cycles (9–18 months), data accuracy on leased land.',
    marketDemand: 'Strong institutional demand; slower early cash conversion than FPO SaaS.',
    scores: { feasibility: 6, marketPotential: 9, affordability: 7, socialImpact: 8 },
  },
  {
    id: 'bhoomimitra-twin',
    name: 'BhoomiTwin Advisory',
    tagline: 'Low-cost satellite soil-moisture & nitrogen-management digital twin',
    problemSolved: 'Chemical/urea overuse, groundwater depletion, and climate shock exposure (#4, #10).',
    targetCustomers: 'Medium horticulture growers, sugar/cotton mills, CSR/carbon-farming programs.',
    features: [
      'Weekly plot health alerts combining satellite radar (cloud-piercing) and Krishi-DSS soil profiles.',
      'Actionable fertilizer split-dose timing reducing urea/water waste.',
      'Automated MRV (monitoring, reporting, verification) ledger for voluntary carbon/regenerative contracts.',
    ],
    aiTech: 'SAR + multispectral satellite embeddings, biophysical crop-growth simulation models.',
    revenueModel: 'Corporate sustainability SaaS / per-acre MRV fee (₹150–₹350/acre/season).',
    competitiveAdvantage: 'Eliminates physical soil-sensor capex for wide-area enterprise crop programs.',
    challenges: 'Sub-acre boundary noise in fragmented holdings, slow voluntary carbon verification payouts.',
    marketDemand: 'Growing enterprise/export pull, lower near-term urgency for marginal staple farmers.',
    scores: { feasibility: 7, marketPotential: 7, affordability: 6, socialImpact: 8 },
  },
];

export const CUSTOMER_JOURNEY: JourneyStage[] = [
  {
    phase: 'Stage 01',
    title: 'Zero-Friction Onboarding',
    touchpoint: 'FPO Meeting / Missed Call',
    farmerAction: 'Gives voice consent in Marathi/Hindi via WhatsApp or toll-free IVR; shares village + primary crop.',
    aiAction: 'Links optional AgriStack Farmer ID (DPDP consent token) and initializes regional weather & mandi zone.',
    outcome: 'Active profile in under 90 seconds with zero app install or typing.',
  },
  {
    phase: 'Stage 02',
    title: 'Pre-Season Planning',
    touchpoint: 'Daily 6 AM Voice Note',
    farmerAction: 'Asks which variety fits local rainfall & soil type before buying seeds.',
    aiAction: 'Synthesizes Krishi-DSS soil profile, monsoon onset outlook, and regional sowing acreage signals.',
    outcome: 'Avoids over-sowing glut crops and improves seed selection.',
  },
  {
    phase: 'Stage 03',
    title: 'In-Season Risk Defense',
    touchpoint: 'WhatsApp Photo / Voice',
    farmerAction: 'Sends a smartphone leaf photo when yellowing or spotting appears.',
    aiAction: 'Runs NPSS-aligned visual triage + local humidity forecast to return conflict-free ICAR IPM dosage.',
    outcome: 'Cuts unnecessary pesticide sprays and halts fungal spread early.',
  },
  {
    phase: 'Stage 04',
    title: 'Harvest Timing & Pooling',
    touchpoint: 'FPO Cockpit + SMS',
    farmerAction: 'Checks whether to harvest now, hold 5 days, or pool with 40 neighbor farmers.',
    aiAction: 'Computes 7-day mandi arrival surge and net-back realization (price minus transport & wastage).',
    outcome: 'Replaces distress selling with data-backed timing and truckload bargaining power.',
  },
  {
    phase: 'Stage 05',
    title: 'Transparent Sale & Dispatch',
    touchpoint: 'Mandi / Direct Buyer Bid',
    farmerAction: 'Reviews top 3 verified offers (local mandi, nearby district, direct processor/e-NAM).',
    aiAction: 'Logs visual lot grade, compares net realization per quintal, and confirms transport slot.',
    outcome: 'Higher farm-gate price realization and clear itemized fee breakdown.',
  },
  {
    phase: 'Stage 06',
    title: 'Credit & Next-Cycle Record',
    touchpoint: 'Digital Ledger / Bank Tie-up',
    farmerAction: 'Builds verified crop-sale track record automatically across Kharif & Rabi seasons.',
    aiAction: 'Generates consent-based cash-flow summary usable for formal KCC/FPO working-capital upgrades.',
    outcome: 'Shifts farmer steadily from informal debt to 4%–9% formal credit.',
  },
];

export const ROADMAP_QUARTERS: RoadmapQuarter[] = [
  {
    quarter: 'Q1 (Months 1–3)',
    title: 'Foundation, DPI & Voice Prototype',
    window: 'Architecture & Compliance',
    milestones: [
      'Architect DPDP-compliant consent vault & vernacular voice layer using Bhashini ASR/TTS (Marathi + Hindi).',
      'Ingest Agmarknet, e-NAM, IMD weather, and curated ICAR Package of Practices RAG knowledge base.',
      'Recruit 5 anchor FPOs in Nashik (onion/tomato) & Indore (soybean/wheat) for co-design sprints.',
    ],
    targetKpi: 'Working WhatsApp/IVR MVP · 90%+ transcription clarity in field noise tests',
    owner: 'Founding Eng + Agri-Policy Lead',
  },
  {
    quarter: 'Q2 (Months 4–6)',
    title: 'Closed Field Pilot & Unit Economics',
    window: '15 FPOs · ~3,000 Farmers',
    milestones: [
      'Deploy net-back mandi price engine covering 40 regional APMC mandis with daily 6 AM voice briefings.',
      'Launch photo-based conflict-free crop triage linked to NPSS/ICAR IPM rules.',
      'Measure real farmer engagement, voice drop-off, price-alert accuracy, and FPO willingness to pay.',
    ],
    targetKpi: '15 active FPOs · ≥55% weekly voice retention · 8+ pilot FPO renewals',
    owner: 'Field Ops + Product Team',
  },
  {
    quarter: 'Q3 (Months 7–9)',
    title: 'Kharif Scale & Buyer Matchmaking',
    window: '60 FPOs · ~18,000 Farmers',
    milestones: [
      'Roll out collective FPO lot-pooling dashboard and direct processor/dark-store RFQ notifications.',
      'Add light smartphone defect-grading assistant for onion, tomato, and soybean lots.',
      'Expand to 3rd state cluster (Uttar Pradesh — potato/wheat/pulses) and add regional sales execs.',
    ],
    targetKpi: '60 paying FPOs · ₹15 Cr+ GMV facilitated · Gross margin >65% on SaaS',
    owner: 'Growth + Partnerships Team',
  },
  {
    quarter: 'Q4 (Months 10–12)',
    title: 'Credit APIs & Series A Readiness',
    window: '140 FPOs · ~45,000 Farmers',
    milestones: [
      'Launch consented cash-flow dossier pilot with 2 NBFC/SFB partners aligned to RBI 10% SMF PSL.',
      'Complete pre-audit readiness for DPDP Rules 2025 (Consent Manager interoperability ahead of May 2027).',
      'Publish verified independent farmer-impact study quantifying net-price uplift & spray-cost savings.',
    ],
    targetKpi: '140 paying FPOs · ₹4.2 Cr annualized run-rate · Positive contribution margin per cluster',
    owner: 'Leadership & Data Science',
  },
];

export const RISKS_LIMITATIONS: RiskItem[] = [
  {
    risk: 'DPDP Rules 2025 Compliance & Consent Audit Burden',
    category: 'Regulatory',
    likelihood: 'High',
    impact: 'High',
    mitigation: 'Build Privacy-by-Design from Day 1: regional-language voice consent receipts, minimal PII storage, 72-hour incident playbook, and Consent Manager integration well before the May 13, 2027 deadline.',
  },
  {
    risk: 'Agmarknet / e-NAM Data Latency & Missing Grade Tags',
    category: 'Data & AI',
    likelihood: 'High',
    impact: 'Medium',
    mitigation: 'Augment public feeds with crowdsourced daily auction quotes verified by FPO clerks using small data-contribution credits.',
  },
  {
    risk: 'AI Hallucinations on Chemical Dosages or Credit Advice',
    category: 'Data & AI',
    likelihood: 'Medium',
    impact: 'High',
    mitigation: 'Strict RAG guardrails restricted to ICAR/state-university PDFs; mandatory human agronomist fallback whenever model confidence drops below 82%.',
  },
  {
    risk: 'Low Direct Retention After Free Pilot Window',
    category: 'Adoption',
    likelihood: 'Medium',
    impact: 'High',
    mitigation: 'Sell through B2B2C FPO budgets and embed recurring operational utility (lot ledgers, buyer bids, 6 AM voice alerts) rather than episodic crop scans.',
  },
  {
    risk: 'Competitive Response from Free Input-Backed Bots / Govt Tools',
    category: 'Market',
    likelihood: 'High',
    impact: 'Medium',
    mitigation: 'Position on two moats dealers cannot match: zero-conflict independent advice and local inter-mandi collective trade execution.',
  },
  {
    risk: 'Irys AI Testing Gap & Secondary Filing Time Lags',
    category: 'Research Limitation',
    likelihood: 'High',
    impact: 'Medium',
    mitigation: 'Disclose transparently: Irys AI was inaccessible and carries zero fabricated scores. Financial baselines for startups rely on latest disclosed FY24–FY26 Indian filings; NSSO 77th income data reflects 2018–19 baseline.',
  },
];

export const FINAL_RECOMMENDATIONS = [
  {
    audience: 'For Founders & Product Teams',
    points: [
      'Avoid asset-heavy inventory and IoT hardware for smallholders in Year 1; win on voice-first DPI intelligence and collective FPO workflows.',
      'Separate monetization from chemical-commission bias—trust is the scarcest asset in Indian agronomy.',
      'Ship DPDP Rules 2025 consent architecture immediately rather than retrofitting before May 2027.',
    ],
  },
  {
    audience: 'For Policymakers & State APMCs',
    points: [
      'Mandate real-time, grade-tagged morning auction APIs across e-NAM and state mandis to power private price-discovery tools.',
      'Tie MIDH/AIF cold-chain subsidies directly to multi-commodity occupancy (not potato-only capacity) and open capacity booking.',
      'Expose Bharat-VISTAAR and NPSS APIs with transparent SLAs and clear open-licensing for Indian agritech startups.',
    ],
  },
  {
    audience: 'For Investors & Agribusinesses',
    points: [
      'Reward unit-economics discipline (SaaS margin, cohort retention, working-capital turns) over GMV vanity—echoing DeHaat and Ninjacart’s FY25–FY26 pivots.',
      'Underwrite consolidation plays pairing trusted offline networks with interoperable digital data and fintech rails.',
      'Prioritize solutions that prove ≥3–5× verifiable farmer ROI within a single crop season (120 days).',
    ],
  },
  {
    audience: 'For Research Challenge Evaluators',
    points: [
      'Complete the live 6-prompt Irys AI benchmark using the interactive test module in Section 8 to close the sole empirical comparison gap.',
      'Triangulate secondary figures with primary field interviews of 10–15 FPO CEOs across one horticulture and one staple cluster before seed deployment.',
      'Treat the 3-year financial model as decision-support sensitivity scenarios, clearly distinct from verified national statistics.',
    ],
  },
];

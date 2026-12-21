export type EvidenceTag = 'Verified' | 'Estimate' | 'Assumption' | 'Pending Test';

export interface ReferenceItem {
  id: string;
  title: string;
  publisher: string;
  year: string;
  category: 'Government & Policy' | 'Market Research' | 'Industry & Companies' | 'Digital Infrastructure';
  url: string;
  note: string;
}

export interface HeadlineMetric {
  label: string;
  value: string;
  context: string;
  evidence: EvidenceTag;
  sourceRef: string;
}

export interface EcosystemNode {
  id: string;
  stage: string;
  title: string;
  actors: string;
  keyData: string;
  friction: string;
  aiLever: string;
  column: number;
}

export interface PostHarvestLossItem {
  category: string;
  valueCrore: number;
  lowPct: number;
  highPct: number;
  exampleCrop: string;
  note: string;
}

export interface MarketSegmentValue {
  segment: string;
  valueUsdBillion: number;
  sharePct: number;
  note: string;
}

export interface InefficiencyItem {
  id: number;
  slug: string;
  category: 'Pricing & Markets' | 'Production & Climate' | 'Logistics & Storage' | 'Finance & Adoption';
  severity: 'Critical' | 'High' | 'Structural';
  title: string;
  headlineMetric: string;
  evidenceTag: EvidenceTag;
  rootCause: string;
  affected: string;
  economicImpact: string;
  existingSolutions: string;
  whyInsufficient: string;
  aiImprovements: string[];
  sourceRef: string;
}

export interface CustomerSegment {
  segment: string;
  shareOfHoldings: string;
  profile: string;
  primaryPain: string;
  willingnessToPay: string;
  bestChannel: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_indian_agriculture_1797843789709.jpg',
  mandi: '/src/assets/images/mandi_market_scene_1797843789030.jpg',
  cropScan: '/src/assets/images/smart_crop_inspection_1797843790647.jpg',
  coldChain: '/src/assets/images/cold_chain_storage_1797843790035.jpg',
  fpoCollective: '/src/assets/images/fpo_women_collective_1797844743935.jpg',
  aerialFields: '/src/assets/images/precision_aerial_fields_1797844743802.jpg',
};

export const HEADLINE_METRICS: HeadlineMetric[] = [
  {
    label: 'Workforce in Agriculture',
    value: '46.1%',
    context: 'Of India’s total workforce while generating 17.8% of GVA (PLFS / National Accounts)',
    evidence: 'Verified',
    sourceRef: 'REF-01',
  },
  {
    label: 'Annual Post-Harvest Loss',
    value: '₹1.53L Cr',
    context: '₹1,52,790 crore across 54 commodities; fruits & veg exceed ₹57,000 crore',
    evidence: 'Verified',
    sourceRef: 'REF-03',
  },
  {
    label: 'AgriStack Farmer IDs',
    value: '11.64 Cr',
    context: 'Issued ahead of the March 2027 target under the ₹2,817 Cr Digital Agriculture Mission',
    evidence: 'Verified',
    sourceRef: 'REF-05',
  },
  {
    label: 'Agritech Value Pool',
    value: '$24B–$35B',
    context: 'Long-term addressable potential (EY $24B; Bain $30–35B) vs. ~$1B active commercialized market',
    evidence: 'Estimate',
    sourceRef: 'REF-07',
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'inputs',
    stage: '01 · Upstream',
    title: 'Seeds, Fertilizers & Crop Protection',
    actors: 'PSUs, multinational agro-chem firms, domestic manufacturers, local input dealers',
    keyData: 'Subsidized urea & retail dealer networks act as the default, yet conflicted, advisory channel.',
    friction: 'Counterfeit or mismatched inputs, chemical over-application, and credit-tied dealer lock-in.',
    aiLever: 'Unbiased image-led diagnostics linked to optimal dosage rules and verified retailer inventory.',
    column: 1,
  },
  {
    id: 'farmers',
    stage: '02 · Production',
    title: 'Small & Marginal Producers',
    actors: '146.5M operational holdings; >86% small/marginal; avg size 0.96 ha (11th Census) / 1.08 ha (10th)',
    keyData: '₹10,218 average monthly agricultural household income (NSSO 77th Round, 2018–19 baseline).',
    friction: 'Delayed pest detection, erratic monsoons, low bargaining power, and distress selling.',
    aiLever: 'Voice-first vernacular advisories via WhatsApp/IVR powered by Bhashini and micro-plot weather.',
    column: 2,
  },
  {
    id: 'collectives',
    stage: '03 · Aggregation',
    title: 'FPOs & Rural Collection Hubs',
    actors: '10,000 registered FPOs (Central Sector Scheme, ₹6,865 Cr outlay); ~40% women members',
    keyData: 'Eligible for up to ₹18L management support, ₹15L equity grant & ₹2 Cr credit guarantee cover.',
    friction: 'Weak digital literacy, irregular lot grading, working capital gaps, and thin operational margins.',
    aiLever: 'Shared FPO operating cockpit for collective lot pooling, quality grading, and buyer matching.',
    column: 3,
  },
  {
    id: 'markets',
    stage: '04 · Price Discovery',
    title: 'APMC Mandis & e-NAM',
    actors: 'State APMCs, arhtiyas (commission agents), traders; 1,656 mandis live on e-NAM',
    keyData: '1.80 Cr farmers & 4,724 FPOs on e-NAM; ₹4.82–4.84L Cr cumulative trade value (early 2026).',
    friction: 'State-fragmented APMC laws, cartelized local auctions, and scarce digital assaying labs.',
    aiLever: 'Cross-mandi arbitrage pricing net of transport cost, arrival surge forecasts, and AI assaying.',
    column: 4,
  },
  {
    id: 'storage',
    stage: '05 · Post-Harvest',
    title: 'Storage, Cold Chain & Logistics',
    actors: '8,815 cold stores (40.2M MT), WDRA warehouses, private reefer & rural haulers',
    keyData: '35M MT structural cold-storage deficit; 60–70% skewed to potatoes in select states.',
    friction: '5–10% transport losses on perishables; poor pre-cooling; lack of affordable e-NWR pledge finance.',
    aiLever: 'Dynamic shelf-life prediction, route pooling, and real-time storage-vs-sell profit alerts.',
    column: 5,
  },
  {
    id: 'dpi',
    stage: '06 · Public Backbone',
    title: 'DPI, Finance & Policy Layer',
    actors: 'AgriStack, Krishi-DSS, PM-KISAN, KCC/MISS, Bharat-VISTAAR, NPSS, Bhashini, DPDP Board',
    keyData: '₹30L Cr ground-level credit achieved; 9.34 Cr families in 24th PM-KISAN tranche (Oct 2026).',
    friction: 'Data portability compliance under DPDP Rules 2025 (deadline May 2027) and uneven state rollout.',
    aiLever: 'Consent-based AgriStack APIs lower KYC/CAC costs and unlock alternative crop-cycle underwriting.',
    column: 6,
  },
];

export const POST_HARVEST_LOSSES: PostHarvestLossItem[] = [
  {
    category: 'Fruits',
    valueCrore: 29545,
    lowPct: 6.02,
    highPct: 15.05,
    exampleCrop: 'Guava (~15.05%), Apple (~9.5%)',
    note: 'Severe bruising, latent fungal rot, and lack of multi-commodity pre-cooling.',
  },
  {
    category: 'Livestock & Fish',
    valueCrore: 29871,
    lowPct: 0.87,
    highPct: 8.76,
    exampleCrop: 'Marine fish (~8.76%) vs Milk (~0.87%)',
    note: 'Structured dairy cold chains prove infrastructure drives losses below 1%.',
  },
  {
    category: 'Vegetables',
    valueCrore: 27459,
    lowPct: 4.87,
    highPct: 11.61,
    exampleCrop: 'Tomato (~11.62%), Onion',
    note: 'Peak gluts combined with ambient-temperature transport erode margins.',
  },
  {
    category: 'Cereals',
    valueCrore: 26000,
    lowPct: 3.89,
    highPct: 5.92,
    exampleCrop: 'Paddy & Wheat',
    note: 'Moisture spoilage, inadequate scientific storage, and pest/rodent losses.',
  },
  {
    category: 'Plantation & Spices',
    valueCrore: 16412,
    lowPct: 3.5,
    highPct: 8.2,
    exampleCrop: 'Cardamom, Pepper, Coconut',
    note: 'Post-harvest curing, drying volatility, and uneven grading standards.',
  },
  {
    category: 'Oilseeds',
    valueCrore: 10924,
    lowPct: 2.87,
    highPct: 7.51,
    exampleCrop: 'Soybean, Groundnut, Mustard',
    note: 'Harvesting shatter and uncalibrated moisture content at procurement.',
  },
  {
    category: 'Pulses',
    valueCrore: 9289,
    lowPct: 5.65,
    highPct: 6.74,
    exampleCrop: 'Tur, Chana, Moong',
    note: 'High vulnerability to storage pests (bruchids) in unsealed rural godowns.',
  },
];

export const EY_VALUE_POOL_SEGMENTS: MarketSegmentValue[] = [
  {
    segment: 'Supply Chain & Market Linkages',
    valueUsdBillion: 12.0,
    sharePct: 49.6,
    note: 'B2B procurement, logistics orchestration, and digital mandi enablement.',
  },
  {
    segment: 'Agri-Fintech & Insurance',
    valueUsdBillion: 4.1,
    sharePct: 16.9,
    note: 'Alternative credit scoring, KCC digitization, and parametric insurance.',
  },
  {
    segment: 'Precision Ag & Farm Mgmt',
    valueUsdBillion: 3.4,
    sharePct: 14.0,
    note: 'Satellite analytics, AI crop advisories, and IoT sensors for horticulture.',
  },
  {
    segment: 'Quality & Traceability',
    valueUsdBillion: 3.0,
    sharePct: 12.4,
    note: 'Automated grading/assaying, residue tracking, and export compliance.',
  },
  {
    segment: 'Digital Farm Inputs',
    valueUsdBillion: 1.7,
    sharePct: 7.0,
    note: 'Direct-to-farmer or retailer-assisted seed and crop-protection commerce.',
  },
];

export const INTERNET_GROWTH_DATA = [
  { year: '2024', ruralM: 488, urbanM: 398, totalM: 886, ruralShare: 55 },
  { year: '2025', ruralM: 548, urbanM: 410, totalM: 958, ruralShare: 57 },
];

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    segment: 'Marginal & Small Farmers (<2 ha)',
    shareOfHoldings: '86%+',
    profile: 'Fragmented plots, monsoon-exposed, shared or budget Android phones, voice-preferred.',
    primaryPain: 'Distress sale timing, input misadvice, crop loss shock, informal debt.',
    willingnessToPay: 'Very low direct software fee (₹0–₹99/season); monetize via FPO or transaction.',
    bestChannel: 'FPOs, WhatsApp/IVR voice bots, village micro-entrepreneurs.',
  },
  {
    segment: 'Medium & Commercial Farmers (2–10 ha)',
    shareOfHoldings: '12–13%',
    profile: 'Higher horticulture/cash-crop mix, smartphone owners, repeat digital buyers.',
    primaryPain: 'Unpredictable mandi prices, spray-cost waste, quality grading disputes.',
    willingnessToPay: 'Moderate (₹499–₹1,999/season) when ROI exceeds 5× cost.',
    bestChannel: 'Direct app, agronomist communities, retail Saathi stores.',
  },
  {
    segment: 'Farmer Producer Organizations (FPOs)',
    shareOfHoldings: '10,000+ entities',
    profile: 'Collectives of 300–1,000+ farmers managing input pooling and bulk output sales.',
    primaryPain: 'Thin staff capacity, erratic quality tracking, buyer payment risk, working capital.',
    willingnessToPay: 'Strong B2B2C anchor (₹1,500–₹4,500/month SaaS + commission).',
    bestChannel: 'Cluster-Based Business Organizations (CBBOs), state missions, NABARD.',
  },
  {
    segment: 'Agri-Enterprises, Buyers & Lenders',
    shareOfHoldings: 'Enterprise tier',
    profile: 'Processors, quick-commerce dark stores, exporters, NBFCs, crop insurers.',
    primaryPain: 'Supply volatility, residue/traceability gaps, thin farmer credit files.',
    willingnessToPay: 'High ($10k–$100k+ annual SaaS/API contracts or bps take-rate).',
    bestChannel: 'Enterprise sales, ONDC/DPI integrations, pilot proof-of-value.',
  },
];

export const SYSTEMIC_INEFFICIENCIES: InefficiencyItem[] = [
  {
    id: 1,
    slug: 'low-prices',
    category: 'Pricing & Markets',
    severity: 'Critical',
    title: 'Low Price Realization & Distress Selling',
    headlineMetric: '₹10,218 avg monthly farm household income (NSSO 77th)',
    evidenceTag: 'Verified',
    rootCause: 'Synchronized harvest arrivals create local gluts while debt repayment timelines and perishable shelf life compel immediate post-harvest sales on unfavorable terms.',
    affected: 'Small & marginal farmers (>86% of holdings), particularly tomato, onion, potato, and pulse growers.',
    economicImpact: 'Erodes household surplus, pushes farmers into recurring debt cycles, and prevents reinvestment in soil health or irrigation. Note: exact % realized share varies sharply by crop and state (no single national ratio).',
    existingSolutions: 'Minimum Support Price (MSP) procurement, PM-KISAN income transfers, state Bhavantar/price-deficiency schemes.',
    whyInsufficient: 'MSP effectively concentrates in paddy and wheat across select states, leaving horticulture and most pulses exposed; liquidity pressure defeats voluntary waiting.',
    aiImprovements: [
      'Arrival-surge forecasting across regional mandis 7–14 days pre-harvest.',
      'Hold-vs-sell profit optimizer factoring storage rent, weight loss, and interest.',
      'Dynamic collective lot scheduling via FPOs to avoid single-day gluts.',
    ],
    sourceRef: 'REF-02',
  },
  {
    id: 2,
    slug: 'opaque-pricing',
    category: 'Pricing & Markets',
    severity: 'Critical',
    title: 'Opaque Market Pricing & Quality Arbitrage',
    headlineMetric: '1,656 mandis on e-NAM vs. fragmented state APMC universe',
    evidenceTag: 'Verified',
    rootCause: 'Physical open auctions inside local mandis favor licensed commission agents with superior information on terminal-market demand, compounded by subjective visual quality grading.',
    affected: 'Farmers selling outside institutional procurement, FPOs trading inter-district, and small rural processors.',
    economicImpact: 'Persistent inter-mandi price dispersion for identical grades reduces farmer net realization and rewards information asymmetry over crop quality.',
    existingSolutions: 'Agmarknet daily modal price bulletins, e-NAM electronic auction portal, private mandi apps.',
    whyInsufficient: 'Agmarknet reports lag actual morning trade and omit grade-level deductions or freight costs; e-NAM struggles with low inter-state assaying trust.',
    aiImprovements: [
      'Net-back price calculator (mandi price minus freight, loading, cess, and spoilage).',
      'Smartphone computer-vision grading for moisture, size, and blemish scoring.',
      'Vernacular voice price briefings delivering district-cluster spread alerts daily at 6 AM.',
    ],
    sourceRef: 'REF-06',
  },
  {
    id: 3,
    slug: 'crop-diseases',
    category: 'Production & Climate',
    severity: 'Critical',
    title: 'Crop Diseases, Pests & Delayed Detection',
    headlineMetric: '15%+ biological damage potential across pre/post-harvest (ICAR network)',
    evidenceTag: 'Estimate',
    rootCause: 'Severe shortage of field extension officers leaves farmers dependent on visual guesswork or pesticide dealers who profit from higher chemical sales.',
    affected: 'Cotton, soybean, paddy, tomato, chili, and orchard farmers across rainfed and humid belts.',
    economicImpact: 'Yield losses, rising chemical expenditure, soil-microbiome degradation, and export rejections due to Maximum Residue Limit (MRL) breaches.',
    existingSolutions: 'Plantix mobile diagnostics, government National Pest Surveillance System (NPSS), KVK helplines.',
    whyInsufficient: 'Photo apps diagnose only *after* visible symptoms appear (curative, not preventive); many farmers struggle with English/text advice and dealer incentives conflict with low-chemical IPM.',
    aiImprovements: [
      'Hyper-local weather + disease-model alerts 5–7 days before fungal or pest outbreaks.',
      'Multi-modal voice + image triage integrated with NPSS & ICAR verified IPM protocols.',
      'Community outbreak heatmaps alerting nearby FPO villages automatically.',
    ],
    sourceRef: 'REF-04',
  },
  {
    id: 4,
    slug: 'weather-volatility',
    category: 'Production & Climate',
    severity: 'High',
    title: 'Unpredictable Weather & Micro-Climate Shocks',
    headlineMetric: '3.8% FY25 agri GVA growth exposed to monsoon variance',
    evidenceTag: 'Verified',
    rootCause: 'Climate change intensifies unseasonal rainfall, heatwaves, delayed monsoons, and erratic hailstorms across predominantly rainfed smallholdings.',
    affected: 'Rainfed farmers, orchard/horticulture producers, crop insurers (PMFBY), and rural lenders.',
    economicImpact: 'Single-event wipeouts depress annual incomes, destabilize food inflation (e.g., tomato/onion spikes), and elevate non-performing agri-loan risks.',
    existingSolutions: 'IMD district forecasts, Meghdoot app, private IoT micro-stations (e.g., Fasal), PMFBY insurance.',
    whyInsufficient: 'District-level forecasts lack village/plot granularity; hardware IoT stations remain unaffordable for <2 ha farms without collective sharing.',
    aiImprovements: [
      'Downscaled hyper-local AI weather fusing satellite, radar, and Krishi-DSS telemetry.',
      'Actionable spray-window, sowing-window, and irrigation scheduling in local dialects.',
      'Satellite-triggered parametric micro-insurance eliminating manual crop-cutting delays.',
    ],
    sourceRef: 'REF-05',
  },
  {
    id: 5,
    slug: 'supply-chains',
    category: 'Logistics & Storage',
    severity: 'High',
    title: 'Inefficient Multi-Hop Supply Chains',
    headlineMetric: '5–10% perishable loss during transport alone (NABCONS)',
    evidenceTag: 'Verified',
    rootCause: 'Small, unstandardized farm lots require repeated loading, unloading, re-sorting, and ambient-temperature haulage across unpaved feeder roads to distant urban markets.',
    affected: 'Horticulture farmers, B2B buyers, quick-commerce dark stores, exporters, and consumers.',
    economicImpact: 'Elevated landed costs, accelerated produce decay, unpredictable fill rates for modern retail, and high fuel emissions per tonne delivered.',
    existingSolutions: 'B2B supply-chain platforms (Ninjacart, WayCool-style models), Kisan Rail, FPO aggregation.',
    whyInsufficient: 'Asset-heavy hub-and-spoke networks face severe unit-economics pressure, forcing major startups to prune low-margin corridors and staples.',
    aiImprovements: [
      'Asset-light dynamic milk-run route optimization pooling small FPO lots into full trucks.',
      'Real-time demand-matching with processors and dark stores before harvest.',
      'Low-cost thermal/humidity monitoring predicting arrival shelf life.',
    ],
    sourceRef: 'REF-03',
  },
  {
    id: 6,
    slug: 'middlemen',
    category: 'Pricing & Markets',
    severity: 'Structural',
    title: 'Intermediation Layers & Distribution Costs',
    headlineMetric: 'Multiple APMC fees & commission layers (state-variable)',
    evidenceTag: 'Estimate',
    rootCause: 'Smallholder fragmentation forces aggregation through village aggregators, commission agents (arhtiyas), wholesalers, and sub-wholesalers—who also bundle informal credit and transport.',
    affected: 'Both producers (lower farm-gate realization) and urban households (volatile retail prices).',
    economicImpact: 'Wider farm-to-fork price spreads without commensurate value addition in grading, cooling, or traceability.',
    existingSolutions: 'Direct-buy clauses in select state laws, FPO direct procurement, ONDC Agri domain.',
    whyInsufficient: 'Intermediaries survive because they solve real working-capital, spot-cash, and local trust problems that purely digital platforms rarely replace fully.',
    aiImprovements: [
      'Transparent digital ledger splitting price, grading, logistics, and platform fee.',
      'Embedded instant settlement (UPI/DBT-linked) replicating arhtiya spot-cash trust.',
      'Automated FPO auction matchmaking exposing lots directly to institutional buyers.',
    ],
    sourceRef: 'REF-10',
  },
  {
    id: 7,
    slug: 'info-access',
    category: 'Production & Climate',
    severity: 'High',
    title: 'Limited Access to Localized Agricultural Information',
    headlineMetric: '548M rural active internet users, yet low literacy-safe agronomy',
    evidenceTag: 'Verified',
    rootCause: 'Knowledge sits siloed across English/Hindi academic PDFs (ICAR, state universities), disjointed portals, and commercial WhatsApp groups filled with unverified advice.',
    affected: 'Smallholders, women farmers (who perform substantial field labor and ~40% of FPO membership), and vernacular-only youth.',
    economicImpact: 'Suboptimal seed selection, missed government subsidies, wrong fertilizer ratios, and avoidable input spending.',
    existingSolutions: 'Kisan Call Centres, Kisan e-Mitra (PM-KISAN bot), Bharat-VISTAAR initiative, YouTube channels.',
    whyInsufficient: 'Static text apps fail low-literacy users; generic LLM advice hallucinates chemical dosages without local soil/crop-calendar grounding.',
    aiImprovements: [
      'Bhashini-powered conversational voice assistants across 15+ regional languages/dialects.',
      'Retrieval-augmented generation (RAG) grounded strictly in ICAR & state Package of Practices.',
      'Proactive WhatsApp/IVR push alerts tied to AgriStack plot & crop-sown stage.',
    ],
    sourceRef: 'REF-11',
  },
  {
    id: 8,
    slug: 'storage-losses',
    category: 'Logistics & Storage',
    severity: 'Critical',
    title: 'Poor Storage Infrastructure & Post-Harvest Losses',
    headlineMetric: '35M MT cold-storage deficit vs. 386.92M MT horticulture output',
    evidenceTag: 'Verified',
    rootCause: 'Only 8,815 cold storage units (40.2M MT capacity) exist nationwide, with 60–70% skewed toward potatoes in a few states; farm-gate packhouses and pre-coolers remain scarce.',
    affected: 'Fruit/vegetable growers (₹57,000+ Cr loss), dairy/fisheries, and pulse/grain farmers.',
    economicImpact: '₹1,52,790 crore annual value destruction (NABCONS); dairy shows ~0.87% loss where cold chains mature vs. ~15.05% for guava and ~11.62% for tomato.',
    existingSolutions: 'MIDH subsidies, Agriculture Infrastructure Fund (AIF), PMKSY cold-chain grants, WDRA warehouses.',
    whyInsufficient: 'Capital-heavy silos struggle with uneven seasonal utilization and fragmented small-lot booking; farmers lack awareness of nearby available capacity.',
    aiImprovements: [
      'Shared "cold-space marketplace" matching surplus village harvest to nearby packhouses.',
      'Predictive spoilage alerts recommending priority dispatch sequences (FEFO).',
      'Solar micro-cold-storage sizing & siting analytics for FPO clusters under AIF.',
    ],
    sourceRef: 'REF-09',
  },
  {
    id: 9,
    slug: 'finance-access',
    category: 'Finance & Adoption',
    severity: 'High',
    title: 'Friction in Accessing Formal Agricultural Finance',
    headlineMetric: '₹30L Cr GLC achieved, yet informal gaps persist for tenants',
    evidenceTag: 'Verified',
    rootCause: 'Collateral-based underwriting excludes tenant farmers, sharecroppers, and thin-file smallholders despite RBI’s 10% SMF PSL sub-target and ₹2 lakh collateral-free KCC limit.',
    affected: 'Tenant farmers, women landless cultivators, newly formed FPOs, and smallholders facing input-season liquidity crunches.',
    economicImpact: 'High-interest informal debt forces premature harvest liquidation and limits adoption of productivity-enhancing inputs or drip irrigation.',
    existingSolutions: 'KCC with MISS (effective 4% with 3% prompt repayment), e-NWR warehouse loans, AgriStack Farmer ID.',
    whyInsufficient: 'Manual land-record verification, slow paper claims, and lack of real-time crop cash-flow visibility keep bank servicing costs high on small tickets.',
    aiImprovements: [
      'Alternative cash-flow credit scoring fusing AgriStack, NDVI satellite yield history, and mandi sales.',
      'Instant pre-approved micro-input credit tied to verified FPO off-take agreements.',
      'Automated e-NWR collateral valuation monitoring price risk in real time.',
    ],
    sourceRef: 'REF-08',
  },
  {
    id: 10,
    slug: 'tech-adoption',
    category: 'Finance & Adoption',
    severity: 'Structural',
    title: 'Limited Adoption of Modern Farm Technology',
    headlineMetric: '<1%–5% precision-tech penetration across marginal farms',
    evidenceTag: 'Estimate',
    rootCause: 'High upfront capex (IoT, drones, sensors), fragmented 0.96 ha plots, poor rural ROI proof, distrust of unfamiliar apps, and patchy digital literacy among older cultivators.',
    affected: 'Marginal farmers, rural youth seeking viable agri-services, and SaaS startups struggling with high CAC.',
    economicImpact: 'Stagnant yield efficiency, excessive water/fertilizer draw, and recurring startup churn once subsidy-led pilots end.',
    existingSolutions: 'Drone-as-a-Service (Namo Drone Didi), custom hiring centres (CHCs), full-stack agritech apps.',
    whyInsufficient: 'Standalone apps demand manual data entry and deliver weak immediate payback; asset-heavy hardware cannot recoup costs on tiny acreage.',
    aiImprovements: [
      'Zero-hardware, zero-data-entry UX via voice calls, WhatsApp, and satellite passive sensing.',
      'Pay-per-outcome or FPO-subsidized service delivery instead of upfront licenses.',
      'Trusted human-in-the-loop onboarding via rural entrepreneurs and women SHGs.',
    ],
    sourceRef: 'REF-07',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'REF-01',
    title: 'Economic Survey & PLFS Workforce / GVA Contribution Data (17.8% GVA, 46.1% Workforce)',
    publisher: 'Press Information Bureau (PIB), Govt. of India',
    year: '2025',
    category: 'Government & Policy',
    url: 'https://www.pib.gov.in/',
    note: 'Official National Accounts GVA share and Periodic Labour Force Survey employment share.',
  },
  {
    id: 'REF-02',
    title: 'NSSO 77th Round Situation Assessment Survey of Agricultural Households & Agriculture Census',
    publisher: 'Ministry of Statistics / PIB & Dept. of Agriculture',
    year: '2021–2025',
    category: 'Government & Policy',
    url: 'https://www.pib.gov.in/',
    note: '₹10,218 average monthly income (2018–19 baseline); 1.08 ha (10th Census) and 0.96 ha (11th Census) average holding.',
  },
  {
    id: 'REF-03',
    title: 'Study to Determine Post-Harvest Losses of Agri Produce in India (₹1,52,790 Cr across 54 commodities)',
    publisher: 'NABCONS / Ministry of Food Processing Industries (via ICRIER & Down To Earth)',
    year: '2022–2024',
    category: 'Market Research',
    url: 'https://icrier.org/',
    note: 'Primary national benchmark for commodity-wise loss percentages and ₹1.53 lakh crore valuation.',
  },
  {
    id: 'REF-04',
    title: 'National Pest Surveillance System (NPSS), Kisan e-Mitra & ICAR-CIPHET Loss Frameworks',
    publisher: 'Ministry of Agriculture & Farmers Welfare / Wadhwani AI',
    year: '2024–2026',
    category: 'Digital Infrastructure',
    url: 'https://www.wadhwaniai.org/',
    note: 'AI-driven pest diagnostics, Bhashini speech-translation integration, and extension services.',
  },
  {
    id: 'REF-05',
    title: 'Digital Agriculture Mission (₹2,817 Cr Outlay, AgriStack 11.64 Cr Farmer IDs, Krishi-DSS)',
    publisher: 'Press Information Bureau (PIB) & DD News',
    year: '2024–2026',
    category: 'Government & Policy',
    url: 'https://ddnews.gov.in/',
    note: 'Cabinet approval on Sept 2, 2024; registry milestones reported ahead of March 2027 target.',
  },
  {
    id: 'REF-06',
    title: 'e-NAM Progress (1,656 Mandis, 1.80 Cr Farmers, ₹4.82–4.84L Cr Trade) & PM-KISAN Installments',
    publisher: 'PIB / BigHaat / Bajaj Finserv Summaries',
    year: '2026',
    category: 'Government & Policy',
    url: 'https://www.pib.gov.in/',
    note: 'e-NAM early 2026 cumulative figures; 24th PM-KISAN tranche released Oct 30, 2026 (9.34 Cr families).',
  },
  {
    id: 'REF-07',
    title: 'Agritech – Towards Transforming Indian Agriculture ($24B Potential) & Bain ($30–35B Value Pools)',
    publisher: 'Ernst & Young (EY) / Bain & Company / Ken Research',
    year: '2020–2026',
    category: 'Market Research',
    url: 'https://www.ey.com/',
    note: 'Segment value pools vs. ~$1B active commercialized baseline; BCG agritech DPI insights.',
  },
  {
    id: 'REF-08',
    title: 'Agricultural Credit GLC (~₹30L Cr), KCC/MISS Subvention & 10,000 FPOs Central Scheme',
    publisher: 'RBI / PIB / PRS India',
    year: '2025–2026',
    category: 'Government & Policy',
    url: 'https://www.rbi.org.in/',
    note: '18% PSL, 10% SMF sub-target, ₹2L collateral-free KCC, ₹6,865 Cr 10,000 FPOs scheme milestone.',
  },
  {
    id: 'REF-09',
    title: 'Cold Storage Capacity (8,815 Units, 40.2M MT, ~35M MT Deficit) & Horticulture Output (386.92M MT)',
    publisher: 'Ministry of Agriculture / NCCD / Invest India',
    year: '2025–2026',
    category: 'Government & Policy',
    url: 'https://www.investindia.gov.in/',
    note: 'Single-commodity potato skew and MIDH/AIF/PMKSY infrastructure programs.',
  },
  {
    id: 'REF-10',
    title: 'APMC State Jurisdiction, Farm Laws Repeal Act 2021 & Model APLM Act 2017 Status',
    publisher: 'PRS Legislative Research / NITI Aayog / Sansad',
    year: '2021–2025',
    category: 'Government & Policy',
    url: 'https://prsindia.org/',
    note: 'Constitutional Entry 28 State List authority and patchy state adoption of Model APLM Act.',
  },
  {
    id: 'REF-11',
    title: 'IAMAI–Kantar Internet in India Reports (958M Total, 548M Rural Active Users)',
    publisher: 'The Hindu / Economic Times / IAMAI–Kantar',
    year: '2024–2026',
    category: 'Digital Infrastructure',
    url: 'https://www.thehindu.com/',
    note: 'Rural users represent 57% of India’s active internet base with mobile as primary access device.',
  },
  {
    id: 'REF-12',
    title: 'Digital Personal Data Protection Act 2023, DPDP Rules 2025 & AI Governance / IT Rules 2021',
    publisher: 'MeitY / PIB / Legal 500',
    year: '2025–2026',
    category: 'Government & Policy',
    url: 'https://www.meity.gov.in/',
    note: 'Consent Manager portal opened Nov 13, 2026; full compliance deadline May 13, 2027; up to ₹250 Cr penalty.',
  },
  {
    id: 'REF-13',
    title: 'DeHaat FY25–FY26 Revenue, Ninjacart FY24–FY25 Filing & AgroStar $30M Series E',
    publisher: 'Entrackr / Economic Times / Business Standard',
    year: '2025–2026',
    category: 'Industry & Companies',
    url: 'https://entrackr.com/',
    note: 'DeHaat ₹3,010 Cr (FY25) / ₹2,715 Cr (FY26); Ninjacart ₹1,634 Cr (FY25); AgroStar ~$250M valuation.',
  },
  {
    id: 'REF-14',
    title: 'Gramophone–Unnati Merger (Info Edge), Cropin SaaS & Plantix (HELM AG Acquisition)',
    publisher: 'Entrackr / Tracxn / Plantix / AgFunderNews',
    year: '2023–2026',
    category: 'Industry & Companies',
    url: 'https://plantix.net/',
    note: 'Sector consolidation into unit-economics discipline and strategic agro-chemical ownership.',
  },
  {
    id: 'REF-15',
    title: 'Bharat-VISTAAR Multilingual AI Initiative & Bhashini IndicTrans2 Integration',
    publisher: 'Dept. of Agriculture & Farmers Welfare / PIB',
    year: '2025–2026',
    category: 'Digital Infrastructure',
    url: 'https://da.gov.in/',
    note: 'Open-API multilingual AI stack unifying AgriStack DPI with ICAR research packages.',
  },
];

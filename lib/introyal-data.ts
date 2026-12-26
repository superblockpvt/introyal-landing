export interface TradeCategory {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  corridorFocus: string;
  sampleCommodities: string[];
  readinessChecks: string[];
  buyerRegions: string[];
  badge: string;
}

export interface AudienceGroup {
  label: string;
  focus: string;
  desc: string;
  journeyKey: "buyer" | "supplier" | "private-label" | "gcc";
  actionLabel: string;
}

export interface TradeJourney {
  key: "buyer" | "supplier" | "private-label" | "gcc";
  title: string;
  audience: string;
  summary: string;
  steps: string[];
  ctaLabel: string;
  statusNote: string;
}

export const TRADE_CATEGORIES: TradeCategory[] = [
  {
    id: "spices-staples",
    name: "Spices, Food & Staples",
    shortName: "Spices & Staples",
    tagline:
      "Illustrative vertical showcasing Kerala & Indian agricultural staples prepared for GCC and global wholesale compliance.",
    corridorFocus: "Kerala → UAE · Saudi Arabia · Qatar",
    sampleCommodities: [
      "Black Pepper & Cardamom (Sample Scope)",
      "Rice & Grain Staples (Sample Scope)",
      "Coconut & Edible Oils (Sample Scope)",
      "Turmeric, Ginger & Spice Blends (Sample Scope)",
    ],
    readinessChecks: [
      "FSSAI & APEDA Registration",
      "Phytosanitary & Moisture Testing",
      "HS Code & GCC Shelf-Life Labelling",
    ],
    buyerRegions: ["UAE", "Saudi Arabia", "Qatar", "Oman"],
    badge: "Demo Vertical",
  },
  {
    id: "fmcg-private-label",
    name: "FMCG & Private Label",
    shortName: "FMCG & Private Label",
    tagline:
      "Illustrative vertical for contract manufacturing and private label readiness across retail and distribution.",
    corridorFocus: "India → GCC · East Africa · UK",
    sampleCommodities: [
      "Packaged Food & Beverage Lines (Sample Scope)",
      "Personal Care & Hygiene Lines (Sample Scope)",
      "Home Care Concentrates (Sample Scope)",
      "Private Label Retail Packaging (Sample Scope)",
    ],
    readinessChecks: [
      "Arabic/English Bilingual Nutrition Labels",
      "GS1 Barcodes & Carton Compliance",
      "MOQ, Lead-Time & Margin Documentation",
    ],
    buyerRegions: ["UAE", "Saudi Arabia", "Kuwait", "Global"],
    badge: "Demo Vertical",
  },
  {
    id: "agro-fresh",
    name: "Agro & Fresh Produce",
    shortName: "Agro & Produce",
    tagline:
      "Illustrative vertical for farmers, FPOs, and aggregators preparing cold-chain and origin documentation.",
    corridorFocus: "Kerala & India → GCC",
    sampleCommodities: [
      "Fresh Tropical Produce (Sample Scope)",
      "Cashews & Processed Kernels (Sample Scope)",
      "Coconut Derivatives (Sample Scope)",
      "Dehydrated Agro Products (Sample Scope)",
    ],
    readinessChecks: [
      "MRL & Residue Compliance",
      "Cold-Chain Packaging Specification",
      "Origin & Phytosanitary Certificates",
    ],
    buyerRegions: ["UAE", "Saudi Arabia", "Bahrain", "Qatar"],
    badge: "Demo Vertical",
  },
  {
    id: "ayurveda-wellness",
    name: "Healthcare, Ayurveda & Wellness",
    shortName: "Pharma & Ayurveda",
    tagline:
      "Illustrative vertical for standardized wellness, herbal extracts, and healthcare compliance readiness.",
    corridorFocus: "Kerala → GCC · Europe · APAC",
    sampleCommodities: [
      "AYUSH & Herbal Formulations (Sample Scope)",
      "Essential Oils & Botanical Extracts (Sample Scope)",
      "Nutraceutical Supplements (Sample Scope)",
      "Healthcare Consumables (Sample Scope)",
    ],
    readinessChecks: [
      "WHO-GMP / ISO 22000 Verification",
      "Certificate of Analysis (CoA)",
      "Destination Ministry Registration",
    ],
    buyerRegions: ["UAE", "Oman", "Singapore", "Europe"],
    badge: "Demo Vertical",
  },
  {
    id: "textiles-packaging",
    name: "Textiles, Coir & Packaging",
    shortName: "Textiles & Coir",
    tagline:
      "Illustrative vertical for sustainable Kerala coir, industrial packaging, and B2B textile procurement.",
    corridorFocus: "India → GCC & Global Markets",
    sampleCommodities: [
      "Coir Mats, Geotextiles & Pith (Sample Scope)",
      "Hospitality Linen & Uniforms (Sample Scope)",
      "Corrugated & Eco-Packaging (Sample Scope)",
      "Woven & Knitted Apparel Lots (Sample Scope)",
    ],
    readinessChecks: [
      "Coir Board / AEPC Credentials",
      "GSM & Quality Specification Sheets",
      "FOB / CIF Container Planning",
    ],
    buyerRegions: ["UAE", "Saudi Arabia", "Europe", "Global"],
    badge: "Demo Vertical",
  },
  {
    id: "tech-brands",
    name: "Brand Builder & Digital Commerce",
    shortName: "Brand Launches",
    tagline:
      "Illustrative vertical for MSMEs and startups structuring export-capable brands and market entry.",
    corridorFocus: "Kerala Startups → GCC & Global",
    sampleCommodities: [
      "Brand Positioning & Packaging (Sample Scope)",
      "Market Entry Playbooks (Sample Scope)",
      "Trade Passport™ Readiness Profile (In Development)",
      "Cross-Border B2B Enablement (Sample Scope)",
    ],
    readinessChecks: [
      "Trademark & Brand Registry Readiness",
      "Target Country Price-Ladder Analysis",
      "Digital Business Identity Profile",
    ],
    buyerRegions: ["UAE", "Saudi Arabia", "Oman", "Global"],
    badge: "Demo Vertical",
  },
];

export const PROBLEMS_WE_SOLVE = [
  {
    num: "01",
    title: "Cannot find the right buyers or suppliers",
    detail:
      "Capable producers spend months searching unaligned directories instead of connecting with verified, relevant counterparties.",
  },
  {
    num: "02",
    title: "Find it hard to trust unknown partners",
    detail:
      "Cross-border B2B deals stall when buyers and suppliers lack credible identity verification and compliance clarity.",
  },
  {
    num: "03",
    title: "Are unsure whether they are ready to trade",
    detail:
      "Missing documentation, packaging gaps, or certification blind spots cause costly rejections before a deal can start.",
  },
  {
    num: "04",
    title: "Lack clear, usable market information",
    detail:
      "MSMEs need practical, country-specific intelligence on demand, standards, and buyer requirements.",
  },
];

export const WHO_WE_SERVE: AudienceGroup[] = [
  {
    label: "Manufacturers",
    focus: "Export & Corridor Scaling",
    desc: "Factories preparing standardized compliance, capacity profiles, and verified buyer connections across India and GCC.",
    journeyKey: "supplier",
    actionLabel: "Prepare as Manufacturer",
  },
  {
    label: "Suppliers",
    focus: "Wholesale & Aggregation",
    desc: "Regional wholesalers and supply partners structuring transparent business profiles for B2B discovery.",
    journeyKey: "supplier",
    actionLabel: "Connect as Supplier",
  },
  {
    label: "MSMEs",
    focus: "Trade Readiness",
    desc: "Small and medium enterprises turning local production strength into export-grade trade readiness.",
    journeyKey: "supplier",
    actionLabel: "Assess MSME Readiness",
  },
  {
    label: "Farmers",
    focus: "Origin & Traceability",
    desc: "Agricultural producers and collectives preparing grading, packaging, and compliance clarity for global trade.",
    journeyKey: "supplier",
    actionLabel: "Explore Farmer Support",
  },
  {
    label: "Startups",
    focus: "Market Entry Intelligence",
    desc: "Emerging product companies entering cross-border B2B distribution with data-backed market insights.",
    journeyKey: "private-label",
    actionLabel: "Start Market Readiness",
  },
  {
    label: "Private Label Owners",
    focus: "Brand Development",
    desc: "Brand owners building compliant packaging, product lines, and manufacturer partnerships for regional markets.",
    journeyKey: "private-label",
    actionLabel: "Explore Private Label",
  },
  {
    label: "Exporters",
    focus: "GCC & Global Expansion",
    desc: "Registered export businesses seeking market intelligence, readiness validation, and relevant buyer matches.",
    journeyKey: "supplier",
    actionLabel: "Request Exporter Onboarding",
  },
  {
    label: "Importers",
    focus: "Verified Sourcing",
    desc: "International importers looking for pre-screened, trade-ready Indian suppliers with clear documentation.",
    journeyKey: "gcc",
    actionLabel: "Discover Suppliers",
  },
  {
    label: "Buyers",
    focus: "Trusted B2B Procurement",
    desc: "Procurement teams in GCC and global markets seeking reliable partners and factual trade readiness clarity.",
    journeyKey: "buyer",
    actionLabel: "Submit Buyer Enquiry",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Register & Build Your Profile",
    detail:
      "Share your business identity, product focus, and target trade corridor—whether you are a supplier in Kerala or a buyer in the GCC.",
  },
  {
    step: "02",
    title: "Verify Readiness & Close Gaps",
    detail:
      "Trade Passport™ (in development) evaluates business and product readiness out of 100 and highlights practical steps to close compliance gaps.",
  },
  {
    step: "03",
    title: "Match, Trade & Grow",
    detail:
      "Connect with relevant, screened counterparties backed by clear market intelligence—with honest terms and no overstated promises.",
  },
];

export const TRADE_JOURNEYS: TradeJourney[] = [
  {
    key: "buyer",
    title: "Buyer Journey",
    audience: "For Buyers & Procurement Teams",
    summary:
      "Discover trade-ready suppliers and relevant business opportunities without sifting through unverified directories.",
    steps: [
      "Explore business categories and regional supply strengths from Kerala and India.",
      "Review available business readiness indicators and verification status through Trade Passport™ (in development).",
      "Submit a sourcing enquiry or register buyer interest for relevant introductions.",
    ],
    ctaLabel: "Submit Buyer Enquiry",
    statusNote: "Direct enquiry desk · Trade Passport™ matching in development",
  },
  {
    key: "supplier",
    title: "Manufacturer & Supplier Journey",
    audience: "For Manufacturers, Suppliers, MSMEs, Farmers & Exporters",
    summary:
      "Understand what global markets expect, close export readiness gaps, and present a credible profile to relevant buyers.",
    steps: [
      "Introduce your business profile, manufacturing capacity, and target export corridors.",
      "Receive structured guidance on export readiness, documentation, and compliance gaps.",
      "Express interest in Trade Passport™ onboarding to connect with relevant GCC and global buyers.",
    ],
    ctaLabel: "Register Business Readiness",
    statusNote: "Readiness assessment & onboarding interest",
  },
  {
    key: "private-label",
    title: "Private Label Journey",
    audience: "For Private Label Owners & Startups",
    summary:
      "Structure private-label product lines and export-ready brands supported by INTROYAL's market intelligence and services.",
    steps: [
      "Define your target market, category, and private-label brand positioning.",
      "Align packaging, labelling, and product compliance with destination standards.",
      "Connect with INTROYAL for private-label development and Brand Builder Network™ updates (planned).",
    ],
    ctaLabel: "Enquire on Private Label",
    statusNote: "Brand Builder Network™ is currently planned",
  },
  {
    key: "gcc",
    title: "GCC Buyer Journey",
    audience: "For GCC Importers & Distributors",
    summary:
      "Access curated Kerala and Indian trade corridors with structured readiness clarity before commercial discussions.",
    steps: [
      "Specify priority categories across food, spices, agro, wellness, textiles, or private label.",
      "Review structured supplier readiness profiles designed to reduce counterparty uncertainty.",
      "Request GCC Buyer early access for relevant corridor introductions.",
    ],
    ctaLabel: "Request GCC Early Access",
    statusNote: "Priority Kerala → GCC trade corridor",
  },
];

export const WHAT_WE_DO = [
  {
    key: "Trade",
    desc: "Export-import facilitation and structured B2B business connections across key corridors.",
  },
  {
    key: "Intelligence",
    desc: "Actionable market, product, country, and buyer insights powered by real trade data.",
  },
  {
    key: "Technology",
    desc: "AI tools, digital platforms, and workflow automation for modern global trade.",
  },
  {
    key: "Projects",
    desc: "Dedicated market expansion mandates and cross-border business development.",
  },
  {
    key: "Services",
    desc: "Hands-on export readiness, compliance documentation, and business support.",
  },
  {
    key: "Brands",
    desc: "Private label structuring and export-ready brand development for MSMEs.",
  },
];

export const TRADE_PASSPORT_CAPABILITIES = [
  "Business and product profile",
  "Verification status",
  "Trade Readiness Score out of 100",
  "Guidance to close gaps",
  "Matching with relevant buyers",
];

export const BRAND_FAMILY = [
  {
    name: "INTROYAL™",
    status: "Parent Brand",
    desc: "Global trade technology infrastructure uniting intelligence, readiness, and trusted connections.",
  },
  {
    name: "Trade Passport™",
    status: "Flagship · In Development",
    desc: "A digital business identity showing how ready a business is to trade—with a Readiness Score out of 100.",
  },
  {
    name: "Brand Builder Network™",
    status: "Planned",
    desc: "Helping entrepreneurs and MSMEs launch export-capable consumer and private-label brands.",
  },
  {
    name: "ISBT",
    status: "Planned",
    desc: "International School of Business & Technology—building practical trade and commerce talent.",
  },
];

export const OUR_PRINCIPLES = [
  { title: "Trust", desc: "We are reliable and keep our word." },
  { title: "Intelligence", desc: "We decide using facts and data." },
  { title: "Relevance", desc: "We connect the right people." },
  { title: "Transparency", desc: "We are clear about terms and limits." },
  { title: "Innovation", desc: "We keep improving." },
  { title: "Global Mindset", desc: "We think beyond borders." },
];

export const JOURNEY_STAGES = [
  {
    step: "01",
    place: "Kerala",
    role: "Origin & Root Network",
    detail: "Malappuram headquarters working directly with Kerala MSMEs, spice growers, manufacturers, and startups.",
  },
  {
    step: "02",
    place: "India",
    role: "National Supply Infrastructure",
    detail: "Connecting diverse manufacturing clusters across India with standardized trade readiness.",
  },
  {
    step: "03",
    place: "GCC",
    role: "Priority Trade Corridor",
    detail: "Focused market intelligence and buyer alignment across UAE, Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.",
  },
  {
    step: "04",
    place: "Global",
    role: "Worldwide Scale",
    detail: "Expanding Trade Passport™ infrastructure for trusted multi-country B2B commerce.",
  },
];

export const INTROYAL_CONTACT = {
  company: "INTROYAL Private Limited",
  tagline: "Trade Intelligence for Smarter Global Deals.",
  signature: "Every Opportunity Deserves the Right Connection.™",
  oneLiner: "We help businesses become trade-ready and find the right partners, from Kerala to the world.",
  phone: "+91 99477 00010",
  email: "info@introyal.com",
  website: "www.introyal.com",
  handle: "@introyalglobal",
  address: "Malappuram, Kerala 676306, India",
};

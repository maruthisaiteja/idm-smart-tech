export type EmblemKey =
  | 'aureon'
  | 'nordlys'
  | 'meridian'
  | 'solstice'
  | 'kintaro'
  | 'halcyon'
  | 'kamakshi'
  | 'vasundhana'
  | 'montra';

export type WorkFilterGroup = 'all' | 'local' | 'paid' | 'build';

export interface StatItem {
  value: string;
  label: string;
}

export interface MissionPillar {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  emblem: EmblemKey;
  name: string;
  subtitle: string;
  shortImpact: string;
  metricBadge: string;
  category: string;
  filterGroup: Exclude<WorkFilterGroup, 'all'>;
  featured?: boolean;
  industry: string;
  stack: string;
  summary: string;
  outcomes: { value: string; label: string }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface ApproachStep {
  title: string;
  timing: string;
  description: string;
}

export interface GmbServiceItem {
  id: string;
  title: string;
  priceInr: string;
  numericPrice: number;
  tat: string;
  shortOutcome: string;
  deliverables: string[];
  whatsappMessage: string;
}

export interface GrowthPackageItem {
  id: string;
  name: string;
  priceInr: string;
  billingPeriod: string;
  isPopular?: boolean;
  targetFit: string;
  highlights: string[];
  extraDeliverables: string[];
  whatsappMessage: string;
}

export interface GrowthFinderOption {
  id: string;
  label: string;
  shortTag: string;
  recommendedTitle: string;
  priceInr: string;
  timeline: string;
  outcomeSummary: string;
  proofBullets: string[];
  whatsappMessage: string;
  consultationTopic: string;
}

export interface AgencyComparisonItem {
  dimension: string;
  idmAdvantage: string;
  traditionalLimitation: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LeaderItem {
  name: string;
  role: string;
  bio: string;
}

export const SITE_INFO = {
  brand: 'IDM Smart Tech',
  heroLead:
    'We help ambitious Indian & global brands dominate Google Maps, scale qualified leads, and ship fast web, mobile, and AI systems.',
  email: 'info@idmsmarttech.com',
  phoneDisplay: '+91 85198 37818',
  phoneHref: 'tel:+918519837818',
  whatsappHref:
    'https://wa.me/918519837818?text=Hi%20IDM%20Smart%20Tech%2C%20I%20would%20like%20to%20discuss%20a%20project',
  addressShortLine1: 'Shamshabad, Hyderabad',
  addressShortLine2: 'Madhura Nagar, Telangana 501218',
  addressFull:
    'First Floor, 23-98/A, beside Sri Sai Jyothsna Mess, Madhura Nagar, Shamshabad, Hyderabad, Telangana 501218',
  googleMapsUrl:
    'https://maps.google.com/maps?q=IDM%20Smart%20Tech%20-%20Google%20My%20Business%20Expert%20,%20Local%20SEO%20Expert%20in%20Hyderabad',
  businessHours: 'Mon – Sat · 9:00 AM – 7:00 PM IST',
  responseSla: 'Replies within 4 business hours',
  founderName: 'Raghavendra Goud',
  founderTitle: 'Founder & Lead Strategist',
  coFounderName: 'Bantaram Sanvika',
  coFounderTitle: 'Co-Founder & Operations Lead',
  ratingScore: '4.9',
  reviewCount: '200+ Verified Reviews',
  founderQuote:
    '“We combine strategy, design, engineering, and AI to move business metrics — never vanity ones.”',
};

export const HERO_STATS: StatItem[] = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '320%', label: 'Avg. ROI Uplift' },
  { value: '180+', label: 'Active Clients' },
  { value: '12+ yrs', label: 'Operator Craft' },
];

export interface RealClientItem {
  id: string;
  name: string;
  sector: string;
  monogram: string;
  logoSrc?: string;
  logoKind?: 'wordmark' | 'mark';
  logoBg?: 'light' | 'dark';
}

/**
 * Public client brand roster drawn from IDM Smart Tech client accounts.
 * Strictly brand names & sectors only — zero private contact or billing data.
 */
export const REAL_CLIENTS: RealClientItem[] = [
  { id: 'raymond', name: 'Raymond', sector: 'Apparel & Retail', monogram: 'RM', logoSrc: './client-logos/raymond.svg', logoKind: 'wordmark' },
  { id: 'neoskin', name: 'NeoSkin Kondapur', sector: 'Skin & Aesthetic', monogram: 'NS', logoSrc: './client-logos/neoskin.png', logoKind: 'wordmark' },
  { id: 'krishna-sai-dental', name: 'Krishna Sai Dental', sector: 'Dental Care', monogram: 'KD', logoSrc: './client-logos/krishna-sai-dental.png', logoKind: 'wordmark' },
  { id: 'hotel-aiva', name: 'Hotel Aiva', sector: 'Hospitality', monogram: 'HA', logoSrc: './client-logos/hotel-aiva.png', logoKind: 'mark' },
  { id: 'fortune-real-estate', name: 'Fortune Real Estate', sector: 'Real Estate', monogram: 'FR', logoSrc: './client-logos/fortune-real-estate.png', logoKind: 'wordmark', logoBg: 'dark' },
  { id: 'journey-wheels', name: 'Journey Wheels', sector: 'Car & Bike Rentals', monogram: 'JW', logoSrc: './client-logos/journey-wheels.png', logoKind: 'mark' },
  { id: 'giftow', name: 'Giftow', sector: 'Gifting & Retail', monogram: 'GT', logoSrc: './client-logos/giftow.png', logoKind: 'wordmark' },
  { id: 'cake-xpress', name: 'Cake Xpress', sector: 'Bakery & D2C', monogram: 'CX', logoSrc: './client-logos/cake-xpress.png', logoKind: 'mark' },
  { id: 'manea-salon', name: 'Manea The Salon', sector: 'Beauty & Wellness', monogram: 'MS', logoSrc: './client-logos/manea-salon.png', logoKind: 'mark' },
  { id: 'respiheal', name: 'Respiheal', sector: 'Healthcare', monogram: 'RH', logoSrc: './client-logos/respiheal.png', logoKind: 'wordmark' },
  { id: '7hills-tattooz', name: '7 Hills Tattooz', sector: 'Creative Studio', monogram: '7H', logoSrc: './client-logos/7hills-tattooz.png', logoKind: 'mark', logoBg: 'dark' },
  { id: 'vihaa-banquets', name: 'Vihaa Elite Banquets', sector: 'Events & Venues', monogram: 'VE' },
  { id: 'vmobi-tech', name: 'Vmobi Tech', sector: 'Mobile & Tech', monogram: 'VT' },
  { id: 'wow-branding', name: 'Wow Branding', sector: 'Signage & Print', monogram: 'WB' },
  { id: 'dolphin-ro', name: 'Dolphin RO Systems', sector: 'Water Tech', monogram: 'DR' },
  { id: 'gsa-projects', name: 'GSA Projects', sector: 'Infrastructure', monogram: 'GP' },
  { id: 'power-rmc', name: 'Power RMC', sector: 'Construction', monogram: 'PR' },
  { id: 'plug-go-ev', name: 'Plug&Go EV Charging', sector: 'EV Mobility', monogram: 'EV' },
  { id: 'royal-sofa', name: 'Royal Sofa', sector: 'Home Furnishings', monogram: 'RS' },
  { id: 'sudantha-dental', name: 'Sudantha Dental Care', sector: 'Healthcare', monogram: 'SD' },
  { id: 'visakha-polymers', name: 'Visakha Polymers', sector: 'Manufacturing', monogram: 'VP' },
  { id: 'yes-drive', name: 'Yes Drive Cars', sector: 'Mobility', monogram: 'YD' },
];

export const CLIENT_STRIP_ROW_1: { id: string; name: string; emblem: EmblemKey }[] = [
  { id: 'aureon-health', name: 'Aureon Health', emblem: 'aureon' },
  { id: 'nordlys-retail', name: 'Nordlys Retail', emblem: 'nordlys' },
  { id: 'meridian-realty', name: 'Meridian Realty', emblem: 'meridian' },
  { id: 'solstice-erp', name: 'Solstice ERP', emblem: 'solstice' },
  { id: 'kintaro-foods', name: 'Kintaro Foods', emblem: 'kintaro' },
];

export const CLIENT_STRIP_ROW_2: { id: string; name: string; emblem: EmblemKey }[] = [
  { id: 'halcyon-app', name: 'Halcyon App', emblem: 'halcyon' },
  { id: 'kamakshi-ev', name: 'Kamakshi EV Motors', emblem: 'kamakshi' },
  { id: 'montra-electric', name: 'Montra Electric', emblem: 'montra' },
];

export const GROWTH_FINDER_OPTIONS: GrowthFinderOption[] = [
  {
    id: 'suspended',
    label: 'GMB Suspended',
    shortTag: 'Recovery',
    recommendedTitle: 'GMB Profile Reinstatement',
    priceInr: 'Custom Quote',
    timeline: '3–5 Business Days',
    outcomeSummary:
      'Forensic policy cleanup, document dossier prep, and direct appeal escalation to restore suspended listings cleanly.',
    proofBullets: ['Policy violation audit', 'Official appeal filing', 'Rank protection shield'],
    whatsappMessage:
      'Hi IDM Smart Tech, my Google Business Profile is suspended. I need Reinstatement support.',
    consultationTopic: 'GMB Profile Reinstatement',
  },
  {
    id: 'verification',
    label: 'Stuck Video Verify',
    shortTag: 'Fast Fix',
    recommendedTitle: 'GMB Video Verification',
    priceInr: 'Custom Quote',
    timeline: '24–48 Hours',
    outcomeSummary:
      'Pre-shoot signage check and live recording guidance aligned with Google’s 2026 verification checklist.',
    proofBullets: ['1-on-1 rehearsal call', 'Proof & signage check', 'Re-attempt guarantee'],
    whatsappMessage:
      'Hi IDM Smart Tech, I need urgent assistance with GMB Video Verification.',
    consultationTopic: 'GMB Video Verification',
  },
  {
    id: 'map-rank',
    label: 'Missing Top 3 Maps',
    shortTag: 'Monthly SEO',
    recommendedTitle: 'Growth Accelerator Plan',
    priceInr: '₹6,999 / mo',
    timeline: 'Top 3 Push in 30–60 Days',
    outcomeSummary:
      '13x13 geo-grid keyword expansion, 30 verified citations monthly, and automated Google review velocity.',
    proofBullets: ['13x13 geo-grid tracking', '30 monthly citations', 'Review flow setup'],
    whatsappMessage:
      'Hi IDM Smart Tech, I want to rank in Top 3 Maps with Growth Accelerator (₹6,999/mo).',
    consultationTopic: 'Growth Accelerator Plan',
  },
  {
    id: 'scale-leads',
    label: 'Scale to 3x Leads',
    shortTag: 'Full Stack',
    recommendedTitle: 'Pro Plan — Growth & Leads',
    priceInr: '₹16,999 / mo',
    timeline: 'Live Funnel in 7 Days',
    outcomeSummary:
      'Maps dominance combined with Google & Meta Ads, landing page CRO, and instant WhatsApp lead routing.',
    proofBullets: ['Google + Meta Ad mgmt', 'Landing page CRO', 'WhatsApp lead automation'],
    whatsappMessage:
      'Hi IDM Smart Tech, I want to scale qualified leads with Pro Plan (₹16,999/mo).',
    consultationTopic: 'Pro Plan Growth & Leads',
  },
];

export const MISSION_INTRO =
  'Businesses pay agencies for activity when they need revenue. Based in Hyderabad and serving teams worldwide, senior strategists and engineers ship work under one roof.';

export const MISSION_PILLARS: MissionPillar[] = [
  {
    title: 'ROI before vanity',
    description:
      'Every campaign answers to qualified calls, showroom visits, and closed pipeline — never impressions.',
  },
  {
    title: 'Senior operators only',
    description:
      'Work directly with experienced strategists and engineers — zero junior account handoffs.',
  },
  {
    title: 'Full stack under one roof',
    description:
      'Local SEO, Google & Meta Ads, Next.js sites, Flutter apps, CRM/ERP, and AI automation shipped together.',
  },
  {
    title: 'Transparent reporting',
    description:
      'Live KPI dashboards and plain-English weekly scorecards backed by 200+ five-star client reviews.',
  },
];

export const SELECTED_WORK: ProjectItem[] = [
  {
    id: 'aureon-health',
    emblem: 'aureon',
    name: 'Aureon Health',
    subtitle: 'Healthcare',
    shortImpact: '34 page-one clinical keywords driving +240% qualified patient leads.',
    metricBadge: '+240% Leads',
    category: 'Website & SEO',
    filterGroup: 'build',
    featured: true,
    industry: 'Healthcare',
    stack: 'Next.js · Technical SEO · CMS',
    summary:
      'Rebuilt the digital platform from the ground up, launched a 90-day commercial content engine, and captured first-page rankings across 34 high-intent clinical search terms.',
    outcomes: [
      { value: '+412%', label: 'Organic Traffic' },
      { value: '+240%', label: 'Qualified Leads' },
      { value: '6.8x', label: 'Return on Investment' },
    ],
    testimonial: {
      quote:
        'We went from invisible to page one on our commercial terms. Traffic and qualified leads followed.',
      author: 'Rahul Menon',
      role: 'Founder, Aureon Health',
    },
  },
  {
    id: 'nordlys-retail',
    emblem: 'nordlys',
    name: 'Nordlys Retail',
    subtitle: 'Omnichannel Retail',
    shortImpact: 'Server-side tracking & creative sprints scaled spend to 5.2x ROAS.',
    metricBadge: '5.2x ROAS',
    category: 'Paid Media',
    filterGroup: 'paid',
    featured: true,
    industry: 'Retail',
    stack: 'Google Ads · Meta Ads · GA4',
    summary:
      'Rebuilt server-side conversion tracking, restructured Google and Meta acquisition funnels, and launched weekly creative sprints — scaling spend profitably.',
    outcomes: [
      { value: '5.2x', label: 'Blended ROAS' },
      { value: '-38%', label: 'Customer Acquisition Cost' },
      { value: '+3.1x', label: 'Revenue Growth' },
    ],
    testimonial: {
      quote:
        "In 90 days IDM 3x'd our revenue. The team behaves like an in-house growth squad — sharp and accountable.",
      author: 'Ananya Rao',
      role: 'CMO, Nordlys Retail',
    },
  },
  {
    id: 'meridian-realty',
    emblem: 'meridian',
    name: 'Meridian Realty',
    subtitle: 'Real Estate',
    shortImpact: 'Owned Top 3 Google Maps pack across 12 key residential zones.',
    metricBadge: '#1 in 12 Areas',
    category: 'Local SEO',
    filterGroup: 'local',
    featured: true,
    industry: 'Real Estate',
    stack: 'Local SEO · Google Business Profile · Reviews',
    summary:
      'Engineered 12 dedicated neighbourhood landing pages, complete Google Business Profile optimization, and automated review workflows to own the local 3-pack.',
    outcomes: [
      { value: '+287%', label: 'Google Maps Calls' },
      { value: '+412', label: 'Verified Reviews' },
      { value: '+3.4x', label: 'Closed Deals' },
    ],
    testimonial: {
      quote:
        'Local SEO used to feel mysterious. Now it feels like a predictable pipeline.',
      author: 'Vikram Iyer',
      role: 'CEO, Meridian Realty',
    },
  },
  {
    id: 'solstice-erp',
    emblem: 'solstice',
    name: 'Solstice ERP',
    subtitle: 'Manufacturing',
    shortImpact: 'Replaced 5 manual spreadsheets across 6 factory units in 90 days.',
    metricBadge: '-40% Ops Time',
    category: 'CRM & ERP',
    filterGroup: 'build',
    featured: true,
    industry: 'Manufacturing',
    stack: 'React · Node.js · Custom ERP',
    summary:
      'Architected and deployed a tailored ERP platform replacing five disconnected spreadsheets and two legacy tools across six factory units.',
    outcomes: [
      { value: '-40%', label: 'Operations Time' },
      { value: '94%', label: 'Team Adoption' },
      { value: '+31', label: 'Internal NPS' },
    ],
    testimonial: {
      quote: 'Live operational visibility replaced hours of manual reporting every morning.',
      author: 'Sana Kapoor',
      role: 'COO, Solstice',
    },
  },
  {
    id: 'kamakshi-ev',
    emblem: 'kamakshi',
    name: 'Kamakshi EV Motors',
    subtitle: 'EV Mobility · Hyderabad',
    shortImpact: 'Turned regional EV search intent into daily showroom test-ride bookings.',
    metricBadge: 'Local #1 Pack',
    category: 'Performance & GBP',
    filterGroup: 'local',
    featured: true,
    industry: 'Electric Vehicles',
    stack: 'Google Ads · Meta Lead Forms · Local SEO',
    summary:
      'Built a hyper-local performance marketing and Google Business Profile acquisition engine turning regional EV search intent into showroom walk-ins.',
    outcomes: [
      { value: 'Local #1', label: 'Maps Pack Visibility' },
      { value: 'Full-Funnel', label: 'Lead Attribution' },
      { value: '24/7', label: 'WhatsApp Follow-up' },
    ],
  },
  {
    id: 'montra-electric',
    emblem: 'montra',
    name: 'Montra Electric',
    subtitle: 'Commercial EV Mobility',
    shortImpact: 'High-converting dealer funnel with instant WhatsApp lead routing.',
    metricBadge: 'Multi-Channel',
    category: 'Paid Acquisition',
    filterGroup: 'paid',
    featured: true,
    industry: 'Automotive & EV',
    stack: 'Paid Media · Landing Pages · AI Automation',
    summary:
      'Paired conversion landing experiences with regional paid media and WhatsApp inquiry automation to accelerate commercial EV dealer inquiries.',
    outcomes: [
      { value: 'Multi-Channel', label: 'Paid Acquisition' },
      { value: 'Automated', label: 'WhatsApp Qualification' },
      { value: 'Live', label: 'Funnel Analytics' },
    ],
  },
  {
    id: 'kintaro-foods',
    emblem: 'kintaro',
    name: 'Kintaro Foods',
    subtitle: 'Hospitality',
    shortImpact: 'Unified packaging, motion video library, and direct order brand recall.',
    metricBadge: '3x Recall',
    category: 'Brand & Creative',
    filterGroup: 'paid',
    featured: false,
    industry: 'Restaurants & Hospitality',
    stack: 'Brand System · Video · Social Creative',
    summary:
      'Crafted a cohesive visual identity, packaging guidelines, and short-form motion video library built to drive repeat dining and delivery orders.',
    outcomes: [
      { value: '3x', label: 'Brand Recall' },
      { value: '100%', label: 'Unified System' },
      { value: '24/7', label: 'Creative Ops' },
    ],
  },
  {
    id: 'halcyon-app',
    emblem: 'halcyon',
    name: 'Halcyon App',
    subtitle: 'Wellness Mobile App',
    shortImpact: 'Shipped Flutter iOS & Android app scaling to 120k+ active installs.',
    metricBadge: '120k+ Installs',
    category: 'Mobile App',
    filterGroup: 'build',
    featured: false,
    industry: 'Wellness',
    stack: 'Flutter · iOS · Android · Firebase',
    summary:
      'Designed and engineered a cross-platform iOS and Android wellness application with smooth onboarding and push engagement loops.',
    outcomes: [
      { value: '120k+', label: 'App Installs' },
      { value: '4.8★', label: 'Store Rating' },
      { value: '99.9%', label: 'Crash-Free' },
    ],
  },
  {
    id: 'vasundhana-hospital',
    emblem: 'vasundhana',
    name: 'Vasundhana Hospital',
    subtitle: 'Speciality Healthcare',
    shortImpact: 'Lifted specialty clinic departments into Top 3 Google Maps pack.',
    metricBadge: 'Top 3 Maps',
    category: 'GBP & Local SEO',
    filterGroup: 'local',
    featured: false,
    industry: 'Healthcare',
    stack: 'Google Business Profile · Technical SEO · Reviews',
    summary:
      'Elevated clinical search visibility and Google Maps authority for speciality care departments through medical schema and patient review workflows.',
    outcomes: [
      { value: 'Top 3', label: 'Regional Map Pack' },
      { value: 'Organic', label: 'Appointment Growth' },
      { value: 'Weekly', label: 'KPI Dashboards' },
    ],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    title: 'Research & Roadmaps',
    timing: 'Week 1',
    description:
      'Funnel audit mapping high-intent SEO, paid media, custom tech, and AI automation to clear targets.',
  },
  {
    title: 'Design & Engineering',
    timing: 'Weeks 2–4',
    description:
      'Conversion websites, Flutter apps, CRM systems, and WhatsApp lead flows built cleanly in-house.',
  },
  {
    title: 'Scale & Compound',
    timing: 'Ongoing',
    description:
      'Live GA4 & Maps KPIs verified weekly with continuous bid, creative, and ranking optimization.',
  },
];

export const POPULAR_GMB_SERVICES: GmbServiceItem[] = [
  {
    id: 'video-verification',
    title: 'GMB Video Verification',
    priceInr: '₹2,999',
    numericPrice: 2999,
    tat: '24–48 Hours',
    shortOutcome:
      'Live recording rehearsal and pre-audit tailored to Google’s 2026 verification rules.',
    deliverables: [
      'Live recording rehearsal & pre-audit',
      'Signage, equipment & proof readiness check',
      'Compliant capture & clean submission',
      'Fast-track re-attempt guarantee',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, I need urgent assistance with GMB Video Verification.',
  },
  {
    id: 'profile-reinstatement',
    title: 'GMB Profile Reinstatement',
    priceInr: '₹2,999',
    numericPrice: 2999,
    tat: '3–5 Business Days',
    shortOutcome:
      'Forensic suspension cleanup, evidence dossier assembly, and official appeal filing.',
    deliverables: [
      'Google policy violation diagnostic',
      'Business proof & license dossier prep',
      'Specialist appeal filing & escalation',
      'Listing restoration & rank safeguard',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, my Google Business Profile is suspended. I need Reinstatement support.',
  },
  {
    id: 'profile-creation',
    title: 'New GMB Profile Setup',
    priceInr: '₹4,000',
    numericPrice: 4000,
    tat: '3–7 Business Days',
    shortOutcome:
      'Search-engineered Google Business Profile creation built to index cleanly in local packs.',
    deliverables: [
      'Primary & secondary category mapping',
      'Geo-tagged photo suite optimization',
      'Core directory NAP synchronization',
      'Guided verification to live status',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, I want to create and optimize a New Google Business Profile.',
  },
  {
    id: 'number-update',
    title: 'GMB Phone Number Update',
    priceInr: '₹2,999',
    numericPrice: 2999,
    tat: '24–72 Hours',
    shortOutcome:
      'Unstick phone numbers trapped in endless review or rejected by Google’s filters.',
    deliverables: [
      'Schema & rejection cause diagnosis',
      'Telecom & directory cross-verification',
      'Manual Google support escalation',
      'Live click-to-call verification on Maps',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, my phone number is stuck under review on GMB. I need the Number Update fix.',
  },
];

export const GROWTH_PACKAGES: GrowthPackageItem[] = [
  {
    id: 'starter',
    name: 'Starter Local Plan',
    priceInr: '₹4,999',
    billingPeriod: '/ month',
    targetFit: 'Clinics, retail shops & solo practitioners',
    highlights: [
      'Weekly GBP optimization & profile care',
      '15 Verified local citations / month',
      '2 Geo-tagged posts & offer updates / week',
    ],
    extraDeliverables: [
      'Review response templates & velocity playbook',
      'Monthly Google Maps ranking movement report',
      'WhatsApp & email support (24-hr SLA)',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, I want to start with the Starter Local Plan (₹4,999/mo).',
  },
  {
    id: 'growth',
    name: 'Growth Accelerator',
    priceInr: '₹6,999',
    billingPeriod: '/ month',
    targetFit: 'Dental chains, labs, institutes & busy clinics',
    highlights: [
      '13x13 Geo-grid keyword visibility tracking',
      '30 Verified regional citations / month',
      'Automated Google review generation flow',
    ],
    extraDeliverables: [
      '4 Custom geo-optimized updates / week',
      'Competitor spam audit & suppression reports',
      'Dedicated local growth strategist assigned',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, I am interested in the Growth Accelerator Plan (₹6,999/mo).',
  },
  {
    id: 'ultimate',
    name: 'Ultimate Domination',
    priceInr: '₹9,999',
    billingPeriod: '/ month',
    targetFit: 'Hospitals, real estate & multi-city flagships',
    highlights: [
      '50+ High-DA niche citations & local press',
      'Local schema markup & on-page SEO sprint',
      'Active Map Pack spam defense + 24/7 dashboard',
    ],
    extraDeliverables: [
      'Everything in Growth Accelerator included',
      'Google Maps 3-pack authority link velocity',
      'Bi-weekly review calls + 4-hr priority SLA',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, I want to book the Ultimate Domination Plan (₹9,999/mo).',
  },
  {
    id: 'pro',
    name: 'Pro Growth & Leads',
    priceInr: '₹16,999',
    billingPeriod: '/ month',
    isPopular: true,
    targetFit: 'Brands scaling inbound calls & revenue fast',
    highlights: [
      'Full Ultimate Map Pack Domination included',
      'Google Ads & Meta Lead Ads full management',
      'Landing page CRO + instant WhatsApp lead routing',
    ],
    extraDeliverables: [
      'Server-side conversion tracking setup',
      'Weekly live KPI sprint reviews with Founders',
      'Dedicated Senior Engineer + 2-hr priority SLA',
    ],
    whatsappMessage:
      'Hi IDM Smart Tech, I want to book the Pro Growth & Leads Plan (₹16,999/mo).',
  },
];

export const IDM_VS_TRADITIONAL: AgencyComparisonItem[] = [
  {
    dimension: 'Contract Terms',
    idmAdvantage: 'Month-to-month terms earned on merit',
    traditionalLimitation: '6–12 month lock-in with exit penalties',
  },
  {
    dimension: 'Seniority & Talent',
    idmAdvantage: 'Direct access to founders & senior engineers',
    traditionalLimitation: 'Delegated to junior account managers',
  },
  {
    dimension: 'Local Maps Method',
    idmAdvantage: '13x13 geo-grids, schema & white-hat stacking',
    traditionalLimitation: 'Automated directory blasts & templates',
  },
  {
    dimension: 'Conversion Ownership',
    idmAdvantage: 'Landing page CRO + WhatsApp lead routing',
    traditionalLimitation: 'Sends raw clicks with zero sales alignment',
  },
  {
    dimension: 'Support & Reporting',
    idmAdvantage: 'Live 24/7 dashboards & under 4-hr reply SLA',
    traditionalLimitation: 'Static monthly PDFs & 48-hr ticket queues',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How fast do Local SEO and GMB optimization show results?',
    answer:
      'Most profiles see measurable ranking gains within 30–60 days. Phone calls, directions, and high-intent leads compound sharply from month three as citations index and review velocity grows.',
  },
  {
    id: 'faq-2',
    question: 'Do you guarantee #1 rankings on Google Maps?',
    answer:
      'No ethical agency guarantees an exact #1 slot because rankings respond dynamically to searcher distance. We guarantee strict white-hat execution — over 92% of active clients reach Top 3 within 90 days.',
  },
  {
    id: 'faq-3',
    question: 'What separates Local SEO from basic Google Business Profile edits?',
    answer:
      'Your GBP is the verified listing customers tap. Local SEO is the broader engine fueling it — neighborhood landing pages, schema markup, authority citations, and automated review velocity.',
  },
  {
    id: 'faq-4',
    question: 'Are there any long-term lock-in contracts?',
    answer:
      'Never. Every monthly package is strictly month-to-month with full client ownership of ad accounts, websites, and profiles — zero cancellation penalties.',
  },
  {
    id: 'faq-5',
    question: 'How do you price custom websites, Flutter apps, and CRM builds?',
    answer:
      'Custom software and web builds are scoped transparently with fixed milestone pricing before work starts — itemized deliverables and zero hidden surprises.',
  },
  {
    id: 'faq-6',
    question: 'Do you serve clients outside Hyderabad?',
    answer:
      'Yes. From our Shamshabad headquarters, we run campaigns and build software for businesses across India, UAE, UK, US, and Australia.',
  },
];

export const LEADERSHIP: LeaderItem[] = [
  {
    name: 'Raghavendra Goud',
    role: 'Founder & Lead Strategist',
    bio: 'Leads growth architecture, Google Maps authority systems, and enterprise AI automation across client portfolios.',
  },
  {
    name: 'Bantaram Sanvika',
    role: 'Co-Founder & Operations Lead',
    bio: 'Directs delivery execution, quality assurance, and responsive client success across every marketing and engineering sprint.',
  },
];

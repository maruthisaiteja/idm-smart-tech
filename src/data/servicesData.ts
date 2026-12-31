export type ServiceCategoryGroup =
  | 'All'
  | 'Search & Growth'
  | 'Paid Media & Leads'
  | 'Content & Social'
  | 'Web, Apps & AI';

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceLandingPage {
  slug: string;
  shortName: string;
  categoryGroup: Exclude<ServiceCategoryGroup, 'All'>;
  route: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  problemTitle: string;
  problemParagraphs: string[];
  capabilities: ServiceCapability[];
  impacts: ServiceCapability[];
  processSteps: ServiceCapability[];
}

export function getServiceEditorialImage(service: Pick<ServiceLandingPage, 'slug' | 'categoryGroup'>): string {
  switch (service.slug) {
    case 'local-seo':
    case 'search-engine-optimization':
      return './local-maps-radar.jpg';
    case 'ai-seo':
    case 'ai-automation':
      return './ai-systems-visual.jpg';
    case 'google-ads':
    case 'lead-generation':
      return './paid-media-funnel.jpg';
    case 'social-media-marketing':
    case 'social-media-management':
    case 'content-marketing':
    case 'email-marketing':
      return './content-social-studio.jpg';
    case 'web-development':
    case 'mobile-apps':
    case 'software-crm-erp':
      return './web-mobile-engineering.jpg';
    default:
      if (service.categoryGroup === 'Search & Growth') return './local-maps-radar.jpg';
      if (service.categoryGroup === 'Paid Media & Leads') return './paid-media-funnel.jpg';
      if (service.categoryGroup === 'Content & Social') return './content-social-studio.jpg';
      return './web-mobile-engineering.jpg';
  }
}

export interface FullStackPillar {
  title: string;
  summary: string;
  targetSlug: string;
  tag: string;
}

export interface TeamSpecialist {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export interface TechStackGroup {
  category: string;
  items: string[];
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
}

export const FULL_STACK_PILLARS: FullStackPillar[] = [
  {
    title: 'SEO & Local SEO',
    summary: 'Rank for commercial search queries that drive real calls — technical, on-page, AI SEO, and Map Pack.',
    targetSlug: 'local-seo',
    tag: 'Search & Maps',
  },
  {
    title: 'Google & Meta Ads',
    summary: 'Full-funnel paid search, Performance Max, and Meta Lead Ads scaled profitably in INR.',
    targetSlug: 'google-ads',
    tag: 'Paid Acquisition',
  },
  {
    title: 'Web Design & Development',
    summary: 'Fast, conversion-focused websites engineered on Next.js, React, WordPress, or Shopify.',
    targetSlug: 'web-development',
    tag: 'Web Engineering',
  },
  {
    title: 'Mobile App Development',
    summary: 'Cross-platform iOS and Android Flutter & React Native apps users actually love.',
    targetSlug: 'mobile-apps',
    tag: 'iOS & Android',
  },
  {
    title: 'Software · CRM · ERP',
    summary: 'Custom internal platforms, inventory systems, and lead CRMs built around your exact operations.',
    targetSlug: 'software-crm-erp',
    tag: 'Custom Tech',
  },
  {
    title: 'AI & Automation',
    summary: '24/7 WhatsApp agents, automated CRM lead routing, and AI SEO search workflows.',
    targetSlug: 'ai-automation',
    tag: 'AI Workflows',
  },
  {
    title: 'Branding & Content',
    summary: 'Authority blogs, social calendars, video scripting, and lifecycle email campaigns that retain buyers.',
    targetSlug: 'content-marketing',
    tag: 'Creative & Copy',
  },
  {
    title: 'Lead Generation Funnels',
    summary: 'Stop chasing cold prospects — connect landing pages, local SEO, ads, and CRM automation into one engine.',
    targetSlug: 'lead-generation',
    tag: 'Full Funnel',
  },
];

export const TEAM_COLLECTIVE: TeamSpecialist[] = [
  {
    name: 'Dhanalakshmi',
    role: 'Social Media Expert',
    bio: 'Crafts engaging social media strategies that build brand presence, connect with audiences, and drive organic growth across platforms.',
    initials: 'DL',
  },
  {
    name: 'G. Sravani',
    role: 'Local SEO Expert',
    bio: 'Helps businesses rank higher on Google Maps and local search results, driving more calls, website visits, and local customers.',
    initials: 'GS',
  },
  {
    name: 'Triveni',
    role: 'SEO Executive',
    bio: 'Optimizes websites with effective on-page and technical SEO strategies to improve search rankings, increase traffic, and generate leads.',
    initials: 'TR',
  },
  {
    name: 'Lekha',
    role: 'Supportive Executive',
    bio: 'Leads comprehensive SEO campaigns, analyzes performance data, and implements strategies to maximize search visibility and organic traffic.',
    initials: 'LK',
  },
  {
    name: 'R. Rahul',
    role: 'Content Creator',
    bio: 'Creates compelling content that builds brand authority, connects with audiences, and drives engagement across web and social media.',
    initials: 'RR',
  },
  {
    name: 'Pradeep Goud',
    role: 'Professional Video Editor',
    bio: 'Transforms raw footage into engaging, high-quality videos that capture attention, strengthen brand recall, and lift social reach.',
    initials: 'PG',
  },
  {
    name: 'Anand',
    role: 'SEO Expert',
    bio: 'Specializes in technical SEO, keyword research, and on-page optimization to ensure websites rank prominently for high-converting terms.',
    initials: 'AN',
  },
];

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  { category: 'Marketing', items: ['Google Ads', 'Meta Business Suite', 'LinkedIn Ads', 'Semrush', 'Ahrefs'] },
  { category: 'GMB Tools', items: ['Local Falcon Geo-Grid', 'BrightLocal', 'Whitespark', 'Google Business API'] },
  { category: 'Development', items: ['Next.js', 'React', 'TypeScript', 'Flutter', 'Node.js', 'Tailwind CSS'] },
  { category: 'Analytics', items: ['GA4 Server-Side', 'Google Search Console', 'Looker Studio', 'Hotjar'] },
  { category: 'AI & Automation', items: ['OpenAI / Gemini APIs', 'WhatsApp Cloud API', 'Make / n8n', 'Programmatic SEO'] },
  { category: 'Cloud', items: ['Zoho Catalyst', 'Vercel', 'AWS', 'Firebase'] },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'nordlys',
    quote: "In 90 days IDM 3x'd our revenue. The team behaves like an in-house growth squad — sharp, fast, and always accountable.",
    author: 'Ananya Rao',
    role: 'CMO',
    company: 'Nordlys Retail',
    metric: '5.2x Blended ROAS',
  },
  {
    id: 'aureon',
    quote: 'We went from invisible to page one on our commercial terms. Traffic and qualified leads followed.',
    author: 'Rahul Menon',
    role: 'Founder',
    company: 'Aureon Health',
    metric: '+240% Qualified Leads',
  },
  {
    id: 'meridian',
    quote: "Local SEO used to feel mysterious. Now it feels like a predictable pipeline. Best growth partner we've worked with.",
    author: 'Vikram Iyer',
    role: 'CEO',
    company: 'Meridian Realty',
    metric: '#1 in 12 Map Areas',
  },
  {
    id: 'solstice',
    quote: 'Live operational visibility replaced hours of manual spreadsheet reporting every morning across six factory units.',
    author: 'Sana Kapoor',
    role: 'COO',
    company: 'Solstice ERP',
    metric: '40% Time Saved',
  },
];

export const SERVICE_LANDING_PAGES: ServiceLandingPage[] = [
  {
    "slug": "local-seo",
    "shortName": "Local SEO & Maps",
    "categoryGroup": "Search & Growth",
    "route": "/services/local-seo",
    "metaTitle": "Local SEO Expert in Hyderabad | Top GMB Optimization Agency",
    "metaDescription": "Dominate the Google Local Map Pack and attract nearby customers with expert Local SEO and Google Business Profile optimization services in Hyderabad.",
    "heroTitle": "Dominate Local Search. Get More Foot Traffic.",
    "heroLead": "When people in your city search for your services, do you show up first? We optimize your Google Business Profile and local presence to ensure you dominate the 'Near Me' searches and steal market share from your local competitors.",
    "problemTitle": "80% of local searches convert into a sale within 24 hours.",
    "problemParagraphs": [
      "If you run a local business—a clinic, a restaurant, a law firm, or a retail store—your biggest asset isn't just your website. It's your Google Business Profile (GBP) and your visibility in the Google Map Pack.",
      "At IDM Smart Tech, we use advanced local SEO tactics to optimize your digital footprint. We don't just help you rank; we help you build an authoritative local brand that drives consistent foot traffic, phone calls, and revenue."
    ],
    "capabilities": [
      {
        "title": "Google Business Profile Setup",
        "description": "Complete, optimized setup of your GBP with correct categories, attributes, and geo-tagged images."
      },
      {
        "title": "Local Citation Building",
        "description": "Consistent NAP (Name, Address, Phone) submissions across top local directories like Yelp and JustDial."
      },
      {
        "title": "Review Management",
        "description": "Automated systems to generate 5-star reviews from happy customers and mitigate negative feedback."
      },
      {
        "title": "On-Page Local SEO",
        "description": "Optimizing your website's location pages with city-specific keywords and local schema markup."
      },
      {
        "title": "GMB Post Strategy",
        "description": "Regular, keyword-rich Google Business posts to signal active engagement to Google's algorithm."
      },
      {
        "title": "Local Link Building",
        "description": "Acquiring backlinks from local news sites, sponsorships, and community organizations."
      },
      {
        "title": "Spam Fighting",
        "description": "Actively reporting and removing fake competitor listings that are pushing you down the map pack."
      },
      {
        "title": "Call & Lead Tracking",
        "description": "Detailed reporting showing exactly how many calls and direction requests came from your listing."
      }
    ],
    "impacts": [
      {
        "title": "Dominate the 'Map Pack'",
        "description": "Secure one of the coveted top 3 spots on Google Maps where 90% of local clicks happen."
      },
      {
        "title": "Increase Phone Calls",
        "description": "Make it effortless for customers to tap 'Call Now' directly from the search results page."
      },
      {
        "title": "Drive Foot Traffic",
        "description": "Capture high-intent buyers who are searching for your exact services while standing just miles away."
      },
      {
        "title": "Build Local Trust",
        "description": "A highly-rated, verified Google profile instantly establishes credibility over your competitors."
      },
      {
        "title": "Cost-Effective Leads",
        "description": "Local SEO provides highly qualified, organic leads without paying per click like you do with ads."
      }
    ],
    "processSteps": [
      {
        "title": "Local Audit",
        "description": "Running geo-grid reports to see exactly where you rank in different parts of your city."
      },
      {
        "title": "GBP Optimization",
        "description": "Claiming, verifying, and fully optimizing your Google Business Profile."
      },
      {
        "title": "Citation Cleanup",
        "description": "Fixing incorrect business information across the web to build Google's trust."
      },
      {
        "title": "Review Generation",
        "description": "Implementing a simple system for your staff to ask for and receive more 5-star reviews."
      },
      {
        "title": "On-Page Tweaks",
        "description": "Adding local schema markup and optimizing your website's location pages."
      },
      {
        "title": "Monthly Growth",
        "description": "Adding weekly GMB posts, uploading geo-tagged photos, and building local links."
      }
    ]
  },
  {
    "slug": "search-engine-optimization",
    "shortName": "Search Engine Optimization",
    "categoryGroup": "Search & Growth",
    "route": "/services/search-engine-optimization",
    "metaTitle": "Search Engine Optimization (SEO) Services | IDM Smart Tech",
    "metaDescription": "Get found on Google. Our expert SEO services drive organic traffic, improve rankings, and generate business enquiries through data-driven strategies.",
    "heroTitle": "Get Your Business Found on Google",
    "heroLead": "People search Google before they contact a business, compare a service, or make a purchase. If your website isn't visible for those searches, your competitors get the opportunity instead. We improve where and how your business appears in organic search.",
    "problemTitle": "Turn search visibility into business growth.",
    "problemParagraphs": [
      "At IDM Smart Tech, we work on your website and search presence to bring the right people to your website and turn search visibility into business enquiries.",
      "We handle the complete SEO process, from keyword research and technical SEO to content optimization, local SEO, competitor research, and link building. The goal is simple: ensure your business is exactly where your customers are looking."
    ],
    "capabilities": [
      {
        "title": "Keyword Research",
        "description": "Finding out what people are actually searching for, analyzing search intent, and mapping keywords to the right pages."
      },
      {
        "title": "On-Page SEO",
        "description": "Optimizing titles, headings, content, and internal links so pages read naturally for users and make sense to search engines."
      },
      {
        "title": "Technical SEO",
        "description": "Fixing crawling issues, page speed, mobile usability, Core Web Vitals, and broken links to ensure a healthy website structure."
      },
      {
        "title": "Local SEO",
        "description": "Improving visibility for local searches through Google Business Profile optimization, local citations, and reviews."
      },
      {
        "title": "SEO Content",
        "description": "Creating and improving service pages, product descriptions, and blog articles to match what your customers are looking for."
      },
      {
        "title": "Competitor Research",
        "description": "Studying businesses already ranking for your keywords to find gaps and opportunities in the market."
      },
      {
        "title": "Off-Page SEO",
        "description": "Building website authority through relevant backlinks, business listings, local citations, and digital PR."
      },
      {
        "title": "SEO Audit",
        "description": "A comprehensive health check of your website's technical performance, content, keywords, and backlink profile."
      }
    ],
    "impacts": [
      {
        "title": "More Visibility",
        "description": "Improve your presence for searches that are highly relevant to your specific products and services."
      },
      {
        "title": "Better Traffic",
        "description": "Bring in visitors who are actively searching for what you sell, resulting in higher quality leads."
      },
      {
        "title": "More Enquiries",
        "description": "Connect search traffic with optimized landing pages that give visitors a clear, compelling next step."
      },
      {
        "title": "Stronger Local Presence",
        "description": "Dominate your geographic area and improve visibility in local searches and Google Maps."
      },
      {
        "title": "Long-Term Growth",
        "description": "Unlike paid ads that stop when you stop paying, the SEO work we do today supports visibility over time."
      }
    ],
    "processSteps": [
      {
        "title": "Understand the Business",
        "description": "We first learn about your business, services, customers, locations, and competition."
      },
      {
        "title": "Find the Opportunities",
        "description": "We research the market, keywords, and competitors to understand where the website can improve."
      },
      {
        "title": "Plan the Work",
        "description": "We decide what needs to be done first and create a practical, prioritized SEO roadmap."
      },
      {
        "title": "Make the Changes",
        "description": "Our team works on the website's technical structure, content, local presence, and authority."
      },
      {
        "title": "Track the Results",
        "description": "We monitor keyword rankings, search visibility, organic traffic, and conversion metrics."
      },
      {
        "title": "Keep Improving",
        "description": "SEO isn't a one-time task. We review the results and adjust the strategy as the search landscape evolves."
      }
    ]
  },
  {
    "slug": "ai-seo",
    "shortName": "AI SEO",
    "categoryGroup": "Search & Growth",
    "route": "/services/ai-seo",
    "metaTitle": "AI SEO Services in Hyderabad | Future-Proof Your Search Rankings",
    "metaDescription": "Leverage artificial intelligence to dominate search results. We use cutting-edge AI SEO tools to outrank competitors faster and more efficiently.",
    "heroTitle": "Rank Faster with Next-Gen Artificial Intelligence.",
    "heroLead": "Traditional SEO takes months. By leveraging proprietary AI tools and programmatic strategies, we analyze massive datasets, automate optimizations, and scale your search visibility at unprecedented speeds.",
    "problemTitle": "Don't bring a knife to a gunfight.",
    "problemParagraphs": [
      "Search Engine algorithms are powered by highly advanced AI. If you are still relying entirely on manual, old-school SEO tactics, you are already falling behind competitors who are utilizing machine learning.",
      "At IDM Smart Tech, we combine human strategic oversight with the raw computational power of AI. We use artificial intelligence to analyze search intent, optimize site architecture, and generate topical authority at a scale that human teams simply cannot match."
    ],
    "capabilities": [
      {
        "title": "Programmatic SEO",
        "description": "Automatically generating hundreds of highly optimized landing pages based on search data."
      },
      {
        "title": "AI Content Generation",
        "description": "Producing high-quality, undetectable, and helpful content optimized by natural language processing."
      },
      {
        "title": "Predictive Analytics",
        "description": "Using machine learning to predict which keywords will trend before your competitors find them."
      },
      {
        "title": "Semantic Entity Optimization",
        "description": "Structuring your content around 'entities' rather than keywords to perfectly match Google's Knowledge Graph."
      },
      {
        "title": "Automated Internal Linking",
        "description": "AI tools that automatically map and create the most powerful internal linking structures."
      },
      {
        "title": "Log File Analysis",
        "description": "Deep algorithmic analysis of how Googlebot crawls your site to identify and fix crawl budget issues."
      },
      {
        "title": "Intent Matching",
        "description": "Analyzing top-ranking SERPs to mathematically reverse-engineer exactly what Google wants to see."
      },
      {
        "title": "Continuous A/B Testing",
        "description": "Automated testing of meta tags and schema markup to continuously improve click-through rates."
      }
    ],
    "impacts": [
      {
        "title": "Unprecedented Speed",
        "description": "Achieve in weeks what traditional SEO campaigns take months to accomplish."
      },
      {
        "title": "Massive Scale",
        "description": "Target thousands of long-tail keywords simultaneously through programmatic page generation."
      },
      {
        "title": "Data over Guesswork",
        "description": "Every optimization is backed by mathematical analysis of the SERPs, not human intuition."
      },
      {
        "title": "Lower Cost Per Acquisition",
        "description": "AI efficiency allows us to do more with less, passing the ROI directly to your bottom line."
      },
      {
        "title": "Future-Proof Strategy",
        "description": "Align your website with the exact AI algorithms Google uses to evaluate content."
      }
    ],
    "processSteps": [
      {
        "title": "Data Scraping",
        "description": "Extracting massive amounts of data from your competitors and current search results."
      },
      {
        "title": "Machine Learning Analysis",
        "description": "Our AI tools identify content gaps, technical errors, and high-probability keyword opportunities."
      },
      {
        "title": "Programmatic Architecture",
        "description": "Designing a scalable site structure that can handle hundreds of dynamic landing pages."
      },
      {
        "title": "AI Content Generation",
        "description": "Drafting optimized content that is then rigorously reviewed and edited by human experts."
      },
      {
        "title": "Automated Deployment",
        "description": "Pushing optimizations, schema markup, and internal links live across the site."
      },
      {
        "title": "Algorithmic Refinement",
        "description": "Continuous monitoring and micro-adjustments based on real-time ranking data."
      }
    ]
  },
  {
    "slug": "google-ads",
    "shortName": "Google Ads",
    "categoryGroup": "Paid Media & Leads",
    "route": "/services/google-ads",
    "metaTitle": "Best Google Ads Agency in Hyderabad | IDM Smart Tech",
    "metaDescription": "Reach customers exactly when they are searching. Our Google Ads campaigns generate qualified leads, increase conversions, and maximize your advertising budget.",
    "heroTitle": "Reach customers exactly when they are searching.",
    "heroLead": "At IDM Smart Tech, we build high-performing Google Ads campaigns that generate qualified leads, increase conversions, and maximize your advertising budget. From strategy and keyword research to campaign management and optimization, our team focuses on measurable business growth.",
    "problemTitle": "Instant visibility on the world's largest search engine.",
    "problemParagraphs": [
      "Google Ads delivers instant visibility on Google Search, YouTube, Gmail, Maps, and the Display Network. Unlike long-term marketing channels, PPC enables businesses to reach ready-to-buy customers exactly when they are actively looking for your solutions.",
      "With Google Ads, you control your budget, measure every click, and scale your campaigns based on real-time performance. It is the most direct path to acquiring high-intent traffic and driving immediate business growth."
    ],
    "capabilities": [
      {
        "title": "Search Ads",
        "description": "Capture high-intent searches when potential customers are actively looking for your products or services."
      },
      {
        "title": "Display & YouTube",
        "description": "Build brand awareness and re-engage visitors with compelling visual ads across the Google Display Network and YouTube."
      },
      {
        "title": "Shopping Ads",
        "description": "Showcase your e-commerce products directly in search results with high-converting rich media listings."
      },
      {
        "title": "Performance Max",
        "description": "Leverage Google's machine learning to optimize bids and placements across all of Google's channels from a single campaign."
      },
      {
        "title": "App Campaigns",
        "description": "Drive app installs and in-app engagement across Search, Google Play, YouTube, and Discover."
      },
      {
        "title": "Keyword Research",
        "description": "Identify high-intent keywords, eliminate wasteful traffic with negative keywords, and organize ad groups for better Quality Scores."
      },
      {
        "title": "Advanced Optimization",
        "description": "Continuous bid adjustments, audience refinement, device optimization, and schedule optimization to achieve sustainable growth."
      },
      {
        "title": "Conversion Tracking",
        "description": "End-to-end tracking of calls, form submissions, and purchases to ensure transparent ROI reporting."
      }
    ],
    "impacts": [
      {
        "title": "Immediate Visibility",
        "description": "Skip the SEO wait time. Get your business on the first page of Google the moment your campaign goes live."
      },
      {
        "title": "Measurable ROI",
        "description": "Track exactly how many leads, calls, and sales your campaigns generate, calculating your precise cost per acquisition."
      },
      {
        "title": "Complete Budget Control",
        "description": "You decide exactly how much you want to spend per day, with the flexibility to scale up or pause at any time."
      },
      {
        "title": "Highly Qualified Leads",
        "description": "By targeting specific keywords and demographics, we ensure your budget is only spent on users likely to convert."
      },
      {
        "title": "Scalable Growth",
        "description": "Once we identify a profitable campaign structure, we can scale your budget to drive exponential revenue growth."
      }
    ],
    "processSteps": [
      {
        "title": "Strategy & Planning",
        "description": "Every campaign starts with business research, competitor analysis, and audience segmentation."
      },
      {
        "title": "Keyword & Copy",
        "description": "We conduct deep keyword planning and write compelling ad copy designed to maximize click-through rates."
      },
      {
        "title": "Tracking Setup",
        "description": "Implementing robust conversion tracking to measure form fills, calls, and sales accurately."
      },
      {
        "title": "Campaign Launch",
        "description": "Structuring ad groups for optimal Quality Score and launching your targeted ads across Google's networks."
      },
      {
        "title": "Continuous Optimization",
        "description": "Monitoring campaigns continuously through bid adjustments, audience refinement, and search term analysis."
      },
      {
        "title": "Reporting & Scaling",
        "description": "Providing transparent reporting and scaling successful campaigns using advanced smart bidding strategies."
      }
    ]
  },
  {
    "slug": "lead-generation",
    "shortName": "Lead Generation",
    "categoryGroup": "Paid Media & Leads",
    "route": "/services/lead-generation",
    "metaTitle": "Lead Generation Services | IDM Smart Tech",
    "metaDescription": "Generate high-quality leads that drive business growth. Our targeted digital marketing solutions connect you with high-intent customers ready to convert.",
    "heroTitle": "Stop Chasing, Start Attracting.",
    "heroLead": "At IDM Smart Tech, we help businesses generate high-quality leads through strategic digital marketing solutions. Connect with potential customers who are actively searching for your products or services.",
    "problemTitle": "Success comes from attracting the right audience.",
    "problemParagraphs": [
      "Growing a business requires more than simply increasing website traffic. It requires connecting with people who are genuinely interested in your products or services. Finding potential customers has become more competitive than ever, and many businesses waste budget on campaigns that generate clicks but fail to produce meaningful enquiries.",
      "At IDM Smart Tech, we bridge this gap. We develop customised lead generation strategies combining market research, audience analysis, paid advertising, SEO, and conversion-focused marketing to generate qualified leads that contribute to measurable business growth."
    ],
    "capabilities": [
      {
        "title": "Google Ads Campaigns",
        "description": "Reach customers exactly when they are searching. Strategically planned to generate high-intent leads and maximise ad budget."
      },
      {
        "title": "SEO Lead Generation",
        "description": "Build long-term online visibility and attract organic search customers to generate consistent business enquiries."
      },
      {
        "title": "Social Media Leads",
        "description": "Connect with your ideal audience through targeted Facebook and Instagram advertising and creative ad design."
      },
      {
        "title": "Local SEO & Maps",
        "description": "Increase visibility in Google Search and Google Maps. Improve local rankings and drive direction requests."
      },
      {
        "title": "Landing Page Design",
        "description": "Fast loading, mobile responsive, and user-friendly pages specifically designed to convert visitors into customers."
      },
      {
        "title": "Marketing Automation",
        "description": "Improve customer communication with instant WhatsApp responses, automated follow-ups, and CRM integration."
      },
      {
        "title": "Lead Nurturing",
        "description": "Workflows designed to guide prospects down the funnel and improve your overall lead conversion process."
      },
      {
        "title": "Performance Tracking",
        "description": "Transparent reporting and continuous optimisation based on data-driven campaign analytics."
      }
    ],
    "impacts": [
      {
        "title": "High-Intent Prospects",
        "description": "We bridge the gap by connecting your business with customers who are actively searching for your exact solutions."
      },
      {
        "title": "Maximised Marketing Budget",
        "description": "Stop spending on empty clicks. We optimise your investment to ensure you are paying for meaningful enquiries."
      },
      {
        "title": "Long-Term Digital Authority",
        "description": "Through sustained SEO and targeted campaigns, we build a predictable and scalable pipeline for your business."
      },
      {
        "title": "Data-Driven Decisions",
        "description": "Every campaign is continuously monitored and optimised to improve lead quality and increase conversion rates."
      },
      {
        "title": "Local & National Reach",
        "description": "Whether you want to reach local customers in Hyderabad or expand across India, our campaigns are tailored to scale."
      }
    ],
    "processSteps": [
      {
        "title": "Market & Audience Analysis",
        "description": "We research your target market, competitors, and audience behavior to build a precise strategy."
      },
      {
        "title": "Multi-Channel Strategy",
        "description": "Deploying the right mix of Google Ads, SEO, and Social Media tailored to your unique objectives."
      },
      {
        "title": "Conversion Optimisation",
        "description": "Designing high-converting landing pages and lead capture forms that turn traffic into enquiries."
      },
      {
        "title": "Campaign Launch",
        "description": "Executing targeted advertising and local search strategies to immediately start generating leads."
      },
      {
        "title": "Automation & Nurturing",
        "description": "Setting up WhatsApp and email automations to ensure no lead goes cold before your sales team reaches them."
      },
      {
        "title": "Continuous Optimisation",
        "description": "Refining targeting, ad copy, and landing pages based on real-time data to maximize your ROI."
      }
    ]
  },
  {
    "slug": "social-media-marketing",
    "shortName": "Social Media Marketing",
    "categoryGroup": "Paid Media & Leads",
    "route": "/services/social-media-marketing",
    "metaTitle": "Best Social Media Marketing Agency in Hyderabad | IDM Smart Tech",
    "metaDescription": "Build a loyal community and drive sales with the top social media marketing agency in Hyderabad. We manage Facebook, Instagram, LinkedIn, and more.",
    "heroTitle": "Turn Followers Into Brand Advocates & Customers.",
    "heroLead": "Build a magnetic brand presence on Facebook, Instagram, and LinkedIn. We create scroll-stopping content and targeted ad campaigns that drive engagement, trust, and revenue.",
    "problemTitle": "Your customers are scrolling. Are they seeing you?",
    "problemParagraphs": [
      "With billions of active users daily, social media is no longer just a place to share updates—it is the modern storefront for your business. If your brand isn't engaging audiences where they spend their time, your competitors certainly are.",
      "At IDM Smart Tech, we blend data-driven advertising with striking creative design. We don't just post for the sake of posting; we build strategic social funnels designed to increase brand loyalty and generate measurable sales."
    ],
    "capabilities": [
      {
        "title": "Meta Ads (Facebook & Instagram)",
        "description": "Highly targeted, full-funnel ad campaigns designed to generate leads and e-commerce sales."
      },
      {
        "title": "Content Strategy & Planning",
        "description": "A comprehensive content calendar balancing educational, promotional, and entertaining posts."
      },
      {
        "title": "Video & Reels Production",
        "description": "Short-form video content that leverages the algorithm to maximize organic reach and engagement."
      },
      {
        "title": "Community Management",
        "description": "Active monitoring, replying to comments, and engaging with your audience to build brand loyalty."
      },
      {
        "title": "LinkedIn B2B Marketing",
        "description": "Establishing thought leadership and generating high-ticket B2B leads through targeted networking."
      },
      {
        "title": "Influencer Collaborations",
        "description": "Partnering with relevant influencers to amplify your brand's reach to established audiences."
      },
      {
        "title": "Social Listening",
        "description": "Monitoring brand mentions and industry trends to keep your strategy relevant and proactive."
      },
      {
        "title": "Performance Analytics",
        "description": "Deep-dive reporting on follower growth, engagement rates, and ROI from social campaigns."
      }
    ],
    "impacts": [
      {
        "title": "Massive Brand Awareness",
        "description": "Put your brand in front of thousands of potential customers in your exact target demographic every single day."
      },
      {
        "title": "Direct Customer Feedback",
        "description": "Social media provides an instant feedback loop, allowing you to understand what your customers truly want."
      },
      {
        "title": "Improved Brand Loyalty",
        "description": "Consistent, authentic communication builds a community of loyal fans who prefer your brand over competitors."
      },
      {
        "title": "Higher Conversion Rates",
        "description": "Social proof (likes, comments, reviews) heavily influences purchasing decisions and increases overall conversions."
      },
      {
        "title": "Cost-Effective Advertising",
        "description": "Social media ads offer some of the lowest CPMs (cost per thousand impressions) of any advertising medium."
      }
    ],
    "processSteps": [
      {
        "title": "Brand Audit",
        "description": "Analyzing your current social presence, competitors, and target audience demographics."
      },
      {
        "title": "Strategy Development",
        "description": "Creating a comprehensive content pillars strategy, visual identity, and advertising plan."
      },
      {
        "title": "Content Creation",
        "description": "Our team designs graphics, shoots videos, and writes compelling captions tailored to each platform."
      },
      {
        "title": "Approval & Scheduling",
        "description": "You review the content calendar, and we schedule everything for optimal posting times."
      },
      {
        "title": "Community Engagement",
        "description": "We actively monitor comments, DMs, and mentions to foster community growth."
      },
      {
        "title": "Analytics & Scaling",
        "description": "Monthly reviews of engagement data and ad performance to refine and scale the strategy."
      }
    ]
  },
  {
    "slug": "social-media-management",
    "shortName": "Social Media Management",
    "categoryGroup": "Content & Social",
    "route": "/services/social-media-management",
    "metaTitle": "Expert Social Media Management Services | IDM Smart Tech",
    "metaDescription": "Grow your online presence with professional social media management. We handle content creation, community engagement, and brand building.",
    "heroTitle": "Your Brand, Consistently Brilliant.",
    "heroLead": "You don't have time to create posts, write captions, and respond to comments every single day. Let our team of social media experts take over your accounts and build a beautiful, engaged community while you focus on running your business.",
    "problemTitle": "Inconsistency is killing your brand's trust.",
    "problemParagraphs": [
      "When a potential customer looks you up on Instagram or Facebook and sees that you haven't posted in three months, they assume you're out of business. Social media requires daily dedication, creativity, and strategy.",
      "At IDM Smart Tech, we act as your in-house social team. We handle the entire process from ideation to graphic design, caption writing, hashtag research, and community management. We ensure your brand looks active, professional, and trustworthy every single day."
    ],
    "capabilities": [
      {
        "title": "Custom Content Creation",
        "description": "Eye-catching graphics and carousels designed strictly according to your brand guidelines."
      },
      {
        "title": "Caption & Copywriting",
        "description": "Engaging, brand-voice aligned captions designed to encourage saves, shares, and comments."
      },
      {
        "title": "Content Scheduling",
        "description": "Strategic publishing at the exact times when your specific audience is most active."
      },
      {
        "title": "Community Management",
        "description": "Prompt responses to comments, DMs, and mentions to foster a loyal online community."
      },
      {
        "title": "Reels & Short-Form Video",
        "description": "Editing and publishing trending video content to maximize algorithmic reach."
      },
      {
        "title": "Hashtag Strategy",
        "description": "Researching the optimal mix of broad, niche, and local hashtags to increase organic discoverability."
      },
      {
        "title": "Profile Optimization",
        "description": "Ensuring your bios, highlight covers, and links are perfectly optimized for conversions."
      },
      {
        "title": "Monthly Analytics",
        "description": "Detailed reports on follower growth, profile visits, and top-performing content."
      }
    ],
    "impacts": [
      {
        "title": "Save Massive Time",
        "description": "Free up dozens of hours every month by handing off content creation and posting to experts."
      },
      {
        "title": "Build Brand Authority",
        "description": "A beautifully curated feed establishes your business as a premium, trustworthy option in your industry."
      },
      {
        "title": "Stay Top of Mind",
        "description": "Consistent daily posting ensures your brand is the first one customers think of when they are ready to buy."
      },
      {
        "title": "Professional Aesthetics",
        "description": "Say goodbye to amateur, pixelated graphics. Your feed will look like it belongs to a Fortune 500 company."
      },
      {
        "title": "Foster Customer Loyalty",
        "description": "Active community management makes your customers feel heard, valued, and loyal to your brand."
      }
    ],
    "processSteps": [
      {
        "title": "Onboarding & Audit",
        "description": "We learn your brand voice, visual identity, and audit your current social profiles."
      },
      {
        "title": "Strategy & Planning",
        "description": "Developing content pillars and establishing the monthly posting schedule."
      },
      {
        "title": "Content Creation",
        "description": "Our designers and copywriters create a batch of high-quality posts and graphics."
      },
      {
        "title": "Client Approval",
        "description": "You review the content calendar via our portal and approve or request revisions."
      },
      {
        "title": "Publishing & Engagement",
        "description": "We schedule the approved posts and actively engage with your community daily."
      },
      {
        "title": "Reporting",
        "description": "We provide a comprehensive monthly report detailing growth and engagement metrics."
      }
    ]
  },
  {
    "slug": "content-marketing",
    "shortName": "Content Marketing",
    "categoryGroup": "Content & Social",
    "route": "/services/content-marketing",
    "metaTitle": "B2B & B2C Content Marketing Services | IDM Smart Tech",
    "metaDescription": "Build authority and drive organic traffic with high-quality, SEO-optimized content marketing services. We create blogs, whitepapers, and videos that convert.",
    "heroTitle": "Words That Rank. Content That Converts.",
    "heroLead": "Great design catches the eye, but compelling content closes the sale. We produce authoritative, SEO-optimized content that positions your brand as an industry leader and drives compounding organic traffic over time.",
    "problemTitle": "Your customers are researching before they buy.",
    "problemParagraphs": [
      "Over 70% of B2B buyers fully consume at least three pieces of content before ever speaking to a salesperson. If you aren't providing the answers they are searching for, your competitors are.",
      "At IDM Smart Tech, we don't just write fluff to fill pages. Our content marketing strategy is rooted in deep SEO research and psychological copywriting. We build comprehensive content silos that educate your audience, build massive trust, and gently guide them toward a purchasing decision."
    ],
    "capabilities": [
      {
        "title": "SEO Blog Writing",
        "description": "Long-form, deeply researched articles designed to rank on the first page of Google for high-intent keywords."
      },
      {
        "title": "Whitepapers & E-Books",
        "description": "Authoritative lead magnets used to capture high-quality email addresses and B2B leads."
      },
      {
        "title": "Website Copywriting",
        "description": "Persuasive, conversion-focused copy for your home page, service pages, and landing pages."
      },
      {
        "title": "Video Scripting",
        "description": "Engaging scripts for YouTube, TikTok, or corporate explainer videos that hold viewer retention."
      },
      {
        "title": "Infographics & Visuals",
        "description": "Breaking down complex data into highly shareable, visually stunning infographic designs."
      },
      {
        "title": "Content Auditing",
        "description": "Analyzing your existing content to find decay, fix SEO issues, and consolidate competing pages."
      },
      {
        "title": "Topic Clustering",
        "description": "Organizing your content into strategic pillars to build massive topical authority in Google's eyes."
      },
      {
        "title": "Performance Tracking",
        "description": "Measuring exactly which pieces of content are driving the most qualified leads and revenue."
      }
    ],
    "impacts": [
      {
        "title": "Compounding Traffic",
        "description": "A great piece of SEO content will continue driving free, highly-qualified traffic for years after it is published."
      },
      {
        "title": "Industry Authority",
        "description": "Consistently publishing high-quality insights establishes you as the undeniable expert in your field."
      },
      {
        "title": "Higher Conversion Rates",
        "description": "Educated buyers close faster. Content answers their objections before they even get on a sales call."
      },
      {
        "title": "Lower Cost Per Lead",
        "description": "Inbound content marketing generates leads at a significantly lower cost than traditional outbound ads."
      },
      {
        "title": "Better Customer Retention",
        "description": "Educational post-purchase content ensures your customers get the most out of your product, increasing LTV."
      }
    ],
    "processSteps": [
      {
        "title": "Strategy & Keyword Research",
        "description": "Identifying the questions your ideal customers are asking Google."
      },
      {
        "title": "Content Mapping",
        "description": "Designing a topic cluster strategy to build topical authority and internal links."
      },
      {
        "title": "Outlining & Research",
        "description": "Deep diving into the subject matter and interviewing your internal experts."
      },
      {
        "title": "Drafting & SEO Optimization",
        "description": "Writing the content while seamlessly weaving in primary and secondary keywords."
      },
      {
        "title": "Review & Refinement",
        "description": "You review the drafts to ensure absolute factual accuracy and brand alignment."
      },
      {
        "title": "Publishing & Distribution",
        "description": "Pushing the content live and distributing it via email and social channels."
      }
    ]
  },
  {
    "slug": "email-marketing",
    "shortName": "Email Marketing",
    "categoryGroup": "Content & Social",
    "route": "/services/email-marketing",
    "metaTitle": "Email Marketing Services & Automation | IDM Smart Tech",
    "metaDescription": "Generate massive ROI from your existing audience with our email marketing and automation services. We design, write, and manage high-converting campaigns.",
    "heroTitle": "The Highest ROI Channel in Digital Marketing.",
    "heroLead": "Stop renting your audience from social media platforms. Own your traffic. We build high-converting email marketing campaigns and automated flows that turn your subscribers into repeat customers on autopilot.",
    "problemTitle": "Your email list is your most valuable digital asset.",
    "problemParagraphs": [
      "Social media algorithms change daily, and ad costs continue to rise. But your email list belongs entirely to you. It is the only channel where you have a direct line to your customers without paying a middleman.",
      "At IDM Smart Tech, we don't just send out boring weekly newsletters. We architect advanced behavioral automation flows (like abandoned cart, welcome series, and post-purchase upsells) that generate revenue while you sleep."
    ],
    "capabilities": [
      {
        "title": "Automated Email Flows",
        "description": "Setting up 'set-it-and-forget-it' automations like Welcome Series, Abandoned Cart, and Win-Back campaigns."
      },
      {
        "title": "Campaign Management",
        "description": "Designing and sending beautiful, engaging weekly newsletters and promotional broadcasts."
      },
      {
        "title": "List Segmentation",
        "description": "Dividing your audience based on their buying behavior to send highly personalized, relevant offers."
      },
      {
        "title": "Copywriting & Design",
        "description": "Writing punchy subject lines and designing custom email templates that perfectly match your brand."
      },
      {
        "title": "Deliverability Optimization",
        "description": "Ensuring your emails actually land in the Primary Inbox, avoiding the dreaded Spam or Promotions folders."
      },
      {
        "title": "A/B Split Testing",
        "description": "Continuously testing subject lines, send times, and button colors to maximize open and click rates."
      },
      {
        "title": "Platform Migration",
        "description": "Seamlessly migrating your list from Mailchimp to advanced platforms like Klaviyo or ActiveCampaign."
      },
      {
        "title": "Advanced Analytics",
        "description": "Detailed tracking of open rates, click-through rates, and exact revenue generated per email sent."
      }
    ],
    "impacts": [
      {
        "title": "Unbeatable ROI",
        "description": "Email marketing consistently delivers the highest ROI of any marketing channel, averaging $42 for every $1 spent."
      },
      {
        "title": "Automated Revenue",
        "description": "Once we build your core automation flows, they run 24/7, generating sales without any ongoing effort."
      },
      {
        "title": "Customer Retention",
        "description": "It is 5x cheaper to retain an existing customer than acquire a new one. Email keeps your brand top-of-mind."
      },
      {
        "title": "First-Party Data",
        "description": "Protect your business from algorithm changes by owning the direct contact information of your audience."
      },
      {
        "title": "Highly Personalized",
        "description": "Unlike social media, you can send tailored messages to specific individuals based on their past purchase history."
      }
    ],
    "processSteps": [
      {
        "title": "List & Tech Audit",
        "description": "Reviewing your current platform, list health, and deliverability status."
      },
      {
        "title": "Strategy & Strategy Mapping",
        "description": "Planning the core automation flows and mapping out a monthly campaign calendar."
      },
      {
        "title": "Flow Development",
        "description": "Writing, designing, and building the automated sequences (Welcome, Cart, Win-back)."
      },
      {
        "title": "List Cleaning",
        "description": "Scrubbing your list of inactive or fake emails to protect your sender reputation."
      },
      {
        "title": "Campaign Execution",
        "description": "Designing and sending out your regular weekly or bi-weekly broadcast emails."
      },
      {
        "title": "Analyze & Optimize",
        "description": "Reviewing open rates and revenue data to refine subject lines and content strategy."
      }
    ]
  },
  {
    "slug": "web-development",
    "shortName": "Web Design & Development",
    "categoryGroup": "Web, Apps & AI",
    "route": "/services/web-development",
    "metaTitle": "Web Design & Custom Development Services | IDM Smart Tech",
    "metaDescription": "Fast, conversion-focused websites built with Next.js, React, WordPress, or Shopify — engineered for core web vitals, SEO architecture, and measurable lead capture.",
    "heroTitle": "Websites Built to Convert Traffic Into Revenue.",
    "heroLead": "Fast, high-converting websites tailored for your growth goals — spanning custom React & Next.js apps, Shopify storefronts, and scalable WordPress platforms.",
    "problemTitle": "A slow or unclear website leaks half your ad and SEO budget.",
    "problemParagraphs": [
      "Sending paid clicks or organic search traffic to sluggish, generic pages destroys return on ad spend. Visitors decide within seconds whether your business looks credible enough to contact.",
      "At IDM Smart Tech, we design and engineer fast, mobile-first websites with semantic SEO foundations, crisp messaging hierarchy, and frictionless WhatsApp and form lead routing built directly into every page."
    ],
    "capabilities": [
      {
        "title": "Custom React & Next.js Builds",
        "description": "Sub-second interactive web applications built cleanly with modern TypeScript architectures."
      },
      {
        "title": "WordPress & Headless CMS",
        "description": "Flexible editorial websites empowering your team to launch landing pages in minutes."
      },
      {
        "title": "Shopify & WooCommerce Stores",
        "description": "Conversion-optimized product catalogues, checkout flows, and Razorpay/UPI readiness."
      },
      {
        "title": "UI/UX & Brand Systems",
        "description": "Intentional typography, mobile navigation ergonomics, and cohesive visual identity."
      },
      {
        "title": "Core Web Vitals Speed",
        "description": "Clean code-splitting, optimized media delivery, and green Lighthouse metrics."
      },
      {
        "title": "On-Page Technical SEO",
        "description": "Semantic heading hierarchy, JSON-LD schema markup, and clean crawlable URLs from launch."
      },
      {
        "title": "WhatsApp & CRM Integrations",
        "description": "Instant lead notifications pushing every form submission into your sales pipeline."
      },
      {
        "title": "Security & SSL Hardening",
        "description": "Reliable hosting setups, uptime monitoring, and ongoing maintenance support."
      }
    ],
    "impacts": [
      {
        "title": "Higher Lead Conversion",
        "description": "Turn more existing website visitors into phone calls, booked audits, and WhatsApp chats."
      },
      {
        "title": "Sub-Second Load Times",
        "description": "Eliminate bounce-rate losses across 4G/5G mobile connections in India and abroad."
      },
      {
        "title": "Search-Ready Foundation",
        "description": "Launch with clean technical structure so SEO campaigns rank faster."
      },
      {
        "title": "Full Source Ownership",
        "description": "Clean maintainable repositories with zero proprietary lock-in fees."
      },
      {
        "title": "Lower Paid Ad CPA",
        "description": "Better Quality Scores and post-click landing relevance cut Google & Meta acquisition costs."
      }
    ],
    "processSteps": [
      {
        "title": "Funnel & UX Discovery",
        "description": "Map buyer intent, core conversion paths, and competitive benchmarks."
      },
      {
        "title": "Wireframing & Copy",
        "description": "Draft scannable messaging and structural wireframes prior to visual polish."
      },
      {
        "title": "Visual UI System",
        "description": "Craft responsive layouts aligned cleanly to your brand logo and typography."
      },
      {
        "title": "Frontend & CMS Code",
        "description": "Build fast, accessible components integrated with forms, analytics, and CMS."
      },
      {
        "title": "QA & Core Web Vitals",
        "description": "Audit mobile breakpoints, keyboard access, speed budgets, and tracking events."
      },
      {
        "title": "Launch & Optimization",
        "description": "Deploy cleanly to production with post-launch heatmap and funnel monitoring."
      }
    ]
  },
  {
    "slug": "mobile-apps",
    "shortName": "Mobile App Development",
    "categoryGroup": "Web, Apps & AI",
    "route": "/services/mobile-apps",
    "metaTitle": "iOS, Android & Flutter Mobile App Development | IDM Smart Tech",
    "metaDescription": "Native-feeling iOS and Android apps built with Flutter & React Native — engineered for speed, push engagement, and real business operations.",
    "heroTitle": "iOS & Android Apps Users Actually Love Opening.",
    "heroLead": "Cross-platform Flutter and React Native mobile applications engineered for silky 60fps performance, intuitive flows, and real customer retention.",
    "problemTitle": "Clunky mobile experiences stall customer adoption and repeat orders.",
    "problemParagraphs": [
      "Building separate legacy codebases for iOS and Android doubles cost and delays releases. Worse, buggy third-party wrappers drive 1-star store reviews and instant uninstalls.",
      "Our in-house mobile engineers ship unified Flutter and React Native applications backed by Firebase or scalable APIs — delivering native polish from single clean codebases."
    ],
    "capabilities": [
      {
        "title": "Flutter Cross-Platform",
        "description": "Single unified codebase shipping simultaneously to Apple App Store and Google Play."
      },
      {
        "title": "React Native Engineering",
        "description": "Tightly integrated mobile interfaces sharing domain logic with modern web stacks."
      },
      {
        "title": "Mobile UI/UX Prototyping",
        "description": "Thumb-friendly gestures, clear onboarding, and platform-native interaction feel."
      },
      {
        "title": "Push & Deep-Link Flows",
        "description": "Automated retention triggers bringing users straight back to active carts or bookings."
      },
      {
        "title": "Payments & Subscriptions",
        "description": "Seamless Razorpay, UPI, Stripe, and in-app purchase integrations."
      },
      {
        "title": "Offline-First Sync",
        "description": "Reliable local caching for field-service, healthcare, and logistics teams."
      },
      {
        "title": "Analytics & Crash Tracking",
        "description": "Real-time event instrumentation capturing cohort retention and session stability."
      },
      {
        "title": "App Store Submission",
        "description": "End-to-end compliance screenshots, Play Store console setup, and release management."
      }
    ],
    "impacts": [
      {
        "title": "2x Faster Time-to-Market",
        "description": "Ship Android & iOS simultaneously without maintaining duplicate engineering teams."
      },
      {
        "title": "High Store Ratings",
        "description": "Smooth transitions and reliable releases earn consistent 4.8+ user reviews."
      },
      {
        "title": "Direct Customer Channel",
        "description": "Engage repeat buyers anytime via push notifications with zero paid ad click tax."
      },
      {
        "title": "99.9% Crash-Free Stability",
        "description": "Structured automated testing and disciplined state management keep sessions solid."
      },
      {
        "title": "Scalable Cloud Backend",
        "description": "Built cleanly on modular APIs ready to grow from hundreds to 100k+ installs."
      }
    ],
    "processSteps": [
      {
        "title": "Product Scope & Flows",
        "description": "Define MVP feature boundaries, user roles, and monetization logic."
      },
      {
        "title": "Interactive Prototype",
        "description": "Validate navigation flows on mobile viewports before writing app code."
      },
      {
        "title": "API & Auth Architecture",
        "description": "Architect fast cloud endpoints, OTP/OAuth logins, and secure storage."
      },
      {
        "title": "App Sprint Builds",
        "description": "Weekly TestFlight and APK builds so your stakeholders test real progress."
      },
      {
        "title": "Device & Edge QA",
        "description": "Verify battery, network loss, responsiveness, and payment sandboxes."
      },
      {
        "title": "Store Launch & Telemetry",
        "description": "Publish smoothly to Play Store & App Store with live retention tracking."
      }
    ]
  },
  {
    "slug": "software-crm-erp",
    "shortName": "Software · CRM · ERP",
    "categoryGroup": "Web, Apps & AI",
    "route": "/services/software-crm-erp",
    "metaTitle": "Custom Software, CRM & ERP Engineering | IDM Smart Tech",
    "metaDescription": "Replace brittle spreadsheets and disconnected legacy tools with tailored CRM, ERP, inventory, and operations software built around your exact business.",
    "heroTitle": "Custom CRM & ERP Built Around Your Exact Operations.",
    "heroLead": "Replace fragile spreadsheets and rigid off-the-shelf SaaS subscriptions with fast, unified internal platforms tailored to your workflows.",
    "problemTitle": "Off-the-shelf software forces your team into messy workarounds.",
    "problemParagraphs": [
      "Paying rising per-seat SaaS fees for tools your staff only uses 20% of creates siloed spreadsheets, duplicate data entry, and zero live operational visibility.",
      "IDM Smart Tech architects custom React, Node.js, and cloud-backed ERP/CRM portals across multi-unit factories, clinics, real estate sales desks, and service operations."
    ],
    "capabilities": [
      {
        "title": "Custom Lead & Sales CRM",
        "description": "Capture web, Google Ads, Meta, and WhatsApp leads into one stage-tracked pipeline."
      },
      {
        "title": "Multi-Unit Inventory & ERP",
        "description": "Real-time stock movement, procurement alerts, and dispatch logs across branches."
      },
      {
        "title": "Role-Based Access Portals",
        "description": "Granular permissions tailored for founders, branch managers, finance, and field staff."
      },
      {
        "title": "Automated GST Invoicing",
        "description": "Clean billing workflows, payment status reminders, and downloadable reports."
      },
      {
        "title": "Executive KPI Dashboards",
        "description": "Real-time visibility into team conversion, unit margins, and SLA adherence."
      },
      {
        "title": "API & Legacy Data Bridges",
        "description": "Clean migrations from Excel sheets, Tally exports, or legacy SQL tools."
      },
      {
        "title": "WhatsApp Status Webhooks",
        "description": "Automated order updates, technician arrival alerts, and follow-up nudges."
      },
      {
        "title": "Dedicated Cloud Deployment",
        "description": "Automated backups, audit logs, and fast cloud hosting with full code ownership."
      }
    ],
    "impacts": [
      {
        "title": "Hours Saved Daily",
        "description": "Eliminate manual end-of-day Excel compilation across departments and factories."
      },
      {
        "title": "Zero Per-Seat Creep",
        "description": "Add 50+ staff members without watching monthly SaaS licensing bills balloon."
      },
      {
        "title": "Rapid Team Adoption",
        "description": "Intuitive UI mirroring your real terminology cuts staff onboarding from months to days."
      },
      {
        "title": "Single Operational Truth",
        "description": "Founders track inventory, pipeline, and receivables from one verified live view."
      },
      {
        "title": "Higher Lead Closure",
        "description": "Automated follow-up tasks ensure zero qualified enquiries fall through the cracks."
      }
    ],
    "processSteps": [
      {
        "title": "Operations Audit",
        "description": "Shadow existing spreadsheets, manual handoffs, and branch reporting bottlenecks."
      },
      {
        "title": "Database & Schema Design",
        "description": "Model clean entity relationships, audit trails, and role permissions."
      },
      {
        "title": "Core Module Sprints",
        "description": "Deliver usable modules iteratively starting with highest-pain workflows."
      },
      {
        "title": "Spreadsheet Migration",
        "description": "Cleanse, validate, and import historical client and inventory records safely."
      },
      {
        "title": "Staff Training & UAT",
        "description": "Onboard operators hands-on and tune edge cases from real daily usage."
      },
      {
        "title": "Full Rollout & Support",
        "description": "Retire legacy tools cleanly with ongoing SLA support and feature iterations."
      }
    ]
  },
  {
    "slug": "ai-automation",
    "shortName": "AI & Automation",
    "categoryGroup": "Web, Apps & AI",
    "route": "/services/ai-automation",
    "metaTitle": "Business AI Chatbots & WhatsApp Workflow Automation | IDM Smart Tech",
    "metaDescription": "Deploy 24/7 WhatsApp AI concierges, instant CRM lead routing, and automated multi-app workflows that qualify leads while you sleep.",
    "heroTitle": "Turn Repetitive Enquiries Into 24/7 Automated Pipelines.",
    "heroLead": "Practical AI chatbots, official WhatsApp lead flows, and backend CRM automations that answer prospects in seconds and free your human team for closing deals.",
    "problemTitle": "Slow manual follow-up loses hot inbound leads in five minutes.",
    "problemParagraphs": [
      "When prospects enquire via Google Ads, Instagram, or Google Maps after 7 PM, waiting until next morning means they have already booked your fastest competitor.",
      "We ship grounded, policy-safe AI agents and workflow automations connecting WhatsApp Business API, web forms, calendars, and CRMs cleanly."
    ],
    "capabilities": [
      {
        "title": "WhatsApp AI Lead Qualification",
        "description": "Instant conversational routing capturing budget, location, and intent 24/7."
      },
      {
        "title": "Instant Multi-Channel Alerts",
        "description": "Sub-second sales notifications routing hot leads straight to assigned closers."
      },
      {
        "title": "Automated Appointment Booking",
        "description": "Sync availability windows directly with Google Calendar & confirmation reminders."
      },
      {
        "title": "Google Review Velocity Flows",
        "description": "Polite automated post-visit prompts lifting verified 5-star review volume safely."
      },
      {
        "title": "Custom Knowledge Assistants",
        "description": "Support agents trained strictly on your verified services, pricing, and policies."
      },
      {
        "title": "CRM & Webhook Bridges",
        "description": "Eliminate manual copy-pasting between ad lead forms, sheets, and internal tools."
      },
      {
        "title": "Automated Executive Digests",
        "description": "Scheduled weekly KPI summaries delivered straight to founder WhatsApp or email."
      },
      {
        "title": "AI-Assisted Content Pipelines",
        "description": "Human-reviewed research, SEO brief outlines, and social draft workflows."
      }
    ],
    "impacts": [
      {
        "title": "Sub-30s Lead Response",
        "description": "Engage every single inbound prospect immediately day or night."
      },
      {
        "title": "Higher Show-Up Rates",
        "description": "Automated WhatsApp confirmations slash consultation no-shows dramatically."
      },
      {
        "title": "Reclaimed Team Capacity",
        "description": "Save 15+ staff hours weekly wasted on repetitive scheduling and FAQ replies."
      },
      {
        "title": "Consistent Review Velocity",
        "description": "Build durable Google Maps prominence effortlessly after every happy customer."
      },
      {
        "title": "Zero Missed Enquiries",
        "description": "Every click from Ads, GMB, and Website lands cleanly tracked inside one system."
      }
    ],
    "processSteps": [
      {
        "title": "Bottleneck Mapping",
        "description": "Identify manual follow-ups, slow response leaks, and repetitive admin tasks."
      },
      {
        "title": "Conversation Architecture",
        "description": "Script crisp natural flows matching your brand voice with strict guardrails."
      },
      {
        "title": "API & Webhook Integration",
        "description": "Connect WhatsApp Business, CRM endpoints, ad webhooks, and calendars."
      },
      {
        "title": "Sandbox Stress Testing",
        "description": "Test edge inputs, fallback human handoffs, and opt-out compliance."
      },
      {
        "title": "Controlled Activation",
        "description": "Launch live routing with founder notifications and real-time transcript checks."
      },
      {
        "title": "Conversion Tuning",
        "description": "Refine response prompts based on actual prospect reply conversion rates."
      }
    ]
  }
];

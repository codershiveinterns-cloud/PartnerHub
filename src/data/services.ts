import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ClipboardCheck,
  FileText,
  KeyRound,
  Link2,
  MapPin,
  PenLine,
  Share2,
  ShoppingCart,
  Wrench,
} from "lucide-react";

export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  /** Shown in cards and menus. */
  short: string;
  /** Meta description, ~150 characters. */
  metaDescription: string;
  headline: string;
  intro: string;
  icon: LucideIcon;
  deliverables: string[];
  approach: { title: string; text: string }[];
  idealFor: string[];
  faqs: ServiceFaq[];
};

export const services: Service[] = [
  {
    slug: "technical-seo",
    name: "Technical SEO",
    short: "Crawlability, indexation, site speed and structured data fixed at the source.",
    metaDescription:
      "Technical SEO services covering crawlability, indexation, Core Web Vitals, site architecture and structured data, with fixes prioritised by impact.",
    headline: "A site search engines can crawl, render and trust",
    intro:
      "Great content cannot rank if search engines struggle to reach it. We review how your site is crawled, rendered and indexed, then hand your developers a prioritised list of fixes with clear acceptance criteria.",
    icon: Wrench,
    deliverables: [
      "Crawl and indexation review (robots rules, sitemaps, canonicals, status codes)",
      "Core Web Vitals and page-speed diagnostics with developer-ready tickets",
      "JavaScript rendering checks for frameworks and single-page apps",
      "Site architecture and internal-linking recommendations",
      "Structured data validation and implementation guidance",
      "Migration and redesign SEO safeguards",
    ],
    approach: [
      { title: "Crawl", text: "We crawl the site the way a search engine would and compare it with your server logs and index coverage where access is provided." },
      { title: "Diagnose", text: "Every issue is tied to the URLs it affects and ranked by likely impact and effort." },
      { title: "Ticket", text: "Fixes are written as clear tickets your developers can pick up without SEO jargon." },
      { title: "Verify", text: "After release, we re-test each fix and confirm search engines have picked it up." },
    ],
    idealFor: ["Large or fast-growing websites", "Sites planning a migration or redesign", "JavaScript-heavy builds"],
    faqs: [
      { question: "Do you need access to our code?", answer: "No. Read access to Google Search Console, analytics and ideally server logs is enough. We write recommendations; your team or ours implements them." },
      { question: "Can you work with our developers?", answer: "Yes. We prefer it. We join sprint planning when useful and write tickets in the format your team already uses." },
    ],
  },
  {
    slug: "on-page-seo",
    name: "On-Page SEO",
    short: "Titles, headings, copy and internal links aligned with what searchers need.",
    metaDescription:
      "On-page SEO services that align titles, headings, content and internal links with search intent so every important page has a clear purpose.",
    headline: "Pages that answer the search, not just mention the keyword",
    intro:
      "On-page SEO is about clarity: one page, one purpose, matched to what the searcher actually wants. We optimise your priority pages so both people and search engines understand them immediately.",
    icon: FileText,
    deliverables: [
      "Search-intent mapping for priority pages",
      "Title tag, meta description and heading recommendations",
      "Content gap and readability improvements",
      "Internal-link plan with suggested anchor text",
      "Image alt text and media optimisation",
      "Keyword cannibalisation review",
    ],
    approach: [
      { title: "Map", text: "Each priority page is assigned a primary topic and intent so pages stop competing with each other." },
      { title: "Compare", text: "We review what currently ranks for those searches to understand the format and depth users expect." },
      { title: "Optimise", text: "We supply page-by-page edits, or implement them directly in your CMS if you prefer." },
      { title: "Measure", text: "Changes are logged with dates so their effect can be tracked fairly in Search Console." },
    ],
    idealFor: ["Service businesses with key landing pages", "Sites with good content that underperforms", "Teams that want a repeatable checklist"],
    faqs: [
      { question: "Will you rewrite our content?", answer: "Only where it helps. Often small changes to structure, headings and internal links matter more than a full rewrite." },
      { question: "Can you edit pages directly in our CMS?", answer: "Yes, with editor access. Every change is logged so you can review or roll it back." },
    ],
  },
  {
    slug: "link-building",
    name: "Link Building",
    short: "Earned, relevant links through outreach and genuinely useful assets.",
    metaDescription:
      "Ethical link building services: relevance-first outreach, linkable content and digital PR. No private blog networks, link farms or paid link schemes.",
    headline: "Links that a real editor would choose to give",
    intro:
      "We build links the slow, durable way: by creating things worth referencing and pitching them to relevant publications. We do not buy links, rent networks or use automated outreach at scale.",
    icon: Link2,
    deliverables: [
      "Backlink profile review and competitor link-gap analysis",
      "Prospect lists vetted for relevance and editorial quality",
      "Linkable asset ideas (guides, tools, original data you own)",
      "Personalised outreach campaigns",
      "Unlinked brand mention reclamation",
      "Transparent link log with every placement",
    ],
    approach: [
      { title: "Audit", text: "We review your existing links and identify where competitors earn theirs." },
      { title: "Create", text: "We help you develop assets that give publishers a real reason to link." },
      { title: "Reach out", text: "Outreach is written by people, for specific editors, about specific stories." },
      { title: "Report", text: "Every link secured is logged with its URL, date and context. No secret lists." },
    ],
    idealFor: ["Brands with strong expertise but low visibility", "Sites recovering from low-quality link history", "Businesses with original data or insights"],
    faqs: [
      { question: "Can you guarantee a number of links per month?", answer: "No, and be wary of anyone who does. Earned links depend on editors. We commit to activity and transparency, not fixed link counts." },
      { question: "Do you buy links?", answer: "No. Paid links that pass ranking signals violate search engine guidelines and put your site at risk." },
    ],
  },
  {
    slug: "seo-audits",
    name: "SEO Audits",
    short: "A complete, prioritised health check of your site’s search performance.",
    metaDescription:
      "Comprehensive SEO audits covering technical health, content, links and analytics, delivered as a prioritised action plan rather than a raw tool export.",
    headline: "A clear diagnosis, ranked by what matters most",
    intro:
      "Automated tools produce long lists of warnings. Our audits are reviewed by a person, explained in plain language and ranked so you know exactly what to fix first and why.",
    icon: ClipboardCheck,
    deliverables: [
      "Technical health review",
      "Content quality and intent alignment review",
      "Backlink profile assessment",
      "Analytics and tracking sanity check",
      "Prioritised action plan (impact × effort)",
      "Walkthrough call to discuss findings",
    ],
    approach: [
      { title: "Scope", text: "We agree which sections, markets and goals the audit should focus on." },
      { title: "Investigate", text: "We combine crawl data, Search Console, analytics and manual review." },
      { title: "Prioritise", text: "Findings are grouped into quick wins, foundational fixes and longer-term projects." },
      { title: "Hand over", text: "You receive the report and a recorded walkthrough so the whole team is aligned." },
    ],
    idealFor: ["Businesses starting with SEO", "Teams inheriting a site", "Before choosing an ongoing SEO partner"],
    faqs: [
      { question: "Is the audit useful if we don’t hire you afterwards?", answer: "Yes. It is written so any competent developer or marketer can act on it." },
      { question: "How long does an audit take?", answer: "Timelines depend on site size and access. We confirm a delivery date before starting." },
    ],
  },
  {
    slug: "off-page-seo",
    name: "Off-Page SEO",
    short: "Brand signals, mentions and reputation that build authority beyond your site.",
    metaDescription:
      "Off-page SEO services that strengthen brand authority through digital PR, mentions, partnerships, reviews strategy and consistent citations.",
    headline: "Authority is built where your customers already are",
    intro:
      "Search engines look beyond your website to judge how trusted your brand is. We help you earn mentions, coverage and positive signals across the wider web, without shortcuts.",
    icon: Share2,
    deliverables: [
      "Brand mention and sentiment overview",
      "Digital PR angles and pitching",
      "Partnership and community opportunities",
      "Review-generation process guidance (no incentivised or fake reviews)",
      "Profile consistency across key platforms",
      "Monthly off-page activity summary",
    ],
    approach: [
      { title: "Listen", text: "We map where your brand and competitors are discussed online." },
      { title: "Plan", text: "We pick the channels and stories most relevant to your audience." },
      { title: "Engage", text: "We pitch, partner and participate on your behalf with your approval." },
      { title: "Track", text: "Mentions and placements are logged so progress is visible." },
    ],
    idealFor: ["Brands entering competitive markets", "Companies with newsworthy expertise", "Businesses with thin online presence"],
    faqs: [
      { question: "How is this different from link building?", answer: "Link building focuses on links. Off-page SEO also covers unlinked mentions, reviews, profiles and broader brand reputation." },
      { question: "Will you post reviews for us?", answer: "Never. We help you design an honest process for asking real customers for feedback." },
    ],
  },
  {
    slug: "local-seo",
    name: "Local SEO",
    short: "Get found in map results and “near me” searches in the areas you serve.",
    metaDescription:
      "Local SEO services for businesses serving specific areas: Google Business Profile optimisation, citations, location pages and local content.",
    headline: "Be the obvious choice when people search nearby",
    intro:
      "For businesses that serve customers in specific places, local search is often the most valuable channel. We optimise your business profile, location pages and local signals so you show up where it counts.",
    icon: MapPin,
    deliverables: [
      "Google Business Profile optimisation and posting plan",
      "Name, address and phone (NAP) consistency audit",
      "Citation clean-up and building on relevant directories",
      "Location and service-area page strategy",
      "Local structured data",
      "Review response guidelines",
    ],
    approach: [
      { title: "Verify", text: "We check every listing for accuracy, duplicates and suspensions." },
      { title: "Align", text: "Your website, profiles and directories are made consistent." },
      { title: "Localise", text: "We build or improve pages that genuinely serve each location." },
      { title: "Maintain", text: "Ongoing posting, Q&A and review management keep profiles active." },
    ],
    idealFor: ["Single and multi-location businesses", "Service-area businesses", "Clinics, trades, hospitality and retail"],
    faqs: [
      { question: "We don’t have a storefront. Can we still rank locally?", answer: "Yes. Service-area businesses can appear in local results when set up correctly." },
      { question: "Do you create location pages for towns we don’t serve?", answer: "No. Doorway pages for areas you don’t serve mislead users and can hurt rankings." },
    ],
  },
  {
    slug: "ecommerce-seo",
    name: "E-commerce SEO",
    short: "Category, product and faceted-navigation SEO for online stores.",
    metaDescription:
      "E-commerce SEO for Shopify, WooCommerce and custom stores: category optimisation, product pages, faceted navigation, product schema and site structure.",
    headline: "Help shoppers find your products before they find a marketplace",
    intro:
      "Online stores have unique SEO challenges: thousands of similar URLs, filters, out-of-stock products and thin descriptions. We structure your catalogue so the right pages rank for the right shopping searches.",
    icon: ShoppingCart,
    deliverables: [
      "Category and collection page optimisation",
      "Product page templates and description guidelines",
      "Faceted navigation and filter indexation rules",
      "Product, offer and breadcrumb structured data",
      "Out-of-stock and discontinued product handling",
      "Platform-specific fixes (Shopify, WooCommerce, headless)",
    ],
    approach: [
      { title: "Structure", text: "We map your catalogue to the way customers actually search." },
      { title: "Control", text: "Index rules keep filters and duplicates from diluting your important pages." },
      { title: "Enrich", text: "Templates and schema make product listings more useful and eligible for rich results." },
      { title: "Scale", text: "Guidelines let your team apply improvements across the whole catalogue." },
    ],
    idealFor: ["Shopify and WooCommerce stores", "Stores with large or seasonal catalogues", "Brands reducing marketplace dependence"],
    faqs: [
      { question: "Which platforms do you work with?", answer: "Shopify, WooCommerce, BigCommerce, Magento and custom or headless builds." },
      { question: "Can you write product descriptions?", answer: "Yes, or we can create templates and guidelines so your team can write them consistently." },
    ],
  },
  {
    slug: "keyword-research",
    name: "Keyword Research",
    short: "A prioritised map of the searches your customers actually make.",
    metaDescription:
      "Keyword research services that group searches by intent and topic, estimate opportunity and map each keyword cluster to the right page on your site.",
    headline: "Know what your customers search for, and which page should answer",
    intro:
      "Good keyword research is not a spreadsheet of high-volume terms. It is a map of real customer questions, grouped by intent and connected to pages you have or need to create.",
    icon: KeyRound,
    deliverables: [
      "Seed list built from your sales, support and customer language",
      "Keyword clusters grouped by topic and intent",
      "Opportunity scoring (relevance, difficulty, business value)",
      "Keyword-to-URL mapping for existing pages",
      "New page and content opportunities",
      "Competitor visibility comparison",
    ],
    approach: [
      { title: "Listen", text: "We start with how your customers describe their problems, not just tool suggestions." },
      { title: "Expand", text: "Research tools broaden the list, then every term is checked for relevance." },
      { title: "Cluster", text: "Related searches are grouped so one strong page can target the whole cluster." },
      { title: "Map", text: "Each cluster is assigned to an existing or planned page." },
    ],
    idealFor: ["New websites and product launches", "Content teams planning a calendar", "Businesses entering a new market"],
    faqs: [
      { question: "Do you only target high-volume keywords?", answer: "No. Lower-volume searches with clear buying intent are often more valuable." },
      { question: "What format is the deliverable?", answer: "A shareable spreadsheet plus a short summary explaining priorities." },
    ],
  },
  {
    slug: "content-seo",
    name: "Content SEO",
    short: "Content strategy, briefs and writing designed to rank and to help.",
    metaDescription:
      "Content SEO services: topic strategy, detailed content briefs, expert-led writing and content refreshes that demonstrate real experience and expertise.",
    headline: "Content that earns its place in the results",
    intro:
      "We plan and produce content that answers real questions with real expertise. Every piece starts with a brief that defines the audience, intent, structure and the first-hand knowledge it needs.",
    icon: PenLine,
    deliverables: [
      "Topic and content strategy aligned with business goals",
      "Detailed SEO content briefs",
      "Writing and editing with subject-matter expert input",
      "Refresh plan for existing content that has declined",
      "Content pruning and consolidation recommendations",
      "Editorial guidelines for your in-house team",
    ],
    approach: [
      { title: "Plan", text: "Topics are selected from keyword research and your genuine areas of expertise." },
      { title: "Brief", text: "Each brief defines intent, outline, sources and what makes the piece original." },
      { title: "Produce", text: "Writers work with your experts so content reflects first-hand experience." },
      { title: "Refresh", text: "Published content is reviewed regularly and updated when it drifts." },
    ],
    idealFor: ["B2B and SaaS companies", "Publishers and affiliate content sites", "Brands with in-house experts but little time"],
    faqs: [
      { question: "Do you use AI to write content?", answer: "We may use AI tools for research support, but every published piece is written or substantially edited by a person and reviewed for accuracy." },
      { question: "Who owns the content?", answer: "You do, once the related invoice is paid. Details are confirmed in your agreement." },
    ],
  },
  {
    slug: "seo-analytics",
    name: "SEO Analytics & Reporting",
    short: "Tracking you can trust and reports that explain what changed and why.",
    metaDescription:
      "SEO analytics and reporting: GA4 and Search Console setup, conversion tracking, dashboards and plain-language monthly reports focused on business outcomes.",
    headline: "Clear numbers, honest explanations",
    intro:
      "SEO decisions are only as good as the data behind them. We make sure your tracking is accurate, then build reports that connect search activity to leads and revenue, explained in plain language.",
    icon: Activity,
    deliverables: [
      "Google Analytics 4 and Search Console configuration review",
      "Conversion and event tracking plan",
      "Organic performance dashboard (Looker Studio or similar)",
      "Annotated change log for SEO work",
      "Monthly report with commentary and next steps",
      "Forecasting assumptions documented openly",
    ],
    approach: [
      { title: "Check", text: "We confirm data is being collected correctly before drawing any conclusions." },
      { title: "Define", text: "Together we agree which metrics reflect real business success." },
      { title: "Build", text: "Dashboards are built around those metrics, not vanity numbers." },
      { title: "Explain", text: "Every report says what changed, why we think it changed and what happens next." },
    ],
    idealFor: ["Teams unsure if tracking is accurate", "Businesses reporting SEO to leadership", "Anyone tired of jargon-heavy reports"],
    faqs: [
      { question: "Which tools do you use?", answer: "Primarily Google Analytics 4, Search Console and Looker Studio. We can work with other platforms you already use." },
      { question: "Do you report rankings?", answer: "Rankings are tracked as one input, but reports focus on traffic quality, conversions and revenue where measurable." },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

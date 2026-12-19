/**
 * Blog posts. Original educational content. Author name and publish dates are
 * PLACEHOLDERS: confirm them before launch. Add new posts to this array; the
 * blog index, post pages and sitemap update automatically.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date. PLACEHOLDER. */
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  author: string;
  body: Block[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "technical-seo-checklist-before-a-site-migration",
    title: "A technical SEO checklist before any site migration",
    excerpt:
      "Redesigns and platform changes are where rankings are most often lost. Here is what to check before, during and after launch.",
    category: "Technical SEO",
    publishedAt: "2026-12-01",
    readingMinutes: 6,
    author: "SEO Partner Hub",
    body: [
      { type: "p", text: "A migration is any change that alters your URLs, templates, domain or platform. Done carefully, it can improve performance. Done in a hurry, it can quietly remove pages search engines relied on. The difference is almost always preparation." },
      { type: "h2", text: "Before launch" },
      { type: "ul", items: [
        "Export a full crawl of the current site, including status codes, canonicals and titles.",
        "Pull a list of URLs that receive organic traffic or have external links. These are the pages you cannot afford to lose.",
        "Build a one-to-one redirect map from every old URL to its closest new equivalent. Avoid sending everything to the homepage.",
        "Check that the staging site is blocked from indexing, and write down how that block will be removed at launch.",
      ] },
      { type: "h2", text: "On launch day" },
      { type: "ul", items: [
        "Remove the staging block and confirm robots.txt allows crawling.",
        "Test a sample of redirects, including old URLs with parameters and trailing slashes.",
        "Submit the new XML sitemap in Search Console.",
        "Confirm analytics and conversion tracking are firing on the new templates.",
      ] },
      { type: "h2", text: "In the weeks after" },
      { type: "p", text: "Monitor index coverage, crawl errors and organic landing pages daily for the first fortnight, then weekly. Some fluctuation is normal. A sustained drop on specific page types usually points to a missing redirect, a template change or an accidental noindex." },
      { type: "p", text: "Keep the old crawl export. It is the most useful document you will have if something needs investigating later." },
    ],
  },
  {
    slug: "how-to-read-search-console-performance-report",
    title: "How to read the Search Console performance report without misreading it",
    excerpt:
      "Clicks, impressions, CTR and average position each tell part of the story. Here is how to interpret them together.",
    category: "Analytics",
    publishedAt: "2026-11-17",
    readingMinutes: 5,
    author: "SEO Partner Hub",
    body: [
      { type: "p", text: "Google Search Console is free, comes straight from Google, and is still one of the most misunderstood tools in SEO. Most confusion comes from reading a single metric in isolation." },
      { type: "h2", text: "The four metrics" },
      { type: "ul", items: [
        "Impressions: how often a URL from your site appeared in results a user saw.",
        "Clicks: how often someone clicked through to your site.",
        "CTR: clicks divided by impressions.",
        "Average position: the average topmost position your site held, weighted by impressions.",
      ] },
      { type: "h2", text: "Common misreadings" },
      { type: "h3", text: "“Our average position got worse, so SEO is failing.”" },
      { type: "p", text: "If you begin appearing for many new, broader searches at lower positions, average position can fall while clicks rise. Always check clicks and impressions alongside it." },
      { type: "h3", text: "“CTR dropped, so our titles are bad.”" },
      { type: "p", text: "CTR is strongly affected by position and by features on the results page, such as ads, maps or AI-generated answers. Compare CTR for the same queries at similar positions before rewriting titles." },
      { type: "h2", text: "A better habit" },
      { type: "p", text: "Filter by a page or a group of queries, compare equal date ranges, and annotate when you made changes. That turns the report from a scoreboard into a genuine diagnostic tool." },
    ],
  },
  {
    slug: "affiliate-marketing-and-seo-disclosure-basics",
    title: "Affiliate marketing and SEO: disclosure basics every publisher should know",
    excerpt:
      "Affiliate content can rank and earn trust at the same time, but only if links are disclosed and marked correctly.",
    category: "Affiliate Marketing",
    publishedAt: "2026-11-03",
    readingMinutes: 5,
    author: "SEO Partner Hub",
    body: [
      { type: "p", text: "Affiliate content sits at the intersection of marketing, search guidelines and consumer protection rules. Getting the basics right protects your readers, your rankings and your reputation." },
      { type: "h2", text: "Disclose clearly and early" },
      { type: "p", text: "Readers should know you may earn a commission before they click a link, not after scrolling to the footer. A short, plain-language statement near the top of the page is a good default. Requirements differ by country, so check the rules that apply to you or ask a legal adviser." },
      { type: "h2", text: "Mark links correctly" },
      { type: "p", text: "Search engines ask that paid and affiliate links are identified with the rel=\"sponsored\" attribute (rel=\"nofollow\" is also accepted). This tells them the link is commercial rather than an editorial endorsement." },
      { type: "h2", text: "Add value beyond the link" },
      { type: "ul", items: [
        "Show evidence of first-hand use: original photos, testing notes, pros and cons.",
        "Explain who a product is not right for, not only who it suits.",
        "Keep prices and availability up to date, or link to where readers can check them.",
      ] },
      { type: "p", text: "Pages that exist only to redirect visitors to a merchant rarely perform well for long. Pages that genuinely help someone decide tend to keep earning trust, from readers and search engines alike." },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

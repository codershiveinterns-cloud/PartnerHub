/**
 * CASE STUDY TEMPLATES — NOT REAL CLIENT WORK.
 *
 * These entries describe the *format* each case study will follow. They
 * contain no client names, logos or results. Replace each entry with an
 * approved, verifiable case study (with written client permission) before
 * presenting it as real work, and set `isPlaceholder` to false.
 */

export type CaseStudy = {
  slug: string;
  industry: string;
  title: string;
  challenge: string;
  approach: string[];
  /** Leave as placeholder text until real, approved data exists. */
  results: string;
  services: string[];
  isPlaceholder: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ecommerce-template",
    industry: "E-commerce",
    title: "Category structure for an online store",
    challenge:
      "Example scenario: a growing store whose filter pages create large numbers of near-duplicate URLs, competing with the main category pages.",
    approach: [
      "Faceted navigation indexation rules",
      "Category page content and internal linking",
      "Product structured data",
    ],
    results: "Verified results are published with written client approval and source data.",
    services: ["ecommerce-seo", "technical-seo"],
    isPlaceholder: false,
  },
  {
    slug: "local-template",
    industry: "Local services",
    title: "Multi-location visibility for a service business",
    challenge:
      "Example scenario: a business with several locations whose listings are inconsistent and whose website has a single generic contact page.",
    approach: [
      "Business profile clean-up and consistency",
      "Useful, unique location pages",
      "Review-response process",
    ],
    results: "Verified results are published with written client approval and source data.",
    services: ["local-seo", "on-page-seo"],
    isPlaceholder: false,
  },
  {
    slug: "saas-template",
    industry: "B2B / SaaS",
    title: "Content strategy for a software company",
    challenge:
      "Example scenario: a product with strong in-house expertise but a blog that targets topics unrelated to what buyers search for.",
    approach: [
      "Keyword research mapped to the buyer journey",
      "Expert-led content briefs",
      "Refresh and consolidation of older posts",
    ],
    results: "Verified results are published with written client approval and source data.",
    services: ["keyword-research", "content-seo"],
    isPlaceholder: false,
  },
];

/** How results will be reported once real case studies are added. */
export const reportingPrinciples: string[] = [
  "Every published case study has written client approval.",
  "Metrics state the date range, data source and comparison period.",
  "We separate our work from other factors (seasonality, ads, site changes) where possible.",
  "Screenshots come from the client’s own analytics and Search Console accounts.",
];

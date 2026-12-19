/**
 * Pricing plans. This site does not process payments; all plans lead to the
 * contact form where scope is confirmed in writing.
 */

export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  /** Value pre-selected in the contact form's service field. */
  serviceValue: string;
  highlighted?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "audit",
    name: "SEO Audit",
    price: "$499",
    cadence: "one-time",
    description: "A complete, prioritised review of your site with a clear action plan.",
    features: [
      "Technical, content and link review",
      "Prioritised action plan",
      "Analytics sanity check",
      "Recorded walkthrough of findings",
      "Fixed scope agreed upfront",
    ],
    cta: "Request an audit",
    serviceValue: "seo-audits",
  },
  {
    id: "growth",
    name: "Growth",
    price: "$1,200",
    cadence: "per month",
    description: "Ongoing SEO for businesses ready to invest in steady, compounding growth.",
    features: [
      "Everything in the audit",
      "Monthly technical and on-page work",
      "Content briefs or refreshes",
      "Ethical outreach and link building",
      "Monthly report and strategy call",
    ],
    cta: "Discuss Growth",
    serviceValue: "general",
    highlighted: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: "Custom",
    cadence: "tailored to scope",
    description: "For e-commerce catalogues, multi-location brands and complex sites.",
    features: [
      "Dedicated strategist",
      "E-commerce or multi-location focus",
      "Developer collaboration in sprints",
      "Custom dashboards",
      "Agreed service levels",
    ],
    cta: "Request a quote",
    serviceValue: "general",
  },
];

export const pricingNotes: string[] = [
  "Prices exclude applicable taxes.",
  "Scope, deliverables and notice periods are confirmed in a written proposal before any work begins.",
  "Payments are not taken on this website. Invoices are issued separately after agreement.",
];

import type { LucideIcon } from "lucide-react";
import { Compass, Rocket, Search, TrendingUp } from "lucide-react";

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Partners", href: "/partners" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export type ProcessStep = { title: string; text: string; icon: LucideIcon };

export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    icon: Search,
    text: "We learn your business, customers and goals, then review your site, analytics and competitors to understand where you stand today.",
  },
  {
    title: "Plan",
    icon: Compass,
    text: "You receive a prioritised roadmap: what we will do, in what order, why it matters and how progress will be measured.",
  },
  {
    title: "Implement",
    icon: Rocket,
    text: "We deliver the work, or brief your team, in focused sprints. Every change is logged so its effect can be assessed fairly.",
  },
  {
    title: "Measure & refine",
    icon: TrendingUp,
    text: "Plain-language reports show what changed and what we learned. The roadmap is adjusted based on evidence, not guesswork.",
  },
];

export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "How long does SEO take to show results?",
    answer:
      "It varies with your site’s history, competition and how quickly changes are implemented. Technical fixes can be picked up within weeks, while competitive rankings usually take months. We set expectations after the initial review rather than promising a timeline upfront.",
  },
  {
    question: "Do you guarantee first-page rankings?",
    answer:
      "No. Nobody controls search engine algorithms, and guarantees are a common warning sign. We commit to clear scope, transparent work and honest reporting.",
  },
  {
    question: "Do we have to sign a long-term contract?",
    answer:
      "Audits and projects are one-off engagements. Ongoing retainers have a notice period that we agree with you in writing before work starts.",
  },
  {
    question: "Will you need access to our website and analytics?",
    answer:
      "For most work we need read access to Google Search Console and analytics. Editing access to your CMS is only needed if you want us to implement changes directly.",
  },
  {
    question: "What is your affiliate partner programme?",
    answer:
      "Marketers, consultants and agencies can refer clients who need SEO support. Programme terms are agreed individually in writing. See the Partners page for details.",
  },
  {
    question: "How do I get started?",
    answer:
      "Send us a message through the contact page with your website and goals. We will reply to arrange an initial conversation, with no obligation.",
  },
];

/** Values that guide the About page. Original copy; no invented history or figures. */
export const values = [
  { title: "Evidence over opinion", text: "Recommendations are tied to data from your own site, and we say clearly when something is a judgement call." },
  { title: "No black-hat shortcuts", text: "No bought links, fake reviews or doorway pages. Tactics that risk your site are never worth it." },
  { title: "Plain language", text: "You should understand what we are doing and why, without needing an SEO dictionary." },
  { title: "Ownership stays with you", text: "Accounts, data, content and dashboards belong to your business, always." },
];

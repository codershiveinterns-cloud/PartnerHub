/**
 * LEGAL TEMPLATES — PLACEHOLDER CONTENT.
 *
 * These documents are starting drafts only. They are not legal advice and
 * have not been reviewed for any jurisdiction. A qualified lawyer must review
 * and approve each one before publication. Bracketed text [like this] must be
 * completed. Update `lastUpdated` when the approved version is published.
 */
import { siteConfig } from "@/config/site";
import type { Block } from "@/data/blog";

export type LegalSection = { heading: string; blocks: Block[] };

export type LegalDoc = {
  slug: string;
  title: string;
  metaDescription: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
};

const brand = siteConfig.name;
const company = siteConfig.legalName;
const email = siteConfig.contact.email;
const domain = siteConfig.domain;
const site = siteConfig.url;

export const legalDocs: Record<string, LegalDoc> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    metaDescription: `How ${brand} collects, uses and protects personal information when you visit this website or contact us.`,
    lastUpdated: "December 2026",
    intro: `This policy explains how ${company} (“${brand}”, “we”, “us”) handles personal information in connection with ${domain} (the “website”).`,
    sections: [
      {
        heading: "Information we collect",
        blocks: [
          { type: "p", text: "This website does not have user accounts and does not store contact-form submissions on a server. When you use the contact form, your device’s email application opens with a pre-filled message. We only receive that information if you choose to send the email." },
          { type: "ul", items: [
            "Information you send us by email or phone, such as your name, email address, phone number, website and message.",
            "Technical data collected automatically by our hosting provider, such as IP address, browser type and pages requested, for security and performance purposes.",
          ] },
        ],
      },
      {
        heading: "How we use information",
        blocks: [
          { type: "ul", items: [
            "To respond to enquiries and provide requested services.",
            "To prepare proposals and manage client relationships.",
            "To maintain website security and understand site usage.",
            "To meet legal, accounting and regulatory obligations.",
          ] },
          { type: "p", text: "Where applicable, we process information based on your consent, to perform a contract or take steps before entering one, for our legitimate business interests, or to comply with legal obligations." },
        ],
      },
      {
        heading: "Sharing information",
        blocks: [
          { type: "p", text: "We do not sell personal information. We may share it with service providers that help us operate (such as email and hosting providers) under appropriate agreements, or where required by law." },
        ],
      },
      {
        heading: "Retention",
        blocks: [{ type: "p", text: "Enquiry emails and client records are retained only for as long as needed to respond to your request, manage active engagements, or meet legal and accounting obligations, after which they are securely deleted." }],
      },
      {
        heading: "Your rights",
        blocks: [
          { type: "p", text: `Depending on where you live, you may have rights to access, correct, delete or restrict use of your personal information, and to complain to a data protection authority. To make a request, email ${email}.` },
        ],
      },
      {
        heading: "Contact",
        blocks: [{ type: "p", text: `Questions about this policy can be sent to ${email}. This policy applies to ${site} and its subpages.` }],
      },
    ],
  },

  "terms-of-service": {
    slug: "terms-of-service",
    title: "Terms of Service",
    metaDescription: `The terms that govern use of the ${brand} website and the information published on it.`,
    lastUpdated: "December 2026",
    intro: `These terms apply to your use of ${domain} (the “website”), operated by ${company} under the name ${brand}. Client engagements are governed by a separate written agreement.`,
    sections: [
      {
        heading: "Use of this website",
        blocks: [
          { type: "p", text: "You may browse this website for lawful purposes. You must not attempt to disrupt it, gain unauthorised access to it or use it to transmit harmful material." },
        ],
      },
      {
        heading: "Information only",
        blocks: [
          { type: "p", text: "Content on this website is general information, not professional advice for your specific situation. Search engine results depend on many factors outside our control, and nothing on this site is a guarantee of rankings, traffic or revenue." },
        ],
      },
      {
        heading: "Services and pricing",
        blocks: [
          { type: "p", text: "Prices shown on this website are indicative. Services begin only after a written proposal or agreement is accepted, which sets out scope, fees, payment terms and notice periods." },
        ],
      },
      {
        heading: "Intellectual property",
        blocks: [{ type: "p", text: `Website content, design and branding belong to ${company} or its licensors unless stated otherwise.` }],
      },
      {
        heading: "Third-party links",
        blocks: [{ type: "p", text: "Links to other websites are provided for convenience. We are not responsible for their content or practices." }],
      },
      {
        heading: "Limitation of liability",
        blocks: [{ type: "p", text: "To the fullest extent permitted by law, we are not liable for any indirect, incidental or consequential loss arising from use of this website or reliance on its general informational content." }],
      },
      {
        heading: "Governing law",
        blocks: [{ type: "p", text: "These terms are governed by the applicable laws of the jurisdiction in which the operator is established." }],
      },
      {
        heading: "Contact",
        blocks: [{ type: "p", text: `Questions about these terms can be sent to ${email}.` }],
      },
    ],
  },

  "affiliate-disclosure": {
    slug: "affiliate-disclosure",
    title: "Affiliate Disclosure",
    metaDescription: `How ${brand} handles affiliate relationships, referral partnerships and commercial links.`,
    lastUpdated: "December 2026",
    intro: `We believe readers and clients should always know when a commercial relationship exists. This disclosure applies to all content published on ${domain}.`,
    sections: [
      {
        heading: "Affiliate links",
        blocks: [
          { type: "p", text: "Some pages on this website may contain links to third-party tools or services. If you buy through one of these links, we may earn a commission at no extra cost to you. Our content remains independent and research based." },
          { type: "p", text: "Affiliate links are marked with rel=\"sponsored\" and, where practical, labelled in the text." },
        ],
      },
      {
        heading: "Editorial independence",
        blocks: [
          { type: "p", text: "Commissions do not decide which tools we recommend. We only recommend products we have used or researched, and we note drawbacks as well as benefits." },
        ],
      },
      {
        heading: "Referral partners",
        blocks: [
          { type: "p", text: "We run a partner programme in which independent marketers and agencies may refer clients to us. Partners may receive a referral fee under terms agreed in writing. Partners are required to disclose that relationship when recommending our services." },
        ],
      },
      {
        heading: "Questions",
        blocks: [{ type: "p", text: `Email ${email} with any questions about our commercial relationships.` }],
      },
    ],
  },

  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    metaDescription: `Information about cookies and similar technologies used on the ${brand} website.`,
    lastUpdated: "December 2026",
    intro: `This policy explains what cookies are and how ${domain} uses them.`,
    sections: [
      {
        heading: "What cookies are",
        blocks: [{ type: "p", text: "Cookies are small text files stored on your device by websites you visit. They are widely used to make websites work and to provide information to site owners." }],
      },
      {
        heading: "Cookies we use",
        blocks: [
          { type: "p", text: "As built, this website does not set any first-party cookies of its own. If analytics, advertising or embedded third-party content is added in the future, this policy will be updated before those tools are enabled." },
        ],
      },
      {
        heading: "Managing cookies",
        blocks: [
          { type: "p", text: "You can block or delete cookies through your browser settings." },
        ],
      },
      {
        heading: "Contact",
        blocks: [{ type: "p", text: `Questions about cookies on ${domain} can be sent to ${email}.` }],
      },
    ],
  },

  "refund-policy": {
    slug: "refund-policy",
    title: "Refund Policy",
    metaDescription: `How refunds, cancellations and notice periods work for ${brand} SEO audits, projects and ongoing retainers.`,
    lastUpdated: "December 2026",
    intro: `This policy covers SEO services purchased from ${brand} (${domain}). Because SEO services involve professional time, refunds depend on the type of engagement and the work completed. The written agreement for each engagement takes precedence over this summary.`,
    sections: [
      {
        heading: "One-time projects and audits",
        blocks: [
          { type: "p", text: "Refund and cancellation terms for one-time audits and projects depend on the work already completed and are set out clearly in your written proposal before work begins." },
        ],
      },
      {
        heading: "Ongoing retainers",
        blocks: [
          { type: "p", text: "Ongoing retainers may be cancelled in accordance with the notice period agreed in writing in your service agreement. Work completed up to the end of the notice period remains billable." },
        ],
      },
      {
        heading: "No refunds based on rankings",
        blocks: [
          { type: "p", text: "Search rankings are controlled by third parties. Refunds are not linked to specific ranking or traffic outcomes, which we never guarantee." },
        ],
      },
      {
        heading: "How to request a refund",
        blocks: [{ type: "p", text: `Email ${email} with your invoice number and the reason for your request. We aim to respond within 5 business days.` }],
      },
    ],
  },
};

export const legalSlugs = Object.keys(legalDocs);

/**
 * Central site configuration.
 *
 * Add optional contact details (phone, address, business hours, social URLs)
 * here when ready; empty values are hidden automatically in the UI and
 * structured data.
 */

export const siteConfig = {
  /** Brand name. */
  name: "SEO Partner Hub",
  /** Legal entity name used in legal pages. */
  legalName: "SEO Partner Hub",
  tagline: "SEO services and affiliate partnerships, built on evidence.",
  description:
    "Technical, on-page, local and e-commerce SEO services delivered with transparent methods, clear reporting and no inflated promises.",
  /** Canonical origin. No trailing slash. */
  url: "https://seopartnerhub.com",
  /** Domain used in legal text. */
  domain: "seopartnerhub.com",
  locale: "en_US",
  language: "en",

  contact: {
    /** Receives contact-form emails via the visitor's mail app. */
    email: "support@seopartnerhub.com",
    /** Optional phone number. Leave empty to hide until confirmed. */
    phone: "",
    /** Digits only, used for tel: links once a real number is added. */
    phoneHref: "",
    address: {
      street: "",
      city: "",
      region: "",
      postalCode: "",
      country: "",
    },
    /** Optional business hours. Leave empty to hide until confirmed. */
    hours: "",
  },

  /** Social profile URLs. Leave empty strings to hide. */
  social: {
    linkedin: "",
    x: "",
    facebook: "",
    youtube: "",
  },

  /** Optional fields still unset are excluded from structured data. */
  placeholders: {
    name: false,
    legalName: false,
    url: false,
    email: false,
    /** Text logo is active until a final logo asset is supplied. */
    logo: false,
    phone: true,
    address: true,
    pricing: false,
    legal: false,
    team: false,
    caseStudies: false,
    affiliateTerms: false,
  },

  /** Controls optional placeholder warning badges across the UI. */
  showPlaceholderBadges: false,
} as const;

export type SiteConfig = typeof siteConfig;

export const currentYear = new Date().getFullYear();

export function formatAddress(separator = ", "): string {
  const a = siteConfig.contact.address;
  return [a.street, a.city, a.region, a.postalCode, a.country].filter(Boolean).join(separator);
}

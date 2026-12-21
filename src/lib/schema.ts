import { formatAddress, siteConfig } from "@/config/site";
import type { BlogPost } from "@/data/blog";
import type { Faq } from "@/data/site-content";
import type { Service } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

type Json = Record<string, unknown>;

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

/**
 * Organization schema. Placeholder phone/address values are deliberately
 * omitted so unapproved details never reach search engines.
 */
export function organizationSchema(): Json {
  const { contact, placeholders, social } = siteConfig;
  const sameAs = Object.values(social).filter(Boolean);

  const schema: Json = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: absoluteUrl("/icon.svg"),
    knowsAbout: ["Search engine optimization", "Technical SEO", "Local SEO", "E-commerce SEO", "Affiliate marketing"],
  };

  if (contact.name) schema.founder = { "@type": "Person", name: contact.name };
  if (!placeholders.email && contact.email) schema.email = contact.email;
  if (!placeholders.phone && contact.phone) schema.telephone = contact.phone;
  if (!placeholders.address && formatAddress()) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    };
  }
  if (sameAs.length) schema.sameAs = sameAs;

  return schema;
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: Service): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": ORG_ID },
  };
}

export function faqSchema(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function blogPostingSchema(post: BlogPost): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": ORG_ID },
    articleSection: post.category,
    inLanguage: siteConfig.language,
  };
}

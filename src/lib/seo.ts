import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Absolute URL for a site path, e.g. "/pricing" → "https://seopartnerhub.com/pricing". */
export function absoluteUrl(path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${clean}`;
}

type BuildMetadataInput = {
  title: string;
  description: string;
  /** Path beginning with "/". Used for the canonical URL and og:url. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

/**
 * Per-page metadata with canonical URL, Open Graph and Twitter tags.
 * The root layout supplies the title template ("%s | Brand") and the default
 * Open Graph image (app/opengraph-image.tsx).
 */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(type === "article"
        ? { type: "article", publishedTime, modifiedTime }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

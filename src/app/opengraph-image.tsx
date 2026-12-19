import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — SEO services and affiliate partnerships`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image for every page that doesn't define its own. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #050816 0%, #121b3d 55%, #2a1d5c 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg
            width="60"
            height="60"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="og-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="52%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <rect width="40" height="40" rx="11" fill="url(#og-bg)" />
            <path d="M20 8.5L29 13.7L20 18.9L11 13.7L20 8.5Z" fill="#FFFFFF" fillOpacity="0.96" />
            <path d="M9.8 15.8L18.8 21V31.4L9.8 26.2V15.8Z" fill="#BFDBFE" fillOpacity="0.92" />
            <path d="M30.2 15.8V26.2L21.2 31.4V21L30.2 15.8Z" fill="#DDD6FE" fillOpacity="0.62" />
            <circle cx="20" cy="20" r="2.2" fill="#FFFFFF" />
          </svg>
          <div style={{ display: "flex", fontSize: 46 }}>
            <span style={{ fontWeight: 700 }}>Partner</span>
            <span style={{ fontWeight: 300, color: "#a78bfa" }}>Hub</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 950 }}>
            SEO services built on evidence, not guesswork
          </div>
          <div style={{ fontSize: 30, color: "#a3acc6" }}>{siteConfig.domain}</div>
        </div>
      </div>
    ),
    size,
  );
}

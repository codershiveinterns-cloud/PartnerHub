import Link from "next/link";
import { useId } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Geometric brand mark for PartnerHub — abstract interlocking hub cube with no text.
 */
export function Logo({ onClick, className }: { onClick?: () => void; className?: string }) {
  const id = useId();
  const bgId = `${id}-bg`;
  const shineId = `${id}-shine`;

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex items-center gap-2.5 whitespace-nowrap", className)}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-9 shrink-0 rounded-[10px] shadow-lg shadow-brand-purple/25 transition-transform duration-200 group-hover:scale-105 group-hover:shadow-brand-purple/45"
      >
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="52%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={shineId} x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill={`url(#${bgId})`} />
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" stroke={`url(#${shineId})`} strokeWidth="1.5" />
        {/* Exploded isometric hub mark — three connected facets with crisp center node */}
        <path d="M20 8.5L29 13.7L20 18.9L11 13.7L20 8.5Z" fill="#FFFFFF" fillOpacity="0.96" />
        <path d="M9.8 15.8L18.8 21V31.4L9.8 26.2V15.8Z" fill="#BFDBFE" fillOpacity="0.92" />
        <path d="M30.2 15.8V26.2L21.2 31.4V21L30.2 15.8Z" fill="#DDD6FE" fillOpacity="0.62" />
        <circle cx="20" cy="20" r="2.2" fill="#FFFFFF" />
      </svg>
      <span aria-hidden="true" className="font-display text-lg leading-none tracking-tight text-white">
        <span className="font-semibold">Partner</span>
        <span className="font-light text-brand-violet">Hub</span>
      </span>
    </Link>
  );
}

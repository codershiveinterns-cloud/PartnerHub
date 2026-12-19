import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Small inline badge marking unapproved content. Hidden once showPlaceholderBadges is false. */
export function PlaceholderBadge({ label = "Placeholder", className }: { label?: string; className?: string }) {
  if (!siteConfig.showPlaceholderBadges) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-dashed border-amber-400/60 bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-300",
        className,
      )}
    >
      <TriangleAlert aria-hidden="true" className="size-3" />
      {label}
    </span>
  );
}

/** Callout explaining that a block of content still needs client approval. */
export function PlaceholderNotice({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  if (!siteConfig.showPlaceholderBadges) return null;
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-2xl border border-dashed border-amber-400/50 bg-amber-400/[0.07] p-4 text-sm text-amber-100",
        className,
      )}
    >
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-300" />
      <div>
        <p className="font-semibold text-amber-200">{title}</p>
        <div className="mt-1 leading-relaxed text-amber-100/85">{children}</div>
      </div>
    </div>
  );
}

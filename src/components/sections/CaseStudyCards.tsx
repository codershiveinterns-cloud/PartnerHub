import { Layers } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/data/case-studies";
import { getServiceBySlug } from "@/data/services";

/**
 * Case study cards describing our reporting structure.
 */
export function CaseStudyCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {caseStudies.map((cs, i) => (
        <li key={cs.slug}>
          <Reveal delay={i * 0.06} className="h-full">
            <article className="surface flex h-full flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple/15 px-3 py-1 text-xs font-medium text-brand-violet">
                  <Layers aria-hidden="true" className="size-3.5" />
                  {cs.industry}
                </span>
              </div>
              <Heading className="mt-5 text-lg font-semibold text-white">{cs.title}</Heading>
              <p className="mt-3 text-sm leading-relaxed text-muted">{cs.challenge}</p>

              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-subtle">Approach</p>
              <ul className="mt-2 space-y-1.5 text-sm text-ink">
                {cs.approach.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-brand-sky" />
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-subtle">Results</p>
                <p className="mt-2 rounded-xl border border-dashed border-white/15 p-3 text-sm text-subtle">{cs.results}</p>
                <p className="mt-4 text-xs text-subtle">
                  Services: {cs.services.map((s) => getServiceBySlug(s)?.name ?? s).join(", ")}
                </p>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

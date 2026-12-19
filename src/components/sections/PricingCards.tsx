import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { pricingPlans } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function PricingCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {pricingPlans.map((plan, i) => (
        <li key={plan.id}>
          <Reveal delay={i * 0.06} className="h-full">
            <article
              className={cn(
                "relative flex h-full flex-col rounded-[1.25rem] p-7",
                plan.highlighted
                  ? "border border-brand-purple/50 bg-gradient-to-b from-brand-purple/15 to-brand-blue/5 shadow-xl shadow-brand-purple/10"
                  : "surface",
              )}
            >
              {plan.highlighted ? (
                <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              ) : null}
              <Heading className="text-lg font-semibold text-white">{plan.name}</Heading>
              <p className="mt-2 text-sm text-muted">{plan.description}</p>
              <p className="mt-6 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-4xl font-semibold text-white">{plan.price}</span>
                <span className="text-sm text-subtle">{plan.cadence}</span>
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-ink">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-sky" />
                    {f}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`/contact?service=${plan.serviceValue}`}
                variant={plan.highlighted ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                {plan.cta}
              </ButtonLink>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

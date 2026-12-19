import { ArrowRight, CircleCheck, CircleDashed, Clock } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const checklist = [
  { label: "Crawlability & indexation", status: "done" },
  { label: "Search intent mapped to pages", status: "done" },
  { label: "Core Web Vitals", status: "progress" },
  { label: "Structured data", status: "done" },
  { label: "Internal linking plan", status: "planned" },
  { label: "Earned links & mentions", status: "planned" },
] as const;

const statusMeta = {
  done: { icon: CircleCheck, text: "Complete", className: "text-emerald-400" },
  progress: { icon: Clock, text: "In progress", className: "text-amber-300" },
  planned: { icon: CircleDashed, text: "Planned", className: "text-subtle" },
} as const;

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden="true" className="glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-brand-sky" aria-hidden="true" />
              SEO services &amp; affiliate partnerships
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 id="hero-heading" className="mt-6 text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Search visibility built on <span className="text-gradient">evidence, not guesswork</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              We help businesses get found by the people already searching for them, through technical fixes,
              useful content and ethical link building, explained in plain language at every step.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact?service=seo-audits" size="lg">
                Request an SEO audit
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary">
                Explore services
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-subtle">
              <li className="flex items-center gap-2">
                <CircleCheck aria-hidden="true" className="size-4 text-brand-sky" /> No ranking guarantees or gimmicks
              </li>
              <li className="flex items-center gap-2">
                <CircleCheck aria-hidden="true" className="size-4 text-brand-sky" /> You own every account and asset
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={24}>
          <figure className="surface relative p-6 shadow-2xl shadow-brand-purple/10 sm:p-7">
            <div aria-hidden="true" className="absolute -inset-px -z-10 rounded-[1.3rem] bg-gradient-to-br from-brand-blue/40 via-transparent to-brand-purple/40 blur-xl" />
            <div className="flex items-center justify-between">
              <p className="font-display text-base font-semibold text-white">SEO roadmap</p>
              <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-subtle">Illustrative example</span>
            </div>
            <ul className="mt-5 space-y-2.5">
              {checklist.map((item) => {
                const meta = statusMeta[item.status];
                const Icon = meta.icon;
                return (
                  <li key={item.label} className="flex items-center justify-between gap-4 rounded-xl border border-white/6 bg-navy-900/60 px-4 py-3">
                    <span className="flex items-center gap-3 text-sm text-ink">
                      <Icon aria-hidden="true" className={`size-4.5 shrink-0 ${meta.className}`} />
                      {item.label}
                    </span>
                    <span className={`text-xs font-medium ${meta.className}`}>{meta.text}</span>
                  </li>
                );
              })}
            </ul>
            <figcaption className="mt-5 text-xs leading-relaxed text-subtle">
              Every engagement starts with a roadmap like this, prioritised for your site and shared with your team.
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

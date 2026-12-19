import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ContactCta } from "@/components/sections/ContactCta";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SEO Services",
  description:
    "Technical SEO, on-page, link building, audits, off-page, local, e-commerce, keyword research, content SEO and analytics. Explore every service in detail.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="SEO services that fit together"
        description="Each service stands on its own, and each one makes the others more effective. Start where your site needs it most."
        breadcrumbs={[{ name: "Services", path: "/services" }]}
      />

      <Section labelledBy="all-services-heading">
        <h2 id="all-services-heading" className="sr-only">
          All services
        </h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.slug}>
                <Reveal delay={(i % 2) * 0.05} className="h-full">
                  <article className="surface group relative flex h-full flex-col p-7 transition-colors hover:border-brand-blue/40">
                    <div className="flex items-start gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 text-brand-sky ring-1 ring-white/10">
                        <Icon aria-hidden="true" className="size-5.5" />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-white">
                          <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                            {s.name}
                          </Link>
                        </h3>
                        <p className="mt-2 text-muted">{s.short}</p>
                      </div>
                    </div>
                    <ul className="mt-6 grid gap-2 text-sm text-ink sm:grid-cols-2">
                      {s.deliverables.slice(0, 4).map((d) => (
                        <li key={d} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-brand-sky" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-sky group-hover:text-white" aria-hidden="true">
                      Learn more <ArrowRight className="size-4" />
                    </span>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="services-process-heading" className="border-y border-white/5 bg-navy-900/40">
        <SectionHeading id="services-process-heading" eyebrow="Process" title="The same clear process for every service" />
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </Section>

      <ContactCta title="Not sure where to start?" text="Tell us about your site and we’ll recommend the service that will make the most difference first." />
    </>
  );
}

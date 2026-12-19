import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/sections/ContactCta";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getServiceBySlug, services } from "@/data/services";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.name} Services`,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const index = services.indexOf(service);
  const related = [...services.slice(index + 1), ...services.slice(0, index)].slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.name}
        title={service.headline}
        description={service.intro}
        breadcrumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${service.slug}`} size="lg">
            Enquire about {service.name}
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
          <ButtonLink href="/pricing" size="lg" variant="secondary">
            See pricing
          </ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="deliverables-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue/25 to-brand-purple/25 text-brand-sky ring-1 ring-white/10">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <h2 id="deliverables-heading" className="mt-6 text-3xl font-semibold text-white">
              What’s included
            </h2>
            <p className="mt-4 text-muted">
              Exact scope is confirmed in your proposal. A typical {service.name} engagement covers:
            </p>
            <div className="mt-8 surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-subtle">Ideal for</h3>
              <ul className="mt-3 space-y-2 text-ink">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-violet" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((d, i) => (
              <li key={d}>
                <Reveal delay={i * 0.04} className="h-full">
                  <div className="surface flex h-full gap-3 p-5">
                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-sky" />
                    <span className="text-sm leading-relaxed text-ink">{d}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="approach-heading" className="border-y border-white/5 bg-navy-900/40">
        <SectionHeading id="approach-heading" eyebrow="Our approach" title={`How we deliver ${service.name}`} />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {service.approach.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="surface h-full p-6">
                  <span className="font-display text-sm font-semibold text-brand-sky">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="service-faq-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="service-faq-heading" eyebrow="FAQ" title={`${service.name} questions`} align="left" />
          <FaqList faqs={service.faqs} />
        </div>
      </Section>

      <Section labelledBy="related-heading" className="pt-0 sm:pt-0">
        <h2 id="related-heading" className="text-2xl font-semibold text-white">
          Related services
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((r) => {
            const RIcon = r.icon;
            return (
              <li key={r.slug}>
                <Link href={`/services/${r.slug}`} className="surface group flex h-full items-start gap-4 p-5 transition-colors hover:border-brand-blue/40">
                  <RIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-sky" />
                  <span>
                    <span className="block font-semibold text-white">{r.name}</span>
                    <span className="mt-1 block text-sm text-muted">{r.short}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <ContactCta
        title={`Talk to us about ${service.name}`}
        text="Share your website and goals. We’ll tell you honestly whether this service is the right next step."
        service={service.slug}
      />

      <JsonLd data={[serviceSchema(service), faqSchema(service.faqs)]} />
    </>
  );
}

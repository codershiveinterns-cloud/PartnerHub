import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CaseStudyCards } from "@/components/sections/CaseStudyCards";
import { ContactCta } from "@/components/sections/ContactCta";
import { Hero } from "@/components/sections/Hero";
import { PricingCards } from "@/components/sections/PricingCards";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section, SectionHeading } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { homeFaqs } from "@/data/site-content";
import { faqSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | SEO Services & Affiliate Partnerships` },
  description: siteConfig.description,
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section id="services" labelledBy="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="Ten focused services, one connected strategy"
          description="Pick a single service or combine them into an ongoing programme. Each one links to a detailed page explaining exactly what’s included."
        />
        <div className="mt-12">
          <ServiceGrid />
        </div>
      </Section>

      <Section id="process" labelledBy="process-heading" className="border-y border-white/5 bg-navy-900/40">
        <SectionHeading
          id="process-heading"
          eyebrow="How we work"
          title="A clear four-step process"
          description="No mystery, no jargon. You always know what we’re working on and why."
        />
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </Section>

      <Section id="case-studies" labelledBy="case-studies-heading">
        <SectionHeading
          id="case-studies-heading"
          eyebrow="Case studies"
          title="How we’ll document our work"
          description="We publish case studies only with client permission and verifiable data. Until then, here is the format each one will follow."
        />
        <div className="mt-10">
          <CaseStudyCards />
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/case-studies" variant="secondary">
            How we report results
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </Section>

      <Section id="pricing" labelledBy="pricing-heading" className="border-y border-white/5 bg-navy-900/40">
        <SectionHeading
          id="pricing-heading"
          eyebrow="Pricing"
          title="Straightforward packages"
          description="Start with an audit or move straight to ongoing support. Every engagement is confirmed in a written proposal."
        />
        <div className="mt-12">
          <PricingCards />
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/pricing" variant="ghost">
            Compare plans in detail
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </Section>

      <Section id="faq" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Questions we hear often"
            description="Can’t find your answer? Send us a message and we’ll reply personally."
            align="left"
          />
          <FaqList faqs={homeFaqs} />
        </div>
      </Section>

      <ContactCta />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  );
}

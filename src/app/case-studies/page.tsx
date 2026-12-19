import { ShieldCheck } from "lucide-react";
import { CaseStudyCards } from "@/components/sections/CaseStudyCards";
import { ContactCta } from "@/components/sections/ContactCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { reportingPrinciples } from "@/data/case-studies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Case Studies",
  description:
    "How we document SEO work: the challenge, the approach and verified results published only with client permission and clear data sources.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Real work, reported honestly"
        description="We only publish results that clients have approved and that can be verified. Here’s the format we use and the standards every case study must meet."
        breadcrumbs={[{ name: "Case Studies", path: "/case-studies" }]}
      />

      <Section labelledBy="templates-heading">
        <SectionHeading
          id="templates-heading"
          title="Case study format"
          description="Each case study covers the starting situation, what we did and what changed, with dates and data sources."
        />
        <div className="mt-10">
          <CaseStudyCards headingLevel="h3" />
        </div>
      </Section>

      <Section labelledBy="principles-heading" className="border-y border-white/5 bg-navy-900/40">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            id="principles-heading"
            eyebrow="Our standards"
            title="How we report results"
            description="SEO results are easy to exaggerate. These rules keep our reporting honest and useful."
            align="left"
          />
          <ul className="space-y-3">
            {reportingPrinciples.map((p) => (
              <li key={p} className="surface flex gap-3 p-5 text-ink">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-sky" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ContactCta title="Want to be our next case study?" text="We’re happy to discuss your goals and whether your project would make a good published example." />
    </>
  );
}

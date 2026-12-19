import { Info } from "lucide-react";
import { ContactCta } from "@/components/sections/ContactCta";
import { PricingCards } from "@/components/sections/PricingCards";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pricingNotes } from "@/data/pricing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "Transparent SEO pricing: a one-time SEO audit, an ongoing Growth plan and custom Scale engagements. Scope is always confirmed in writing first.",
  path: "/pricing",
});

const pricingFaqs = [
  {
    question: "Can I start with an audit and continue later?",
    answer: "Yes. Many clients start with an audit, act on it in-house, and decide later whether they want ongoing support.",
  },
  {
    question: "Do you take payments on this website?",
    answer: "No. Once a proposal is agreed, invoices are issued separately using the payment method confirmed in your agreement.",
  },
  {
    question: "Are there setup fees or hidden costs?",
    answer: "Any one-off costs, such as paid tools or content production, are listed in your proposal before you agree to anything.",
  },
  {
    question: "Can plans be customised?",
    answer: "Yes. The plans are starting points. We adjust scope to your site, market and in-house resources.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear packages. No long lists of surprises."
        description="Every engagement begins with a conversation and a written proposal, so you know exactly what you’re paying for."
        breadcrumbs={[{ name: "Pricing", path: "/pricing" }]}
      />

      <Section labelledBy="plans-heading">
        <h2 id="plans-heading" className="sr-only">
          Plans
        </h2>
        <PricingCards />
        <ul className="mx-auto mt-10 max-w-3xl space-y-2 text-sm text-subtle">
          {pricingNotes.map((note) => (
            <li key={note} className="flex gap-2">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-sky" />
              {note}
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="pricing-faq-heading" className="border-t border-white/5 bg-navy-900/40">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="pricing-faq-heading" eyebrow="FAQ" title="Pricing questions" align="left" />
          <FaqList faqs={pricingFaqs} />
        </div>
      </Section>

      <ContactCta title="Need a tailored quote?" text="Tell us about your site and goals, and we’ll put together a proposal that fits." />
    </>
  );
}

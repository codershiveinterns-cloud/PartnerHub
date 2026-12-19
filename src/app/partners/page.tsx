import { ArrowRight, Building2, FileCheck, Handshake, MessageSquare, Send, UserCheck } from "lucide-react";
import { ContactCta } from "@/components/sections/ContactCta";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Partners & Affiliate Programme",
  description:
    "Refer clients who need SEO support or partner with us as an agency. Learn how our referral and affiliate partnership programme works.",
  path: "/partners",
});

const partnerTypes = [
  {
    icon: UserCheck,
    title: "Referral & affiliate partners",
    text: "Consultants, marketers, web designers and content creators who know businesses that need SEO help.",
  },
  {
    icon: Building2,
    title: "Agency partners",
    text: "Design, development and marketing agencies that want specialist SEO support for their own clients.",
  },
  {
    icon: Handshake,
    title: "Technology partners",
    text: "Platforms and tools whose customers benefit from expert SEO implementation.",
  },
];

const steps = [
  { icon: Send, title: "Apply", text: "Send us a short introduction using the contact form, choosing “Affiliate / referral partnership”." },
  { icon: MessageSquare, title: "Talk", text: "We’ll arrange a call to understand your audience and how you’d like to work together." },
  { icon: FileCheck, title: "Agree terms", text: "Referral fees, disclosure requirements and responsibilities are agreed in a written partner agreement." },
  { icon: Handshake, title: "Introduce", text: "You introduce clients directly. We keep you informed about each referral’s status." },
];

const partnerFaqs = [
  {
    question: "How are referral fees calculated?",
    answer: "Terms are agreed individually in writing before any referrals are made. There is no automated tracking or dashboard; referrals are recorded manually and confirmed by email.",
  },
  {
    question: "Do I need to disclose that I’m a partner?",
    answer: "Yes. Whenever you recommend us and may earn a fee, you must clearly disclose that relationship. See our Affiliate Disclosure for details.",
  },
  {
    question: "Can agencies white-label your services?",
    answer: "We can discuss white-label or co-delivery arrangements for agency partners on a case-by-case basis.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Grow together through honest referrals"
        description="If your clients or audience need SEO help, we’d like to work with you. Our partner programme is simple, personal and transparent."
        breadcrumbs={[{ name: "Partners", path: "/partners" }]}
      >
        <ButtonLink href="/contact?service=affiliate-partnership" size="lg">
          Apply to partner
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </PageHero>

      <Section labelledBy="partner-types-heading">
        <SectionHeading id="partner-types-heading" eyebrow="Who it’s for" title="Three ways to partner" />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {partnerTypes.map((p, i) => {
            const Icon = p.icon;
            return (
              <li key={p.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="surface h-full p-7">
                    <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 text-brand-sky ring-1 ring-white/10">
                      <Icon aria-hidden="true" className="size-5.5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="partner-steps-heading" className="border-y border-white/5 bg-navy-900/40">
        <SectionHeading id="partner-steps-heading" eyebrow="How it works" title="From introduction to agreement" />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="surface h-full p-6">
                    <div className="flex items-center justify-between">
                      <Icon aria-hidden="true" className="size-6 text-brand-sky" />
                      <span className="font-display text-sm font-semibold text-subtle">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section labelledBy="partner-faq-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="partner-faq-heading" eyebrow="FAQ" title="Partner questions" align="left" />
          <FaqList faqs={partnerFaqs} />
        </div>
      </Section>

      <ContactCta
        title="Interested in partnering?"
        text="Tell us a little about yourself and your audience. We’ll be in touch to talk it through."
        service="affiliate-partnership"
      />
    </>
  );
}

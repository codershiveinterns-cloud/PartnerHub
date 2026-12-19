import { CircleCheck } from "lucide-react";
import { ContactCta } from "@/components/sections/ContactCta";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { values } from "@/data/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description: `Learn how ${siteConfig.name} approaches SEO: evidence-led decisions, ethical tactics, plain-language reporting and full client ownership.`,
  path: "/about",
});

const notFor = [
  "Guaranteed rankings or overnight results",
  "Bought links, private blog networks or fake reviews",
  "Long reports nobody acts on",
  "Locking you into accounts or tools you don’t own",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="An SEO partner that explains its work"
        description={`${siteConfig.name} helps businesses grow organic search visibility through careful, transparent work. We focus on what genuinely helps searchers, because that is what search engines reward over time.`}
        breadcrumbs={[{ name: "About", path: "/about" }]}
      />

      <Section labelledBy="mission-heading">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="mission-heading"
              eyebrow="Our mission"
              title="Make SEO understandable, accountable and useful"
              align="left"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                Too much SEO is sold on vague promises and impressive-sounding reports. We think clients deserve better: a
                clear plan, honest expectations and work they can see.
              </p>
              <p>
                We combine technical knowledge, content expertise and careful measurement, and we work alongside your
                team rather than around it. When something isn’t worth doing, we say so.
              </p>
            </div>
          </div>
          <div className="surface p-7">
            <h3 className="text-lg font-semibold text-white">What we won’t do</h3>
            <ul className="mt-5 space-y-3">
              {notFor.map((item) => (
                <li key={item} className="flex gap-3 text-ink">
                  <span aria-hidden="true" className="mt-2 h-0.5 w-3 shrink-0 rounded bg-rose-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="values-heading" className="border-y border-white/5 bg-navy-900/40">
        <SectionHeading id="values-heading" eyebrow="Values" title="The principles behind every engagement" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <div className="surface h-full p-6">
                  <CircleCheck aria-hidden="true" className="size-6 text-brand-sky" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="about-process-heading" className="border-t border-white/5 bg-navy-900/40">
        <SectionHeading id="about-process-heading" eyebrow="How we work" title="Four steps, every time" />
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </Section>

      <ContactCta />
    </>
  );
}

import { ArrowRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";

type ContactCtaProps = { title?: string; text?: string; service?: string };

export function ContactCta({
  title = "Let’s see where your search visibility can grow",
  text = "Tell us about your website and goals. We’ll reply with honest next steps, even if that means you don’t need us yet.",
  service,
}: ContactCtaProps) {
  const href = service ? `/contact?service=${service}` : "/contact";
  return (
    <section aria-labelledby="cta-heading" className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-navy-800 via-navy-850 to-navy-900 px-6 py-14 text-center sm:px-12">
            <div aria-hidden="true" className="glow pointer-events-none absolute inset-0 opacity-80" />
            <div className="relative mx-auto max-w-2xl">
              <h2 id="cta-heading" className="text-3xl font-semibold text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg text-muted">{text}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href={href} size="lg">
                  Start a conversation
                  <ArrowRight aria-hidden="true" className="size-4" />
                </ButtonLink>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-12 items-center gap-2 px-4 text-sm font-medium text-muted transition-colors hover:text-white"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

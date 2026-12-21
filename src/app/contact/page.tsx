import { Clock, Mail, MapPin, Phone, User } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { formatAddress, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: `Contact ${siteConfig.name} about SEO services or partnerships. Use the form to prepare an email, or reach us directly by email.`,
  path: "/contact",
});

export default function ContactPage() {
  const { contact, placeholders } = siteConfig;
  const formattedAddress = formatAddress();
  const details = [
    ...(contact.name ? [{ icon: User, label: "Name", value: contact.name, href: undefined }] : []),
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    ...(!placeholders.phone && contact.phone
      ? [
          {
            icon: Phone,
            label: "Phone",
            value: contact.phone,
            href: contact.phoneHref ? `tel:${contact.phoneHref}` : undefined,
          },
        ]
      : []),
    ...(!placeholders.address && formattedAddress
      ? [{ icon: MapPin, label: "Address", value: formattedAddress, href: undefined }]
      : []),
    ...(contact.hours ? [{ icon: Clock, label: "Hours", value: contact.hours, href: undefined }] : []),
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your website"
        description="Share a few details and your goals. We’ll reply personally with honest next steps."
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <Container className="grid gap-10 py-16 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <section aria-labelledby="form-heading" className="surface p-6 sm:p-8">
          <h2 id="form-heading" className="mb-6 text-2xl font-semibold text-white">
            Send us a message
          </h2>
          <ContactForm />
        </section>

        <aside aria-labelledby="direct-heading" className="space-y-5">
          <div className="surface p-6 sm:p-7">
            <h2 id="direct-heading" className="text-lg font-semibold text-white">
              Contact us directly
            </h2>
            <p className="mt-2 text-sm text-muted">Prefer not to use the form? Reach us here.</p>
            <dl className="mt-6 space-y-5">
              {details.map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.label} className="flex gap-3">
                    <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-sky" />
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-subtle">{d.label}</dt>
                      <dd className="mt-1 break-words text-ink">
                        {d.href ? (
                          <a href={d.href} className="hover:text-white hover:underline">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
          <div className="surface p-6 text-sm leading-relaxed text-muted">
            <h2 className="text-base font-semibold text-white">What happens next?</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5">
              <li>Your email app opens with your message filled in.</li>
              <li>You press Send in your email app.</li>
              <li>We reply to arrange a short call, with no obligation.</li>
            </ol>
          </div>
        </aside>
      </Container>
    </>
  );
}

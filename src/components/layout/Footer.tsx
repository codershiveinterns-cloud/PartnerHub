import { Mail, MapPin, Phone, User } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { currentYear, formatAddress, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { legalNav, mainNav } from "@/data/site-content";
import { Logo } from "./Logo";

export function Footer() {
  const { contact, placeholders } = siteConfig;
  const formattedAddress = formatAddress();
  const showPhone = !placeholders.phone && Boolean(contact.phone);
  const showAddress = !placeholders.address && Boolean(formattedAddress);
  return (
    <footer className="border-t border-white/8 bg-navy-950">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
        </div>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="text-sm font-semibold text-white">
            Company
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...mainNav, { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-sm font-semibold text-white">
            SEO services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-muted transition-colors hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-muted">
            {contact.name ? (
              <p className="flex items-start gap-2.5">
                <User aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-sky" />
                <span>{contact.name}</span>
              </p>
            ) : null}
            <p className="flex items-start gap-2.5">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-sky" />
              <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-white">
                {contact.email}
              </a>
            </p>
            {showPhone ? (
              <p className="flex items-start gap-2.5">
                <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-sky" />
                {contact.phoneHref ? (
                  <a href={`tel:${contact.phoneHref}`} className="transition-colors hover:text-white">
                    {contact.phone}
                  </a>
                ) : (
                  <span>{contact.phone}</span>
                )}
              </p>
            ) : null}
            {showAddress ? (
              <p className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-sky" />
                <span>{formattedAddress}</span>
              </p>
            ) : null}
          </address>
        </div>
      </Container>

      <div className="border-t border-white/8">
        <Container className="flex flex-col gap-4 py-6 text-xs text-subtle md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}

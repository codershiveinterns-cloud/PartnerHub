import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center pt-32 pb-20 text-center">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-brand-sky">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">This page couldn’t be found</h1>
      <p className="mt-4 max-w-md text-muted">The link may be outdated, or the page may have moved.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/services" variant="secondary">
          View services
        </ButtonLink>
      </div>
    </Container>
  );
}

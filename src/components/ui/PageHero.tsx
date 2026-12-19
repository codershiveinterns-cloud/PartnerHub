import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container } from "./Container";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs: Crumb[];
  children?: ReactNode;
};

/** Standard inner-page header with breadcrumbs and the page's single h1. */
export function PageHero({ eyebrow, title, description, breadcrumbs, children }: PageHeroProps) {
  return (
    <header className="relative overflow-hidden border-b border-white/5 pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div aria-hidden="true" className="glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <Container className="relative">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow ? (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-sky">{eyebrow}</p>
        ) : null}
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">{title}</h1>
        {description ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{description}</p> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </header>
  );
}

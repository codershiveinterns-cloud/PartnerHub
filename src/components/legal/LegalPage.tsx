import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Prose } from "@/components/ui/Prose";
import type { LegalDoc } from "@/data/legal";

/** Shared layout for all legal documents, with a table of contents. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  const sectionId = (i: number) => `section-${i + 1}`;
  return (
    <>
      <PageHero title={doc.title} description={doc.intro} breadcrumbs={[{ name: doc.title, path: `/${doc.slug}` }]}>
        <p className="text-sm text-subtle">Last updated: {doc.lastUpdated}</p>
      </PageHero>

      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-labelledby="toc-heading" className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="toc-heading" className="text-sm font-semibold text-white">
              On this page
            </h2>
            <ol className="mt-4 space-y-2 border-l border-white/10 text-sm">
              {doc.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${sectionId(i)}`} className="-ml-px block border-l border-transparent pl-4 text-muted hover:border-brand-sky hover:text-white">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="prose-content max-w-3xl">
            {doc.sections.map((s, i) => (
              <section key={s.heading} aria-labelledby={sectionId(i)}>
                <h2 id={sectionId(i)}>{s.heading}</h2>
                <Prose blocks={s.blocks} />
              </section>
            ))}
          </article>
        </div>
      </Container>
    </>
  );
}

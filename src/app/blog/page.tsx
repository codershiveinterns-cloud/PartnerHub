import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { ContactCta } from "@/components/sections/ContactCta";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { blogPosts, formatDate } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SEO Blog",
  description:
    "Practical articles on technical SEO, analytics, content and affiliate marketing, written in plain language for marketers and business owners.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Practical SEO, explained clearly"
        description="Guides and checklists you can use today, whether or not you work with us."
        breadcrumbs={[{ name: "Blog", path: "/blog" }]}
      />
      <Section labelledBy="posts-heading">
        <h2 id="posts-heading" className="sr-only">
          Latest articles
        </h2>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="surface group relative flex h-full flex-col p-6 transition-colors hover:border-brand-blue/40">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-violet">{post.category}</p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-white">
                    <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between pt-6 text-xs text-subtle">
                    <span className="flex items-center gap-3">
                      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                      <span className="flex items-center gap-1">
                        <Clock aria-hidden="true" className="size-3.5" /> {post.readingMinutes} min read
                      </span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 text-brand-sky transition-transform group-hover:translate-x-1" />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      <ContactCta />
    </>
  );
}

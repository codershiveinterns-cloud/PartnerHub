import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/sections/ContactCta";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Prose } from "@/components/ui/Prose";
import { blogPosts, formatDate, getPostBySlug } from "@/data/blog";
import { blogPostingSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <article>
        <PageHero
          eyebrow={post.category}
          title={post.title}
          description={post.excerpt}
          breadcrumbs={[
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        >
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-subtle">
            <span>By {post.author}</span>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span className="flex items-center gap-1">
              <Clock aria-hidden="true" className="size-4" /> {post.readingMinutes} min read
            </span>
          </p>
        </PageHero>
        <Container className="py-16">
          <div className="prose-content mx-auto max-w-3xl">
            <Prose blocks={post.body} />
          </div>
          <div className="mx-auto mt-14 max-w-3xl border-t border-white/10 pt-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-sky hover:text-white">
              <ArrowLeft aria-hidden="true" className="size-4" /> Back to all articles
            </Link>
          </div>
        </Container>
      </article>
      <ContactCta />
      <JsonLd data={blogPostingSchema(post)} />
    </>
  );
}

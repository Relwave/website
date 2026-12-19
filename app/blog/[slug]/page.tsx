import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { getAllPosts, getPostBySlug } from "@/content/blog/posts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | RelWave",
    };
  }

  const url = `https://relwave.tech/blog/${post.slug}`;
  const ogImage = post.coverImage
    ? `https://relwave.tech${post.coverImage}`
    : "https://relwave.tech/og-v2.png";

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleImage = post.coverImage
    ? `https://relwave.tech${post.coverImage}`
    : "https://relwave.tech/og-v2.png";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    url: `https://relwave.tech/blog/${post.slug}`,
    image: articleImage,
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: "RelWave",
      url: "https://relwave.tech",
    },
    publisher: {
      "@type": "Organization",
      name: "RelWave",
      url: "https://relwave.tech",
      logo: {
        "@type": "ImageObject",
        url: "https://relwave.tech/icon.png",
      },
    },
  };

  return (
    <div className="min-h-screen text-foreground">
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <main className="section-shell pb-24 pt-32">
        <article className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All posts
          </Link>

          <header className="mt-6 border-b border-border/60 pb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {post.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {post.coverImage && (
            <div className="mt-8 overflow-hidden rounded-xl border border-border/70 bg-black/40 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.coverImage} alt={post.title} className="w-full object-cover" />
            </div>
          )}

          <div className="prose prose-neutral dark:prose-invert mt-8 max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-primary prose-img:my-6 prose-img:rounded-xl prose-img:border prose-img:border-border/70 prose-img:shadow-md prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.875em] prose-code:before:content-none prose-code:after:content-none">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-border/60 pt-8">
            <Button asChild size="lg">
              <Link href="/#download">
                Download RelWave
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/databases">Explore all 8 engines</Link>
            </Button>
          </div>
        </article>
      </main>
    </div>
  );
}

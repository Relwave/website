import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Header } from "@/components/header";
import { getAllPosts } from "@/content/blog/posts";

export const metadata: Metadata = {
  title: "Blog & Engineering Releases | RelWave",
  description:
    "Engineering deep dives, release notes, and local-first database workflows for PostgreSQL, MySQL, SQLite, DuckDB, ClickHouse, MongoDB, Redis, and Obsidian.",
  alternates: {
    canonical: "https://relwave.tech/blog",
  },
  openGraph: {
    title: "Blog & Engineering Releases | RelWave",
    description:
      "Engineering deep dives, release notes, and local-first database workflows from the RelWave team.",
    url: "https://relwave.tech/blog",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen text-foreground">
      <Header />
      <main className="section-shell pb-24 pt-32">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Engineering &amp; Releases
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Notes on local-first database tooling.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Release deep dives, architecture tradeoffs, and practical workflows across SQL,
            analytical, document, and key-value engines.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/45 backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-background/65"
              data-umami-event={`nav_blog_${post.slug}`}
            >
              <div>
                {post.coverImage && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-border/60 bg-black/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="p-6 pb-0">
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

                <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 p-6 pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                      data-umami-event={`nav_blog_tag_${post.slug}_${tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary" data-umami-event={`nav_blog_read_${post.slug}`}>
                  Read
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

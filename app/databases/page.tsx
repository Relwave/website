import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { databases } from "@/lib/databases";

export const metadata: Metadata = {
  title: "Supported Databases & Workflows | RelWave",
  description:
    "Explore how RelWave supports PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, ClickHouse, MongoDB, and Redis with SQL/MQL/KV workspaces, ER diagrams, Git schema diffs, and Obsidian export.",
  alternates: {
    canonical: "https://relwave.tech/databases",
  },
};

const ENGINE_DETAILS: Record<string, { category: string; highlights: string }> = {
  PostgreSQL: {
    category: "Relational SQL",
    highlights:
      "Schema introspection, Index Health diagnostics, EXPLAIN ANALYZE plans, Git schema diffs, and live WebSocket monitoring.",
  },
  MySQL: {
    category: "Relational SQL",
    highlights:
      "Multi-tab SQL editor, table designer, FK-aware ER diagrams, query explain plans, and AST-based SQL migration generation.",
  },
  MariaDB: {
    category: "Relational SQL",
    highlights:
      "Full SQL workspace, schema explorer, index diagnostics, SSH tunneling, and Git-backed schema version control.",
  },
  SQLite: {
    category: "Embedded SQL",
    highlights:
      "Zero-config local database browsing via native better-sqlite3, table editing, ER diagrams, and fast query execution.",
  },
  DuckDB: {
    category: "In-Process Analytics",
    highlights:
      "Columnar analytics, fast inspection of large result sets, AI-recommended charts, and SQL workspace tabs.",
  },
  ClickHouse: {
    category: "Analytical OLAP",
    highlights:
      "HTTP/HTTPS connector for analytical tables, query streaming, schema exploration, and performance inspection.",
  },
  MongoDB: {
    category: "Document NoSQL",
    highlights:
      "mongosh-style query workspace, Aggregation Pipeline Builder, inferred collection relationships, bulk import/export, and Mongo migrations.",
  },
  Redis: {
    category: "Key-Value",
    highlights:
      "Non-blocking SCAN key browser, type-aware editors (string, hash, list, set, zset, stream), guarded CLI console, Slowlog viewer, and live Pub/Sub inspector.",
  },
};

export default function DatabasesPage() {
  return (
    <div className="min-h-screen text-foreground">
      <Header />
      <main className="section-shell pb-24 pt-32">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            8 supported engines
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            One local-first workspace for SQL, analytics, MongoDB, and Redis.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every supported engine works out of the box with no paid add-ons: explore schemas, run
            queries, visualize ER diagrams, diff changes in Git, and export documentation to
            Obsidian.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {databases.map((db) => {
            const detail = ENGINE_DETAILS[db.name];
            return (
              <div
                key={db.name}
                className="flex flex-col gap-3 rounded-xl border border-border bg-background/45 p-6 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-7 w-7 shrink-0">{db.icon}</span>
                    <h2 className="text-lg font-semibold">{db.name}</h2>
                  </div>
                  {detail && (
                    <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {detail.category}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {detail?.highlights ??
                    "Schema exploration, query execution, and Git-tracked schema workflows."}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" data-umami-event="nav_download">
            <Link href="/#download">
              Download for Windows & Linux
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" data-umami-event="nav_compare">
            <Link href="/compare">Compare with DBeaver & TablePlus</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "RelWave vs DBeaver, TablePlus & DataGrip | Open-Source Database Client",
  description:
    "Compare RelWave against DBeaver, TablePlus, and DataGrip. 100% free MIT open-source, local-first Tauri app with Git schema diffs, ER diagrams, Obsidian export, and 8 SQL, NoSQL & Key-Value engines.",
  alternates: {
    canonical: "https://relwave.tech/compare",
  },
};

type Cell = string | boolean;

const ROWS: Array<{
  feature: string;
  relwave: Cell;
  dbeaver: Cell;
  tableplus: Cell;
  datagrip: Cell;
}> = [
  {
    feature: "Pricing & License",
    relwave: "100% Free & MIT Open Source",
    dbeaver: "CE free / PRO subscription",
    tableplus: "Freemium / Paid license",
    datagrip: "Paid subscription",
  },
  {
    feature: "Desktop Runtime",
    relwave: "Tauri (Rust + Webview)",
    dbeaver: "Eclipse / Java JVM",
    tableplus: "Native C++/Swift",
    datagrip: "JetBrains JVM",
  },
  {
    feature: "PostgreSQL, MySQL, MariaDB, SQLite",
    relwave: true,
    dbeaver: true,
    tableplus: true,
    datagrip: true,
  },
  {
    feature: "DuckDB, ClickHouse, MongoDB & Redis",
    relwave: "Built-in (all 8 engines)",
    dbeaver: "MongoDB & Redis in PRO only",
    tableplus: "Supported",
    datagrip: "Supported",
  },
  {
    feature: "Git Schema Diffs & Migration Runbooks",
    relwave: "Built-in AST diff + SQL/MQL generator",
    dbeaver: "Schema compare in PRO only",
    tableplus: false,
    datagrip: "Schema diff (no Obsidian runbooks)",
  },
  {
    feature: "Interactive ER Diagrams + Annotations",
    relwave: "React Flow + tldraw canvas notes",
    dbeaver: "Basic ER (no freehand notes)",
    tableplus: false,
    datagrip: "Diagram viewer",
  },
  {
    feature: "Obsidian Vault Knowledge Export",
    relwave: "Native Markdown, Mermaid & .canvas",
    dbeaver: false,
    tableplus: false,
    datagrip: false,
  },
  {
    feature: "Live WebSocket Telemetry & Index Health",
    relwave: true,
    dbeaver: "Basic session monitor",
    tableplus: false,
    datagrip: "Basic diagnostics",
  },
  {
    feature: "Platforms",
    relwave: "Windows & Linux (macOS on roadmap)",
    dbeaver: "Windows, macOS, Linux",
    tableplus: "macOS, Windows, Linux",
    datagrip: "Windows, macOS, Linux",
  },
];

function renderCell(value: Cell, highlight = false) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-1.5 text-emerald-500">
        <Check className="h-4 w-4" />
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-1.5 text-muted-foreground/50">
        <Minus className="h-4 w-4" />
        <span className="sr-only">No</span>
      </span>
    );
  }
  return (
    <span className={highlight ? "font-medium text-foreground" : "text-muted-foreground"}>
      {value}
    </span>
  );
}

export default function ComparePage() {
  return (
    <div className="min-h-screen text-foreground">
      <Header />
      <main className="section-shell pb-24 pt-32">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Compare database clients
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            RelWave vs DBeaver, TablePlus, and DataGrip.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            RelWave is a 100% free, MIT-licensed desktop database client built for software and data
            engineers who want lightweight native performance, Git-tracked schema diffs, and
            zero paywalled database engines.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto rounded-xl border border-border bg-background/50 backdrop-blur-sm">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-4 font-medium">Capability</th>
                <th className="px-5 py-4 font-semibold text-foreground">RelWave</th>
                <th className="px-5 py-4 font-medium">DBeaver</th>
                <th className="px-5 py-4 font-medium">TablePlus</th>
                <th className="px-5 py-4 font-medium">DataGrip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-secondary/25">
                  <td className="px-5 py-4 font-medium text-foreground">{row.feature}</td>
                  <td className="px-5 py-4">{renderCell(row.relwave, true)}</td>
                  <td className="px-5 py-4">{renderCell(row.dbeaver)}</td>
                  <td className="px-5 py-4">{renderCell(row.tableplus)}</td>
                  <td className="px-5 py-4">{renderCell(row.datagrip)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-background/40 p-6">
            <h2 className="text-lg font-semibold">No paywalled engines</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, ClickHouse, and MongoDB are all included
              under the MIT license with zero paid tiers.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/40 p-6">
            <h2 className="text-lg font-semibold">Git-native schema workflow</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Diff live schemas against Git refs, generate SQL or MongoDB migrations, and export
              linked Markdown + Canvas documentation to Obsidian.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/40 p-6">
            <h2 className="text-lg font-semibold">Local-first security</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Credentials stay encrypted on disk with AES-256-CBC and SSH keychains. No cloud
              account or telemetry sync is required.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/#download">
              Download RelWave Free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/databases">Explore supported engines</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
